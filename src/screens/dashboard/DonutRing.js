import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const DonutRing = ({ data, title, colors = { text: '#FFFFFF' } }) => {
  if (!data || !Array.isArray(data)) {
    return (
      <Text style={{ color: 'red' }}>Invalid data passed to DonutRing</Text>
    );
  }

  const total = data.reduce((sum, item) => sum + (item.amount || 0), 0);

  return (
    <View style={{ marginTop: hp('3%') }}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>

      {/* Donut Wrapper */}
      <View style={styles.donutWrapper}>
        {/* Outer Ring */}
        <View style={styles.donut}>
          {data.map((item, index) => (
            <View
              key={index}
              style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                borderRadius: 200,
                borderWidth: wp('4%'),
                borderColor: item.color || '#ccc',
                transform: [
                  {
                    rotate: `${
                      (360 / total) *
                      data
                        .slice(0, index)
                        .reduce((a, c) => a + (c.amount || 0), 0)
                    }deg`,
                  },
                ],
              }}
            />
          ))}
        </View>

        {/* Center Label */}
        <View style={styles.centerLabel}>
          <Text style={styles.total}>${total}</Text>
          <Text style={styles.totalLabel}>Total</Text>
        </View>
      </View>

      {/* Breakdown List */}
      {data.map((item, idx) => (
        <View key={idx} style={styles.categoryRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View
              style={[styles.dot, { backgroundColor: item.color || '#ccc' }]}
            />
            <Text style={[styles.categoryLabel, { color: colors.text }]}>
              {item.label || 'N/A'}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.amountGreen}>${item.amount || 0}</Text>
            <Text style={styles.percentGrey}>{item.percent || '0%'}</Text>
          </View>
        </View>
      ))}
    </View>
  );
};

export default DonutRing;

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: wp('4%'),
    fontWeight: 'bold',
    marginVertical: hp('2%'),
  },
  donutWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp('3%'),
  },
  donut: {
    width: wp('50%'),
    height: wp('50%'),
    borderRadius: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerLabel: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  total: { fontSize: wp('6%'), fontWeight: 'bold', color: '#fff' },
  totalLabel: { fontSize: wp('3.5%'), color: '#9CA3AF' },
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
});
