import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  CheckBox,
  Alert,
} from 'react-native';

interface OnboardingFormData {
  user_name: string;
  trigger_person: string;
  pain_point: string;
  consent: boolean;
}

const UserOnboarding: React.FC = () => {
  const [formData, setFormData] = useState<OnboardingFormData>({
    user_name: '',
    trigger_person: '',
    pain_point: '',
    consent: false,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (field: keyof OnboardingFormData, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    if (!formData.user_name || !formData.trigger_person || !formData.pain_point) {
      Alert.alert('שגיאה', 'אנא מלא את כל השדות');
      return;
    }
    if (!formData.consent) {
      Alert.alert('שגיאה', 'עליך להסכים לתנאים');
      return;
    }
    console.log('Onboarding Data:', formData);
    setIsSubmitted(true);
    // TODO: Send data to backend
  };

  if (isSubmitted) {
    return (
      <View style={styles.containerSuccess}>
        <View style={styles.successCard}>
          <Text style={styles.successEmoji}>✓</Text>
          <Text style={styles.successTitle}>הגעת לכאן</Text>
          <Text style={styles.successText}>
            אנחנו רואים בך משהו שאנחנו יכולים לעזור לו. הזמן להשתנות התחיל עכשיו.
          </Text>
          <TouchableOpacity
            style={styles.buttonReset}
            onPress={() => setIsSubmitted(false)}
          >
            <Text style={styles.buttonText}>חזור לעריכה</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Header */}
      <View style={styles.headerContainer}>
        <Text style={styles.appTitle}>💪 FitProve</Text>
        <Text style={styles.subtitle}>הוכח שהם טעו</Text>
        <Text style={styles.description}>
          אנחנו משתמשים בכאב שלך כדי להנעות אותך
        </Text>
      </View>

      {/* Form Container */}
      <View style={styles.formContainer}>
        {/* First Name Field */}
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>שם פרטי</Text>
          <TextInput
            style={styles.input}
            placeholder="הכנס את שמך"
            placeholderTextColor="#9CA3AF"
            value={formData.user_name}
            onChangeText={(value) => handleChange('user_name', value)}
          />
        </View>

        {/* Trigger Person Field */}
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>שם של מישהו שאתה רוצה להוכיח להם שטעו</Text>
          <TextInput
            style={styles.input}
            placeholder="לדוגמה: אלכס או 'הבחור שעזב אותי'"
            placeholderTextColor="#9CA3AF"
            value={formData.trigger_person}
            onChangeText={(value) => handleChange('trigger_person', value)}
          />
        </View>

        {/* Pain Point Field */}
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>למה הם הלכו? מה אמרו?</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="הסיבה שהם עזבו... כתוב זאת כאן. זה בין לבינך ובינינו."
            placeholderTextColor="#9CA3AF"
            value={formData.pain_point}
            onChangeText={(value) => handleChange('pain_point', value)}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Consent Checkbox */}
        <View style={styles.consentContainer}>
          <View style={styles.checkboxWrapper}>
            <CheckBox
              value={formData.consent}
              onValueChange={(value) => handleChange('consent', value)}
              tintColors={{ true: '#DC2626', false: '#6B7280' }}
            />
          </View>
          <Text style={styles.consentText}>
            אני מסכים שהאפליקציה תשתמש במידע זה כדי לשלוח לי הודעות קשות אם אני דילג על אימון.
            אני מבין שזה עלול להיות קשה, אבל אני מוכן לקחת את זה.
          </Text>
        </View>

        {/* Warning Message */}
        <View style={styles.warningContainer}>
          <Text style={styles.warningText}>
            ⚠️ אזהרה: היישום הזה לא יהיה חביב. התוכניות שלך תהיינה בפניך כל יום.
          </Text>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={[
            styles.submitButton,
            !formData.consent && styles.submitButtonDisabled,
          ]}
          onPress={handleSave}
          disabled={!formData.consent}
        >
          <Text style={styles.submitButtonText}>
            {formData.consent ? 'אני מוכן - בואו נתחיל' : 'אשר את הסכמתך כדי להמשיך'}
          </Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          פרטיות שלך חשובה לנו. הנתונים יישמרו בטוח.
        </Text>
      </View>

      {/* Footer */}
      <Text style={styles.bottomText}>
        מעוניין? תן לך להיות הגרסה הטובה ביותר של עצמך.
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  headerContainer: {
    marginBottom: 32,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#EF4444',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  formContainer: {
    backgroundColor: '#1E293B',
    borderWidth: 2,
    borderColor: '#DC2626',
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
  },
  fieldContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'right',
  },
  input: {
    backgroundColor: '#334155',
    borderWidth: 2,
    borderColor: '#475569',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'right',
  },
  textArea: {
    height: 120,
    paddingTop: 12,
  },
  consentContainer: {
    flexDirection: 'row-reverse',
    backgroundColor: '#334155',
    borderLeftWidth: 4,
    borderLeftColor: '#DC2626',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  checkboxWrapper: {
    marginLeft: 16,
  },
  consentText: {
    flex: 1,
    fontSize: 14,
    color: '#D1D5DB',
    textAlign: 'right',
    lineHeight: 20,
  },
  warningContainer: {
    backgroundColor: 'rgba(127, 29, 29, 0.3)',
    borderWidth: 1,
    borderColor: '#DC2626',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  warningText: {
    fontSize: 14,
    color: '#F87171',
    fontWeight: '600',
    textAlign: 'right',
  },
  submitButton: {
    backgroundColor: '#DC2626',
    borderRadius: 8,
    paddingVertical: 16,
    marginBottom: 16,
  },
  submitButtonDisabled: {
    backgroundColor: '#4B5563',
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  bottomText: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: 16,
  },
  // Success Screen Styles
  containerSuccess: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  successCard: {
    backgroundColor: '#1E293B',
    borderWidth: 2,
    borderColor: '#DC2626',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    maxWidth: '90%',
  },
  successEmoji: {
    fontSize: 60,
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#EF4444',
    marginBottom: 16,
    textAlign: 'center',
  },
  successText: {
    fontSize: 16,
    color: '#D1D5DB',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  buttonReset: {
    backgroundColor: '#DC2626',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    width: '100%',
  },
});

export default UserOnboarding;
