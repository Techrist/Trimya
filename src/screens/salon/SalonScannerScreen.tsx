import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert, Platform } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CameraView, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';
import * as Haptics from 'expo-haptics';
import { Footprints, MapPin } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '@/components/Screen';
import { Button } from '@/components/Button';
import { Logo } from '@/components/Logo';
import { useApp } from '@/contexts/AppContext';
import { useSalonQueueCount } from '@/hooks/useSalonQueueCount';
import { useSalonPlan } from '@/hooks/useSalonPlan';
import { useT } from '@/i18n';
import { alertAndWait } from '@/lib/confirm';
import { parseQr, validateQrFreshness } from '@/lib/qr';
import { colors, radius, spacing, typography } from '@/theme';
import { ScannerStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<ScannerStackParamList, 'Scanner'>;

export function SalonScannerScreen() {
  const nav = useNavigation<Nav>();
  const { t } = useT();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const lastScanRef = useRef<{ id: string; at: number } | null>(null);
  const { salonId } = useApp();
  const { limits, salon } = useSalonPlan(salonId);
  const queueCount = useSalonQueueCount(limits.queueSignal ? salonId : null);

  useFocusEffect(
    React.useCallback(() => {
      setScanned(false);
      return () => {};
    }, []),
  );

  useEffect(() => {
    if (permission && !permission.granted && permission.canAskAgain) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const handleBarcode = async (result: BarcodeScanningResult) => {
    if (scanned) return;
    const parsed = parseQr(result.data);
    // Note : on utilise alertAndWait (cross-platform) au lieu de
    // Alert.alert(..., [{onPress}]) parce que sur web react-native-web
    // perd le onPress → le scanner restait bloqué sur scanned=true après
    // un QR invalide, impossible de re-scanner sans reload.
    if (parsed.kind === 'unknown') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setScanned(true);
      await alertAndWait({
        title: t('salon.scanner.invalidQr'),
        message: t('salon.scanner.invalidQrHint'),
      });
      setScanned(false);
      return;
    }
    const freshness = validateQrFreshness(parsed);
    if (freshness === 'qr_expired') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setScanned(true);
      await alertAndWait({
        title: t('salon.scanner.expiredTitle'),
        message: t('salon.scanner.expiredText'),
      });
      setScanned(false);
      return;
    }
    if (freshness === 'qr_from_future') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setScanned(true);
      await alertAndWait({
        title: t('salon.scanner.invalidQr'),
        message: t('salon.scanner.invalidQrHint'),
      });
      setScanned(false);
      return;
    }

    const customerId = parsed.data.id;
    const now = Date.now();
    if (
      lastScanRef.current &&
      lastScanRef.current.id === customerId &&
      now - lastScanRef.current.at < 2000
    ) {
      return;
    }
    lastScanRef.current = { id: customerId, at: now };
    setScanned(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    nav.navigate('AddCut', { customerId });
  };

  if (!permission) {
    return (
      <Screen centered>
        <Text style={{ color: colors.textMuted }}>{t('salon.scanner.cameraPrep')}</Text>
      </Screen>
    );
  }

  if (!permission.granted) {
    return (
      <Screen padded centered>
        <Logo size={64} />
        <Text style={styles.title}>{t('salon.scanner.cameraNeeded.title')}</Text>
        <Text style={styles.subtitle}>{t('salon.scanner.cameraNeeded.text')}</Text>
        <Button label={t('salon.scanner.cameraNeeded.cta')} onPress={requestPermission} />
      </Screen>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={scanned ? undefined : handleBarcode}
      />

      <View style={styles.overlay} pointerEvents="box-none">
        {salon && !salon.location ? (
          <Pressable
            onPress={() => (nav.getParent() as any)?.navigate('ProfileTab')}
            style={styles.locationBanner}
            accessibilityRole="button"
          >
            <MapPin color={colors.black} size={18} strokeWidth={2.4} />
            <Text style={styles.locationBannerText}>{t('salon.location.banner')}</Text>
          </Pressable>
        ) : null}
        <View style={styles.topBar}>
          <Logo size={56} />
          {limits.queueSignal ? (
          <Pressable
            onPress={() => nav.navigate('Queue')}
            hitSlop={12}
            style={styles.queueBtn}
          >
            <LinearGradient
              colors={[colors.gradientStart, colors.gradientEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
            <View
              style={styles.queueBtnContent}
              pointerEvents="none"
              collapsable={false}
            >
              <Footprints color={colors.black} size={18} strokeWidth={2.4} />
              <Text
                style={styles.queueBtnLabel}
                allowFontScaling={false}
                numberOfLines={1}
              >
                {t('queue.salon.button')}
              </Text>
              {queueCount > 0 ? (
                <View style={styles.queueBadge}>
                  <Text style={styles.queueBadgeText}>
                    {queueCount > 99 ? '99+' : queueCount}
                  </Text>
                </View>
              ) : null}
            </View>
          </Pressable>
          ) : null}
        </View>

        <View style={styles.middle} pointerEvents="none">
          <Text style={styles.headline}>{t('salon.scanner.headline')}</Text>
          <View style={styles.frame}>
            <View style={[styles.corner, styles.cornerTL]} />
            <View style={[styles.corner, styles.cornerTR]} />
            <View style={[styles.corner, styles.cornerBL]} />
            <View style={[styles.corner, styles.cornerBR]} />
          </View>
          <Text style={styles.hint}>{t('salon.scanner.hint')}</Text>
        </View>

        <View style={styles.bottom} />
      </View>
    </View>
  );
}

const FRAME = 260;

const styles = StyleSheet.create({
  // Posé en absolu sous la barre du haut : l'overlay répartit ses enfants
  // avec space-between, un enfant de plus déplacerait la barre au milieu.
  locationBanner: {
    position: 'absolute',
    top: 120,
    left: spacing.lg,
    right: spacing.lg,
    zIndex: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
  locationBannerText: { flex: 1, ...typography.caption, color: colors.black, fontWeight: '700' },
  container: { flex: 1, backgroundColor: colors.black },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl,
  },
  queueBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    overflow: 'hidden',
    // Fallback orange si la LinearGradient ne se monte pas
    backgroundColor: colors.primary,
  },
  queueBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    // Force le contenu sur sa propre couche au-dessus du gradient sur Android
    ...(Platform.OS === 'android' ? { elevation: 2 } : null),
  },
  queueBtnLabel: {
    ...typography.caption,
    fontWeight: '800',
    color: colors.black,
    letterSpacing: 0.3,
    includeFontPadding: false,
  },
  queueBadge: {
    minWidth: 20,
    height: 20,
    paddingHorizontal: 6,
    borderRadius: 10,
    backgroundColor: 'rgba(0,0,0,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 2,
  },
  queueBadgeText: {
    ...typography.caption,
    fontWeight: '800',
    color: colors.white,
    fontSize: 11,
  },
  middle: {
    alignItems: 'center',
  },
  headline: {
    ...typography.h2,
    color: colors.white,
    marginBottom: spacing.lg,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowRadius: 8,
  },
  frame: {
    width: FRAME,
    height: FRAME,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderColor: colors.primary,
  },
  cornerTL: { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4, borderTopLeftRadius: 12 },
  cornerTR: { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4, borderTopRightRadius: 12 },
  cornerBL: { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4, borderBottomLeftRadius: 12 },
  cornerBR: { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4, borderBottomRightRadius: 12 },
  hint: {
    ...typography.body,
    color: colors.white,
    marginTop: spacing.lg,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowRadius: 6,
  },
  bottom: {
    alignItems: 'center',
    paddingBottom: spacing.xl,
  },
  bottomText: {
    ...typography.caption,
    color: colors.white,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    overflow: 'hidden',
    textTransform: 'uppercase',
    letterSpacing: 1.4,
  },
  title: {
    ...typography.h1,
    color: colors.text,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
});
