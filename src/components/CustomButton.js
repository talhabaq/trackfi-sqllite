import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../theme/ThemeProvider';

const CustomButton = ({
  title,
  onPress,
  style,
  textStyle,
  width = wp('90%'), // 👈 Default width
  height = hp('6%'), // 👈 Default height
}) => {
  const colors = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.button(colors),
        { width, height }, // default apply hoga
        style, // agar override karna ho to optional
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.text(colors), textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: colors => ({
    backgroundColor: colors.primary,
    borderRadius: wp('2%'),
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: hp('1%'),
  }),
  text: colors => ({
    color: colors.text,
    fontSize: wp('4%'),
    fontWeight: 'bold',
  }),
});

export default CustomButton;
