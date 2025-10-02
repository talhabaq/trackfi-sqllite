import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';
import { useNavigation } from '@react-navigation/native';
import CustomHeader from '../../components/CustomHeader';
import MicIcon from '../../assets/svgs/mic.svg';

const VoiceEntry = () => {
  const colors = useTheme();
  const navigation = useNavigation();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <CustomHeader
        title="Voice Entry"
        onBackPress={() => navigation.goBack()}
        isCross
      />
      <View style={styles.content}>
        <TouchableOpacity
          style={[
            styles.micBtn,
            { backgroundColor: colors.primary, shadowColor: colors.primary },
          ]}
        >
          <MicIcon width={28} height={28} fill={colors.secondary} />
        </TouchableOpacity>
        <Text style={[styles.holdText, { color: colors.placeholder }]}>
          Hold to record
        </Text>
        <View style={[styles.exampleBox, { backgroundColor: colors.card }]}>
          <Text style={[styles.exampleText, { color: colors.text }]}>
            Say something like: {'\n'}
            "I spent 500 rupees on lunch at McDonalds using my HBL card"
          </Text>
        </View>
      </View>
    </View>
  );
};

export default VoiceEntry;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  micBtn: {
    width: wp('18%'),
    height: wp('18%'),
    borderRadius: wp('9%'),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp('2%'),
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 8,
  },
  holdText: {
    fontSize: wp('4%'),
    marginBottom: hp('4%'),
  },
  exampleBox: {
    padding: wp('4%'),
    borderRadius: 10,
    width: wp('80%'),
  },
  exampleText: {
    fontSize: wp('3.5%'),
    textAlign: 'center',
  },
});
