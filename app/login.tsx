import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/contexts/auth-context';
import { Theme } from '@/constants/theme';

const T = Theme;

export default function LoginScreen() {
  const [email, setEmail] = useState('manager@factory.com');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const isWeb = Platform.OS === 'web';
  const cardMaxWidth = 420;

  const handleSignIn = async () => {
    if (!email.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer votre email');
      return;
    }
    setLoading(true);
    try {
      const success = await login(email.trim(), password || 'any');
      if (success) {
        const isAdmin = email.toLowerCase().trim() === 'admin@factory.com';
        router.replace(isAdmin ? '/(dashboard)/(admin-tabs)' : '/(dashboard)/(tabs)');
      } else {
        Alert.alert('Échec de connexion', 'Email ou mot de passe incorrect');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <ScrollView
          contentContainerStyle={[styles.scrollContent, isWeb && { minHeight: '100vh' }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={[styles.inner, isWeb && { maxWidth: cardMaxWidth, alignSelf: 'center', width: '100%' }]}>
            <View style={styles.header}>
              <View style={styles.logoBadge}>
                <Text style={styles.logoIcon}>⚙</Text>
              </View>
              <Text style={styles.title}>Smart Factory Platform</Text>
              <Text style={styles.subtitle}>Inspection PCB & Gestion de Production</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.welcome}>Bienvenue</Text>
              <Text style={styles.instruction}>
                Connectez-vous pour accéder à votre tableau de bord.
              </Text>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Adresse email</Text>
                <View style={styles.inputWrapper}>
                  <Text style={styles.inputIcon}>✉</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="ex: admin@factory.com"
                    placeholderTextColor="#64748B"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Mot de passe</Text>
                <View style={styles.inputWrapper}>
                  <Text style={styles.inputIcon}>🔒</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="••••••••"
                    placeholderTextColor="#64748B"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                  />
                </View>
              </View>

              <View style={styles.options}>
                <TouchableOpacity
                  style={styles.checkbox}
                  onPress={() => setRememberMe(!rememberMe)}
                  activeOpacity={0.7}>
                  <View style={[styles.checkboxBox, rememberMe && styles.checkboxChecked]}>
                    {rememberMe && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                  <Text style={styles.checkboxLabel}>Se souvenir de moi</Text>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.7}>
                  <Text style={styles.forgotLink}>Mot de passe oublié ?</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={handleSignIn}
                disabled={loading}
                activeOpacity={0.85}>
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Se connecter</Text>
                )}
              </TouchableOpacity>

              <View style={styles.demoCard}>
                <Text style={styles.demoTitle}>Identifiants de démonstration</Text>
                <View style={styles.demoRow}>
                  <Text style={styles.demoItem}>Super Admin : </Text>
                  <Text style={styles.demoValue}>admin@factory.com</Text>
                </View>
                <View style={styles.demoRow}>
                  <Text style={styles.demoItem}>Responsable : </Text>
                  <Text style={styles.demoValue}>manager@factory.com</Text>
                </View>
                <Text style={styles.demoPassword}>Mot de passe : any</Text>
              </View>
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Propulsé par la technologie d'inspection PCB avancée
              </Text>
              <Text style={styles.footerIcon}>⚙</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: T.colors.background,
    minHeight: '100%',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 48,
    paddingBottom: 48,
  },
  inner: {
    paddingHorizontal: 8,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoBadge: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  logoIcon: {
    fontSize: 28,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#F8FAFC',
    textAlign: 'center',
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    letterSpacing: 0.2,
  },
  card: {
    backgroundColor: '#1A2332',
    borderRadius: 20,
    padding: 28,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: 'rgba(51, 65, 85, 0.6)',
    ...Platform.select({
      web: {
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)',
      } as any,
      default: {},
    }),
  },
  welcome: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F1F5F9',
    marginBottom: 4,
  },
  instruction: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 28,
    lineHeight: 22,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    color: '#CBD5E1',
    marginBottom: 10,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 16,
    minHeight: 52,
  },
  inputIcon: {
    fontSize: 18,
    marginRight: 12,
    opacity: 0.8,
  },
  input: {
    flex: 1,
    color: '#F8FAFC',
    fontSize: 16,
    paddingVertical: 14,
  },
  options: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  checkbox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#475569',
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  checkmark: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  checkboxLabel: {
    color: '#94A3B8',
    fontSize: 14,
  },
  forgotLink: {
    color: '#60A5FA',
    fontSize: 14,
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 24,
  },
  buttonDisabled: {
    opacity: 0.75,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  demoCard: {
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    borderRadius: 12,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(51, 65, 85, 0.5)',
  },
  demoTitle: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  demoRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  demoItem: {
    color: '#94A3B8',
    fontSize: 13,
  },
  demoValue: {
    color: '#E2E8F0',
    fontSize: 13,
    fontWeight: '500',
  },
  demoPassword: {
    color: '#60A5FA',
    fontSize: 13,
    marginTop: 8,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  footerText: {
    color: '#64748B',
    fontSize: 12,
  },
  footerIcon: {
    fontSize: 14,
    opacity: 0.7,
  },
});
