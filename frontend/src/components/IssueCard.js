import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, getStatusColor, getCategoryColor, getCategoryIcon } from '../utils/theme';
import { getTimeAgo } from '../utils/constants';
import { API_BASE_URL } from '../api/config';

const IssueCard = ({ issue, onPress }) => {
  const statusColor = getStatusColor(issue.status);
  const categoryColor = getCategoryColor(issue.category);
  const categoryIcon = getCategoryIcon(issue.category);

  const imageUrl = issue.image
    ? `${API_BASE_URL.replace('/api', '')}${issue.image}`
    : null;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {/* Header with category and status */}
      <View style={styles.header}>
        <View style={[styles.categoryBadge, { backgroundColor: `${categoryColor}20` }]}>
          <Ionicons name={categoryIcon} size={14} color={categoryColor} />
          <Text style={[styles.categoryText, { color: categoryColor }]}>
            {issue.category}
          </Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: `${statusColor}20` }]}>
          <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
          <Text style={[styles.statusText, { color: statusColor }]}>
            {issue.status}
          </Text>
        </View>
      </View>

      {/* Title and description */}
      <Text style={styles.title} numberOfLines={2}>
        {issue.title}
      </Text>
      <Text style={styles.description} numberOfLines={2}>
        {issue.description}
      </Text>

      {/* Image preview if exists */}
      {imageUrl && (
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
      )}

      {/* Footer with location and time */}
      <View style={styles.footer}>
        {issue.location && (
          <View style={styles.footerItem}>
            <Ionicons name="location" size={14} color={COLORS.textMuted} />
            <Text style={styles.footerText} numberOfLines={1}>
              {issue.location}
            </Text>
          </View>
        )}
        <View style={styles.footerItem}>
          <Ionicons name="time" size={14} color={COLORS.textMuted} />
          <Text style={styles.footerText}>
            {getTimeAgo(issue.createdAt)}
          </Text>
        </View>
      </View>

      {/* Priority indicator */}
      {issue.priority && issue.priority !== 'Medium' && (
        <View style={styles.priorityIndicator}>
          <Ionicons
            name={issue.priority === 'Critical' || issue.priority === 'High' ? 'arrow-up' : 'arrow-down'}
            size={12}
            color={issue.priority === 'Critical' ? COLORS.error : issue.priority === 'High' ? COLORS.warning : COLORS.success}
          />
          <Text style={[
            styles.priorityText,
            { color: issue.priority === 'Critical' ? COLORS.error : issue.priority === 'High' ? COLORS.warning : COLORS.success }
          ]}>
            {issue.priority}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.backgroundCard,
    borderRadius: SIZES.radiusMD,
    padding: SIZES.paddingMD,
    marginBottom: SIZES.paddingMD,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.paddingSM,
    paddingVertical: SIZES.paddingXS,
    borderRadius: SIZES.radiusSM,
    gap: 4,
  },
  categoryText: {
    fontSize: SIZES.sm,
    fontWeight: '600',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.paddingSM,
    paddingVertical: SIZES.paddingXS,
    borderRadius: SIZES.radiusSM,
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: SIZES.sm,
    fontWeight: '600',
  },
  title: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.paddingSM,
  },
  description: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SIZES.padding,
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: SIZES.radiusSM,
    marginBottom: SIZES.padding,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  footerText: {
    fontSize: SIZES.sm,
    color: COLORS.textMuted,
  },
  priorityIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    top: SIZES.paddingMD,
    right: SIZES.paddingMD,
    gap: 2,
  },
  priorityText: {
    fontSize: SIZES.xs,
    fontWeight: '600',
  },
});

export default IssueCard;

