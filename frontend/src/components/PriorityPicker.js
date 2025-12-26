import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, getPriorityColor } from '../utils/theme';
import { PRIORITIES } from '../utils/constants';

const PriorityPicker = ({ selected, onSelect }) => {
  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'Low':
        return 'arrow-down';
      case 'Medium':
        return 'remove';
      case 'High':
        return 'arrow-up';
      case 'Critical':
        return 'alert';
      default:
        return 'remove';
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Priority</Text>
      <View style={styles.row}>
        {PRIORITIES.map((priority) => {
          const isSelected = selected === priority.value;
          const color = getPriorityColor(priority.value);

          return (
            <TouchableOpacity
              key={priority.value}
              style={[
                styles.option,
                isSelected && styles.selectedOption,
                isSelected && { borderColor: color, backgroundColor: `${color}15` },
              ]}
              onPress={() => onSelect(priority.value)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={getPriorityIcon(priority.value)}
                size={16}
                color={isSelected ? color : COLORS.textMuted}
              />
              <Text
                style={[
                  styles.optionText,
                  isSelected && { color: color, fontWeight: '600' },
                ]}
              >
                {priority.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SIZES.paddingMD,
  },
  label: {
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.paddingSM,
  },
  row: {
    flexDirection: 'row',
    gap: SIZES.paddingSM,
  },
  option: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusSM,
    paddingVertical: SIZES.padding,
    paddingHorizontal: SIZES.paddingSM,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    gap: 4,
  },
  selectedOption: {
    borderWidth: 1.5,
  },
  optionText: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
});

export default PriorityPicker;

