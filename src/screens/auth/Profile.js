import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomButton from '../../components/CustomButton';

// SVGs
import ProfileDummy from '../../assets/svgs/profile-dum.svg';
import Edit from '../../assets/svgs/pencil.svg';
import UserIconDark from '../../assets/svgs/user.svg';
import UserIconLight from '../../assets/svgs/user-light.svg';
import LocationIconDark from '../../assets/svgs/location.svg';
import LocationIconLight from '../../assets/svgs/location-light.svg';
import BankIconDark from '../../assets/svgs/bank.svg';
import BankIconLight from '../../assets/svgs/bank-light.svg';
import ArrowDown from '../../assets/svgs/arrow-next.svg';
import Gallery from '../../assets/svgs/gallery.svg';
import Camera from '../../assets/svgs/camera.svg';
import Close from '../../assets/svgs/close.svg';

// Modals
import SelectCountryModal from '../../components/SelectCountryModal';
import ConnectBankModal from '../../components/ConnectBankModal';

const ProfileScreen = ({ navigation }) => {
  const colors = useTheme();
  const [isCountryModalVisible, setCountryModalVisible] = useState(false);
  const [isBankModalVisible, setBankModalVisible] = useState(false);
  const [isUploadModalVisible, setUploadModalVisible] = useState(false);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Profile Card */}
      <View style={[styles.profileCard, { backgroundColor: colors.card }]}>
        <View style={styles.profileWrapper}>
          <ProfileDummy width={wp(20)} height={wp(20)} />
          <TouchableOpacity
            style={[styles.editBtn, { backgroundColor: colors.primary }]}
            onPress={() => setUploadModalVisible(true)}
          >
            <Edit width={wp(4.5)} height={wp(4.5)} />
          </TouchableOpacity>
        </View>

        <Text style={[styles.name, { color: colors.text }]}>John Doe</Text>
        <Text style={[styles.email, { color: colors.placeholder }]}>
          johndoe@example.com
        </Text>
      </View>

      {/* Option List */}
      <View style={styles.optionContainer}>
        {/* Personal Info */}
        <TouchableOpacity
          style={styles.optionRow}
          onPress={() => navigation.navigate('PersonalInfo')}
          activeOpacity={0.8}
        >
          <View style={styles.optionLeft}>
            <View style={[styles.iconBox, { borderColor: colors.primary }]}>
              {colors.isDark ? (
                <UserIconDark width={wp(5)} height={wp(5)} />
              ) : (
                <UserIconLight width={wp(5)} height={wp(5)} />
              )}
            </View>
            <Text style={[styles.optionText, { color: colors.text }]}>
              Personal Information
            </Text>
          </View>
          <ArrowDown width={wp(4)} height={wp(4)} />
        </TouchableOpacity>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Country */}
        <TouchableOpacity
          style={styles.optionRow}
          onPress={() => setCountryModalVisible(true)}
          activeOpacity={0.8}
        >
          <View style={styles.optionLeft}>
            <View style={[styles.iconBox, { borderColor: colors.primary }]}>
              {colors.isDark ? (
                <LocationIconDark width={wp(5)} height={wp(5)} />
              ) : (
                <LocationIconLight width={wp(5)} height={wp(5)} />
              )}
            </View>
            <Text style={[styles.optionText, { color: colors.text }]}>
              Choose Your Country
            </Text>
          </View>
          <ArrowDown width={wp(4)} height={wp(4)} />
        </TouchableOpacity>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Bank */}
        <TouchableOpacity
          style={styles.optionRow}
          onPress={() => setBankModalVisible(true)}
          activeOpacity={0.8}
        >
          <View style={styles.optionLeft}>
            <View style={[styles.iconBox, { borderColor: colors.primary }]}>
              {colors.isDark ? (
                <BankIconDark width={wp(5)} height={wp(5)} />
              ) : (
                <BankIconLight width={wp(5)} height={wp(5)} />
              )}
            </View>
            <Text style={[styles.optionText, { color: colors.text }]}>
              Choose Your Bank
            </Text>
          </View>
          <ArrowDown width={wp(4)} height={wp(4)} />
        </TouchableOpacity>
      </View>

      {/* Next Button */}
      <CustomButton
        title="Next"
        onPress={() => console.log('Next pressed')}
        style={styles.nextBtn}
      />

      {/* Upload Modal */}
      <Modal
        transparent
        visible={isUploadModalVisible}
        animationType="fade"
        onRequestClose={() => setUploadModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[styles.modalContainer, { backgroundColor: colors.card }]}
          >
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setUploadModalVisible(false)}
            >
              <Close width={wp(5)} height={wp(5)} />
            </TouchableOpacity>
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              Upload Photo
            </Text>
            <View style={styles.uploadOptions}>
              <TouchableOpacity style={styles.option}>
                <Gallery width={wp(10)} height={wp(10)} />
                <Text style={[styles.optionLabel, { color: colors.text }]}>
                  Gallery
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option}>
                <Camera width={wp(10)} height={wp(10)} />
                <Text style={[styles.optionLabel, { color: colors.text }]}>
                  Camera
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modals */}
      <SelectCountryModal
        visible={isCountryModalVisible}
        onClose={() => setCountryModalVisible(false)}
      />
      <ConnectBankModal
        visible={isBankModalVisible}
        onClose={() => setBankModalVisible(false)}
      />
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },

  profileCard: {
    width: wp(90),
    borderRadius: wp(4),
    alignItems: 'center',
    paddingVertical: hp(4),
    marginTop: hp(5),
  },

  profileWrapper: { position: 'relative' },

  editBtn: {
    position: 'absolute',
    bottom: 0,
    right: wp(1),
    borderRadius: wp(3),
    padding: wp(1),
  },

  name: {
    fontSize: wp(5),
    fontWeight: '600',
    marginTop: hp(1.5),
  },

  email: {
    fontSize: wp(3.7),
    marginTop: hp(0.5),
  },

  optionContainer: {
    width: wp(90),
    borderRadius: wp(3),
    marginTop: hp(3),
    paddingVertical: hp(1),
  },

  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp(2),
    paddingHorizontal: wp(4),
  },

  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconBox: {
    width: wp(9),
    height: wp(9),
    borderWidth: 1,
    borderRadius: wp(2),
    alignItems: 'center',
    justifyContent: 'center',
  },

  optionText: {
    fontSize: wp(4),
    fontWeight: '500',
    marginLeft: wp(3),
  },

  divider: {
    height: 1,
    width: wp(90),
    alignSelf: 'center',
  },

  nextBtn: {
    width: wp(90),
    alignSelf: 'center',
    marginTop: hp(20),
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },

  modalContainer: {
    width: wp(80),
    borderRadius: wp(5),
    paddingVertical: hp(4),
    alignItems: 'center',
    elevation: 10,
  },

  closeBtn: {
    position: 'absolute',
    top: hp(1.5),
    right: wp(3),
  },

  modalTitle: {
    fontSize: wp(5),
    fontWeight: '600',
    marginBottom: hp(3),
  },

  uploadOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
  },

  option: {
    alignItems: 'center',
  },

  optionLabel: {
    fontSize: wp(3.6),
    marginTop: hp(1),
  },
});
