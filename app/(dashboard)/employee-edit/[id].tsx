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
import { useEmployees, EmployeeRole, EmployeeStatus, LIGNES } from '@/contexts/employees-context';

const T = Theme;

export default function EmployeeEditScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getEmployeeById, updateEmployee } = useEmployees();
  const employee = id ? getEmployeeById(id) : undefined;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<EmployeeRole>('technicien');
  const [ligne, setLigne] = useState<string>('');
  const [status, setStatus] = useState<EmployeeStatus>('actif');

  useEffect(() => {
    if (employee) {
      setName(employee.name);
      setEmail(employee.email);
      setRole(employee.role);
      setLigne(employee.ligne || '');
      setStatus(employee.status);
    }
  }, [employee]);

  const handleSave = () => {
    if (!id) {
      router.back();
      return;
    }
    if (!name.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer le nom de l\'employé.');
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
    updateEmployee(id, {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role,
      ligne: ligne || undefined,
      status,
    });
    router.back();
  };

  if (!employee && id) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>Employé introuvable</Text>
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
          <Text style={styles.cardTitle}>Modifier l'employé</Text>

          <View style={styles.field}>
            <Text style={styles.label}>Nom complet *</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Jean Dupont"
              placeholderTextColor={T.colors.textMuted}
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Adresse email *</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: jean.dupont@factory.com"
              placeholderTextColor={T.colors.textMuted}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Rôle</Text>
            <View style={styles.roleGroup}>
              {(['ingenieur', 'technicien'] as const).map((r) => (
                <TouchableOpacity
                  key={r}
                  style={[styles.roleBtn, role === r && styles.roleBtnActive]}
                  onPress={() => setRole(r)}
                  activeOpacity={0.85}>
                  <Text style={[styles.roleBtnText, role === r && styles.roleBtnTextActive]}>
                    {r === 'ingenieur' ? 'Ingénieur' : 'Technicien'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Ligne de production</Text>
            <View style={styles.pickerRow}>
              {LIGNES.map((l) => (
                <TouchableOpacity
                  key={l}
                  style={[styles.pickerBtn, ligne === l && styles.pickerBtnActive]}
                  onPress={() => setLigne(ligne === l ? '' : l)}
                  activeOpacity={0.85}>
                  <Text style={[styles.pickerBtnText, ligne === l && styles.pickerBtnTextActive]}>
                    {l}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.hint}>Optionnel</Text>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Statut</Text>
            <View style={styles.roleGroup}>
              {(['actif', 'inactif'] as const).map((s) => (
                <TouchableOpacity
                  key={s}
                  style={[styles.roleBtn, status === s && styles.roleBtnActive]}
                  onPress={() => setStatus(s)}
                  activeOpacity={0.85}>
                  <Text style={[styles.roleBtnText, status === s && styles.roleBtnTextActive]}>
                    {s === 'actif' ? 'Actif' : 'Inactif'}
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
  pickerRow: { flexDirection: 'row', gap: T.spacing.sm, flexWrap: 'wrap' },
  pickerBtn: {
    paddingVertical: T.spacing.md,
    paddingHorizontal: T.spacing.lg,
    borderRadius: T.radius.sm,
    backgroundColor: T.colors.background,
    borderWidth: 1,
    borderColor: T.colors.border,
  },
  pickerBtnActive: { backgroundColor: T.colors.primary, borderColor: T.colors.primary },
  pickerBtnText: { ...T.typography.bodySmall, color: T.colors.textSecondary },
  pickerBtnTextActive: { color: '#fff', fontWeight: '600' },
  hint: { ...T.typography.caption, color: T.colors.textMuted, marginTop: T.spacing.xs },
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
