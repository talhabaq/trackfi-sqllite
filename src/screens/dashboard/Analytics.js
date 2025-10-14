import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';
import { useRoute, useNavigation } from '@react-navigation/native';
import CustomHeader from '../../components/CustomHeader';
import CustomButton from '../../components/CustomButton';
import ArrowUp from '../../assets/svgs/arrow-up.svg';
import ArrowDown from '../../assets/svgs/arrow-down.svg';
import ArrowRight from '../../assets/svgs/arrow-right.svg';
import DonutRing from './DonutRing';

const screenWidth = Dimensions.get('window').width;

// Dummy Data
const sampleData = {
  today: [
    { month: 'Jan', income: 2000, expenses: 1200, savings: 800 },
    { month: 'Feb', income: 2500, expenses: 1600, savings: 900 },
    { month: 'Mar', income: 3000, expenses: 2000, savings: 1000 },
  ],
  weekly: [
    { week: 'W1', income: 7000, expenses: 4000, savings: 3000 },
    { week: 'W2', income: 7500, expenses: 5000, savings: 2500 },
    { week: 'W3', income: 8200, expenses: 6000, savings: 2200 },
  ],
  monthly: [
    { month: 'Jan', income: 12000, expenses: 9000, savings: 3000 },
    { month: 'Feb', income: 15000, expenses: 10000, savings: 5000 },
    { month: 'Mar', income: 18000, expenses: 12000, savings: 6000 },
    { month: 'Apr', income: 20000, expenses: 15000, savings: 5000 },
  ],
};

// Category & Goals Data
const categories = [
  { color: '#EF4444', label: 'Food & Dining', amount: 847, percent: '26%' },
  { color: '#3B82F6', label: 'Transportation', amount: 523, percent: '17%' },
  { color: '#A855F7', label: 'Shopping', amount: 432, percent: '14%' },
  { color: '#22C55E', label: 'Entertainment', amount: 298, percent: '10%' },
  { color: '#F59E0B', label: 'Healthcare', amount: 287, percent: '9%' },
  { color: '#EC4899', label: 'Bills & Utilities', amount: 234, percent: '8%' },
  { color: '#9CA3AF', label: 'Others', amount: 421, percent: '14%' },
];

const merchants = [
  { color: '#F59E0B', label: 'Amazon', amount: 1200, percent: '45%' },
  { color: '#000000', label: 'Uber', amount: 450, percent: '20%' },
  { color: '#22C55E', label: 'Starbucks', amount: 320, percent: '15%' },
  { color: '#EF4444', label: 'Netflix', amount: 150, percent: '10%' },
  { color: '#9CA3AF', label: 'Others', amount: 200, percent: '10%' },
];

const goals = [
  { title: 'Health Care', current: 8500, total: 15000, percent: 57 },
  { title: 'Transportation', current: 3200, total: 8000, percent: 40 },
  { title: 'Food', current: 12000, total: 25000, percent: 48 },
];

const Analytics = () => {
  const colors = useTheme();
  const route = useRoute();
  const navigation = useNavigation();
  const { selectedFilter, selectedTitle } = route.params || {};

  const [filter, setFilter] = useState(selectedFilter || 'today');
  const [activeTab, setActiveTab] = useState('category');

  const data = sampleData[filter];

  const chartData = {
    labels:
      filter === 'weekly' ? data.map(i => i.week) : data.map(i => i.month),
    datasets: [
      { data: data.map(i => i.income), color: () => '#22C55E', strokeWidth: 2 },
      {
        data: data.map(i => i.expenses),
        color: () => '#EF4444',
        strokeWidth: 2,
      },
      {
        data: data.map(i => i.savings),
        color: () => '#F59E0B',
        strokeWidth: 2,
      },
    ],
    legend: ['Income', 'Expenses', 'Savings'],
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <CustomHeader
        title={`${
          selectedTitle || filter.charAt(0).toUpperCase() + filter.slice(1)
        }'s Analytics`}
        onBackPress={() => navigation.goBack()}
      />

      {/* Top Summary Cards */}
      <View style={styles.row}>
        {[
          {
            icon: <ArrowUp width={18} height={18} fill="#22C55E" />,
            label: 'Total Income',
            value: '$15,420',
            color: '#22C55E',
            change: '+12.5%',
          },
          {
            icon: <ArrowDown width={18} height={18} fill="#EF4444" />,
            label: 'Total Expenses',
            value: '$9,730',
            color: '#EF4444',
            change: '-8.2%',
          },
        ].map((item, index) => (
          <View
            key={index}
            style={[
              styles.summaryCard,
              {
                backgroundColor: colors.card,
                shadowColor: colors.isDark ? '#000' : '#000',
              },
            ]}
          >
            <View style={styles.iconRow}>
              {item.icon}
              <Text style={[styles.percent, { color: item.color }]}>
                {item.change}
              </Text>
            </View>
            <Text style={[styles.label, { color: colors.placeholder }]}>
              {item.label}
            </Text>
            <Text style={[styles.amount, { color: item.color }]}>
              {item.value}
            </Text>
          </View>
        ))}
      </View>

      {/* Spending Trends */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Spending Trends
      </Text>
      <LineChart
        data={chartData}
        width={screenWidth - wp('8%')}
        height={hp('30%')}
        chartConfig={{
          backgroundColor: colors.card,
          backgroundGradientFrom: colors.card,
          backgroundGradientTo: colors.card,
          decimalPlaces: 0,
          color: opacity =>
            colors.isDark
              ? `rgba(255,255,255,${opacity})`
              : `rgba(0,0,0,${opacity * 0.8})`,
          labelColor: () => (colors.isDark ? '#9CA3AF' : '#6B7280'),
          propsForDots: {
            r: '4',
            strokeWidth: '2',
            stroke: colors.isDark ? '#fff' : '#000',
          },
        }}
        bezier
        style={styles.chart}
      />

      {/* Category / Merchant Tabs */}
      <View style={styles.tabRow}>
        <CustomButton
          title="Category"
          onPress={() => setActiveTab('category')}
          style={{
            flex: 1,
            marginRight: 8,
            backgroundColor:
              activeTab === 'category' ? colors.primary : colors.card,
          }}
          textStyle={{
            color: activeTab === 'category' ? '#fff' : colors.text,
          }}
        />
        <CustomButton
          title="Merchant"
          onPress={() => setActiveTab('merchant')}
          style={{
            flex: 1,
            backgroundColor:
              activeTab === 'merchant' ? colors.primary : colors.card,
          }}
          textStyle={{
            color: activeTab === 'merchant' ? '#fff' : colors.text,
          }}
        />
      </View>

      {/* Dynamic Content */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        {activeTab === 'category' ? 'Category Breakdown' : 'Merchant Breakdown'}
      </Text>
      <DonutRing
        data={activeTab === 'category' ? categories : merchants}
        totalLabel="Total"
      />

      {(activeTab === 'category' ? categories : merchants).map((item, idx) => (
        <View key={idx} style={styles.categoryRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={[styles.dot, { backgroundColor: item.color }]} />
            <Text style={[styles.categoryLabel, { color: colors.text }]}>
              {item.label}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={[styles.amountGreen]}>${item.amount}</Text>
            <Text style={[styles.percentGrey, { color: colors.placeholder }]}>
              {item.percent}
            </Text>
          </View>
        </View>
      ))}

      {/* Financial Goals */}
      <View style={styles.goalsHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Financial Goals
        </Text>
        <TouchableOpacity
          style={{ flexDirection: 'row', alignItems: 'center' }}
          onPress={() => navigation.navigate('GoalsScreen')}
        >
          <Text style={[styles.viewMore, { color: colors.primary }]}>
            View More
          </Text>
          <ArrowRight
            width={16}
            height={16}
            fill={colors.primary}
            style={{ marginLeft: 4 }}
          />
        </TouchableOpacity>
      </View>

      {goals.map((goal, idx) => (
        <View
          key={idx}
          style={[
            styles.goalCard,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <View style={styles.goalHeader}>
            <Text style={{ color: colors.text, fontWeight: '600' }}>
              {goal.title}
            </Text>
            <Text style={{ color: colors.placeholder }}>
              ${goal.current} / ${goal.total}
            </Text>
          </View>
          <View
            style={[
              styles.goalProgressWrapper,
              { backgroundColor: colors.innercard },
            ]}
          >
            <View
              style={[
                styles.goalProgress,
                { width: `${goal.percent}%`, backgroundColor: colors.primary },
              ]}
            />
          </View>
          <Text style={[styles.goalPercent, { color: colors.primary }]}>
            {goal.percent}%
          </Text>
        </View>
      ))}
    </ScrollView>
  );
};

export default Analytics;

const styles = StyleSheet.create({
  container: { flex: 1, padding: wp('4%') },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: hp('2%'),
  },
  summaryCard: {
    width: wp('42%'),
    borderRadius: 15,
    padding: wp('4%'),
    alignItems: 'flex-start',
    elevation: 3,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('1%'),
  },
  percent: { fontSize: wp('3.2%'), fontWeight: '600', marginLeft: 6 },
  label: { fontSize: wp('3.3%') },
  amount: { fontSize: wp('5%'), fontWeight: 'bold', marginTop: 5 },
  sectionTitle: {
    fontSize: wp('4%'),
    fontWeight: '700',
    marginVertical: hp('2%'),
  },
  chart: { marginVertical: hp('2%'), borderRadius: 16 },
  tabRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('3%'),
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 6,
  },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  categoryLabel: { fontSize: wp('3.4%') },
  amountGreen: { color: '#22C55E', marginRight: 10, fontWeight: '600' },
  percentGrey: { fontSize: wp('3.3%') },
  goalsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp('3%'),
  },
  goalCard: {
    borderRadius: 12,
    padding: wp('4%'),
    marginVertical: hp('1%'),
    borderWidth: 1,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  goalProgressWrapper: {
    height: 8,
    borderRadius: 6,
    overflow: 'hidden',
  },
  goalProgress: { height: '100%' },
  goalPercent: { marginTop: 4, fontSize: wp('3%'), fontWeight: '600' },
  viewMore: { fontWeight: '600', fontSize: wp('3.4%') },
});
