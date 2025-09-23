import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../theme/ThemeProvider';

import EyeOpenLight from '../assets/svgs/eye-open-dark.svg';
import EyeClosedLight from '../assets/svgs/eye-closed-dark.svg';

import EyeOpenDark from '../assets/svgs/eye-open-dark.svg';
import EyeClosedDark from '../assets/svgs/eye-closed-dark.svg';

const CustomTextInput = ({
  value,
  onChangeText,
  placeholder,
  style,
  inputStyle,
  secureTextEntry = false,
}) => {
  const colors = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isDark = colors.mode === 'dark';

  return (
    <View style={[styles.container(colors, isFocused), style]}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.placeholder}
        secureTextEntry={secureTextEntry && !showPassword}
        style={[styles.input(colors), inputStyle]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />

      {secureTextEntry && (
        <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
          style={styles.iconWrapper}
          activeOpacity={0.7}
        >
          {showPassword ? (
            isDark ? (
              <EyeOpenDark width={wp('6%')} height={wp('6%')} />
            ) : (
              <EyeOpenLight width={wp('6%')} height={wp('6%')} />
            )
          ) : isDark ? (
            <EyeClosedDark width={wp('6%')} height={wp('6%')} />
          ) : (
            <EyeClosedLight width={wp('6%')} height={wp('6%')} />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: (colors, isFocused) => ({
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: isFocused ? colors.primary : colors.border,
    borderRadius: wp('3%'),
    paddingHorizontal: wp('3%'),
    marginVertical: hp('1%'),
    backgroundColor: isFocused ? '#16A34A1F' : 'transparent',
    paddingVertical: hp('1.5%'),
  }),
  input: colors => ({
    flex: 1,
    fontSize: wp('4%'),
    color: colors.text,
    paddingVertical: hp('1%'),
  }),
  iconWrapper: {
    marginLeft: wp('2%'),
  },
});

export default CustomTextInput;
