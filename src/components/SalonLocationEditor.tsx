import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Switch,
  Alert,
  Platform,
} from 'react-native';
import { MapPin } from 'lucide-react-native';
import { Card } from './Card';
import { Button } from './Button';
import {
  ADMIN_API_URL,
  GeoPlace,
  geocodeAddress,
  saveSalonLocation,
} from '@/services/salonLocation';
import { humanizeError } from '@/lib/humanizeError';
import { getCurrentLocale } from '@/i18n';
import { useT } from '@/i18n';
import { colors, radius, spacing, typography } from '@/theme';
import { Salon } from '@/types';

interface Props {
  salonId: string;
  salon: Salon | null;
}

/**
 * Position du salon pour la carte publique : on cherche l'adresse, on choisit
 * un résultat, puis (sur le web) on affine l'épingle en vue satellite. La
 * carte est celle du site (page intégrée dans un cadre) ; sur mobile natif on
 * se contente du résultat de la recherche d'adresse.
 */
export function SalonLocationEditor({ salonId, salon }: Props) {
  const { t } = useT();
  const loc = salon?.location;
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeoPlace[]>([]);
  const [picked, setPicked] = useState<GeoPlace | null>(null);
  const [searching, setSearching] = useState(false);
  const [saving, setSaving] = useState(false);
  const [listing, setListing] = useState(salon?.publicListing !== false);

  useEffect(() => {
    setListing(salon?.publicListing !== false);
  }, [salon?.publicListing]);

  // Réception de la position déplacée dans la carte intégrée (web).
  useEffect(() => {
    if (Platform.OS !== 'web' || !picked) return;
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== ADMIN_API_URL) return;
      const d = e.data as { type?: string; lat?: number; lng?: number };
      if (d?.type !== 'trimya:location') return;
      if (typeof d.lat !== 'number' || typeof d.lng !== 'number') return;
      setPicked((p) => (p ? { ...p, lat: d.lat as number, lng: d.lng as number } : p));
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [picked?.label]);

  const search = async () => {
    if (query.trim().length < 3) return;
    setSearching(true);
    const lang = getCurrentLocale() === 'en' ? 'en' : 'fr';
    const found = await geocodeAddress(query.trim(), lang);
    setSearching(false);
    if (found === null) {
      Alert.alert(t('common.error'), t('salon.location.unavailable'));
      return;
    }
    setResults(found);
    setPicked(null);
    if (found.length === 0) {
      Alert.alert(t('common.error'), t('salon.location.noResult'));
    }
  };

  const save = async () => {
    if (!picked) return;
    setSaving(true);
    try {
      await saveSalonLocation({
        salonId,
        lat: picked.lat,
        lng: picked.lng,
        address: picked.label,
        city: picked.city,
        postalCode: picked.postalCode,
        country: picked.country,
        publicListing: listing,
      });
      setPicked(null);
      setResults([]);
      setQuery('');
      Alert.alert(t('salon.location.title'), t('salon.location.saved'));
    } catch (e: any) {
      Alert.alert(t('common.error'), humanizeError(e, t));
    } finally {
      setSaving(false);
    }
  };

  const toggleListing = async (value: boolean) => {
    setListing(value);
    if (!loc) return;
    try {
      await saveSalonLocation({
        salonId,
        lat: loc.lat,
        lng: loc.lng,
        address: loc.address,
        city: loc.city,
        postalCode: loc.postalCode,
        country: loc.country,
        publicListing: value,
      });
    } catch (e: any) {
      setListing(!value);
      Alert.alert(t('common.error'), humanizeError(e, t));
    }
  };

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <MapPin color={colors.primary} size={20} strokeWidth={2.2} />
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{t('salon.location.title')}</Text>
          <Text style={styles.hint}>{t('salon.location.hint')}</Text>
        </View>
      </View>

      <View>
        <Text style={styles.label}>{t('salon.location.current')}</Text>
        <Text style={styles.value}>
          {loc ? loc.address : t('salon.location.none')}
        </Text>
      </View>

      {loc ? (
        <View style={styles.switchRow}>
          <Text style={[styles.value, { flex: 1 }]}>{t('salon.location.listing')}</Text>
          <Switch value={listing} onValueChange={toggleListing} />
        </View>
      ) : null}

      <View style={styles.row}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={search}
          returnKeyType="search"
          placeholder={t('salon.location.placeholder')}
          placeholderTextColor={colors.textDim}
          style={styles.input}
        />
        <Button
          label={t('salon.location.search')}
          onPress={search}
          loading={searching}
          variant="secondary"
          fullWidth={false}
        />
      </View>

      {!picked
        ? results.map((r, i) => (
            <Pressable
              key={`${r.lat},${r.lng},${i}`}
              onPress={() => setPicked(r)}
              style={styles.result}
            >
              <Text style={styles.value}>{r.label}</Text>
            </Pressable>
          ))
        : null}

      {picked ? (
        <View style={{ gap: spacing.sm }}>
          <Text style={styles.value}>{picked.label}</Text>
          {Platform.OS === 'web' ? (
            <>
              <Text style={styles.hint}>{t('salon.location.refine')}</Text>
              {React.createElement('iframe', {
                key: picked.label,
                src: `${ADMIN_API_URL}/pick-location?lat=${picked.lat}&lng=${picked.lng}`,
                title: t('salon.location.title'),
                style: {
                  width: '100%',
                  height: 320,
                  border: 0,
                  borderRadius: radius.md,
                },
              })}
            </>
          ) : null}
          <Button
            label={t('salon.location.save')}
            onPress={save}
            loading={saving}
          />
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.md },
  header: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  title: { ...typography.h3, color: colors.text },
  hint: { ...typography.caption, color: colors.textMuted, marginTop: spacing.xs },
  label: { ...typography.caption, color: colors.textMuted },
  value: { ...typography.body, color: colors.text },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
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
  result: {
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
