import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useIssues } from '../context/IssueContext';
import IssueCard from '../components/IssueCard';
import FilterChip from '../components/FilterChip';
import LoadingSpinner from '../components/LoadingSpinner';
import { COLORS, SIZES, getStatusColor, getCategoryColor } from '../utils/theme';
import { CATEGORIES, STATUSES } from '../utils/constants';

const AdminDashboardScreen = ({ navigation }) => {
  const {
    issues,
    loading,
    stats,
    filters,
    pagination,
    fetchIssues,
    fetchStats,
    updateFilters,
    clearFilters,
  } = useIssues();
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      fetchStats();
      fetchIssues();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([fetchStats(), fetchIssues({ page: 1 })]);
    setRefreshing(false);
  };

  const toggleFilter = (type, value) => {
    if (filters[type] === value) {
      updateFilters({ [type]: '' });
    } else {
      updateFilters({ [type]: value });
    }
  };

  const StatCard = ({ title, value, icon, color, subtitle }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <View style={[styles.statIcon, { backgroundColor: `${color}20` }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <View style={styles.statContent}>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statTitle}>{title}</Text>
        {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
      </View>
    </View>
  );

  const renderHeader = () => (
    <View>
      {/* Page Title */}
      <View style={styles.headerTitle}>
        <Text style={styles.title}>Admin Dashboard</Text>
        <Text style={styles.subtitle}>Overview of all campus issues</Text>
      </View>

      {/* Stats Grid */}
      {stats && (
        <View style={styles.statsContainer}>
          <View style={styles.statsRow}>
            <StatCard
              title="Total Issues"
              value={stats.overview.total}
              icon="document-text"
              color={COLORS.primary}
            />
            <StatCard
              title="Open"
              value={stats.overview.open}
              icon="alert-circle"
              color={COLORS.statusOpen}
            />
          </View>
          <View style={styles.statsRow}>
            <StatCard
              title="In Progress"
              value={stats.overview.inProgress}
              icon="time"
              color={COLORS.statusInProgress}
            />
            <StatCard
              title="Resolved"
              value={stats.overview.resolved}
              icon="checkmark-circle"
              color={COLORS.statusResolved}
            />
          </View>
        </View>
      )}

      {/* Category Stats */}
      {stats && stats.byCategory.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>By Category</Text>
          <View style={styles.categoryStats}>
            {stats.byCategory.map((cat) => (
              <View
                key={cat._id}
                style={[
                  styles.categoryBadge,
                  { backgroundColor: `${getCategoryColor(cat._id)}15` },
                ]}
              >
                <Text
                  style={[
                    styles.categoryCount,
                    { color: getCategoryColor(cat._id) },
                  ]}
                >
                  {cat.count}
                </Text>
                <Text style={styles.categoryName}>{cat._id}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Filters */}
      <View style={styles.section}>
        <View style={styles.filterHeader}>
          <Text style={styles.sectionTitle}>Filter Issues</Text>
          {(filters.status || filters.category) && (
            <Ionicons
              name="close-circle"
              size={20}
              color={COLORS.textMuted}
              onPress={clearFilters}
            />
          )}
        </View>

        {/* Status Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
        >
          {STATUSES.map((status) => (
            <FilterChip
              key={status.value}
              label={status.label}
              selected={filters.status === status.value}
              onPress={() => toggleFilter('status', status.value)}
              color={getStatusColor(status.value)}
            />
          ))}
        </ScrollView>

        {/* Category Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
        >
          {CATEGORIES.map((category) => (
            <FilterChip
              key={category.value}
              label={category.label}
              icon={category.icon}
              selected={filters.category === category.value}
              onPress={() => toggleFilter('category', category.value)}
              color={getCategoryColor(category.value)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Issues List Header */}
      <View style={styles.issuesHeader}>
        <Text style={styles.issuesTitle}>All Issues</Text>
        <Text style={styles.issuesCount}>{pagination.total} total</Text>
      </View>
    </View>
  );

  const renderEmpty = () => {
    if (loading) return <LoadingSpinner />;
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="document-text-outline" size={48} color={COLORS.textMuted} />
        <Text style={styles.emptyText}>No issues found</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={issues}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <IssueCard
            issue={item}
            onPress={() => navigation.navigate('IssueDetail', { issueId: item._id })}
          />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.primary}
            colors={[COLORS.primary]}
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingHorizontal: SIZES.paddingMD,
    paddingBottom: SIZES.paddingXL,
    flexGrow: 1,
  },
  headerTitle: {
    paddingVertical: SIZES.paddingMD,
  },
  title: {
    fontSize: SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
    marginTop: SIZES.paddingXS,
  },
  statsContainer: {
    marginBottom: SIZES.paddingLG,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundCard,
    borderRadius: SIZES.radius,
    padding: SIZES.paddingMD,
    borderLeftWidth: 4,
    gap: SIZES.padding,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
  },
  statTitle: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
  statSubtitle: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  section: {
    marginBottom: SIZES.paddingLG,
  },
  sectionTitle: {
    fontSize: SIZES.base,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: SIZES.padding,
  },
  categoryStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.paddingSM,
  },
  categoryBadge: {
    paddingHorizontal: SIZES.paddingMD,
    paddingVertical: SIZES.padding,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    minWidth: 80,
  },
  categoryCount: {
    fontSize: SIZES.xl,
    fontWeight: '700',
  },
  categoryName: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  filterRow: {
    marginBottom: SIZES.paddingSM,
  },
  issuesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.paddingMD,
  },
  issuesTitle: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
  },
  issuesCount: {
    fontSize: SIZES.md,
    color: COLORS.textMuted,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.paddingXL * 2,
  },
  emptyText: {
    fontSize: SIZES.base,
    color: COLORS.textMuted,
    marginTop: SIZES.padding,
  },
});

export default AdminDashboardScreen;

