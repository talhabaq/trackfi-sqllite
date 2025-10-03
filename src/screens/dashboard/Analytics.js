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
import ArrowUp from '../../assets/svgs/arrow-up.svg';
import ArrowDown from '../../assets/svgs/arrow-down.svg';
import DonutRing from './DonutRing';
import ArrowRight from '../../assets/svgs/arrow-right.svg';

const screenWidth = Dimensions.get('window').width;

// Dummy data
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

// Category Data
const categories = [
  { color: '#EF4444', label: 'Food & Dining', amount: 847, percent: '28%' },
  { color: '#3B82F6', label: 'Transportation', amount: 523, percent: '17%' },
  { color: '#A855F7', label: 'Shopping', amount: 432, percent: '14%' },
  { color: '#22C55E', label: 'Entertainment', amount: 298, percent: '10%' },
  { color: '#F59E0B', label: 'Healthcare', amount: 287, percent: '9%' },
  { color: '#EC4899', label: 'Bills & Utilities', amount: 234, percent: '8%' },
  { color: '#9CA3AF', label: 'Others', amount: 421, percent: '14%' },
];

// Merchant Data
const merchants = [
  { color: '#F59E0B', label: 'Amazon', amount: 1200, percent: '45%' },
  { color: '#000000', label: 'Uber', amount: 450, percent: '20%' },
  { color: '#22C55E', label: 'Starbucks', amount: 320, percent: '15%' },
  { color: '#EF4444', label: 'Netflix', amount: 150, percent: '10%' },
  { color: '#9CA3AF', label: 'Others', amount: 200, percent: '10%' },
];

// Goals Data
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

      {/* Income & Expense Cards */}
      <View style={styles.row}>
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <View style={styles.iconRow}>
            <ArrowUp width={18} height={18} fill="#22C55E" />
            <Text style={[styles.percent, { color: '#22C55E' }]}>+12.5%</Text>
          </View>
          <Text style={styles.label}>Total Income</Text>
          <Text style={[styles.amount, { color: '#22C55E' }]}>$15,420</Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <View style={styles.iconRow}>
            <ArrowDown width={18} height={18} fill="#EF4444" />
            <Text style={[styles.percent, { color: '#EF4444' }]}>-8.2%</Text>
          </View>
          <Text style={styles.label}>Total Expenses</Text>
          <Text style={[styles.amount, { color: '#EF4444' }]}>$9,730</Text>
        </View>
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
          color: (opacity = 1) => `rgba(255,255,255,${opacity})`,
          labelColor: () => '#9CA3AF',
          propsForDots: { r: '4', strokeWidth: '2', stroke: '#fff' },
        }}
        bezier
        style={styles.chart}
      />

      {/* Bottom Tabs */}
      <View style={styles.bottomRow}>
        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: activeTab === 'category' ? '#22C55E' : '#111827',
            },
          ]}
          onPress={() => setActiveTab('category')}
        >
          <Text style={[styles.buttonText, { color: '#fff' }]}>Category</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: activeTab === 'merchant' ? '#22C55E' : '#111827',
            },
          ]}
          onPress={() => setActiveTab('merchant')}
        >
          <Text style={[styles.buttonText, { color: '#fff' }]}>Merchant</Text>
        </TouchableOpacity>
      </View>

      {/* Tab Content */}
      {activeTab === 'category' ? (
        <>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Category Breakdown
          </Text>

          {/* Donut for Category */}
          <DonutRing data={categories} totalLabel="Total" />

          {/* Category List */}
          {categories.map((item, idx) => (
            <View key={idx} style={styles.categoryRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={[styles.dot, { backgroundColor: item.color }]} />
                <Text style={[styles.categoryLabel, { color: colors.text }]}>
                  {item.label}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={[styles.amountGreen]}>${item.amount}</Text>
                <Text style={[styles.percentGrey]}>{item.percent}</Text>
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
              <Text style={styles.viewMore}>View More</Text>
              <ArrowRight
                width={16}
                height={16}
                fill="#22C55E"
                style={{ marginLeft: 4 }}
              />
            </TouchableOpacity>
          </View>

          {goals.map((goal, idx) => (
            <View key={idx} style={styles.goalCard}>
              <View style={styles.goalHeader}>
                <Text style={{ color: colors.text, fontWeight: '600' }}>
                  {goal.title}
                </Text>
                <Text style={{ color: '#9CA3AF' }}>
                  ${goal.current} / ${goal.total}
                </Text>
              </View>
              <View style={styles.goalProgressWrapper}>
                <View
                  style={[styles.goalProgress, { width: `${goal.percent}%` }]}
                />
              </View>
              <Text style={styles.goalPercent}>{goal.percent}%</Text>
            </View>
          ))}
        </>
      ) : (
        <>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Merchant Breakdown
          </Text>

          {/* Donut for Merchant */}
          <DonutRing data={merchants} totalLabel="Total" />

          {/* Merchant List */}
          {merchants.map((item, idx) => (
            <View key={idx} style={styles.categoryRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={[styles.dot, { backgroundColor: item.color }]} />
                <Text style={[styles.categoryLabel, { color: colors.text }]}>
                  {item.label}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={[styles.amountGreen]}>${item.amount}</Text>
                <Text style={[styles.percentGrey]}>{item.percent}</Text>
              </View>
            </View>
          ))}

          {/* Financial Goals */}
          <View style={styles.goalsHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Financial Goals
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('GoalsScreen')}
            >
              <Text style={styles.viewMore}>View More →</Text>
            </TouchableOpacity>
          </View>

          {goals.map((goal, idx) => (
            <View key={idx} style={styles.goalCard}>
              <View style={styles.goalHeader}>
                <Text style={{ color: colors.text, fontWeight: '600' }}>
                  {goal.title}
                </Text>
                <Text style={{ color: '#9CA3AF' }}>
                  ${goal.current} / ${goal.total}
                </Text>
              </View>
              <View style={styles.goalProgressWrapper}>
                <View
                  style={[styles.goalProgress, { width: `${goal.percent}%` }]}
                />
              </View>
              <Text style={styles.goalPercent}>{goal.percent}%</Text>
            </View>
          ))}
        </>
      )}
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
  card: {
    width: wp('42%'),
    borderRadius: 15,
    padding: wp('4%'),
    alignItems: 'flex-start',
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('1%'),
  },
  percent: { fontSize: wp('3.2%'), fontWeight: '600', marginLeft: 6 },
  label: { fontSize: wp('3.5%'), color: '#9CA3AF' },
  amount: { fontSize: wp('5.5%'), fontWeight: 'bold', marginTop: 5 },
  sectionTitle: {
    fontSize: wp('4%'),
    fontWeight: 'bold',
    marginVertical: hp('2%'),
  },
  chart: { marginVertical: hp('2%'), borderRadius: 16 },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('3%'),
  },
  button: {
    flex: 0.48,
    borderRadius: 20,
    padding: hp('1.5%'),
    alignItems: 'center',
  },
  buttonText: { fontSize: wp('4%'), fontWeight: '600' },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 6,
  },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  categoryLabel: { fontSize: wp('3.5%') },
  amountGreen: { color: '#22C55E', marginRight: 10, fontWeight: '600' },
  percentGrey: { color: '#9CA3AF', fontSize: wp('3.3%') },
  goalCard: {
    backgroundColor: '#111827',
    borderRadius: 12,
    padding: wp('4%'),
    marginVertical: hp('1%'),
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  goalProgressWrapper: {
    height: 8,
    borderRadius: 6,
    backgroundColor: '#374151',
    overflow: 'hidden',
  },
  goalProgress: { height: '100%', backgroundColor: '#22C55E' },
  goalPercent: {
    marginTop: 4,
    fontSize: wp('3%'),
    color: '#22C55E',
    fontWeight: '600',
  },
  goalsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp('3%'),
  },
  viewMore: {
    color: '#22C55E',
    fontWeight: '600',
    fontSize: wp('3.5%'),
  },
});
