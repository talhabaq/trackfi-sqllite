import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  FlatList,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';
import { Calendar } from 'react-native-calendars';

// Custom Components
import CustomHeader from '../../components/CustomHeader';
import CustomTextInput from '../../components/CustomTextInput';

// SVGs
import ProfileDummy from '../../assets/svgs/profile-dum.svg';
import Edit from '../../assets/svgs/pencil.svg';
import CalendarIcon from '../../assets/svgs/calendar.svg';
import DropDownIcon from '../../assets/svgs/grey-down.svg';
import TickIcon from '../../assets/svgs/tick.svg';
import CrossDark from '../../assets/svgs/close.svg';

const ProfileSetting = ({ navigation }) => {
  const colors = useTheme();
  const isDark = colors.mode === 'dark';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [profession, setProfession] = useState('');
  const [gender, setGender] = useState('');
  const [income, setIncome] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState('');

  const professions = [
    'Freelancer',
    'Salaried Employee',
    'Business Owner',
    'Student',
  ];
  const genders = ['Male', 'Female', 'Other'];
  const incomes = ['Business Income', 'Salary', 'Freelance'];

  const openModal = type => {
    setModalType(type);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setModalType('');
  };

  const handleSelect = value => {
    if (modalType === 'Profession') setProfession(value);
    if (modalType === 'Gender') setGender(value);
    if (modalType === 'Income') setIncome(value);
    closeModal();
  };

  const getOptions = () => {
    switch (modalType) {
      case 'Profession':
        return professions;
      case 'Gender':
        return genders;
      case 'Income':
        return incomes;
      default:
        return [];
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <CustomHeader
        title="Profile Setting"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: hp('5%') }}
      >
        {/* Profile Picture Section */}
        <View style={[styles.profileCard, { backgroundColor: colors.card }]}>
          <View style={styles.profileWrapper}>
            <ProfileDummy width={wp(22)} height={wp(22)} />
            <TouchableOpacity
              style={[styles.editBtn, { backgroundColor: colors.primary }]}
            >
              <Edit width={wp(4.5)} height={wp(4.5)} />
            </TouchableOpacity>
          </View>

          <Text style={[styles.name, { color: colors.text }]}>John Doe</Text>
          <Text style={[styles.email, { color: colors.placeholder }]}>
            johndoe@example.com
          </Text>
        </View>

        {/* Input Fields */}
        <Text style={[styles.label, { color: colors.text }]}>Name</Text>
        <CustomTextInput
          value={name}
          onChangeText={setName}
          placeholder="Enter your full name"
        />

        <Text style={[styles.label, { color: colors.text }]}>Email</Text>
        <CustomTextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
        />

        <Text style={[styles.label, { color: colors.text }]}>
          Date of Birth
        </Text>
        <TouchableOpacity
          style={styles.dropdownContainer(colors)}
          activeOpacity={0.8}
          onPress={() => openModal('DOB')}
        >
          <Text style={{ color: dob ? colors.text : colors.placeholder }}>
            {dob || 'Select your date of birth'}
          </Text>
          <CalendarIcon width={wp('5%')} height={wp('5%')} />
        </TouchableOpacity>

        <Text style={[styles.label, { color: colors.text }]}>Profession</Text>
        <TouchableOpacity
          style={styles.dropdownContainer(colors)}
          activeOpacity={0.8}
          onPress={() => openModal('Profession')}
        >
          <Text
            style={{ color: profession ? colors.text : colors.placeholder }}
          >
            {profession || 'Select your profession'}
          </Text>
          <DropDownIcon width={wp('5%')} height={wp('5%')} />
        </TouchableOpacity>

        <Text style={[styles.label, { color: colors.text }]}>Gender</Text>
        <TouchableOpacity
          style={styles.dropdownContainer(colors)}
          activeOpacity={0.8}
          onPress={() => openModal('Gender')}
        >
          <Text style={{ color: gender ? colors.text : colors.placeholder }}>
            {gender || 'Select your gender'}
          </Text>
          <DropDownIcon width={wp('5%')} height={wp('5%')} />
        </TouchableOpacity>

        <Text style={[styles.label, { color: colors.text }]}>
          Source of Income
        </Text>
        <TouchableOpacity
          style={styles.dropdownContainer(colors)}
          activeOpacity={0.8}
          onPress={() => openModal('Income')}
        >
          <Text style={{ color: income ? colors.text : colors.placeholder }}>
            {income || 'Select your source of income'}
          </Text>
          <DropDownIcon width={wp('5%')} height={wp('5%')} />
        </TouchableOpacity>
      </ScrollView>

      {/* Modal for Date Picker / Dropdown */}
      <Modal
        transparent
        visible={modalVisible}
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[styles.modalContainer, { backgroundColor: colors.card }]}
          >
            {modalType === 'DOB' ? (
              <>
                <View style={styles.modalHeader}>
                  <Text style={[styles.modalTitle, { color: colors.text }]}>
                    Select Date of Birth
                  </Text>
                  <TouchableOpacity onPress={closeModal}>
                    <CrossDark width={wp('5%')} height={wp('5%')} />
                  </TouchableOpacity>
                </View>

                <Calendar
                  theme={{
                    backgroundColor: colors.card,
                    calendarBackground: colors.card,
                    textSectionTitleColor: colors.text,
                    dayTextColor: colors.text,
                    monthTextColor: colors.primary,
                    textDisabledColor: colors.border,
                    todayTextColor: colors.primary,
                    selectedDayBackgroundColor: colors.primary,
                    selectedDayTextColor: '#FFF',
                    arrowColor: colors.primary,
                  }}
                  maxDate={new Date().toISOString().split('T')[0]}
                  onDayPress={day => {
                    setDob(day.dateString);
                    closeModal();
                  }}
                  markedDates={{
                    [dob]: {
                      selected: true,
                      selectedColor: colors.primary,
                    },
                  }}
                />
              </>
            ) : (
              <>
                <View style={styles.modalHeader}>
                  <Text style={[styles.modalTitle, { color: colors.text }]}>
                    {modalType === 'Income'
                      ? 'Source of Income'
                      : `Select ${modalType}`}
                  </Text>

                  <TouchableOpacity onPress={closeModal}>
                    <CrossDark width={wp('5%')} height={wp('5%')} />
                  </TouchableOpacity>
                </View>

                <FlatList
                  data={getOptions()}
                  keyExtractor={item => item}
                  renderItem={({ item }) => {
                    const isSelected =
                      (modalType === 'Profession' && item === profession) ||
                      (modalType === 'Gender' && item === gender) ||
                      (modalType === 'Income' && item === income);

                    return (
                      <TouchableOpacity
                        onPress={() => handleSelect(item)}
                        style={styles.optionRow}
                        activeOpacity={0.7}
                      >
                        <Text
                          style={[styles.optionText, { color: colors.text }]}
                        >
                          {item}
                        </Text>
                        {isSelected && (
                          <TickIcon
                            width={wp('5%')}
                            height={wp('5%')}
                            fill={colors.primary}
                          />
                        )}
                      </TouchableOpacity>
                    );
                  }}
                  ItemSeparatorComponent={() => (
                    <View
                      style={{
                        height: 1,
                        backgroundColor: colors.border,
                      }}
                    />
                  )}
                />
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ProfileSetting;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp('5%'),
    paddingTop: hp('2%'),
  },
  profileCard: {
    alignItems: 'center',
    borderRadius: wp('4%'),
    paddingVertical: hp('4%'),
    marginVertical: hp('3%'),
  },
  profileWrapper: {
    position: 'relative',
  },
  editBtn: {
    position: 'absolute',
    bottom: 0,
    right: wp('2%'),
    borderRadius: wp('5%'),
    padding: wp('1.2%'),
  },
  name: {
    fontSize: wp('4.8%'),
    fontWeight: '600',
    marginTop: hp('1.5%'),
  },
  email: {
    fontSize: wp('3.7%'),
    marginTop: hp('0.5%'),
  },
  label: {
    fontSize: wp('4%'),
    fontWeight: '500',
    marginTop: hp('1.5%'),
    marginBottom: hp('0.5%'),
  },
  dropdownContainer: colors => ({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: wp('3%'),
    paddingVertical: hp('1.8%'),
    paddingHorizontal: wp('3%'),
    marginBottom: hp('1%'),
  }),
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  modalContainer: {
    borderTopLeftRadius: wp('5%'),
    borderTopRightRadius: wp('5%'),
    padding: wp('5%'),
    maxHeight: hp('70%'),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  modalTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp('1.5%'),
  },
  optionText: {
    fontSize: wp('4%'),
  },
});
