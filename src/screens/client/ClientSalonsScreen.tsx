import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CalendarDays, ChevronLeft, Gift, MapPin, Store } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { Card } from '@/components/Card';
import { storage } from '@/services/storage';
import { subscribeCustomerCards } from '@/services/loyaltyCards';
import { useSalonPlan } from '@/hooks/useSalonPlan';
import { discountLabel, formatDate, liveOffers, weekdaysText } from '@/lib/offers';
import { useT, getCurrentLocale, localeToBcp47 } from '@/i18n';
import { colors, spacing, typography, radius } from '@/theme';
import { LoyaltyCard } from '@/types';
import { RootStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'ClientSalons'>;

/**
 * « Mes salons » : tous les salons où le client s'est fait coiffer, avec SA
 * progression dans chacun. Les points d'un salon ne sont jamais effacés quand
 * on va dans un autre : chaque scan incrémente la carte du salon qui scanne.
 */
export function ClientSalonsScreen() {
  const nav = useNavigation<Nav>();
  const { t } = useT();
  const [cards, setCards] = useState<LoyaltyCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsub: (() => void) | undefined;
    let cancelled = false;
    (async () => {
      const id = await storage.getCustomerId();
      if (cancelled) return;
      if (!id) {
        setLoading(false);
        return;
      }
      unsub = subscribeCustomerCards(id, (list) => {
        setCards(list);
        setLoading(false);
      });
    })();
    return () => {
      cancelled = true;
      unsub?.();
    };
  }, []);

  return (
    <Screen padded={false}>
      <View style={styles.topBar}>
        <Pressable onPress={() => nav.goBack()} hitSlop={12} style={styles.backBtn}>
          <ChevronLeft color={colors.text} size={24} strokeWidth={2.2} />
        </Pressable>
        <Text style={styles.topTitle}>{t('client.salons.title')}</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.subtitleWrap}>
        <Text style={styles.subtitle}>{t('client.salons.subtitle')}</Text>
      </View>

      <Pressable
        onPress={() =>
          Linking.openURL(
            getCurrentLocale() === 'en'
              ? 'https://www.trimya.app/en/map'
              : 'https://www.trimya.app/carte',
          )
        }
        style={styles.nearby}
        accessibilityRole="link"
      >
        <MapPin color={colors.black} size={20} strokeWidth={2.2} />
        <View style={{ flex: 1 }}>
          <Text style={styles.nearbyTitle}>{t('client.salons.nearby')}</Text>
          <Text style={styles.nearbyHint}>{t('client.salons.nearbyHint')}</Text>
        </View>
      </Pressable>

      {loading ? (
        <View style={styles.empty}>
          <Text style={{ color: colors.textMuted }}>{t('common.loading')}</Text>
        </View>
      ) : cards.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>{t('client.salons.empty.title')}</Text>
          <Text style={styles.emptyText}>{t('client.salons.empty.text')}</Text>
        </View>
      ) : (
        <FlatList
          data={cards}
          keyExtractor={(c) => c.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <SalonCardRow
              card={item}
              t={t}
              onBook={() =>
                nav.navigate('ClientTabs', {
                  screen: 'ReservationsTab',
                  params: { screen: 'ReservationForm', params: { salonId: item.salonId } },
                } as never)
              }
            />
          )}
          ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        />
      )}
    </Screen>
  );
}

function SalonCardRow({
  card,
  t,
  onBook,
}: {
  card: LoyaltyCard;
  t: (key: any, params?: Record<string, string | number>) => string;
  onBook: () => void;
}) {
  // La réservation en ligne dépend du plan du salon (Pro).
  const { limits, salon } = useSalonPlan(card.salonId);
  const offers = liveOffers(salon?.activeOffers);
  const threshold = card.threshold > 0 ? card.threshold : 4;
  const ready = card.currentCount >= threshold;
  const shown = Math.min(card.currentCount, threshold);
  const bcp47 = localeToBcp47(getCurrentLocale());
  const last = card.lastVisitAt
    ? new Date(card.lastVisitAt).toLocaleDateString(bcp47, {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '';

  return (
    <Card>
      <View style={styles.row}>
        <View style={styles.icon}>
          <Store color={colors.accent} size={20} strokeWidth={2.2} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.salonName} numberOfLines={1}>
            {card.salonName || t('client.salons.unknownSalon')}
          </Text>
          {last ? (
            <Text style={styles.meta}>{t('client.salons.lastVisit', { date: last })}</Text>
          ) : null}
        </View>
        <Text style={styles.count}>
          {shown}/{threshold}
        </Text>
      </View>

      <View style={styles.dots}>
        {Array.from({ length: threshold }).map((_, i) => (
          <View key={i} style={[styles.dot, i < shown && styles.dotOn]} />
        ))}
      </View>

      {ready ? (
        <View style={styles.reward}>
          <Gift color={colors.accent} size={16} strokeWidth={2.2} />
          <Text style={styles.rewardText}>{t('client.salons.rewardReady')}</Text>
        </View>
      ) : (
        <Text style={styles.meta}>
          {t('client.salons.remaining', { count: threshold - shown })}
        </Text>
      )}

      {offers.map((o) => (
        <View key={o.id} style={styles.offer}>
          <Text style={styles.offerTitle}>
            {discountLabel(o.type, o.value, salon?.currency)} · {o.title}
          </Text>
          <Text style={styles.meta}>
            {weekdaysText(o.weekdays, t('offers.allDays'))} ·{' '}
            {t('client.salons.offerUntil', { date: formatDate(o.endsAt) })}
          </Text>
          {o.description ? <Text style={styles.meta}>{o.description}</Text> : null}
        </View>
      ))}

      {limits.reservations ? (
        <Pressable onPress={onBook} style={styles.bookBtn} accessibilityRole="button">
          <CalendarDays color={colors.black} size={16} strokeWidth={2.2} />
          <Text style={styles.bookText}>{t('client.salons.book')}</Text>
        </Pressable>
      ) : null}
    </Card>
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
  subtitleWrap: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  subtitle: { ...typography.body, color: colors.textMuted },
  nearby: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
  nearbyTitle: { ...typography.h3, color: colors.black },
  nearbyHint: { ...typography.caption, color: colors.black, marginTop: 2 },
  list: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl + spacing.lg,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  emptyTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.sm },
  emptyText: { ...typography.body, color: colors.textMuted, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceElevated,
  },
  salonName: { ...typography.h3, color: colors.text },
  meta: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
  count: { ...typography.h3, color: colors.accent },
  dots: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginVertical: spacing.sm },
  dot: {
    width: 22,
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
  },
  offer: {
    marginTop: spacing.sm,
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceElevated,
  },
  offerTitle: { ...typography.caption, color: colors.accent, fontWeight: '700' },
  bookBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    marginTop: spacing.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
  bookText: { ...typography.caption, color: colors.black, fontWeight: '700' },
  dotOn: { backgroundColor: colors.accent },
  reward: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  rewardText: { ...typography.caption, color: colors.accent, fontWeight: '700' },
});
