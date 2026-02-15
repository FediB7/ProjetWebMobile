import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Theme } from '@/constants/theme';
import {
  useResponsables,
  ResponsableStatus,
} from '@/contexts/responsables-context';

const T = Theme;

export default function ResponsableEditScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getResponsableById, updateResponsable } = useResponsables();
  const responsable = id ? getResponsableById(id) : undefined;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [usine, setUsine] = useState('');
  const [status, setStatus] = useState<ResponsableStatus>('actif');

  useEffect(() => {
    if (responsable) {
      setName(responsable.name);
      setEmail(responsable.email);
      setUsine(responsable.usine);
      setStatus(responsable.status);
    }
  }, [responsable]);

  const handleSave = () => {
    if (!id) {
      router.back();
      return;
    }
    if (!name.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer le nom.');
      return;
    }
    if (!email.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer l\'email.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      Alert.alert('Erreur', 'Veuillez entrer un email valide.');
      return;
    }
    if (!usine.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer le nom de l\'usine.');
      return;
    }
    updateResponsable(id, {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      usine: usine.trim(),
      status,
    });
    router.back();
  };

  if (!responsable && id) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>Responsable introuvable</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>Retour</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Modifier le responsable</Text>

          <View style={styles.field}>
            <Text style={styles.label}>Nom complet *</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Pierre Martin"
              placeholderTextColor={T.colors.textMuted}
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Adresse email *</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: pierre.martin@usine.fr"
              placeholderTextColor={T.colors.textMuted}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Usine *</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Usine Lyon"
              placeholderTextColor={T.colors.textMuted}
              value={usine}
              onChangeText={setUsine}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Statut</Text>
            <View style={styles.roleGroup}>
              {(['actif', 'bloque', 'inactif'] as const).map((s) => (
                <TouchableOpacity
                  key={s}
                  style={[styles.roleBtn, status === s && styles.roleBtnActive]}
                  onPress={() => setStatus(s)}
                  activeOpacity={0.85}>
                  <Text style={[styles.roleBtnText, status === s && styles.roleBtnTextActive]}>
                    {s === 'actif' ? 'Actif' : s === 'bloque' ? 'Bloqué' : 'Inactif'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => router.back()} activeOpacity={0.85}>
              <Text style={styles.cancelBtnText}>Annuler</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.85}>
              <Text style={styles.saveBtnText}>Enregistrer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: T.colors.background },
  content: { padding: T.spacing.xxl, paddingBottom: T.spacing.xxxl },
  centered: { justifyContent: 'center', alignItems: 'center', padding: T.spacing.xxl },
  errorText: { ...T.typography.body, color: T.colors.textSecondary, marginBottom: T.spacing.lg },
  backBtn: {
    paddingVertical: T.spacing.md,
    paddingHorizontal: T.spacing.xl,
    backgroundColor: T.colors.primary,
    borderRadius: T.radius.md,
  },
  backBtnText: { color: '#fff', fontWeight: '600' },
  card: {
    backgroundColor: T.colors.surface,
    borderRadius: T.radius.lg,
    padding: T.spacing.xxl,
    borderWidth: 1,
    borderColor: T.colors.border,
  },
  cardTitle: {
    ...T.typography.subtitle,
    color: T.colors.text,
    marginBottom: T.spacing.xxl,
  },
  field: { marginBottom: T.spacing.xl },
  label: {
    ...T.typography.label,
    color: T.colors.textSecondary,
    marginBottom: T.spacing.sm,
  },
  input: {
    backgroundColor: T.colors.background,
    borderRadius: T.radius.md,
    padding: T.spacing.lg,
    color: T.colors.text,
    fontSize: 16,
    borderWidth: 1,
    borderColor: T.colors.border,
  },
  roleGroup: { flexDirection: 'row', gap: T.spacing.sm },
  roleBtn: {
    flex: 1,
    paddingVertical: T.spacing.lg,
    borderRadius: T.radius.md,
    backgroundColor: T.colors.background,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: T.colors.border,
  },
  roleBtnActive: { backgroundColor: T.colors.primary, borderColor: T.colors.primary },
  roleBtnText: { ...T.typography.bodySmall, color: T.colors.textSecondary },
  roleBtnTextActive: { color: '#fff', fontWeight: '600' },
  actions: {
    flexDirection: 'row',
    gap: T.spacing.lg,
    marginTop: T.spacing.xxl,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: T.spacing.lg,
    borderRadius: T.radius.md,
    backgroundColor: T.colors.surfaceElevated,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: T.colors.border,
  },
  cancelBtnText: { ...T.typography.body, color: T.colors.textSecondary, fontWeight: '600' },
  saveBtn: {
    flex: 1,
    paddingVertical: T.spacing.lg,
    borderRadius: T.radius.md,
    backgroundColor: T.colors.primary,
    alignItems: 'center',
  },
  saveBtnText: { ...T.typography.body, color: '#fff', fontWeight: '600' },
});
