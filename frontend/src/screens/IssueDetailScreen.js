import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useIssues } from '../context/IssueContext';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  COLORS,
  SIZES,
  getStatusColor,
  getCategoryColor,
  getCategoryIcon,
  getPriorityColor,
} from '../utils/theme';
import { formatDate, STATUSES } from '../utils/constants';
import { API_BASE_URL } from '../api/config';

const IssueDetailScreen = ({ route, navigation }) => {
  const { issueId } = route.params;
  const { user, isAdmin } = useAuth();
  const {
    currentIssue,
    loading,
    fetchIssue,
    updateIssueStatus,
    addRemark,
    deleteIssue,
  } = useIssues();

  const [remarkText, setRemarkText] = useState('');
  const [showStatusPicker, setShowStatusPicker] = useState(false);

  useEffect(() => {
    fetchIssue(issueId);
  }, [issueId]);

  if (loading && !currentIssue) {
    return <LoadingSpinner fullScreen />;
  }

  if (!currentIssue) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={64} color={COLORS.error} />
          <Text style={styles.errorText}>Issue not found</Text>
          <Button
            title="Go Back"
            onPress={() => navigation.goBack()}
            variant="outline"
          />
        </View>
      </SafeAreaView>
    );
  }

  const statusColor = getStatusColor(currentIssue.status);
  const categoryColor = getCategoryColor(currentIssue.category);
  const priorityColor = getPriorityColor(currentIssue.priority);
  const imageUrl = currentIssue.image
    ? `${API_BASE_URL.replace('/api', '')}${currentIssue.image}`
    : null;

  const handleStatusUpdate = async (status) => {
    setShowStatusPicker(false);
    const result = await updateIssueStatus(issueId, status);
    if (result.success) {
      Alert.alert('Success', `Status updated to ${status}`);
    } else {
      Alert.alert('Error', result.message || 'Failed to update status');
    }
  };

  const handleAddRemark = async () => {
    if (!remarkText.trim()) {
      Alert.alert('Error', 'Please enter a remark');
      return;
    }

    const result = await addRemark(issueId, remarkText.trim());
    if (result.success) {
      setRemarkText('');
      Alert.alert('Success', 'Remark added successfully');
    } else {
      Alert.alert('Error', result.message || 'Failed to add remark');
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Issue',
      'Are you sure you want to delete this issue? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const result = await deleteIssue(issueId);
            if (result.success) {
              navigation.goBack();
            } else {
              Alert.alert('Error', result.message || 'Failed to delete issue');
            }
          },
        },
      ]
    );
  };

  const canDelete =
    isAdmin || currentIssue.reportedBy?._id === user?.id;
  const canEdit =
    currentIssue.status === 'Open' &&
    currentIssue.reportedBy?._id === user?.id;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Status Banner */}
        <View style={[styles.statusBanner, { backgroundColor: `${statusColor}20` }]}>
          <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
          <Text style={[styles.statusText, { color: statusColor }]}>
            {currentIssue.status}
          </Text>
          {isAdmin && (
            <TouchableOpacity
              style={styles.changeStatusButton}
              onPress={() => setShowStatusPicker(!showStatusPicker)}
            >
              <Ionicons name="chevron-down" size={20} color={statusColor} />
            </TouchableOpacity>
          )}
        </View>

        {/* Status Picker for Admin */}
        {showStatusPicker && isAdmin && (
          <View style={styles.statusPicker}>
            {STATUSES.map((status) => (
              <TouchableOpacity
                key={status.value}
                style={[
                  styles.statusOption,
                  currentIssue.status === status.value && styles.activeStatusOption,
                ]}
                onPress={() => handleStatusUpdate(status.value)}
              >
                <View
                  style={[
                    styles.statusOptionDot,
                    { backgroundColor: getStatusColor(status.value) },
                  ]}
                />
                <Text style={styles.statusOptionText}>{status.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Category & Priority */}
        <View style={styles.badges}>
          <View style={[styles.badge, { backgroundColor: `${categoryColor}20` }]}>
            <Ionicons
              name={getCategoryIcon(currentIssue.category)}
              size={16}
              color={categoryColor}
            />
            <Text style={[styles.badgeText, { color: categoryColor }]}>
              {currentIssue.category}
            </Text>
          </View>
          <View style={[styles.badge, { backgroundColor: `${priorityColor}20` }]}>
            <Ionicons name="flag" size={14} color={priorityColor} />
            <Text style={[styles.badgeText, { color: priorityColor }]}>
              {currentIssue.priority} Priority
            </Text>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>{currentIssue.title}</Text>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{currentIssue.description}</Text>
        </View>

        {/* Image */}
        {imageUrl && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Attached Photo</Text>
            <Image
              source={{ uri: imageUrl }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
        )}

        {/* Location */}
        {currentIssue.location && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Location</Text>
            <View style={styles.infoRow}>
              <Ionicons name="location" size={18} color={COLORS.primary} />
              <Text style={styles.infoText}>{currentIssue.location}</Text>
            </View>
          </View>
        )}

        {/* Reporter Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reported By</Text>
          <View style={styles.reporterCard}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={24} color={COLORS.primary} />
            </View>
            <View style={styles.reporterInfo}>
              <Text style={styles.reporterName}>
                {currentIssue.reportedBy?.name || 'Unknown'}
              </Text>
              {currentIssue.reportedBy?.studentId && (
                <Text style={styles.reporterDetail}>
                  ID: {currentIssue.reportedBy.studentId}
                </Text>
              )}
              {currentIssue.reportedBy?.department && (
                <Text style={styles.reporterDetail}>
                  {currentIssue.reportedBy.department}
                </Text>
              )}
            </View>
          </View>
        </View>

        {/* Timeline */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Timeline</Text>
          <View style={styles.timelineItem}>
            <Ionicons name="time" size={16} color={COLORS.textMuted} />
            <Text style={styles.timelineText}>
              Created: {formatDate(currentIssue.createdAt)}
            </Text>
          </View>
          {currentIssue.resolvedAt && (
            <View style={styles.timelineItem}>
              <Ionicons name="checkmark-circle" size={16} color={COLORS.success} />
              <Text style={styles.timelineText}>
                Resolved: {formatDate(currentIssue.resolvedAt)}
              </Text>
            </View>
          )}
        </View>

        {/* Remarks */}
        {currentIssue.remarks && currentIssue.remarks.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Admin Remarks</Text>
            {currentIssue.remarks.map((remark, index) => (
              <View key={index} style={styles.remarkCard}>
                <View style={styles.remarkHeader}>
                  <Text style={styles.remarkAuthor}>
                    {remark.addedBy?.name || 'Admin'}
                  </Text>
                  <Text style={styles.remarkDate}>
                    {formatDate(remark.addedAt)}
                  </Text>
                </View>
                <Text style={styles.remarkText}>{remark.text}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Add Remark (Admin) */}
        {isAdmin && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Add Remark</Text>
            <TextInput
              style={styles.remarkInput}
              placeholder="Enter your remark..."
              placeholderTextColor={COLORS.textMuted}
              value={remarkText}
              onChangeText={setRemarkText}
              multiline
              numberOfLines={3}
            />
            <Button
              title="Add Remark"
              onPress={handleAddRemark}
              loading={loading}
              variant="secondary"
              size="small"
              style={styles.remarkButton}
            />
          </View>
        )}

        {/* Actions */}
        <View style={styles.actions}>
          {canEdit && (
            <Button
              title="Edit Issue"
              variant="outline"
              onPress={() =>
                navigation.navigate('EditIssue', { issue: currentIssue })
              }
              icon={<Ionicons name="pencil" size={18} color={COLORS.text} />}
              style={styles.actionButton}
            />
          )}
          {canDelete && (
            <Button
              title="Delete Issue"
              variant="danger"
              onPress={handleDelete}
              icon={<Ionicons name="trash" size={18} color={COLORS.white} />}
              style={styles.actionButton}
            />
          )}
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SIZES.paddingMD,
  },
  errorText: {
    fontSize: SIZES.lg,
    color: COLORS.text,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.padding,
    borderRadius: SIZES.radius,
    marginTop: SIZES.paddingMD,
    gap: SIZES.paddingSM,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  statusText: {
    fontSize: SIZES.base,
    fontWeight: '700',
  },
  changeStatusButton: {
    marginLeft: SIZES.paddingSM,
  },
  statusPicker: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    marginTop: SIZES.paddingSM,
    padding: SIZES.padding,
  },
  statusOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.padding,
    paddingHorizontal: SIZES.paddingMD,
    borderRadius: SIZES.radiusSM,
    gap: SIZES.paddingSM,
  },
  activeStatusOption: {
    backgroundColor: COLORS.surfaceLight,
  },
  statusOptionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusOptionText: {
    fontSize: SIZES.base,
    color: COLORS.text,
  },
  badges: {
    flexDirection: 'row',
    gap: SIZES.paddingSM,
    marginTop: SIZES.paddingLG,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.paddingSM,
    borderRadius: SIZES.radiusFull,
    gap: 6,
  },
  badgeText: {
    fontSize: SIZES.sm,
    fontWeight: '600',
  },
  title: {
    fontSize: SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SIZES.paddingLG,
  },
  section: {
    marginTop: SIZES.paddingLG,
  },
  sectionTitle: {
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: SIZES.padding,
  },
  description: {
    fontSize: SIZES.base,
    color: COLORS.text,
    lineHeight: 24,
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: SIZES.radius,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.paddingSM,
  },
  infoText: {
    fontSize: SIZES.base,
    color: COLORS.text,
  },
  reporterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SIZES.paddingMD,
    borderRadius: SIZES.radius,
    gap: SIZES.paddingMD,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: `${COLORS.primary}20`,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reporterInfo: {
    flex: 1,
  },
  reporterName: {
    fontSize: SIZES.base,
    fontWeight: '600',
    color: COLORS.text,
  },
  reporterDetail: {
    fontSize: SIZES.sm,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.paddingSM,
    marginBottom: SIZES.paddingSM,
  },
  timelineText: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
  },
  remarkCard: {
    backgroundColor: COLORS.surface,
    padding: SIZES.paddingMD,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.paddingSM,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  remarkHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.paddingSM,
  },
  remarkAuthor: {
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.primary,
  },
  remarkDate: {
    fontSize: SIZES.sm,
    color: COLORS.textMuted,
  },
  remarkText: {
    fontSize: SIZES.md,
    color: COLORS.text,
    lineHeight: 20,
  },
  remarkInput: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SIZES.paddingMD,
    fontSize: SIZES.base,
    color: COLORS.text,
    height: 100,
    textAlignVertical: 'top',
  },
  remarkButton: {
    marginTop: SIZES.padding,
    alignSelf: 'flex-end',
  },
  actions: {
    flexDirection: 'row',
    gap: SIZES.padding,
    marginTop: SIZES.paddingXL,
  },
  actionButton: {
    flex: 1,
  },
});

export default IssueDetailScreen;

