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
import CustomTextInput from '../../components/CustomTextInput';
import CustomButton from '../../components/CustomButton';
import CustomHeader from '../../components/CustomHeader';
import CustomCalendarModal from '../../components/CustomCalendarModal';
import CalendarIcon from '../../assets/svgs/calender.svg';
import FoodIcon from '../../assets/svgs/food.svg';
import TransportIcon from '../../assets/svgs/transport.svg';
import ShoppingIcon from '../../assets/svgs/shopping.svg';
import EntertainmentIcon from '../../assets/svgs/entertainment.svg';
import BillsIcon from '../../assets/svgs/bills.svg';
import HealthcareIcon from '../../assets/svgs/health.svg';

const categories = [
  { key: 'food', title: 'Food & Dining', icon: FoodIcon },
  { key: 'transport', title: 'Transportation', icon: TransportIcon },
  { key: 'shopping', title: 'Shopping', icon: ShoppingIcon },
  { key: 'entertainment', title: 'Entertainment', icon: EntertainmentIcon },
  { key: 'bills', title: 'Bills & Utilities', icon: BillsIcon },
  { key: 'health', title: 'Healthcare', icon: HealthcareIcon },
];

const AddGoalScreen = ({ navigation }) => {
  const colors = useTheme();
  const [goalName, setGoalName] = useState('');
  const [goalAmount, setGoalAmount] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [calendarVisible, setCalendarVisible] = useState(false);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <CustomHeader title="Add Goal" onBackPress={() => navigation.goBack()} />
      <ScrollView
        contentContainerStyle={{ paddingBottom: hp('5%') }}
        showsVerticalScrollIndicator={false}
      >
        <CustomTextInput
          value={goalName}
          onChangeText={setGoalName}
          placeholder="e.g New Car"
        />
        <CustomTextInput
          value={goalAmount}
          onChangeText={setGoalAmount}
          placeholder="RS 10,000"
        />
        <TouchableOpacity
          style={[styles.dateInput, { borderColor: colors.border }]}
          onPress={() => setCalendarVisible(true)}
        >
          <Text
            style={{
              color: selectedDate ? colors.text : colors.text + '80',
              fontSize: wp('4%'),
            }}
          >
            {selectedDate || 'Select Date'}
          </Text>
          <CalendarIcon width={wp('6%')} height={wp('6%')} fill={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Category *
        </Text>
        <View style={styles.categoryGrid}>
          {categories.map(item => {
            const Icon = item.icon;
            const isSelected = selectedCategory === item.key;
            return (
              <TouchableOpacity
                key={item.key}
                onPress={() => setSelectedCategory(item.key)}
                style={[
                  styles.categoryItem,
                  {
                    backgroundColor: colors.card,
                    borderColor: isSelected ? colors.primary : colors.border,
                    borderWidth: isSelected ? 1 : 0,
                  },
                ]}
                activeOpacity={0.8}
              >
                <View
                  style={[
                    styles.iconWrapper,
                    { backgroundColor: colors.primary },
                  ]}
                >
                  <Icon width={wp('5%')} height={wp('5%')} />
                </View>
                <Text style={[styles.categoryText, { color: colors.text }]}>
                  {item.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <CustomButton
          title="Add Goal"
          onPress={() => console.log('Goal Added')}
          style={styles.btn}
        />
      </ScrollView>
      <CustomCalendarModal
        visible={calendarVisible}
        onClose={() => setCalendarVisible(false)}
        selectedDate={selectedDate}
        onDateSelect={date => setSelectedDate(date)}
      />
    </View>
  );
};

export default AddGoalScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp('4%'),
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: wp('3%'),
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('1.8%'),
    marginVertical: hp('1%'),
  },
  sectionTitle: {
    fontSize: wp('4%'),
    fontWeight: '600',
    marginTop: hp('2%'),
    marginBottom: hp('1%'),
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    borderRadius: wp('3%'),
    paddingVertical: hp('1.5%'),
    paddingHorizontal: wp('3%'),
    marginBottom: hp('1.5%'),
  },
  iconWrapper: {
    width: wp('9%'),
    height: wp('9%'),
    borderRadius: wp('5%'),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp('2.5%'),
  },
  categoryText: {
    fontSize: wp('3.5%'),
    fontWeight: '500',
  },
  btn: {
    marginTop: hp('20%'),
  },
});
