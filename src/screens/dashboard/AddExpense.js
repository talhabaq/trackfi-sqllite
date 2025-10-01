import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';

// icons
import CloseIcon from '../../assets/svgs/close.svg';
import MicIcon from '../../assets/svgs/mic.svg';
import ReceiptIcon from '../../assets/svgs/plus.svg';
import AddIcon from '../../assets/svgs/plus.svg';

const quickOptions = [
  { key: 'manual', label: 'Manual Expense', icon: AddIcon },
  { key: 'voice', label: 'Voice Entry', icon: MicIcon },
  { key: 'receipt', label: 'Receipt Scanning', icon: ReceiptIcon },
];

const AddExpense = ({ navigation }) => {
  const colors = useTheme();
  const [selectedOption, setSelectedOption] = useState(null);

  const handleClose = () => {
    setSelectedOption(null);
    navigation.goBack();
  };

  return (
    <TouchableWithoutFeedback onPress={handleClose}>
      <View style={styles.backdrop}>
        {/* Bottom Sheet */}
        <TouchableWithoutFeedback>
          <View
            style={[
              styles.sheet,
              {
                backgroundColor: colors.background,
                height: selectedOption ? hp('90%') : hp('40%'),
              },
            ]}
          >
            {/* Header */}
            <View style={styles.header}>
              <Text style={[styles.headerText, { color: colors.text }]}>
                {selectedOption
                  ? quickOptions.find(o => o.key === selectedOption)?.label
                  : 'Add Expense'}
              </Text>

              {selectedOption && (
                <TouchableOpacity onPress={handleClose}>
                  <CloseIcon
                    width={wp('6%')}
                    height={wp('6%')}
                    fill={colors.text}
                  />
                </TouchableOpacity>
              )}
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Default options */}
              {!selectedOption && (
                <View style={styles.quickRow}>
                  {quickOptions.map(item => {
                    const Icon = item.icon;
                    return (
                      <TouchableOpacity
                        key={item.key}
                        style={styles.quickCard}
                        onPress={() => {
                          if (item.key === 'manual') {
                            navigation.navigate('ManualExpense');
                          } else {
                            setSelectedOption(item.key);
                          }
                        }}
                      >
                        <View
                          style={[
                            styles.iconCircle,
                            { backgroundColor: colors.primary },
                          ]}
                        >
                          <Icon
                            width={wp('7%')}
                            height={wp('7%')}
                            fill={'#fff'}
                          />
                        </View>
                        <Text
                          style={[styles.quickLabel, { color: colors.text }]}
                        >
                          {item.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              )}

              {/* Voice Entry */}
              {selectedOption === 'voice' && (
                <View style={{ alignItems: 'center', marginTop: hp('10%') }}>
                  <MicIcon
                    width={wp('15%')}
                    height={wp('15%')}
                    fill={colors.primary}
                  />
                  <Text
                    style={{
                      color: colors.text,
                      fontSize: wp('4%'),
                      marginTop: hp('2%'),
                    }}
                  >
                    Speak now to record your expense...
                  </Text>
                </View>
              )}

              {/* Receipt Scanning */}
              {selectedOption === 'receipt' && (
                <View style={{ alignItems: 'center', marginTop: hp('10%') }}>
                  <ReceiptIcon
                    width={wp('15%')}
                    height={wp('15%')}
                    fill={colors.primary}
                  />
                  <Text
                    style={{
                      color: colors.text,
                      fontSize: wp('4%'),
                      marginTop: hp('2%'),
                    }}
                  >
                    Upload or scan your receipt to continue...
                  </Text>
                  <TouchableOpacity
                    style={[styles.scanBtn, { backgroundColor: colors.primary }]}
                    onPress={() => console.log('Open Camera / File Picker')}
                  >
                    <Text style={{ color: '#fff' }}>Scan Receipt</Text>
                  </TouchableOpacity>
                </View>
              )}
            </ScrollView>
          </View>
        </TouchableWithoutFeedback>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default AddExpense;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: wp('6%'),
    borderTopRightRadius: wp('6%'),
    padding: wp('5%'),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  headerText: {
    fontSize: wp('5%'),
    fontWeight: '600',
  },
  quickRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: hp('3%'),
  },
  quickCard: {
    alignItems: 'center',
    width: '30%',
  },
  iconCircle: {
    width: wp('14%'),
    height: wp('14%'),
    borderRadius: wp('7%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickLabel: {
    marginTop: hp('1%'),
    fontSize: wp('3.5%'),
    fontWeight: '500',
    textAlign: 'center',
  },
  scanBtn: {
    marginTop: hp('3%'),
    paddingVertical: hp('1.5%'),
    paddingHorizontal: wp('8%'),
    borderRadius: wp('3%'),
  },
});
