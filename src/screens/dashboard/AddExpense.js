import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';
import { useNavigation } from '@react-navigation/native';

// icons
import MicIcon from '../../assets/svgs/mic.svg';
import ReceiptIcon from '../../assets/svgs/plus.svg';
import AddIcon from '../../assets/svgs/camera.svg';

const quickOptions = [
  { key: 'manual', label: 'Manual Expense', icon: AddIcon },
  { key: 'voice', label: 'Voice Entry', icon: MicIcon },
  { key: 'receipt', label: 'Receipt Scanning', icon: ReceiptIcon },
];

const AddExpense = ({ route }) => {
  const colors = useTheme();
  const [selectedOption, setSelectedOption] = useState(null);
  const navigation = useNavigation();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Modal sheet */}
      <View
        style={[
          styles.sheet,
          {
            backgroundColor: colors.card,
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
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {!selectedOption && (
            <View style={styles.quickRow}>
              {quickOptions.map(item => {
                const Icon = item.icon;
                return (
                  <TouchableOpacity
                    key={item.key}
                    style={[
                      styles.quickCard,
                      { backgroundColor: colors.background },
                    ]}
                    onPress={() => {
                      if (item.key === 'manual') {
                        navigation.navigate('ManualExpense');
                      } else if (item.key === 'voice') {
                        navigation.navigate('VoiceEntry');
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
                      <Icon width={wp('7%')} height={wp('7%')} />
                    </View>
                    <Text style={[styles.quickLabel, { color: colors.text }]}>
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
    </View>
  );
};

export default AddExpense;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: wp('6%'),
    borderTopRightRadius: wp('6%'),
    padding: wp('5%'),
  },
  header: {
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  headerText: {
    fontSize: wp('5%'),
    fontWeight: '600',
    textAlign: 'center',
  },
  quickRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: hp('3%'),
  },
  quickCard: {
    alignItems: 'center',
    width: '30%',
    paddingVertical: hp('2%'),
    borderRadius: wp('3%'),
  },
  iconCircle: {
    width: wp('14%'),
    height: wp('14%'),
    borderRadius: wp('5%'),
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
