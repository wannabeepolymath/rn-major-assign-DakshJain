import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import { COLORS, SIZES } from '../utils/theme';

const ProfileScreen = ({ navigation }) => {
  const { user, logout, isAdmin } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: logout },
      ]
    );
  };

  const profileItems = [
    { icon: 'mail', label: 'Email', value: user?.email },
    { icon: 'card', label: 'Student ID', value: user?.studentId || 'Not provided' },
    { icon: 'school', label: 'Department', value: user?.department || 'Not provided' },
    { icon: 'shield-checkmark', label: 'Role', value: user?.role === 'admin' ? 'Administrator' : 'Student' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </Text>
            </View>
            {isAdmin && (
              <View style={styles.adminBadge}>
                <Ionicons name="shield-checkmark" size={14} color={COLORS.white} />
              </View>
            )}
          </View>
          <Text style={styles.userName}>{user?.name || 'User'}</Text>
          <Text style={styles.userRole}>
            {isAdmin ? 'Administrator' : 'Student'}
          </Text>
        </View>

        {/* Profile Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile Information</Text>
          <View style={styles.card}>
            {profileItems.map((item, index) => (
              <View
                key={item.label}
                style={[
                  styles.infoItem,
                  index < profileItems.length - 1 && styles.itemBorder,
                ]}
              >
                <View style={styles.infoIcon}>
                  <Ionicons name={item.icon} size={20} color={COLORS.primary} />
                </View>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>{item.label}</Text>
                  <Text style={styles.infoValue}>{item.value}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Information</Text>
          <View style={styles.card}>
            <View style={[styles.infoItem, styles.itemBorder]}>
              <View style={styles.infoIcon}>
                <Ionicons name="information-circle" size={20} color={COLORS.info} />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>App Version</Text>
                <Text style={styles.infoValue}>1.0.0</Text>
              </View>
            </View>
            <View style={styles.infoItem}>
              <View style={styles.infoIcon}>
                <Ionicons name="construct" size={20} color={COLORS.secondary} />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>App Name</Text>
                <Text style={styles.infoValue}>Campus FixIt</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Admin Section */}
        {isAdmin && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Admin Tools</Text>
            <View style={styles.card}>
              <Button
                title="View Dashboard"
                variant="outline"
                onPress={() => navigation.navigate('AdminDashboard')}
                icon={<Ionicons name="stats-chart" size={18} color={COLORS.text} />}
                style={styles.menuButton}
              />
            </View>
          </View>
        )}

        {/* Actions */}
        <View style={styles.section}>
          <Button
            title="Logout"
            variant="danger"
            onPress={handleLogout}
            icon={<Ionicons name="log-out" size={18} color={COLORS.white} />}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: SIZES.paddingMD,
    paddingBottom: SIZES.paddingXL * 2,
  },
  header: {
    alignItems: 'center',
    paddingVertical: SIZES.paddingXL,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: SIZES.paddingMD,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 40,
    fontWeight: '700',
    color: COLORS.white,
  },
  adminBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.success,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.background,
  },
  userName: {
    fontSize: SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.paddingXS,
  },
  userRole: {
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
  },
  section: {
    marginBottom: SIZES.paddingLG,
  },
  sectionTitle: {
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: SIZES.padding,
    marginLeft: SIZES.paddingXS,
  },
  card: {
    backgroundColor: COLORS.backgroundCard,
    borderRadius: SIZES.radiusMD,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.paddingMD,
    gap: SIZES.paddingMD,
  },
  itemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: SIZES.sm,
    color: COLORS.textMuted,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: SIZES.base,
    color: COLORS.text,
    fontWeight: '500',
  },
  menuButton: {
    margin: SIZES.padding,
  },
});

export default ProfileScreen;

