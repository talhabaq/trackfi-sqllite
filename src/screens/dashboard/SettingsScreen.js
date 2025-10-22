import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
  Alert,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';
import { clearSession, getSession, deleteAccount } from '../../utils/database';
import { resetToAuth } from '../../navigation/NavigationService';

// Components
import CustomHeader from '../../components/CustomHeader';
import SelectCountryModal from '../../components/SelectCountryModal';
import ConnectBankModal from '../../components/ConnectBankModal';
import { showMessage } from 'react-native-flash-message';
// SVGs (Dark)
import ProfileDummy from '../../assets/svgs/profile-dummy.svg';
import PencilIcon from '../../assets/svgs/pencil.svg';
import MailDark from '../../assets/svgs/mail.svg';
import FingerDark from '../../assets/svgs/fingerprint.svg';
import GlobeDark from '../../assets/svgs/globe.svg';
import CurrencyDark from '../../assets/svgs/currency.svg';
import BankDark from '../../assets/svgs/bank.svg';
import UserDark from '../../assets/svgs/user.svg';
import NextDark from '../../assets/svgs/next.svg';
import ImportDark from '../../assets/svgs/import.svg';
import SupportDark from '../../assets/svgs/support.svg';
import UpdateDark from '../../assets/svgs/update.svg';
import DarkModeDark from '../../assets/svgs/dark.svg';
import BellDark from '../../assets/svgs/bell.svg';
import LogoutDark from '../../assets/svgs/logout.svg';
import DeleteDark from '../../assets/svgs/delete.svg';

// SVGs (Light)
import MailLight from '../../assets/svgs/mail.svg';
import FingerLight from '../../assets/svgs/fingerprint-light.svg';
import GlobeLight from '../../assets/svgs/globe-light.svg';
import CurrencyLight from '../../assets/svgs/currency-light.svg';
import BankLight from '../../assets/svgs/bank-light.svg';
import UserLight from '../../assets/svgs/user-light.svg';
import NextLight from '../../assets/svgs/next.svg';
import ImportLight from '../../assets/svgs/import-light.svg';
import SupportLight from '../../assets/svgs/support-light.svg';
import UpdateLight from '../../assets/svgs/update-light.svg';
import DarkModeLight from '../../assets/svgs/dark-light.svg';
import BellLight from '../../assets/svgs/bell-light.svg';
import LogoutLight from '../../assets/svgs/logout.svg';
import DeleteLight from '../../assets/svgs/delete.svg';

const SettingsScreen = ({ navigation, setIsLoggedIn }) => {
  const { isDark, toggleTheme, ...colors } = useTheme();
  const [alerts, setAlerts] = useState(false);
  const [bankModalVisible, setBankModalVisible] = useState(false);
  const [countryModalVisible, setCountryModalVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('Pakistan');

  // Unified icons based on theme
  const Icons = {
    Mail: isDark ? MailDark : MailLight,
    Finger: isDark ? FingerDark : FingerLight,
    Globe: isDark ? GlobeDark : GlobeLight,
    Currency: isDark ? CurrencyDark : CurrencyLight,
    Bank: isDark ? BankDark : BankLight,
    User: isDark ? UserDark : UserLight,
    Next: isDark ? NextDark : NextLight,
    Import: isDark ? ImportDark : ImportLight,
    Support: isDark ? SupportDark : SupportLight,
    Update: isDark ? UpdateDark : UpdateLight,
    DarkMode: isDark ? DarkModeDark : DarkModeLight,
    Bell: isDark ? BellDark : BellLight,
    Logout: isDark ? LogoutDark : LogoutLight,
    Delete: isDark ? DeleteDark : DeleteLight,
  };
  const handleLogout = () => {
    Alert.alert('Confirm Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          console.log('⚙️ Logout pressed');
          await clearSession();
          console.log('✅ Session cleared');
          setIsLoggedIn(false); 
          showMessage({ message: 'Logged out successfully', type: 'success' });
        },
      },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Confirm Delete',
      'This will permanently delete your account and all data.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const email = await getSession();
            if (email) {
              await deleteAccount(email);
              setIsLoggedIn(false); // ✅ Simple state change hi enough hai
              showMessage({
                message: 'Account deleted successfully',
                type: 'danger',
              });
            } else {
              showMessage({ message: 'No account found', type: 'warning' });
            }
          },
        },
      ],
    );
  };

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
              <Icons.User width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.profileSettingText, { color: colors.text }]}>
              Profile Setting
            </Text>
          </View>
          <Icons.Next width={wp('4%')} height={wp('4%')} />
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
          <Icons.Mail width={wp('5%')} height={wp('5%')} />
        </View>
        <View style={{ marginLeft: wp('3%'), flex: 1 }}>
          <Text style={[styles.trackingTitle, { color: colors.text }]}>
            Automated receipt tracking
          </Text>
          <Text style={[styles.trackingDesc, { color: colors.placeholder }]}>
            Forward receipt emails to automatically add expenses to your account
          </Text>
        </View>
        <Icons.Next width={wp('4%')} height={wp('4%')} />
      </TouchableOpacity>

      {/* Expense Settings */}
      <Text style={[styles.sectionTitle, { color: colors.placeholder }]}>
        Expenses Setting
      </Text>
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <View style={styles.listItem}>
          <View style={styles.row}>
            <View style={[styles.iconWrapper, { borderColor: colors.primary }]}>
              <Icons.Finger width={wp('5%')} height={wp('5%')} />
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
              <Icons.Globe width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.listText, { color: colors.text }]}>
              Country
            </Text>
          </View>
          <Icons.Next width={wp('4%')} height={wp('4%')} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.listItem}>
          <View style={styles.row}>
            <View style={[styles.iconWrapper, { borderColor: colors.primary }]}>
              <Icons.Currency width={wp('5%')} height={wp('5%')} />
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
              <Icons.Bank width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.listText, { color: colors.text }]}>
              Select Your Banks
            </Text>
          </View>
          <Icons.Next width={wp('4%')} height={wp('4%')} />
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
              <Icons.Import width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.listText, { color: colors.text }]}>
              Import Expenses
            </Text>
          </View>
          <Icons.Next width={wp('4%')} height={wp('4%')} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.listItem}>
          <View style={styles.row}>
            <View style={[styles.iconWrapper, { borderColor: colors.primary }]}>
              <Icons.Support width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.listText, { color: colors.text }]}>
              Support & Feedback
            </Text>
          </View>
          <Icons.Next width={wp('4%')} height={wp('4%')} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.listItem}>
          <View style={styles.row}>
            <View style={[styles.iconWrapper, { borderColor: colors.primary }]}>
              <Icons.Update width={wp('5%')} height={wp('5%')} />
            </View>
            <Text style={[styles.listText, { color: colors.text }]}>
              Check for updates
            </Text>
          </View>
          <Icons.Next width={wp('4%')} height={wp('4%')} />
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
              <Icons.DarkMode width={wp('5%')} height={wp('5%')} />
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
              <Icons.Bell width={wp('5%')} height={wp('5%')} />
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

      {/* Redesigned Delete Account */}
      <TouchableOpacity
        onPress={handleDeleteAccount}
        style={[
          styles.deleteCardContainer,
          {
            backgroundColor: isDark ? '#2B1A1A' : '#FFEAEA',
            borderColor: isDark ? '#FF4D4D' : '#FFB3B3',
          },
        ]}
      >
        <View style={styles.deleteRow}>
          <Icons.Delete width={wp('5.5%')} height={wp('5.5%')} />
          <View style={{ marginLeft: wp('3%') }}>
            <Text
              style={[
                styles.deleteTitleText,
                { color: isDark ? '#FF6B6B' : '#E60000' },
              ]}
            >
              Delete Account
            </Text>
            <Text
              style={[
                styles.deleteDescription,
                { color: isDark ? '#FFB3B3' : '#A10000' },
              ]}
            >
              Permanently remove your account and all data
            </Text>
          </View>
        </View>
        <Icons.Next width={wp('4%')} height={wp('4%')} />
      </TouchableOpacity>

      {/* Redesigned Logout */}
      <TouchableOpacity
        onPress={handleLogout}
        style={[
          styles.logoutContainer,
          { backgroundColor: isDark ? '#1E1E1E' : '#EAF9EE' },
        ]}
      >
        <Icons.Logout width={wp('5.5%')} height={wp('5.5%')} />
        <Text
          style={[
            styles.logoutLabel,
            { color: isDark ? '#FFFFFF' : '#000000' },
          ]}
        >
          Logout
        </Text>
      </TouchableOpacity>

      {/* Modals */}
      <SelectCountryModal
        visible={countryModalVisible}
        selectedCountry={selectedCountry}
        onClose={() => setCountryModalVisible(false)}
        onSelect={item => {
          setSelectedCountry(item);
          setCountryModalVisible(false);
        }}
      />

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

  // ✅ Redesigned Delete Card
  deleteCardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    borderWidth: 1,
    marginBottom: hp('2%'),
  },
  deleteRow: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  deleteTitleText: { fontSize: wp('4%'), fontWeight: '600' },
  deleteDescription: { fontSize: wp('3%'), marginTop: wp('1%') },

  // ✅ Redesigned Logout
  logoutContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: wp('4%'),
    borderRadius: wp('3%'),
    marginBottom: hp('5%'),
    gap: wp('2%'),
  },
  logoutLabel: { fontSize: wp('4%'), fontWeight: '500' },
});

export default SettingsScreen;
