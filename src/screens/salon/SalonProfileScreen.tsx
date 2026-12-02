import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Switch,
  Pressable,
  ScrollView,
} from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { navigateToRoot } from '@/navigation/navigateToRoot';
import * as Notifications from 'expo-notifications';
import {
  Bell,
  LogOut,
  BarChart3,
  Building2,
  Hash,
  Eye,
  EyeOff,
  ChevronRight,
  Scissors,
  TrendingUp,
  Camera,
  ImagePlus,
  Tag,
} from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { Card } from '@/components/Card';
import { Logo } from '@/components/Logo';
import { Avatar } from '@/components/Avatar';
import { LanguagePicker } from '@/components/LanguagePicker';
import { LegalLinks } from '@/components/LegalLinks';
import { humanizeError } from '@/lib/humanizeError';
import { confirmDestructive } from '@/lib/confirm';
import { SalonPlanCard } from '@/components/SalonPlanCard';
import { OpeningHoursEditor } from '@/components/OpeningHoursEditor';
import { SubscriptionPriceEditor } from '@/components/SubscriptionPriceEditor';
import { SalonContactEmailEditor } from '@/components/SalonContactEmailEditor';
import { SalonLocationEditor } from '@/components/SalonLocationEditor';
import { RewardThresholdEditor } from '@/components/RewardThresholdEditor';
import { LockedFeatureCard } from '@/components/LockedFeatureCard';
import { useSalonPlan } from '@/hooks/useSalonPlan';
import { useT } from '@/i18n';
import { useApp } from '@/contexts/AppContext';
import { getSalon, setSalonLogo, subscribeSalon } from '@/services/salons';
import { pickPhotoSquare } from '@/services/photos';
import { registerSalonKioskPushToken } from '@/services/push';
import { subscribeSalonStats } from '@/services/stats';
import { signOut } from '@/services/auth';
import { storage } from '@/services/storage';
import { colors, radius, spacing, typography } from '@/theme';
import { Salon, SalonStats } from '@/types';

export function SalonProfileScreen() {
  const nav = useNavigation();
  const { salonId, clearMode } = useApp();
  const { t } = useT();
  const { limits } = useSalonPlan(salonId);
  const [salon, setSalon] = useState<Salon | null>(null);
  const [stats, setStats] = useState<SalonStats | null>(null);
  const [pushEnabled, setPushEnabled] = useState(true);
  // Code d'activation masqué par défaut — toute personne de passage près de
  // la tablette kiosque pouvait sinon le lire et s'en servir pour piloter
  // un salon ailleurs (combiné à signInAsSalonKiosk anonyme).
  const [codeVisible, setCodeVisible] = useState(false);

  useEffect(() => {
    if (!salonId) return;
    // Souscription temps réel : reflète immédiatement les modifs d'horaires,
    // logo, plan, etc.
    const unsubSalon = subscribeSalon(salonId, setSalon);
    registerSalonKioskPushToken(salonId);
    const unsubStats = subscribeSalonStats(salonId, setStats);
    (async () => {
      const settings = await Notifications.getPermissionsAsync();
      setPushEnabled(settings.granted);
    })();
    return () => {
      unsubSalon();
      unsubStats();
    };
  }, [salonId]);

  const handleTogglePush = async (enabled: boolean) => {
    if (enabled) {
      const settings = await Notifications.getPermissionsAsync();
      if (!settings.granted) {
        const req = await Notifications.requestPermissionsAsync();
        if (!req.granted) {
          Alert.alert(
            t('client.profile.permissionDeniedTitle'),
            t('client.profile.permissionDeniedText'),
          );
          setPushEnabled(false);
          return;
        }
      }
      setPushEnabled(true);
    } else {
      Alert.alert(
        t('salon.profile.disablePushTitle'),
        t('salon.profile.disablePushText'),
      );
      setPushEnabled(false);
    }
  };

  const handlePickLogo = async () => {
    if (!salonId) return;
    try {
      const photo = await pickPhotoSquare();
      if (photo) {
        await setSalonLogo(salonId, photo);
        const refreshed = await getSalon(salonId);
        setSalon(refreshed);
      }
    } catch (e: any) {
      Alert.alert(t('common.error'), humanizeError(e, t));
    }
  };

  const handleExit = async () => {
    const ok = await confirmDestructive({
      title: t('salon.scanner.exitTitle'),
      message: t('salon.scanner.exitText'),
      confirmLabel: t('salon.scanner.exit'),
      cancelLabel: t('common.cancel'),
      destructive: true,
    });
    if (!ok) return;
    await signOut();
    await storage.resetAll();
    await clearMode();
    navigateToRoot(nav);
  };

  return (
    <Screen padded scroll>
      <View style={styles.brandHeader}>
        <Pressable onPress={handlePickLogo} style={styles.logoPressable}>
          {salon?.logo ? (
            <Avatar name={salon?.name} photo={salon.logo} size={64} />
          ) : (
            <View style={styles.logoFallback}>
              <Logo size={48} />
            </View>
          )}
          <View style={styles.logoBadge}>
            {salon?.logo ? (
              <Camera color={colors.black} size={12} strokeWidth={2.4} />
            ) : (
              <ImagePlus color={colors.black} size={12} strokeWidth={2.4} />
            )}
          </View>
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.brandTitle}>{salon?.name || t('salon.profile.fallbackName')}</Text>
          <Text style={styles.brandSubtitle}>
            {salon?.logo ? t('salon.profile.editLogoChange') : t('salon.profile.editLogoAdd')}
          </Text>
        </View>
      </View>

      <Card style={styles.salonCard} elevated>
        <View style={styles.fieldRow}>
          <Building2 color={colors.textMuted} size={18} strokeWidth={2} />
          <View style={{ flex: 1 }}>
            <Text style={styles.fieldLabel}>{t('salon.profile.salon')}</Text>
            <Text style={styles.fieldValue}>{salon?.name || '—'}</Text>
            {salon?.city && (
              <Text style={styles.fieldHint}>{salon.city}</Text>
            )}
          </View>
        </View>

        <View style={styles.fieldRow}>
          <Hash color={colors.textMuted} size={18} strokeWidth={2} />
          <View style={{ flex: 1 }}>
            <Text style={styles.fieldLabel}>{t('salon.profile.activationCode')}</Text>
            <Text style={styles.fieldValue}>
              {salon?.activationCode
                ? codeVisible
                  ? salon.activationCode
                  : '•'.repeat(Math.max(4, salon.activationCode.length))
                : '—'}
            </Text>
          </View>
          {salon?.activationCode ? (
            <Pressable
              onPress={() => setCodeVisible((v) => !v)}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel={
                codeVisible
                  ? t('salon.profile.hideCode')
                  : t('salon.profile.showCode')
              }
            >
              {codeVisible ? (
                <EyeOff color={colors.textMuted} size={18} strokeWidth={2} />
              ) : (
                <Eye color={colors.textMuted} size={18} strokeWidth={2} />
              )}
            </Pressable>
          ) : null}
        </View>
      </Card>

      {salonId ? <SalonLocationEditor salonId={salonId} salon={salon} /> : null}
      {salonId ? <SalonContactEmailEditor salonId={salonId} /> : null}

      <Pressable
        onPress={() => nav.navigate('Offers' as never)}
        style={styles.linkRow}
      >
        <Tag color={colors.primary} size={20} strokeWidth={2} />
        <Text style={styles.linkText}>{t('salon.profile.offers')}</Text>
        <ChevronRight color={colors.textMuted} size={18} strokeWidth={2} />
      </Pressable>

      <Text style={styles.sectionTitle}>{t('plan.profile.title')}</Text>
      <SalonPlanCard salonId={salonId} />

      <Text style={styles.sectionTitle}>{t('hours.sectionTitle')}</Text>
      {salonId ? (
        limits.openingHours ? (
          <OpeningHoursEditor
            salonId={salonId}
            openingHours={salon?.openingHours}
            closures={salon?.closures}
          />
        ) : (
          <LockedFeatureCard
            requiredPlan="standard"
            body={t('hours.lockedBody')}
          />
        )
      ) : null}

      <Text style={styles.sectionTitle}>{t('subscription.sectionTitle')}</Text>
      {salonId ? (
        limits.subscriptions ? (
          <SubscriptionPriceEditor
            salonId={salonId}
            currentPrice={salon?.subscriptionPrice}
            currency={salon?.currency}
          />
        ) : (
          <LockedFeatureCard
            requiredPlan="pro"
            body={t('subscription.lockedBody')}
          />
        )
      ) : null}

      <Text style={styles.sectionTitle}>{t('reward.threshold.sectionTitle')}</Text>
      {salonId ? (
        <RewardThresholdEditor
          salonId={salonId}
          currentThreshold={salon?.rewardThreshold ?? 4}
          effectiveThreshold={salon?.effectiveRewardThreshold}
          overriddenByOwner={!!salon?.loyaltySharedWithOwner}
        />
      ) : null}

      <Text style={styles.sectionTitle}>{t('salon.profile.overview')}</Text>
      {stats ? (
        <Card>
          <View style={styles.miniStatsRow}>
            <MiniStat label={t('salon.profile.today')} value={stats.cutsToday} />
            <MiniStat label={t('salon.profile.thisWeek')} value={stats.cutsWeek} />
            <MiniStat label={t('salon.profile.thisMonth')} value={stats.cutsMonth} />
          </View>
        </Card>
      ) : (
        <Card>
          <Text style={{ color: colors.textMuted }}>{t('common.loading')}</Text>
        </Card>
      )}

      <Pressable
        onPress={() => nav.navigate('FullStats' as never)}
        style={styles.linkRow}
      >
        <BarChart3 color={colors.primary} size={20} strokeWidth={2} />
        <Text style={styles.linkText}>{t('salon.profile.viewAllStats')}</Text>
        <ChevronRight color={colors.textMuted} size={18} strokeWidth={2} />
      </Pressable>

      <Text style={styles.sectionTitle}>{t('salon.profile.team')}</Text>
      <Pressable
        onPress={() => nav.navigate('Barbers' as never)}
        style={styles.linkRow}
      >
        <Scissors color={colors.primary} size={20} strokeWidth={2} />
        <Text style={styles.linkText}>{t('salon.profile.myBarbers')}</Text>
        <ChevronRight color={colors.textMuted} size={18} strokeWidth={2} />
      </Pressable>
      <View style={{ height: spacing.sm }} />
      <Pressable
        onPress={() => nav.navigate('BarberStats' as never)}
        style={styles.linkRow}
      >
        <TrendingUp color={colors.primary} size={20} strokeWidth={2} />
        <Text style={styles.linkText}>{t('salon.profile.barberStats')}</Text>
        <ChevronRight color={colors.textMuted} size={18} strokeWidth={2} />
      </Pressable>

      <Text style={styles.sectionTitle}>{t('salon.profile.notifications')}</Text>
      <Card>
        <View style={styles.settingRow}>
          <Bell color={colors.primary} size={20} strokeWidth={2} />
          <View style={{ flex: 1 }}>
            <Text style={styles.settingTitle}>{t('salon.profile.pushTitle')}</Text>
            <Text style={styles.settingHint}>{t('salon.profile.pushHint')}</Text>
          </View>
          <Switch
            value={pushEnabled}
            onValueChange={handleTogglePush}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.white}
          />
        </View>
      </Card>

      <Text style={styles.sectionTitle}>{t('salon.profile.language')}</Text>
      <LanguagePicker />

      <Text style={styles.sectionTitle}>{t('legal.section')}</Text>
      <Card>
        <LegalLinks variant="list" />
      </Card>

      <Pressable onPress={handleExit} style={styles.exitBtn}>
        <LogOut color={colors.danger} size={18} strokeWidth={2.2} />
        <Text style={styles.exitText}>{t('salon.profile.exit')}</Text>
      </Pressable>
    </Screen>
  );
}

function MiniStat({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.miniStat}>
      <Text style={styles.miniStatValue}>{value}</Text>
      <Text style={styles.miniStatLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  brandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  logoPressable: {
    position: 'relative',
  },
  logoFallback: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.bg,
  },
  brandTitle: {
    ...typography.h2,
    color: colors.text,
  },
  brandSubtitle: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginTop: 2,
  },
  salonCard: {
    gap: spacing.md,
  },
  fieldRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  fieldLabel: {
    ...typography.caption,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  fieldValue: {
    ...typography.bodyBold,
    color: colors.text,
    marginTop: 2,
  },
  fieldHint: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  sectionTitle: {
    ...typography.caption,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1.4,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  miniStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  miniStat: {
    alignItems: 'center',
  },
  miniStatValue: {
    ...typography.h1,
    color: colors.primary,
  },
  miniStatLabel: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: spacing.sm,
  },
  linkText: {
    ...typography.bodyBold,
    color: colors.text,
    flex: 1,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  settingTitle: {
    ...typography.bodyBold,
    color: colors.text,
  },
  settingHint: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  exitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.danger,
  },
  exitText: {
    ...typography.button,
    color: colors.danger,
  },
});
