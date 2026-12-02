import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Switch, Alert } from 'react-native';
import { Tag } from 'lucide-react-native';
import { doc, onSnapshot } from 'firebase/firestore';
import { Card } from './Card';
import { auth, db } from '@/services/firebase';
import { ADMIN_API_URL } from '@/services/salonLocation';
import { humanizeError } from '@/lib/humanizeError';
import { useT } from '@/i18n';
import { colors, spacing, typography } from '@/theme';

/**
 * Préférences d'offres des salons.
 *  - notification : acceptée par défaut (en plus de l'autorisation du téléphone) ;
 *  - e-mail : refusé par défaut, il faut l'accepter explicitement.
 * Enregistré côté serveur : un salon ne peut pas modifier ce consentement.
 */
export function MarketingPreferences({ customerId }: { customerId: string }) {
  const { t } = useT();
  const [emailOptIn, setEmailOptIn] = useState(false);
  const [pushOptOut, setPushOptOut] = useState(false);

  useEffect(() => {
    return onSnapshot(
      doc(db, 'customers', customerId, 'private', 'marketing'),
      (snap) => {
        const d = snap.data() ?? {};
        setEmailOptIn(d.emailOptIn === true);
        setPushOptOut(d.pushOptOut === true);
      },
      () => undefined,
    );
  }, [customerId]);

  const save = async (patch: { emailOptIn?: boolean; pushOptOut?: boolean }) => {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('not_authenticated');
      const res = await fetch(`${ADMIN_API_URL}/api/customers/marketing`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${await user.getIdToken()}`,
        },
        body: JSON.stringify(patch),
      });
      if (!res.ok) throw new Error(`http_${res.status}`);
    } catch (e: any) {
      Alert.alert(t('common.error'), humanizeError(e, t));
    }
  };

  const track = { false: colors.border, true: colors.primary };

  return (
    <Card>
      <View style={styles.header}>
        <Tag color={colors.primary} size={20} strokeWidth={2} />
        <Text style={styles.title}>{t('client.marketing.title')}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>{t('client.marketing.push')}</Text>
        <Switch
          value={!pushOptOut}
          onValueChange={(v) => {
            setPushOptOut(!v);
            save({ pushOptOut: !v });
          }}
          trackColor={track}
          thumbColor={colors.white}
        />
      </View>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>{t('client.marketing.email')}</Text>
          <Text style={styles.hint}>{t('client.marketing.emailHint')}</Text>
        </View>
        <Switch
          value={emailOptIn}
          onValueChange={(v) => {
            setEmailOptIn(v);
            save({ emailOptIn: v });
          }}
          trackColor={track}
          thumbColor={colors.white}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  title: { ...typography.h3, color: colors.text },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm },
  label: { ...typography.body, color: colors.text, flex: 1 },
  hint: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
});
