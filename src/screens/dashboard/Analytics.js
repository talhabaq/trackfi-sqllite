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

const screenWidth = Dimensions.get('window').width;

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

const Analytics = () => {
  const colors = useTheme();
  const route = useRoute();
  const navigation = useNavigation();
  const { selectedFilter, selectedTitle } = route.params || {};

  const [filter, setFilter] = useState(selectedFilter || 'today');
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

      {/* Trend Analysis */}
      <View style={[styles.trendBox, { backgroundColor: colors.card }]}>
        <Text style={[styles.trendTitle, { color: colors.text }]}>
          Trend Analysis
        </Text>
        <Text style={[styles.trendDesc, { color: colors.text }]}>
          Net Savings Fluctuated Between $11.9k - $18.8k With An Upward Trend
        </Text>
        <View style={styles.trendRow}>
          <Text style={[styles.variable, { color: '#22C55E' }]}>Variable</Text>
          <Text style={{ color: '#9CA3AF' }}>vs January</Text>
        </View>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progress,
              { width: '70%', backgroundColor: '#22C55E' },
            ]}
          />
        </View>
      </View>

      {/* Bottom Buttons */}
      <View style={styles.bottomRow}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#22C55E' }]}
        >
          <Text style={[styles.buttonText, { color: '#fff' }]}>Category</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#111827' }]}
        >
          <Text style={[styles.buttonText, { color: '#fff' }]}>Merchant</Text>
        </TouchableOpacity>
      </View>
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
  trendBox: { borderRadius: 15, padding: wp('4%'), marginTop: hp('2%') },
  trendTitle: { fontSize: wp('4%'), fontWeight: '600' },
  trendDesc: { fontSize: wp('3.2%'), marginTop: hp('1%') },
  trendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('1%'),
  },
  variable: { fontSize: wp('3.5%'), fontWeight: '600' },
  progressBar: {
    width: '100%',
    height: 6,
    borderRadius: 5,
    backgroundColor: '#374151',
    marginTop: hp('1.5%'),
  },
  progress: { height: '100%', borderRadius: 5 },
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
});
