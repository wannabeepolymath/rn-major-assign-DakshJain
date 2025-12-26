import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, getCategoryColor } from '../utils/theme';
import { CATEGORIES } from '../utils/constants';

const CategoryPicker = ({ selected, onSelect, error }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Category *</Text>
      <View style={styles.grid}>
        {CATEGORIES.map((category) => {
          const isSelected = selected === category.value;
          const color = getCategoryColor(category.value);
          
          return (
            <TouchableOpacity
              key={category.value}
              style={[
                styles.option,
                isSelected && styles.selectedOption,
                isSelected && { borderColor: color, backgroundColor: `${color}15` },
              ]}
              onPress={() => onSelect(category.value)}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.iconContainer,
                  isSelected && { backgroundColor: `${color}30` },
                ]}
              >
                <Ionicons
                  name={category.icon}
                  size={24}
                  color={isSelected ? color : COLORS.textMuted}
                />
              </View>
              <Text
                style={[
                  styles.optionText,
                  isSelected && { color: color, fontWeight: '600' },
                ]}
              >
                {category.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.paddingSM,
  },
  option: {
    width: '48%',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: SIZES.paddingMD,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  selectedOption: {
    borderWidth: 2,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.paddingSM,
  },
  optionText: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
  },
  errorText: {
    fontSize: SIZES.sm,
    color: COLORS.error,
    marginTop: SIZES.paddingSM,
  },
});

export default CategoryPicker;

