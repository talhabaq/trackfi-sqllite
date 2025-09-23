import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Modal,
  TouchableOpacity,
  Image,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';
import CustomHeader from '../../components/CustomHeader';
import CustomButton from '../../components/CustomButton';

const EmailVerification = ({ navigation }) => {
  const colors = useTheme();
  const [code, setCode] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [successModal, setSuccessModal] = useState(false);

  // Timer countdown
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(prev => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (text, index) => {
    if (text.length <= 1) {
      const newCode = [...code];
      newCode[index] = text;
      setCode(newCode);

      // Auto focus next input
      if (text && index < 3) {
        const nextInput = `input${index + 1}`;
        refs[nextInput]?.focus();
      }
    }
  };

  let refs = {};

  const handleVerify = () => {
    console.log('Code entered:', code.join(''));
    setSuccessModal(true);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <CustomHeader
        title="Email Verification"
        onBackPress={() => navigation.goBack()}
      />

      {/* Instruction */}
      <Text style={[styles.infoText, { color: colors.text }]}>
        We've sent the verification code to this email{' '}
        <Text style={{ color: colors.primary }}>johndoe@gmail.com</Text>
      </Text>

      {/* OTP Inputs */}
      <View style={styles.otpContainer}>
        {code.map((digit, index) => (
          <TextInput
            key={index}
            ref={ref => (refs[`input${index}`] = ref)}
            style={[
              styles.otpBox(colors, digit === '', index),
              digit && { borderColor: colors.primary },
            ]}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={text => handleChange(text, index)}
            placeholderTextColor={colors.placeholder}
          />
        ))}
      </View>

      {/* Resend Timer */}
      <Text style={[styles.resendText, { color: colors.text }]}>
        Didn’t receive code?{' '}
        <Text style={{ color: colors.primary }}>{timer}s</Text>
      </Text>

      {/* Button */}
      <CustomButton
        title="Verify Code"
        onPress={handleVerify}
        style={styles.btn}
      />

      {/* Success Modal */}
      <Modal
        visible={successModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSuccessModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { backgroundColor: colors.card }]}>
            {/* Checkmark Image */}
            <Image
              source={require('../../assets/images/success.png')}
              style={styles.checkImage}
              resizeMode="contain"
            />
            <Text style={[styles.modalText, { color: colors.text }]}>
              Email Verified Successfully
            </Text>
            <CustomButton
              title={'Continue'}
              onPress={() => {
                setSuccessModal(false);
                // navigation.navigate('Home');
              }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp('5%'),
    paddingTop: hp('2%'),
  },
  infoText: {
    fontSize: wp('4%'),
    textAlign: 'center',
    marginTop: hp('10%'),
    marginBottom: hp('4%'),
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: hp('2%'),
  },
  otpBox: (colors, isEmpty) => ({
    width: wp('14%'),
    height: wp('14%'),
    borderRadius: wp('3%'),
    borderWidth: 1.5,
    textAlign: 'center',
    fontSize: wp('6%'),
    fontWeight: '600',
    borderColor: isEmpty ? colors.border : colors.primary,
    backgroundColor: isEmpty ? 'transparent' : '#16A34A1F',
    color: colors.text,
  }),
  resendText: {
    fontSize: wp('3.5%'),
    marginVertical: hp('2%'),
    marginHorizontal: wp('5%'),
  },
  btn: {
    marginTop: hp('40%'),
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: '#3D404380',
  },
  modalBox: {
    borderTopLeftRadius: wp('6%'),
    borderTopRightRadius: wp('6%'),
    alignItems: 'center',
    padding: hp('4%'),
  },
  checkImage: {
    width: wp('40%'),
    height: wp('40%'),
  },
  modalText: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
    marginBottom: hp('3%'),
  },
});

export default EmailVerification;
