import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Switch,
  Alert,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft, Plus, Tag } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { LockedFeatureCard } from '@/components/LockedFeatureCard';
import { useApp } from '@/contexts/AppContext';
import { useSalonPlan } from '@/hooks/useSalonPlan';
import { useT } from '@/i18n';
import { humanizeError } from '@/lib/humanizeError';
import { discountLabel, formatDate, weekdayShort, weekdaysText } from '@/lib/offers';
import {
  OfferDraft,
  endOffer,
  publishOffer,
  removeOffer,
  saveOffer,
  subscribeSalonOffers,
} from '@/services/offers';
import { colors, radius, spacing, typography } from '@/theme';
import { OfferType, SalonOffer } from '@/types';

const DAY_MS = 24 * 60 * 60 * 1000;
const DURATIONS = [7, 14, 30, 90];
const TYPES: OfferType[] = ['percent', 'amount', 'fixed'];

export function SalonOffersScreen() {
  const nav = useNavigation();
  const { t } = useT();
  const { salonId } = useApp();
  const { plan, salon } = useSalonPlan(salonId);
  const [offers, setOffers] = useState<SalonOffer[]>([]);
  const [editing, setEditing] = useState<SalonOffer | 'new' | null>(null);

  const canCreate = plan === 'standard' || plan === 'pro';
  const canNotify = plan === 'pro';

  useEffect(() => {
    if (!salonId || !canCreate) return;
    return subscribeSalonOffers(salonId, setOffers);
  }, [salonId, canCreate]);

  const statusOf = (o: SalonOffer): 'draft' | 'live' | 'scheduled' | 'expired' | 'ended' => {
    const now = Date.now();
    if (o.status === 'draft') return 'draft';
    if (o.status === 'ended') return 'ended';
    if (o.endsAt <= now) return 'expired';
    if (o.startsAt > now) return 'scheduled';
    return 'live';
  };

  const runAction = async (fn: () => Promise<unknown>, okMsg?: string) => {
    try {
      await fn();
      if (okMsg) Alert.alert(t('offers.title'), okMsg);
    } catch (e: any) {
      Alert.alert(t('common.error'), humanizeError(e, t));
    }
  };

  return (
    <Screen padded={false}>
      <View style={styles.topBar}>
        <Pressable
          onPress={() => (editing ? setEditing(null) : nav.goBack())}
          hitSlop={12}
          style={styles.backBtn}
        >
          <ChevronLeft color={colors.text} size={24} strokeWidth={2.2} />
        </Pressable>
        <Text style={styles.topTitle}>{t('offers.title')}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {!canCreate ? (
          <LockedFeatureCard requiredPlan="standard" body={t('offers.locked')} />
        ) : editing && salonId ? (
          <OfferForm
            salonId={salonId}
            initial={editing === 'new' ? null : editing}
            canNotify={canNotify}
            currency={salon?.currency}
            onDone={() => setEditing(null)}
          />
        ) : (
          <>
            <Text style={styles.intro}>{t('offers.intro')}</Text>
            <Button
              label={t('offers.new')}
              onPress={() => setEditing('new')}
              icon={<Plus color={colors.black} size={18} strokeWidth={2.4} />}
            />
            {offers.length === 0 ? (
              <Text style={styles.empty}>{t('offers.empty')}</Text>
            ) : (
              offers.map((o) => {
                const st = statusOf(o);
                return (
                  <Card key={o.id} style={styles.offerCard}>
                    <View style={styles.offerHead}>
                      <Tag color={colors.primary} size={18} strokeWidth={2.2} />
                      <Text style={styles.offerTitle} numberOfLines={2}>
                        {o.title}
                      </Text>
                      <Text style={styles.badge}>{t(`offers.status.${st}` as any)}</Text>
                    </View>
                    <Text style={styles.offerValue}>
                      {discountLabel(o.type, o.value, salon?.currency)} ·{' '}
                      {weekdaysText(o.weekdays, t('offers.allDays'))}
                    </Text>
                    <Text style={styles.meta}>
                      {formatDate(o.startsAt)} → {formatDate(o.endsAt)}
                    </Text>
                    <View style={styles.actions}>
                      {st === 'draft' || st === 'live' || st === 'scheduled' ? (
                        <Pressable onPress={() => setEditing(o)}>
                          <Text style={styles.link}>{t('offers.edit')}</Text>
                        </Pressable>
                      ) : null}
                      {st === 'draft' ? (
                        <Pressable
                          onPress={() =>
                            runAction(() => publishOffer(salonId!, o.id, false), t('offers.published'))
                          }
                        >
                          <Text style={styles.link}>{t('offers.publish')}</Text>
                        </Pressable>
                      ) : null}
                      {st === 'live' || st === 'scheduled' ? (
                        <Pressable onPress={() => runAction(() => endOffer(salonId!, o.id))}>
                          <Text style={styles.link}>{t('offers.end')}</Text>
                        </Pressable>
                      ) : null}
                      <Pressable
                        onPress={() => runAction(() => removeOffer(salonId!, o.id))}
                      >
                        <Text style={[styles.link, { color: colors.danger }]}>
                          {t('offers.remove')}
                        </Text>
                      </Pressable>
                    </View>
                  </Card>
                );
              })
            )}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

function OfferForm({
  salonId,
  initial,
  canNotify,
  currency,
  onDone,
}: {
  salonId: string;
  initial: SalonOffer | null;
  canNotify: boolean;
  currency?: string;
  onDone: () => void;
}) {
  const { t } = useT();
  const [title, setTitle] = useState(initial?.title ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [type, setType] = useState<OfferType>(initial?.type ?? 'percent');
  const [value, setValue] = useState(initial ? String(initial.value) : '');
  const [days, setDays] = useState<number[]>(initial?.weekdays ?? []);
  const [duration, setDuration] = useState<number>(() => {
    if (!initial) return 30;
    const d = Math.round((initial.endsAt - initial.startsAt) / DAY_MS);
    return DURATIONS.includes(d) ? d : 30;
  });
  const [notify, setNotify] = useState(canNotify && !initial?.notifiedAt);
  const [busy, setBusy] = useState(false);

  const draft = (): OfferDraft | null => {
    const v = parseInt(value.replace(/\s/g, ''), 10);
    if (title.trim().length < 3) {
      Alert.alert(t('common.error'), t('offers.err.title'));
      return null;
    }
    if (!Number.isFinite(v) || v <= 0 || (type === 'percent' && v > 100)) {
      Alert.alert(t('common.error'), t('offers.err.value'));
      return null;
    }
    // Début : celui de l'offre existante, sinon maintenant.
    const startsAt = initial?.startsAt ?? Date.now();
    return {
      title: title.trim(),
      description: description.trim(),
      type,
      value: v,
      weekdays: days,
      startsAt,
      endsAt: Math.max(startsAt, Date.now()) + duration * DAY_MS,
    };
  };

  const submit = async (publish: boolean) => {
    const d = draft();
    if (!d) return;
    setBusy(true);
    try {
      const saved = await saveOffer(salonId, d, initial?.id);
      if (publish) {
        const res = await publishOffer(salonId, saved.offerId, notify);
        const n = res.notified;
        let msg = t('offers.published');
        if (n?.sent) {
          msg = t('offers.sent', { push: n.push ?? 0, email: n.email ?? 0 });
        } else if (n?.reason === 'daily_limit') {
          msg = `${t('offers.published')}\n${t('offers.notifyDaily')}`;
        } else if (n?.reason === 'already_notified') {
          msg = `${t('offers.published')}\n${t('offers.notifyAlready')}`;
        }
        Alert.alert(t('offers.title'), msg);
      }
      onDone();
    } catch (e: any) {
      Alert.alert(t('common.error'), humanizeError(e, t));
    } finally {
      setBusy(false);
    }
  };

  const preview = useMemo(
    () => `${discountLabel(type, parseInt(value, 10) || 0, currency)} · ${weekdaysText(days, t('offers.allDays'))}`,
    [type, value, days, currency, t],
  );

  const chip = (selected: boolean) => [styles.chip, selected && styles.chipOn];
  const chipText = (selected: boolean) => [styles.chipText, selected && styles.chipTextOn];

  return (
    <View style={{ gap: spacing.md }}>
      <Text style={styles.label}>{t('offers.form.title')}</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        maxLength={60}
        placeholder={t('offers.form.titlePlaceholder')}
        placeholderTextColor={colors.textDim}
        style={styles.input}
      />

      <Text style={styles.label}>{t('offers.form.type')}</Text>
      <View style={styles.chips}>
        {TYPES.map((tp) => (
          <Pressable key={tp} onPress={() => setType(tp)} style={chip(type === tp)}>
            <Text style={chipText(type === tp)}>{t(`offers.type.${tp}` as any)}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>
        {type === 'percent' ? t('offers.form.valuePercent') : t('offers.form.valueAmount')}
      </Text>
      <TextInput
        value={value}
        onChangeText={setValue}
        keyboardType="numeric"
        placeholder={type === 'percent' ? '50' : '1000'}
        placeholderTextColor={colors.textDim}
        style={styles.input}
      />

      <Text style={styles.label}>{t('offers.form.days')}</Text>
      <View style={styles.chips}>
        {[1, 2, 3, 4, 5, 6, 0].map((d) => {
          const on = days.includes(d);
          return (
            <Pressable
              key={d}
              onPress={() => setDays(on ? days.filter((x) => x !== d) : [...days, d])}
              style={chip(on)}
            >
              <Text style={chipText(on)}>{weekdayShort(d)}</Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={styles.hint}>{t('offers.form.daysHint')}</Text>

      <Text style={styles.label}>{t('offers.form.duration')}</Text>
      <View style={styles.chips}>
        {DURATIONS.map((d) => (
          <Pressable key={d} onPress={() => setDuration(d)} style={chip(duration === d)}>
            <Text style={chipText(duration === d)}>{t('offers.form.durationDays', { count: d })}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>{t('offers.form.description')}</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        maxLength={280}
        multiline
        placeholder={t('offers.form.descriptionPlaceholder')}
        placeholderTextColor={colors.textDim}
        style={[styles.input, { height: 90, textAlignVertical: 'top', paddingTop: spacing.sm }]}
      />

      <Card>
        <Text style={styles.label}>{t('offers.form.preview')}</Text>
        <Text style={styles.offerTitle}>{title.trim() || '…'}</Text>
        <Text style={styles.offerValue}>{preview}</Text>
      </Card>

      <View style={styles.notifyRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>{t('offers.form.notify')}</Text>
          <Text style={styles.hint}>
            {canNotify ? t('offers.form.notifyHint') : t('offers.form.notifyLocked')}
          </Text>
        </View>
        <Switch value={notify} onValueChange={setNotify} disabled={!canNotify} />
      </View>

      <Button label={t('offers.form.publish')} onPress={() => submit(true)} loading={busy} />
      <Button
        label={t('offers.form.saveDraft')}
        onPress={() => submit(false)}
        variant="secondary"
        disabled={busy}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  topTitle: { flex: 1, ...typography.h3, color: colors.text, textAlign: 'center' },
  content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxl },
  intro: { ...typography.body, color: colors.textMuted },
  empty: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginTop: spacing.lg },
  offerCard: { gap: spacing.xs },
  offerHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  offerTitle: { flex: 1, ...typography.h3, color: colors.text },
  offerValue: { ...typography.body, color: colors.accent, fontWeight: '700' },
  badge: { ...typography.caption, color: colors.textMuted },
  meta: { ...typography.caption, color: colors.textMuted },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.lg, marginTop: spacing.sm },
  link: { ...typography.caption, color: colors.primary, fontWeight: '700' },
  label: { ...typography.caption, color: colors.textMuted, fontWeight: '700' },
  hint: { ...typography.caption, color: colors.textDim },
  input: {
    height: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.text,
    paddingHorizontal: spacing.md,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { ...typography.caption, color: colors.text },
  chipTextOn: { color: colors.black, fontWeight: '700' },
  notifyRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
});
