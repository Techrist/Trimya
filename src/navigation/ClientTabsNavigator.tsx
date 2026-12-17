import React from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Home, CalendarDays, MessageCircle, User } from 'lucide-react-native';

import {
  ClientTabParamList,
  ReservationsStackParamList,
} from './types';
import { colors, radius, typography } from '@/theme';
import { useEffect, useState } from 'react';
import { useClientUnreadCount } from '@/hooks/useClientUnreadCount';
import { useForegroundMessageAlerts } from '@/hooks/useForegroundMessageAlerts';
import { storage } from '@/services/storage';
import { subscribeConversation } from '@/services/conversations';
import { Conversation } from '@/types';
import { useT } from '@/i18n';

import { ClientDashboardScreen } from '@/screens/client/ClientDashboardScreen';
import { ClientReservationsScreen } from '@/screens/client/ClientReservationsScreen';
import { ClientReservationFormScreen } from '@/screens/client/ClientReservationFormScreen';
import { ClientChatScreen } from '@/screens/client/ClientChatScreen';
import { ClientProfileScreen } from '@/screens/client/ClientProfileScreen';
import { ClientMigrationModal } from '@/components/ClientMigrationModal';
import { View } from 'react-native';

const Tab = createBottomTabNavigator<ClientTabParamList>();
const ReservationsStack = createNativeStackNavigator<ReservationsStackParamList>();

function ReservationsStackNavigator() {
  return (
    <ReservationsStack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.bg },
      }}
    >
      <ReservationsStack.Screen
        name="ReservationsList"
        component={ClientReservationsScreen}
      />
      <ReservationsStack.Screen
        name="ReservationForm"
        component={ClientReservationFormScreen}
      />
    </ReservationsStack.Navigator>
  );
}

export function ClientTabsNavigator() {
  const insets = useSafeAreaInsets();
  const unread = useClientUnreadCount();
  const { t } = useT();
  const [conversation, setConversation] = useState<Conversation | null>(null);

  useEffect(() => {
    let unsub: (() => void) | undefined;
    (async () => {
      const id = await storage.getCustomerId();
      if (!id) return;
      unsub = subscribeConversation(id, setConversation);
    })();
    return () => unsub?.();
  }, []);

  useForegroundMessageAlerts({
    conversation,
    myRole: 'customer',
    notificationTitle: t('chat.notif.fromSalon'),
  });

  return (
    // ⚠️ Web : `flex: 1` sur un wrapper au-dessus de Tab.Navigator collapse
    // à hauteur 0 avec react-native-web, parce que le parent (Stack screen
    // content) utilise déjà un conteneur flex sans height explicite. Résultat :
    // tout le contenu des tabs se retrouve dans un div h=0 avec overflow:hidden
    // → écran noir malgré le DOM correctement peuplé.
    // Fix : utiliser height:'100%' + width:'100%' pour forcer la taille absolue
    // au lieu de dépendre du flex de l'ancêtre.
    <View style={{ flex: 1, height: '100%', width: '100%' }}>
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: [
          styles.tabBar,
          { height: 68 + insets.bottom, paddingBottom: 10 + insets.bottom },
        ],
        // Libellé sous l'icône, même sur grand écran (sinon React Navigation
        // le place à côté de l'icône dès 768 px et la barre est écrasée).
        tabBarLabelPosition: 'below-icon',
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: styles.tabLabel,
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={ClientDashboardScreen}
        options={{
          title: t('client.tab.home'),
          tabBarIcon: ({ color, size }) => (
            <Home color={color} size={size ?? 22} strokeWidth={2} />
          ),
        }}
      />
      <Tab.Screen
        name="ReservationsTab"
        component={ReservationsStackNavigator}
        options={{
          title: t('client.tab.reservations'),
          tabBarIcon: ({ color, size }) => (
            <CalendarDays color={color} size={size ?? 22} strokeWidth={2} />
          ),
        }}
      />
      <Tab.Screen
        name="MessagesTab"
        component={ClientChatScreen}
        options={{
          title: t('client.tab.messages'),
          tabBarIcon: ({ color, size }) => (
            <MessageCircle color={color} size={size ?? 22} strokeWidth={2} />
          ),
          tabBarBadge: unread > 0 ? (unread > 99 ? '99+' : unread) : undefined,
          tabBarBadgeStyle: {
            backgroundColor: colors.primary,
            color: colors.black,
            fontWeight: '700',
            fontSize: 11,
          },
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ClientProfileScreen}
        options={{
          title: t('client.tab.profile'),
          tabBarIcon: ({ color, size }) => (
            <User color={color} size={size ?? 22} strokeWidth={2} />
          ),
        }}
      />
    </Tab.Navigator>
    <ClientMigrationModal />
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    // overflow:'hidden' garantit que la couleur de fond respecte les coins
    // arrondis sur Android (sinon la `backgroundColor` déborde en angle droit).
    overflow: 'hidden',
    height: 68,
    paddingBottom: 10,
    paddingTop: 8,
  },
  tabLabel: {
    ...typography.caption,
    fontWeight: '600',
  },
});
