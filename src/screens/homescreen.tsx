import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const HomeScreen = () => {
  const { userName } = useLocalSearchParams();
  const balance = '25,680.50';
  const displayName = userName ? String(userName) : 'Josi';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.topBar}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{displayName.slice(0, 2).toUpperCase()}</Text>
        </View>
        <View style={styles.topText}>
          <Text style={styles.title}>Hola {displayName}</Text>
          <Text style={styles.subtitle}>Qué bueno verte de nuevo 👋</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.accountCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.accountTitle}>Cuenta Principal</Text>
            <Text style={styles.accountNumber}>•••• 1234</Text>
          </View>

          <Text style={styles.balanceLabel}>Saldo disponible</Text>
          <Text style={styles.balanceAmount}>${balance}</Text>
          <Text style={styles.currentBalance}>Saldo actual $26,150.75</Text>

          <View style={styles.quickActions}> 
            <TouchableOpacity style={styles.actionPill}>
              <Image
                source={require('../images/depositar.png')}
                style={styles.actionIcon}
                resizeMode="contain"
              />
              <Text style={styles.actionPillText}>Depositar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionPill}>
              <Image
                source={require('../images/pasarela-de-pago.png')}
                style={styles.actionIcon}
                resizeMode="contain"
              />
              <Text style={styles.actionPillText}>Transferir</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionPill}>
              <Image
                source={require('../images/pago-en-linea.png')}
                style={styles.actionIcon}
                resizeMode="contain"
              />
              <Text style={styles.actionPillText}>Pagar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionPill}>
              <Image
                source={require('../images/boton-mas.png')}
                style={styles.actionIcon}
                resizeMode="contain"
              />
              <Text style={styles.actionPillText}>Más</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Accesos rápidos</Text>
        <View style={styles.gridRow}>
          <View style={styles.gridItem}>
            <Image
              source={require('../images/smartphone.png')}
              style={styles.gridImage}
              resizeMode="contain"
            />
            <Text style={styles.gridItemTitle}>Recargar celular</Text>
          </View>
          <View style={styles.gridItem}>
            <Image
              source={require('../images/pasarela-de-pago.png')}
              style={styles.gridImage}
              resizeMode="contain"
            />
            <Text style={styles.gridItemTitle}>Pagar servicios</Text>
          </View>
          <View style={styles.gridItem}>
            <Image
              source={require('../images/tarjeta-de-credito.png')}
              style={styles.gridImage}
              resizeMode="contain"
            />
            <Text style={styles.gridItemTitle}>Tarjetas</Text>
          </View>
          <View style={styles.gridItem}>
            <Image
              source={require('../images/inversion.png')}
              style={styles.gridImage}
              resizeMode="contain"
            />
            <Text style={styles.gridItemTitle}>Inversiones</Text>
          </View>
        </View>

        <View style={styles.accountsSection}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Mis cuentas</Text>
            <Text style={styles.seeAll}>Ver todas</Text>
          </View>

          <View style={styles.accountRow}>
            <Image
              source={require('../images/tarjeta-de-credito.png')}
              style={styles.accountIcon}
              resizeMode="contain"
            />
            <View style={styles.accountRowText}>
              <Text style={styles.accountRowTitle}>Cuenta de Ahorros</Text>
              <Text style={styles.accountRowSubtitle}>•••• 5678</Text>
            </View>
            <Text style={styles.accountRowValue}>$8,430.20</Text>
          </View>

          <View style={styles.accountRow}>
            <Image
              source={require('../images/pasarela-de-pago.png')}
              style={styles.accountIcon}
              resizeMode="contain"
            />
            <View style={styles.accountRowText}>
              <Text style={styles.accountRowTitle}>Cuenta Corriente</Text>
              <Text style={styles.accountRowSubtitle}>•••• 9012</Text>
            </View>
            <Text style={styles.accountRowValue}>$15,250.35</Text>
          </View>
        </View>

        <View style={styles.accountsSection}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Movimientos recientes</Text>
            <Text style={styles.seeAll}>Ver todas</Text>
          </View>

          <View style={styles.activityItem}>
            <Image
              source={require('../images/pago-en-linea.png')}
              style={styles.activityIcon}
              resizeMode="contain"
            />
            <View style={styles.activityText}>
              <Text style={styles.activityTitle}>Supermercado La 14</Text>
              <Text style={styles.activitySubtitle}>Compras</Text>
            </View>
            <Text style={styles.activityValue}>- $125.80</Text>
          </View>

          <View style={styles.activityItem}>
            <Image
              source={require('../images/pasarela-de-pago.png')}
              style={styles.activityIcon}
              resizeMode="contain"
            />
            <View style={styles.activityText}>
              <Text style={styles.activityTitle}>Transferencia a Juan Pérez</Text>
              <Text style={styles.activitySubtitle}>Transferencias</Text>
            </View>
            <Text style={styles.activityValue}>- $500.00</Text>
          </View>

          <View style={styles.activityItem}>
            <Image
              source={require('../images/depositar.png')}
              style={styles.activityIcon}
              resizeMode="contain"
            />
            <View style={styles.activityText}>
              <Text style={styles.activityTitle}>Salario</Text>
              <Text style={styles.activitySubtitle}>Ingreso</Text>
            </View>
            <Text style={[styles.activityValue, styles.activityValuePositive]}>+ $2,800.00</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFDB',
  },
  topBar: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: '#6367FF',
    borderBottomLeftRadius: 34,
    borderBottomRightRadius: 34,
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#8494FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },  topText: {
    flex: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    color: '#F0EDFF',
    fontSize: 14,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  accountCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 24,
    marginBottom: 24,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  accountTitle: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '700',
  },
  accountNumber: {
    color: '#8494FF',
    fontSize: 14,
  },
  balanceLabel: {
    color: '#8494FF',
    fontSize: 14,
    marginBottom: 6,
  },
  balanceAmount: {
    color: '#0F172A',
    fontSize: 38,
    fontWeight: '700',
    marginBottom: 6,
  },
  currentBalance: {
    color: '#8494FF',
    fontSize: 13,
    marginBottom: 18,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  actionPill: {
    flex: 1,
    minWidth: '22%',
    backgroundColor: '#F0EDFF',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  actionIcon: {
    width: 30,
    height: 30,
    marginBottom: 8,
  },
  actionPillText: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '600',
  },
  sectionTitle: {
    color: '#0F172A',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
  },
  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 24,
  },
  gridItem: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    minHeight: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridImage: {
    width: 40,
    height: 40,
    marginBottom: 12,
  },
  gridItemTitle: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  accountsSection: {
    marginBottom: 24,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  seeAll: {
    color: '#6367FF',
    fontSize: 13,
    fontWeight: '600',
  },
  accountRow: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  accountIcon: {
    width: 40,
    height: 40,
    marginRight: 14,
  },
  accountRowText: {
    flex: 1,
  },
  accountRowTitle: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
  },
  accountRowSubtitle: {
    color: '#8494FF',
    fontSize: 13,
    marginTop: 4,
  },
  accountRowValue: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
  },
  activityItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  activityIcon: {
    width: 44,
    height: 44,
    marginRight: 14,
  },
  activityText: {
    flex: 1,
  },
  activityTitle: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
  },
  activitySubtitle: {
    color: '#8494FF',
    fontSize: 13,
    marginTop: 2,
  },
  activityValue: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '700',
  },
  activityValuePositive: {
    color: '#86EFAC',
  },
});
