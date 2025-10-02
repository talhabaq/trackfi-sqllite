import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../theme/ThemeProvider';

import BackArrowLight from '../assets/svgs/back-arrow-light.svg';
import BackArrowDark from '../assets/svgs/back-arrow-dark.svg';
import CrossLight from '../assets/svgs/cross-dark.svg';
import CrossDark from '../assets/svgs/cross-dark.svg';

const CustomHeader = ({ title, onBackPress, isCross = false }) => {
  const colors = useTheme();
  const isDark = colors.mode === 'dark';

  const Icon = isCross
    ? isDark
      ? CrossDark
      : CrossLight
    : isDark
    ? BackArrowDark
    : BackArrowLight;

  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity
        onPress={onBackPress}
        activeOpacity={0.7}
        style={styles.arrowContainer}
      >
        <View
          style={[
            styles.arrowWrapper,
            { backgroundColor: isDark ? '#0F0F0F' : '#ADADAD33' },
          ]}
        >
          <Icon width={wp('5%')} height={wp('5%')} />
        </View>
      </TouchableOpacity>

      <View style={styles.titleContainer}>
        <Text style={[styles.title, { color: isDark ? '#FFFFFF' : '#000000' }]}>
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
