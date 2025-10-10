import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';

// Components
import CustomHeader from '../../components/CustomHeader';
import SelectCountryModal from '../../components/SelectCountryModal';
import ConnectBankModal from '../../components/ConnectBankModal';

// SVGs
import ProfileDummy from '../../assets/svgs/profile-dummy.svg';
import PencilIcon from '../../assets/svgs/pencil.svg';
import MailIcon from '../../assets/svgs/mail.svg';
import FingerPrintIcon from '../../assets/svgs/fingerprint.svg';
import GlobeIcon from '../../assets/svgs/globe.svg';
import CurrencyIcon from '../../assets/svgs/currency.svg';
import BankIcon from '../../assets/svgs/bank.svg';
import UserIcon from '../../assets/svgs/user.svg';
import NextIcon from '../../assets/svgs/next.svg';
import ImportIcon from '../../assets/svgs/import.svg';
import SupportIcon from '../../assets/svgs/support.svg';
import UpdateIcon from '../../assets/svgs/update.svg';
import DarkIcon from '../../assets/svgs/dark.svg';
import BellIcon from '../../assets/svgs/bell.svg';
import LogoutIcon from '../../assets/svgs/logout.svg';
import DeleteIcon from '../../assets/svgs/delete.svg';

const SettingsScreen = ({ navigation }) => {
  const { isDark, toggleTheme, ...colors } = useTheme();
  const [alerts, setAlerts] = useState(false);
  const [bankModalVisible, setBankModalVisible] = useState(false);
  const [countryModalVisible, setCountryModalVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('Pakistan');

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <CustomHeader title="Settings" onBackPress={() => navigation.goBack()} />

      {/* Profile Section */}
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <View style={styles.profileWrapper}>
          <ProfileDummy width={wp('20%')} height={wp('20%')} />
          <TouchableOpacity
            style={[styles.editIcon, { backgroundColor: colors.primary }]}
          >
            <PencilIcon width={wp('5%')} height={wp('5%')} />
          </TouchableOpacity>
        </View>
        <Text style={[styles.profileName, { color: colors.text }]}>
          John Doe
        </Text>
        <Text style={[styles.profileEmail, { color: colors.placeholder }]}>
          johndoe@example.com
        </Text>

        <TouchableOpacity
          style={styles.profileSettingRow}
          onPress={() => navigation.navigate('ProfileSetting')}
        >
          <View style={styles.row}>
            <View style={[styles.iconWrapper, { borderColor: colors.card }]}>
              <UserIcon width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.profileSettingText, { color: colors.text }]}>
              Profile Setting
            </Text>
          </View>
          <NextIcon width={wp('4%')} height={wp('4%')} />
        </TouchableOpacity>
      </View>

      {/* Automated Receipt Tracking */}
      <TouchableOpacity
        style={[
          styles.trackingCard,
          { backgroundColor: colors.secondary, borderColor: colors.primary },
        ]}
        onPress={() => navigation.navigate('AIEmailTracking')}
      >
        <View style={[styles.iconWrapper, { borderColor: colors.text }]}>
          <MailIcon width={wp('5%')} height={wp('5%')} />
        </View>
        <View style={{ marginLeft: wp('3%'), flex: 1 }}>
          <Text style={[styles.trackingTitle, { color: colors.text }]}>
            Automated receipt tracking
          </Text>
          <Text style={[styles.trackingDesc, { color: colors.placeholder }]}>
            Forward receipt emails to automatically add expenses to your account
          </Text>
        </View>
        <NextIcon width={wp('4%')} height={wp('4%')} />
      </TouchableOpacity>

      {/* Expense Settings */}
      <Text style={[styles.sectionTitle, { color: colors.placeholder }]}>
        Expenses Setting
      </Text>
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <View style={styles.listItem}>
          <View style={styles.row}>
            <View style={[styles.iconWrapper, { borderColor: colors.primary }]}>
              <FingerPrintIcon width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.listText, { color: colors.text }]}>
              Touch ID Login
            </Text>
          </View>
          <Switch value={true} thumbColor={colors.primary} />
        </View>

        <TouchableOpacity
          style={styles.listItem}
          onPress={() => setCountryModalVisible(true)}
        >
          <View style={styles.row}>
            <View style={[styles.iconWrapper, { borderColor: colors.primary }]}>
              <GlobeIcon width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.listText, { color: colors.text }]}>
              Country
            </Text>
          </View>
          <NextIcon width={wp('4%')} height={wp('4%')} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.listItem}>
          <View style={styles.row}>
            <View style={[styles.iconWrapper, { borderColor: colors.primary }]}>
              <CurrencyIcon width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.listText, { color: colors.text }]}>
              Currency
            </Text>
          </View>
          <Text style={[styles.listValue, { color: colors.placeholder }]}>
            PKR
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.listItem}
          onPress={() => setBankModalVisible(true)}
        >
          <View style={styles.row}>
            <View style={[styles.iconWrapper, { borderColor: colors.primary }]}>
              <BankIcon width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.listText, { color: colors.text }]}>
              Select Your Banks
            </Text>
          </View>
          <NextIcon width={wp('4%')} height={wp('4%')} />
        </TouchableOpacity>
      </View>

      {/* Support Section */}
      <Text style={[styles.sectionTitle, { color: colors.placeholder }]}>
        Support
      </Text>
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <TouchableOpacity style={styles.listItem}>
          <View style={styles.row}>
            <View style={[styles.iconWrapper, { borderColor: colors.primary }]}>
              <ImportIcon width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.listText, { color: colors.text }]}>
              Import Expenses
            </Text>
          </View>
          <NextIcon width={wp('4%')} height={wp('4%')} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.listItem}>
          <View style={styles.row}>
            <View style={[styles.iconWrapper, { borderColor: colors.primary }]}>
              <SupportIcon width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.listText, { color: colors.text }]}>
              Support & Feedback
            </Text>
          </View>
          <NextIcon width={wp('4%')} height={wp('4%')} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.listItem}>
          <View style={styles.row}>
            <View style={[styles.iconWrapper, { borderColor: colors.primary }]}>
              <UpdateIcon width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.listText, { color: colors.text }]}>
              Check for updates
            </Text>
          </View>
          <NextIcon width={wp('4%')} height={wp('4%')} />
        </TouchableOpacity>
      </View>

      {/* Theme Section */}
      <Text style={[styles.sectionTitle, { color: colors.placeholder }]}>
        Theme
      </Text>
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <View style={styles.listItem}>
          <View style={styles.row}>
            <View style={[styles.iconWrapper, { borderColor: colors.primary }]}>
              <DarkIcon width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.listText, { color: colors.text }]}>
              Dark Mode
            </Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            thumbColor={colors.primary}
          />
        </View>

        <View style={styles.listItem}>
          <View style={styles.row}>
            <View style={[styles.iconWrapper, { borderColor: colors.primary }]}>
              <BellIcon width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.listText, { color: colors.text }]}>
              Alerts and Reminders
            </Text>
          </View>
          <Switch
            value={alerts}
            onValueChange={setAlerts}
            thumbColor={alerts ? colors.primary : colors.border}
          />
        </View>
      </View>

      {/* Delete Account */}
      <TouchableOpacity
        style={[styles.deleteCard, { backgroundColor: colors.danger }]}
      >
        <View style={styles.row}>
          <DeleteIcon width={wp('6%')} height={wp('6%')} />
          <View style={{ marginLeft: wp('3%') }}>
            <Text style={styles.deleteTitle}>Delete Account</Text>
            <Text style={styles.deleteDesc}>
              Permanently remove your account and all data
            </Text>
          </View>
        </View>
        <NextIcon width={wp('4%')} height={wp('4%')} />
      </TouchableOpacity>

      {/* Logout */}
      <TouchableOpacity
        style={[styles.logoutCard, { backgroundColor: colors.secondary }]}
      >
        <LogoutIcon width={wp('6%')} height={wp('6%')} />
        <Text style={[styles.logoutText, { color: colors.text }]}>Logout</Text>
      </TouchableOpacity>

      {/* Country Modal */}
      <SelectCountryModal
        visible={countryModalVisible}
        selectedCountry={selectedCountry}
        onClose={() => setCountryModalVisible(false)}
        onSelect={item => {
          setSelectedCountry(item);
          setCountryModalVisible(false);
        }}
      />

      {/* Bank Modal */}
      <ConnectBankModal
        visible={bankModalVisible}
        onClose={() => setBankModalVisible(false)}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: wp('5%') },
  card: {
    alignItems: 'center',
    borderRadius: wp('4%'),
    paddingVertical: hp('3%'),
    marginBottom: hp('2%'),
  },
  profileWrapper: { position: 'relative' },
  editIcon: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    padding: wp('2%'),
    borderRadius: wp('5%'),
  },
  profileName: { marginTop: hp('1%'), fontSize: wp('5%'), fontWeight: '600' },
  profileEmail: { fontSize: wp('3.5%') },
  profileSettingRow: {
    marginTop: hp('2%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '80%',
    paddingVertical: hp('1.5%'),
  },
  profileSettingText: { fontSize: wp('3.8%'), marginLeft: wp('2%') },
  trackingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('2%'),
    borderWidth: 1,
  },
  trackingTitle: { fontSize: wp('3.8%'), fontWeight: '500' },
  trackingDesc: { fontSize: wp('3%') },
  section: {
    marginTop: hp('1%'),
    padding: wp('2%'),
    borderRadius: wp('3%'),
    marginBottom: hp('2%'),
  },
  sectionTitle: {
    fontSize: wp('4%'),
    fontWeight: '600',
    marginVertical: hp('1%'),
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp('2%'),
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  iconWrapper: {
    width: wp('9%'),
    height: wp('9%'),
    borderRadius: wp('3%'),
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp('3%'),
  },
  listText: { fontSize: wp('3.8%') },
  listValue: { fontSize: wp('3.8%') },
  deleteCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('2%'),
  },
  deleteTitle: { color: '#fff', fontSize: wp('4%'), fontWeight: '600' },
  deleteDesc: { color: '#fff', fontSize: wp('3%') },
  logoutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: wp('4%'),
    borderRadius: wp('3%'),
  },
  logoutText: { fontSize: wp('4%'), marginLeft: wp('2%') },
});

export default SettingsScreen;
