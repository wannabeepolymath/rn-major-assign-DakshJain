import React, { useEffect, useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useIssues } from '../context/IssueContext';
import IssueCard from '../components/IssueCard';
import FilterChip from '../components/FilterChip';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import { COLORS, SIZES, getStatusColor, getCategoryColor } from '../utils/theme';
import { CATEGORIES, STATUSES } from '../utils/constants';

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();
  const {
    issues,
    loading,
    pagination,
    filters,
    fetchIssues,
    updateFilters,
    clearFilters,
  } = useIssues();
  const [refreshing, setRefreshing] = useState(false);

  // Fetch issues on screen focus
  useFocusEffect(
    useCallback(() => {
      fetchIssues();
    }, [fetchIssues])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchIssues({ page: 1 });
    setRefreshing(false);
  };

  const handleLoadMore = () => {
    if (pagination.currentPage < pagination.totalPages && !loading) {
      fetchIssues({ page: pagination.currentPage + 1 });
    }
  };

  const toggleFilter = (type, value) => {
    if (filters[type] === value) {
      updateFilters({ [type]: '' });
    } else {
      updateFilters({ [type]: value });
    }
  };

  const hasActiveFilters = filters.status || filters.category;

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      {/* Greeting */}
      <View style={styles.greeting}>
        <Text style={styles.greetingText}>Hello,</Text>
        <Text style={styles.userName}>{user?.name || 'Student'} 👋</Text>
      </View>

      {/* Stats Summary */}
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: `${COLORS.statusOpen}15` }]}>
          <Text style={[styles.statNumber, { color: COLORS.statusOpen }]}>
            {issues.filter((i) => i.status === 'Open').length}
          </Text>
          <Text style={styles.statLabel}>Open</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: `${COLORS.statusInProgress}15` }]}>
          <Text style={[styles.statNumber, { color: COLORS.statusInProgress }]}>
            {issues.filter((i) => i.status === 'In Progress').length}
          </Text>
          <Text style={styles.statLabel}>In Progress</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: `${COLORS.statusResolved}15` }]}>
          <Text style={[styles.statNumber, { color: COLORS.statusResolved }]}>
            {issues.filter((i) => i.status === 'Resolved').length}
          </Text>
          <Text style={styles.statLabel}>Resolved</Text>
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filtersSection}>
        <View style={styles.filterHeader}>
          <Text style={styles.filterTitle}>Filter Issues</Text>
          {hasActiveFilters && (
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

      {/* Issues Title */}
      <View style={styles.issuesHeader}>
        <Text style={styles.issuesTitle}>Your Issues</Text>
        <Text style={styles.issuesCount}>{pagination.total} total</Text>
      </View>
    </View>
  );

  const renderEmpty = () => {
    if (loading) return null;

    if (hasActiveFilters) {
      return (
        <EmptyState
          icon="filter-outline"
          title="No Matching Issues"
          message="No issues match your current filters. Try adjusting your filters or clear them to see all issues."
          actionLabel="Clear Filters"
          onAction={clearFilters}
        />
      );
    }

    return (
      <EmptyState
        icon="document-text-outline"
        title="No Issues Yet"
        message="You haven't reported any issues yet. Tap the + button to report your first campus issue."
        actionLabel="Report Issue"
        onAction={() => navigation.navigate('CreateIssue')}
      />
    );
  };

  const renderFooter = () => {
    if (!loading || issues.length === 0) return null;
    return <LoadingSpinner message="" />;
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
        ListFooterComponent={renderFooter}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.primary}
            colors={[COLORS.primary]}
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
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
  headerContainer: {
    paddingTop: SIZES.paddingMD,
  },
  greeting: {
    marginBottom: SIZES.paddingLG,
  },
  greetingText: {
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
  },
  userName: {
    fontSize: SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SIZES.paddingSM,
    marginBottom: SIZES.paddingLG,
  },
  statCard: {
    flex: 1,
    borderRadius: SIZES.radius,
    padding: SIZES.paddingMD,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: SIZES.xxl,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  filtersSection: {
    marginBottom: SIZES.paddingLG,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  filterTitle: {
    fontSize: SIZES.base,
    fontWeight: '600',
    color: COLORS.textSecondary,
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
});

export default HomeScreen;

