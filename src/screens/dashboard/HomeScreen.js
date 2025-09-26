import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../theme/ThemeProvider';
import CustomHeader from '../../components/CustomHeader';
import CustomModal from '../../components/CustomModal';
import Graph from '../../assets/svgs/graph.svg';
import BalanceIcon from '../../assets/svgs/balance.svg';
import SpendingIcon from '../../assets/svgs/spending.svg';
import GoalsIcon from '../../assets/svgs/goals.svg';
import BankIcon from '../../assets/svgs/bank.svg';
import FoodIcon from '../../assets/svgs/food.svg';
import TransportIcon from '../../assets/svgs/transport.svg';
import HealthIcon from '../../assets/svgs/health.svg';
import ShoppingIcon from '../../assets/svgs/shopping.svg';
import EyeIcon from '../../assets/svgs/blueeye.svg';
import DeleteIcon from '../../assets/svgs/delete.svg';

const QuickCard = ({ icon: Icon, label, value, change }) => {
  const theme = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.card }]}>
      <View style={styles.iconRow}>
        <View style={[styles.iconWrapper, { backgroundColor: theme.primary }]}>
          <Icon width={wp('5%')} height={wp('5%')} fill={'#fff'} />
        </View>
        <Text
          style={[
            styles.changeText,
            { color: theme.primary, backgroundColor: '#ADADAD1A' },
          ]}
        >
          {change}
        </Text>
      </View>
      <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
      <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
    </View>
  );
};

const TransactionCard = ({
  icon: Icon,
  category,
  title,
  amount,
  onDelete = () => {},
}) => {
  const navigation = useNavigation();
  const theme = useTheme();
  return (
    <View style={[styles.transactionCard, { backgroundColor: theme.card }]}>
      <View style={styles.transLeft}>
        <View
          style={[styles.transIconWrapper, { backgroundColor: theme.primary }]}
        >
          <Icon width={wp('6%')} height={wp('6%')} fill={'#fff'} />
        </View>
        <View>
          <Text style={[styles.transCategory, { color: theme.text }]}>
            {category}
          </Text>
          <Text style={[styles.transTitle, { color: theme.placeholder }]}>
            {title}
          </Text>
        </View>
      </View>
      <View style={styles.transRight}>
        <Text style={[styles.transAmount, { color: theme.text }]}>
          RS {amount}
        </Text>
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => navigation.navigate('ExpenseDetail')}
          >
            <EyeIcon width={wp('5.5%')} height={wp('5.5%')} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} onPress={onDelete}>
            <DeleteIcon
              width={wp('5.5%')}
              height={wp('5.5%')}
              fill={'#EF4444'}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const HomeScreen = ({ navigation }) => {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState('Today');
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={{ paddingBottom: hp('4%') }}
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      overScrollMode="never"
      bounces={false}
    >
      <CustomHeader title="Home" onBackPress={() => navigation.goBack()} />
      <View style={styles.featureSection}>
        <View style={[styles.featureIcon, { backgroundColor: '#16A34A1A' }]}>
          <Graph width={wp('10%')} height={wp('10%')} fill={theme.primary} />
        </View>
        <Text style={[styles.featureTitle, { color: theme.text }]}>
          Explore Features
        </Text>
        <Text style={[styles.featureSubtitle, { color: theme.placeholder }]}>
          Manage your finances with powerful tools and insights
        </Text>
      </View>
      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        Quick Overview
      </Text>
      <View style={styles.overviewGrid}>
        <QuickCard
          icon={BalanceIcon}
          label="Total Balance"
          value="$12,547"
          change="+12.5%"
        />
        <QuickCard
          icon={SpendingIcon}
          label="Monthly Spending"
          value="$3,247"
          change="+12.5%"
        />
        <QuickCard
          icon={GoalsIcon}
          label="Active Goals"
          value="3"
          change="+12.5%"
        />
        <QuickCard
          icon={BankIcon}
          label="Bank Accounts"
          value="4"
          change="+12.5%"
        />
      </View>
      <View style={styles.tabRow}>
        {['Today', 'This Week', 'This Month'].map(tab => {
          const isActive = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tabButton,
                {
                  backgroundColor: isActive ? theme.primary : theme.tabbg,
                },
              ]}
            >
              <Text style={{ color: isActive ? '#fff' : theme.text }}>
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <View
        style={[
          styles.amountBox,
          { borderColor: theme.border, borderStyle: 'dashed' },
        ]}
      >
        <Text style={[styles.amountLabel, { color: theme.placeholder }]}>
          Amount
        </Text>
        {activeTab === 'Today' && (
          <Text style={[styles.amountValue, { color: theme.text }]}>
            RS 23,912
          </Text>
        )}
        {activeTab === 'This Week' && (
          <Text style={[styles.amountValue, { color: theme.text }]}>--</Text>
        )}
        {activeTab === 'This Month' && (
          <Text style={[styles.amountValue, { color: theme.text }]}>--</Text>
        )}
      </View>
      {activeTab === 'Today' && (
        <View style={{ marginTop: hp('2%') }}>
          <TransactionCard
            icon={FoodIcon}
            category="Food"
            title="Gourmet card payment"
            amount="1320"
            onDelete={() => setModalVisible(true)}
          />
          <TransactionCard
            icon={FoodIcon}
            category="Food"
            title="Medicine purchase at Shaheen Chemist"
            amount="7320"
            onDelete={() => setModalVisible(true)}
          />
          <TransactionCard
            icon={TransportIcon}
            category="Transportation"
            title="Fuel refill at Shell Super"
            amount="9320"
            onDelete={() => setModalVisible(true)}
          />
          <TransactionCard
            icon={HealthIcon}
            category="Healthcare"
            title="Medicine purchase at Shaheen Chemist"
            amount="920"
            onDelete={() => setModalVisible(true)}
          />
          <TransactionCard
            icon={ShoppingIcon}
            category="Shopping"
            title="Shopping for Khaddi"
            amount="1320"
            onDelete={() => setModalVisible(true)}
          />
        </View>
      )}
      {(activeTab === 'This Week' || activeTab === 'This Month') && (
        <View style={{ marginTop: hp('2%'), alignItems: 'center' }}>
          <Text style={{ color: theme.placeholder }}>No data available</Text>
        </View>
      )}
      <CustomModal
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onConfirm={() => {
          setModalVisible(false);
          console.log('Expense deleted ✅');
        }}
      />
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp('4%'),
  },
  featureSection: {
    alignItems: 'center',
    marginVertical: hp('3%'),
  },
  featureIcon: {
    width: wp('18%'),
    height: wp('18%'),
    borderRadius: wp('9%'),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp('1.5%'),
  },
  featureTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
  },
  featureSubtitle: {
    fontSize: wp('3.5%'),
    textAlign: 'center',
    marginTop: hp('0.5%'),
    maxWidth: wp('70%'),
  },
  sectionTitle: {
    fontSize: wp('4%'),
    fontWeight: '600',
    marginBottom: hp('1.5%'),
  },
  overviewGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: hp('2%'),
  },
  card: {
    width: '48%',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('1.5%'),
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp('1%'),
  },
  iconWrapper: {
    width: wp('8%'),
    height: wp('8%'),
    borderRadius: wp('4%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  changeText: {
    fontSize: wp('3%'),
    fontWeight: '600',
    padding: hp(0.4),
    borderRadius: wp(3),
  },
  label: {
    fontSize: wp('3.5%'),
    marginBottom: hp('0.5%'),
  },
  value: {
    fontSize: wp('4.2%'),
    fontWeight: '700',
  },
  tabRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: hp('2%'),
  },
  tabButton: {
    flex: 1,
    paddingVertical: hp('1.5%'),
    marginHorizontal: wp('1%'),
    borderRadius: wp('2.5%'),
    alignItems: 'center',
  },
  amountBox: {
    borderWidth: 1,
    borderRadius: wp('3%'),
    paddingVertical: hp('3%'),
    alignItems: 'center',
  },
  amountLabel: {
    fontSize: wp('3.5%'),
    marginBottom: hp('0.5%'),
  },
  amountValue: {
    fontSize: wp('4.2%'),
    fontWeight: '700',
  },
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: wp('4%'),
    borderRadius: wp('3%'),
    marginBottom: hp('1%'),
    alignItems: 'center',
  },
  transLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('3%'),
    flex: 1,
  },
  transRight: {
    width: wp('25%'),
    flexDirection: 'column',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: hp('1%'),
  },
  transIconWrapper: {
    width: wp('10%'),
    height: wp('10%'),
    borderRadius: wp('5%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  transTitle: {
    fontSize: wp('3.3%'),
    flexWrap: 'wrap',
    width: wp(45),
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('3%'),
  },
  actionBtn: {
    padding: wp('1%'),
    borderRadius: wp('2%'),
  },
  transAmount: {
    fontSize: wp('4%'),
    fontWeight: '700',
  },
  transTextWrapper: {
    maxWidth: wp('55%'),
  },
  transCategory: {
    fontSize: wp('3.8%'),
    fontWeight: '600',
  },
});
