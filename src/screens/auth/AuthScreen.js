import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';

// Components
import CustomTextInput from '../../components/CustomTextInput';
import CustomButton from '../../components/CustomButton';

// Checkbox Icons (Light/Dark)
import CheckboxCheckedLight from '../../assets/svgs/checkbox-checked.svg';
import CheckboxUncheckedLight from '../../assets/svgs/checkbox-unchecked.svg';
import CheckboxCheckedDark from '../../assets/svgs/checkbox-checked.svg';
import CheckboxUncheckedDark from '../../assets/svgs/checkbox-unchecked.svg';

const AuthScreen = ({ navigation, setIsLoggedIn }) => {
  const colors = useTheme();
  const [activeTab, setActiveTab] = useState('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [checked, setChecked] = useState(false);

  const isDark = colors.mode === 'dark';

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={
            isDark
              ? require('../../assets/images/logo-dark.png')
              : require('../../assets/images/logo-light.png')
          }
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Heading */}
      <Text style={[styles.heading, { color: colors.text }]}>
        {activeTab === 'signup'
          ? 'First create your account.'
          : 'Welcome back, login to continue.'}
      </Text>

      {/* Tabs */}
      <View style={styles.tabRow}>
        <TouchableOpacity onPress={() => setActiveTab('signup')}>
          <Text
            style={[
              styles.tab,
              { color: activeTab === 'signup' ? colors.primary : colors.text },
              activeTab === 'signup' && {
                borderBottomColor: colors.primary,
                borderBottomWidth: 2,
              },
            ]}
          >
            Sign Up
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setActiveTab('signin')}>
          <Text
            style={[
              styles.tab,
              { color: activeTab === 'signin' ? colors.primary : colors.text },
              activeTab === 'signin' && {
                borderBottomColor: colors.primary,
                borderBottomWidth: 2,
              },
            ]}
          >
            Sign In
          </Text>
        </TouchableOpacity>
      </View>

      {/* Form */}
      {activeTab === 'signup' ? (
        <View style={styles.form}>
          <CustomTextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
          />
          <CustomTextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <CustomTextInput
            placeholder="Confirm Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />

          {/* Checkbox */}
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setChecked(!checked)}
            activeOpacity={0.7}
          >
            {checked ? (
              isDark ? (
                <CheckboxCheckedDark width={wp('6%')} height={wp('6%')} />
              ) : (
                <CheckboxCheckedLight width={wp('6%')} height={wp('6%')} />
              )
            ) : isDark ? (
              <CheckboxUncheckedDark width={wp('6%')} height={wp('6%')} />
            ) : (
              <CheckboxUncheckedLight width={wp('6%')} height={wp('6%')} />
            )}
            <Text style={[styles.checkboxText, { color: colors.text }]}>
              I agree to{' '}
              <Text style={{ color: colors.primary }}>Terms & Conditions</Text>
            </Text>
          </TouchableOpacity>

          {/* Sign Up Button */}
          <CustomButton
            title="Sign Up"
            onPress={() => {
              navigation.navigate('EmailVerification');
            }}
          />
        </View>
      ) : (
        <View style={styles.form}>
          <CustomTextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
          />
          <CustomTextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {/* Sign In Button */}
          <CustomButton title="Sign In" onPress={() => setIsLoggedIn(true)} />
        </View>
      )}

      {/* Divider */}
      <View style={styles.dividerRow}>
        <View style={styles.divider} />
        <Text style={[styles.orText, { color: colors.text }]}>OR</Text>
        <View style={styles.divider} />
      </View>

      {/* Google Login */}
      <TouchableOpacity style={styles.googleBtn} activeOpacity={0.8}>
        <Image
          source={require('../../assets/images/google.png')}
          style={styles.googleIcon}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: hp('6%'),
  },
  logoContainer: {
    marginBottom: hp('2%'),
  },
  logo: {
    width: wp('40%'),
    height: hp('8%'),
  },
  heading: {
    fontSize: wp('4%'),
    marginBottom: hp('3%'),
  },
  tabRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: wp('10%'),
    marginBottom: hp('3%'),
    width: wp('90%'),
    borderBottomWidth: 1,
    borderBottomColor: '#888',
  },
  tab: {
    fontSize: wp('4%'),
    fontWeight: '600',
    paddingBottom: hp('0.8%'),
  },
  form: {
    width: wp('90%'),
    marginBottom: hp('2%'),
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hp('2%'),
  },
  checkboxText: {
    marginLeft: wp('2%'),
    fontSize: wp('3.5%'),
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: wp('85%'),
    marginVertical: hp('2%'),
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#888',
  },
  orText: {
    marginHorizontal: wp('2%'),
    fontSize: wp('3.5%'),
  },
  googleBtn: {
    width: wp('90%'),
    height: hp('6%'),
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: wp('2%'),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  googleIcon: {
    width: wp('6%'),
    height: wp('6%'),
    resizeMode: 'contain',
  },
});

export default AuthScreen;
