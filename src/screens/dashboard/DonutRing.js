import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';

const DonutRing = ({ data, title }) => {
  // Get theme safely (fallbacks in case ThemeProvider is missing)
  const theme = useTheme?.() || {};
  const colors = theme.colors || {};
  const isDark = theme.isDark ?? false;

  const textColor = isDark
    ? colors.text || '#FFFFFF'
    : colors.textDark || '#111827';

  if (!Array.isArray(data) || data.length === 0) {
    return (
      <Text style={{ color: 'red', textAlign: 'center' }}>
        Invalid or empty data
      </Text>
    );
  }

  const total = data.reduce((sum, item) => sum + (item.amount || 0), 0);

  return (
    <View style={{ marginTop: hp('3%') }}>
      <Text style={[styles.sectionTitle, { color: textColor }]}>{title}</Text>

      {/* Donut Wrapper */}
      <View style={styles.donutWrapper}>
        <View style={styles.donutBase}>
          {data.map((item, index) => {
            const rotateValue =
              (360 / total) *
              data.slice(0, index).reduce((a, c) => a + (c.amount || 0), 0);

            return (
              <View
                key={index}
                style={[
                  styles.ringSegment,
                  {
                    borderColor: item.color || '#ccc',
                    transform: [{ rotate: `${rotateValue}deg` }],
                  },
                ]}
              />
            );
          })}
        </View>

        {/* Center Label */}
        <View style={styles.centerLabel}>
          <Text style={[styles.total, { color: textColor }]}>${total}</Text>
          <Text
            style={[
              styles.totalLabel,
              { color: isDark ? '#9CA3AF' : '#6B7280' },
            ]}
          >
            Total
          </Text>
        </View>
      </View>

      {/* Category Breakdown */}
      <View style={styles.breakdownContainer}>
        {data.map((item, idx) => (
          <View key={idx} style={styles.categoryRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View
                style={[styles.dot, { backgroundColor: item.color || '#ccc' }]}
              />
              <Text style={[styles.categoryLabel, { color: textColor }]}>
                {item.label || 'N/A'}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text
                style={[
                  styles.amount,
                  { color: isDark ? '#22C55E' : '#16A34A' },
                ]}
              >
                ${item.amount || 0}
              </Text>
              <Text style={styles.percent}>
                {item.percent ? item.percent : '0%'}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default DonutRing;

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: wp('4%'),
    fontWeight: '700',
    marginBottom: hp('1.5%'),
  },
  donutWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp('3%'),
  },
  donutBase: {
    width: wp('50%'),
    height: wp('50%'),
    borderRadius: wp('25%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  ringSegment: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: wp('25%'),
    borderWidth: wp('4%'),
  },
  centerLabel: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  total: {
    fontSize: wp('6%'),
    fontWeight: '700',
  },
  totalLabel: {
    fontSize: wp('3.5%'),
    fontWeight: '500',
  },
  breakdownContainer: {
    marginTop: hp('1%'),
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: hp('0.8%'),
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  categoryLabel: {
    fontSize: wp('3.5%'),
    fontWeight: '500',
  },
  amount: {
    marginRight: 8,
    fontWeight: '600',
  },
  percent: {
    color: '#9CA3AF',
    fontSize: wp('3.3%'),
  },
});
