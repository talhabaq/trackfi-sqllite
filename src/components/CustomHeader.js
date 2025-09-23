import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../theme/ThemeProvider';

import BackArrowLight from '../assets/svgs/back-arrow-light.svg';
import BackArrowDark from '../assets/svgs/back-arrow-dark.svg';

const CustomHeader = ({ title, onBackPress }) => {
  const colors = useTheme();
  const isDark = colors.mode === 'dark';

  return (
    <View style={styles.headerContainer}>
      {/* Back Arrow */}
      <TouchableOpacity
        onPress={onBackPress}
        activeOpacity={0.7}
        style={styles.arrowContainer}
      >
        <View
          style={[
            styles.arrowWrapper,
            { backgroundColor: isDark ? '#ADADAD33' : '#0F0F0F' },
          ]}
        >
          {isDark ? (
            <BackArrowDark width={wp('5%')} height={wp('5%')} />
          ) : (
            <BackArrowLight width={wp('5%')} height={wp('5%')} />
          )}
        </View>
      </TouchableOpacity>

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={[styles.title, { color: isDark ? '#393939' : '#FFFFFF' }]}>
          {title}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    width: '100%',
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1.5%'),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  arrowContainer: {
    position: 'absolute',
    left: wp('4%'),
    zIndex: 1,
  },
  arrowWrapper: {
    width: wp('10%'),
    height: wp('10%'),
    borderRadius: wp('5%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
  },
});

export default CustomHeader;
