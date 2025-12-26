import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useIssues } from '../context/IssueContext';
import Input from '../components/Input';
import Button from '../components/Button';
import CategoryPicker from '../components/CategoryPicker';
import PriorityPicker from '../components/PriorityPicker';
import { COLORS, SIZES } from '../utils/theme';

const CreateIssueScreen = ({ navigation }) => {
  const { createIssue, loading } = useIssues();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    priority: 'Medium',
    image: null,
  });
  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const pickImage = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permissionResult.granted) {
        Alert.alert(
          'Permission Required',
          'Please grant camera roll access to attach photos.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        updateField('image', result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const takePhoto = async () => {
    try {
      const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

      if (!permissionResult.granted) {
        Alert.alert(
          'Permission Required',
          'Please grant camera access to take photos.'
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        updateField('image', result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to take photo');
    }
  };

  const showImageOptions = () => {
    Alert.alert('Add Photo', 'Choose an option', [
      { text: 'Take Photo', onPress: takePhoto },
      { text: 'Choose from Library', onPress: pickImage },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length > 1000) {
      newErrors.description = 'Description must be less than 1000 characters';
    }

    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    const result = await createIssue(formData);

    if (result.success) {
      Alert.alert('Success', 'Issue reported successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } else {
      Alert.alert('Error', result.message || 'Failed to create issue');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Report Issue</Text>
            <Text style={styles.subtitle}>
              Help us improve your campus experience
            </Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <Input
              label="Issue Title *"
              placeholder="Brief title describing the issue"
              value={formData.title}
              onChangeText={(v) => updateField('title', v)}
              error={errors.title}
            />

            <Input
              label="Description *"
              placeholder="Provide detailed information about the issue..."
              value={formData.description}
              onChangeText={(v) => updateField('description', v)}
              multiline
              numberOfLines={4}
              error={errors.description}
            />

            <CategoryPicker
              selected={formData.category}
              onSelect={(v) => updateField('category', v)}
              error={errors.category}
            />

            <Input
              label="Location"
              placeholder="Where is this issue? (e.g., Building A, Room 101)"
              value={formData.location}
              onChangeText={(v) => updateField('location', v)}
              icon="location"
            />

            <PriorityPicker
              selected={formData.priority}
              onSelect={(v) => updateField('priority', v)}
            />

            {/* Image Picker */}
            <View style={styles.imageSection}>
              <Text style={styles.label}>Attach Photo</Text>
              {formData.image ? (
                <View style={styles.imagePreviewContainer}>
                  <Image
                    source={{ uri: formData.image }}
                    style={styles.imagePreview}
                  />
                  <TouchableOpacity
                    style={styles.removeImageButton}
                    onPress={() => updateField('image', null)}
                  >
                    <Ionicons name="close-circle" size={28} color={COLORS.error} />
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.imagePicker}
                  onPress={showImageOptions}
                >
                  <Ionicons name="camera" size={32} color={COLORS.textMuted} />
                  <Text style={styles.imagePickerText}>Add Photo (Optional)</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Submit Button */}
          <View style={styles.footer}>
            <Button
              title="Submit Issue"
              onPress={handleSubmit}
              loading={loading}
              icon={<Ionicons name="send" size={18} color={COLORS.white} />}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SIZES.paddingMD,
    paddingBottom: SIZES.paddingXL,
  },
  header: {
    paddingVertical: SIZES.paddingLG,
  },
  title: {
    fontSize: SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.paddingSM,
  },
  subtitle: {
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
  },
  form: {
    flex: 1,
  },
  label: {
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.paddingSM,
  },
  imageSection: {
    marginBottom: SIZES.paddingMD,
  },
  imagePicker: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    padding: SIZES.paddingXL,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePickerText: {
    fontSize: SIZES.md,
    color: COLORS.textMuted,
    marginTop: SIZES.paddingSM,
  },
  imagePreviewContainer: {
    position: 'relative',
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: SIZES.radius,
  },
  removeImageButton: {
    position: 'absolute',
    top: SIZES.paddingSM,
    right: SIZES.paddingSM,
    backgroundColor: COLORS.background,
    borderRadius: 14,
  },
  footer: {
    marginTop: SIZES.paddingLG,
  },
});

export default CreateIssueScreen;

