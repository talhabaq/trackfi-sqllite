import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../theme/ThemeProvider';
import CustomButton from '../components/CustomButton';
import { getAllBanks, updateBankConnection } from '../utils/database';

// SVGs
import BankIconDark from '../assets/svgs/bank.svg';
import BankIconLight from '../assets/svgs/bank-light.svg';
import CloseIcon from '../assets/svgs/close.svg';
import TickIcon from '../assets/svgs/tick.svg';
import CheckCircle from '../assets/svgs/check-circle.svg';
import CheckboxChecked from '../assets/svgs/checkbox-checked.svg';
import CheckboxUnchecked from '../assets/svgs/checkbox-unchecked.svg';

const ConnectBankModal = ({ visible, onClose }) => {
  const colors = useTheme();
  const [step, setStep] = useState(1);
  const [dbBanks, setDbBanks] = useState([]);
  const [selectedBank, setSelectedBank] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [autoSync, setAutoSync] = useState(false);

  useEffect(() => {
    if (visible) {
      fetchBanks();
      resetForm();
    }
  }, [visible]);

  const resetForm = () => {
    setStep(1);
    setUsername('');
    setPassword('');
    setAutoSync(false);
    setSelectedBank(null);
  };

  const fetchBanks = async () => {
    const banks = await getAllBanks();
    setDbBanks(banks);
  };

  const handleNext = () => {
    if (!selectedBank) return;
    setStep(2);
  };

  const handleConnect = () => {
    if (!selectedBank) return;
    updateBankConnection(selectedBank.id, username, password, autoSync);

    setStep(3);
    setTimeout(() => {
      if (onClose) onClose();
      resetForm();
    }, 2000);
  };

  return (
    <Modal transparent visible={visible} animationType="slide">
      <View style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={[styles.modalContainer, { backgroundColor: colors.card }]}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View
                style={[
                  styles.bankIconContainer,
                  { borderColor: colors.primary },
                ]}
              >
                {colors.isDark ? (
                  <BankIconDark width={wp('5%')} height={wp('5%')} />
                ) : (
                  <BankIconLight width={wp('5%')} height={wp('5%')} />
                )}
              </View>
              <Text style={[styles.title, { color: colors.text }]}>
                {step === 1
                  ? 'Select Bank'
                  : step === 2
                  ? 'Connect Account'
                  : 'Connection Successful'}
              </Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <CloseIcon width={wp('5%')} height={wp('5%')} />
            </TouchableOpacity>
          </View>

          {/* STEP 1 */}
          {step === 1 && (
            <>
              <FlatList
                data={dbBanks}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.bankItem}
                    onPress={() => setSelectedBank(item)}
                  >
                    <Text style={[styles.bankText, { color: colors.text }]}>
                      {item.name}
                    </Text>
                    {selectedBank?.id === item.id && (
                      <TickIcon
                        width={wp('5%')}
                        height={wp('5%')}
                        color={colors.primary}
                      />
                    )}
                  </TouchableOpacity>
                )}
              />
              <CustomButton title="Next" onPress={handleNext} width="100%" />
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <View style={{ alignItems: 'center' }}>
              <Text style={[styles.bankName, { color: colors.text }]}>
                {selectedBank?.name}
              </Text>

              <TextInput
                placeholder="Username / Email"
                placeholderTextColor={colors.placeholder}
                value={username}
                onChangeText={setUsername}
                style={[
                  styles.input,
                  { borderColor: colors.border, color: colors.text },
                ]}
              />
              <TextInput
                placeholder="Password"
                placeholderTextColor={colors.placeholder}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                style={[
                  styles.input,
                  { borderColor: colors.border, color: colors.text },
                ]}
              />

              <TouchableOpacity
                style={styles.checkboxRow}
                onPress={() => setAutoSync(!autoSync)}
              >
                {autoSync ? (
                  <CheckboxChecked width={wp('5%')} height={wp('5%')} />
                ) : (
                  <CheckboxUnchecked width={wp('5%')} height={wp('5%')} />
                )}
                <Text style={[styles.checkboxLabel, { color: colors.text }]}>
                  Enable Auto-Sync Transactions
                </Text>
              </TouchableOpacity>

              <CustomButton
                title="Connect"
                onPress={handleConnect}
                width="100%"
              />
            </View>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <View style={styles.successContainer}>
              <CheckCircle
                width={wp('14%')}
                height={wp('14%')}
                color={colors.primary}
              />
              <Text style={[styles.successTitle, { color: colors.text }]}>
                Connection Successful!
              </Text>
            </View>
          )}
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalContainer: {
    borderTopLeftRadius: wp('4%'),
    borderTopRightRadius: wp('4%'),
    padding: wp('5%'),
    maxHeight: hp('80%'),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('2%'),
  },
  title: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
  },
  separator: {
    borderBottomWidth: 1,
    opacity: 0.3,
  },
  bankItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp('2%'),
  },
  bankText: {
    fontSize: wp('4%'),
  },
  bankIcon: {
    width: wp('16%'),
    height: wp('16%'),
    borderRadius: wp('8%'),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp('1%'),
  },
  bankInitial: {
    fontSize: wp('7%'),
    fontWeight: 'bold',
  },
  bankName: {
    fontSize: wp('5%'),
    fontWeight: '600',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderRadius: wp('3%'),
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1.5%'),
    marginBottom: hp('1.5%'),
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('2%'),
    gap: wp('2%'),
  },
  checkboxLabel: {
    fontSize: wp('3.6%'),
  },
  footerText: {
    fontSize: wp('3%'),
    marginTop: hp('1%'),
    textAlign: 'center',
  },
  successContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp('5%'),
  },
  successTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
    marginTop: hp('2%'),
  },
  successDesc: {
    fontSize: wp('3.5%'),
    marginTop: hp('0.5%'),
    textAlign: 'center',
  },
  bankIconContainer: {
    padding: wp(2),
    borderWidth: wp(0.3),
    borderRadius: wp(2),
  },
});

export default ConnectBankModal;
