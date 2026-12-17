import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Alert } from 'react-native';
import { Mail } from 'lucide-react-native';
import { Card } from './Card';
import { Button } from './Button';
import { saveSalonContactEmail } from '@/services/salonLocation';
import { humanizeError } from '@/lib/humanizeError';
import { useT } from '@/i18n';
import { colors, radius, spacing, typography } from '@/theme';

/**
 * E-mail de contact du salon : sert aux rappels (configuration, facturation).
 * Il est stocké côté serveur dans les données privées du salon, jamais
 * visible des clients.
 */
export function SalonContactEmailEditor({ salonId }: { salonId: string }) {
  const { t } = useT();
  const [email, setEmail] = useState('');
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      await saveSalonContactEmail(salonId, email.trim());
      Alert.alert(t('salon.contact.title'), t('salon.contact.saved'));
    } catch (e: any) {
      Alert.alert(
        t('common.error'),
        e?.message === 'invalid_email' ? t('salon.contact.invalid') : humanizeError(e, t),
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Mail color={colors.primary} size={20} strokeWidth={2.2} />
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{t('salon.contact.title')}</Text>
          <Text style={styles.hint}>{t('salon.contact.hint')}</Text>
        </View>
      </View>
      <View style={styles.row}>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="salon@exemple.com"
          placeholderTextColor={colors.textDim}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          style={styles.input}
        />
        <Button label={t('common.save')} onPress={save} loading={saving} variant="secondary" fullWidth={false} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.md },
  header: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  title: { ...typography.h3, color: colors.text },
  hint: { ...typography.caption, color: colors.textMuted, marginTop: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  input: {
    flex: 1,
    height: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.text,
    paddingHorizontal: spacing.md,
  },
});
