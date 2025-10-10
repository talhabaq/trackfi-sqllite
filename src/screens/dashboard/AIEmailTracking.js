import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Modal,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';
import CustomHeader from '../../components/CustomHeader';
import CopyIcon from '../../assets/svgs/copy.svg';
import GmailIcon from '../../assets/svgs/gmail.svg';
import OutlookIcon from '../../assets/svgs/outlook.svg';
import TickSuccess from '../../assets/svgs/success.svg';
import CustomButton from '../../components/CustomButton';

const AIEmailTracking = ({ navigation }) => {
  const colors = useTheme();
  const [enabled, setEnabled] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const toggleSwitch = () => {
    setEnabled(!enabled);
    if (!enabled) {
      setTimeout(() => setShowSuccess(true), 500);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <CustomHeader
        title="AI Email Tracking"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: hp(5) }}
      >
        {/* Card Section */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <View style={styles.rowBetween}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              AI Email Tracking
            </Text>
            <Switch
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={'#fff'}
              onValueChange={toggleSwitch}
              value={enabled}
            />
          </View>

          <Text style={[styles.cardDesc, { color: colors.placeholder }]}>
            Forward your receipts and bank emails to our AI System. We’ll
            automatically extract expense information and add it to your TrackFi
            account.
          </Text>
        </View>

        {/* Show below content only when enabled */}
        {enabled && (
          <View style={{ marginTop: hp(3) }}>
            <Text style={[styles.label, { color: colors.text }]}>
              Your Tracking Email
            </Text>

            <View style={[styles.emailBox, { borderColor: colors.border }]}>
              <Text style={{ color: colors.text }}>
                ping+7899647@ontrackfi.co
              </Text>
              <TouchableOpacity>
                <CopyIcon width={wp(5)} height={wp(5)} />
              </TouchableOpacity>
            </View>

            <Text style={[styles.subText, { color: colors.placeholder }]}>
              Forward your receipts and bank emails to this address
            </Text>

            <Text
              style={[styles.label, { color: colors.text, marginTop: hp(3) }]}
            >
              How it works:
            </Text>

            <View style={{ gap: hp(0.8) }}>
              <Text style={[styles.listItem, { color: colors.text }]}>
                1. Copy your tracking email address
              </Text>
              <Text style={[styles.listItem, { color: colors.text }]}>
                2. Set up email forwarding in your email client
              </Text>
              <Text style={[styles.listItem, { color: colors.text }]}>
                3. Forward receipt emails to the tracking address
              </Text>
              <Text style={[styles.listItem, { color: colors.text }]}>
                4. Expenses automatically appear in your TrackFi account
              </Text>
            </View>

            <Text
              style={[styles.label, { color: colors.text, marginTop: hp(3) }]}
            >
              Setup guides for email providers
            </Text>

            <View style={styles.guideRow}>
              <TouchableOpacity style={styles.guideItem}>
                <GmailIcon width={wp(7)} height={wp(7)} />
                <Text style={[styles.guideText, { color: colors.text }]}>
                  Gmail Guide
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.guideItem}>
                <OutlookIcon width={wp(7)} height={wp(7)} />
                <Text style={[styles.guideText, { color: colors.text }]}>
                  Outlook Guide
                </Text>
              </TouchableOpacity>
            </View>

            <View style={{ marginTop: hp(3) }}>
              <Text style={[styles.label, { color: colors.text }]}>
                Need help?
              </Text>
              <Text style={[styles.helpText, { color: colors.placeholder }]}>
                If you need assistance setting up email forwarding, please check
                our guides or contact support.
              </Text>
            </View>

            <CustomButton
              title="Contact Support"
              onPress={() => {}}
              style={{ marginTop: hp(2) }}
            />
          </View>
        )}
      </ScrollView>

      {/* Success Modal */}
      <Modal
        visible={showSuccess}
        transparent
        animationType="fade"
        onRequestClose={() => setShowSuccess(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.card }]}>
            <TickSuccess width={wp(18)} height={wp(18)} />
            <Text style={[styles.successTitle, { color: colors.text }]}>
              Success
            </Text>
            <Text style={[styles.successMsg, { color: colors.placeholder }]}>
              AI Tracking has been enabled
            </Text>

            <TouchableOpacity
              onPress={() => setShowSuccess(false)}
              style={styles.okBtn}
            >
              <Text style={[styles.okText, { color: colors.primary }]}>ok</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default AIEmailTracking;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: hp(2),
  },
  card: {
    borderRadius: wp(4),
    padding: wp(4),
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: wp(4.3),
    fontWeight: '600',
  },
  cardDesc: {
    fontSize: wp(3.7),
    marginTop: hp(1),
    lineHeight: hp(2.8),
  },
  label: {
    fontSize: wp(4),
    fontWeight: '600',
    marginBottom: hp(0.8),
  },
  emailBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: wp(3),
    paddingVertical: hp(1.8),
    paddingHorizontal: wp(3),
  },
  subText: {
    fontSize: wp(3.5),
    marginTop: hp(1),
  },
  listItem: {
    fontSize: wp(3.6),
    lineHeight: hp(2.8),
  },
  guideRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(1.5),
  },
  guideItem: {
    alignItems: 'center',
    width: '48%',
    borderRadius: wp(3),
    paddingVertical: hp(2),
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  guideText: {
    fontSize: wp(3.5),
    marginTop: hp(0.7),
  },
  helpText: {
    fontSize: wp(3.6),
    marginTop: hp(0.5),
    lineHeight: hp(2.5),
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  modalCard: {
    width: wp(80),
    borderRadius: wp(5),
    alignItems: 'center',
    paddingVertical: hp(4),
    paddingHorizontal: wp(5),
  },
  successTitle: {
    fontSize: wp(5),
    fontWeight: '700',
    marginTop: hp(2),
  },
  successMsg: {
    fontSize: wp(3.8),
    textAlign: 'center',
    marginTop: hp(0.8),
  },
  okBtn: {
    marginTop: hp(3),
  },
  okText: {
    fontSize: wp(4),
    fontWeight: '600',
  },
});
