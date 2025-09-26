import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';
import CustomHeader from '../../components/CustomHeader';

// SVG Icons
import FoodIcon from '../../assets/svgs/food.svg';
import CalendarIcon from '../../assets/svgs/calendar.svg';
import MerchantIcon from '../../assets/svgs/merchant.svg';
import CardIcon from '../../assets/svgs/card.svg';
import LocationIcon from '../../assets/svgs/location.svg';
import CategoryIcon from '../../assets/svgs/category.svg';

const ExpenseDetail = ({ navigation }) => {
  const colors = useTheme();
  const isDark = colors.mode === 'dark';

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <CustomHeader
        title="Expense Detail"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={{ paddingBottom: hp('4%') }}>
        {/* Expense Card */}
        <View style={[styles.expenseCard, { backgroundColor: colors.card }]}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: colors.primary + '33' },
            ]}
          >
            <FoodIcon
              width={wp('8%')}
              height={wp('8%')}
              stroke={colors.primary}
              fill="none"
            />
          </View>

          <Text style={[styles.amount, { color: colors.text }]}>-${4.5}</Text>
          <Text
            style={[
              styles.merchant,
              { color: isDark ? colors.secondary : colors.text },
            ]}
          >
            Starbucks Coffee
          </Text>

          {/* Tags */}
          <View style={styles.tagContainer}>
            <View
              style={[styles.tag, { backgroundColor: colors.secondary + '33' }]}
            >
              <Text style={[styles.tagText, { color: colors.text }]}>
                Food & Dining
              </Text>
            </View>
            <View
              style={[styles.tag, { backgroundColor: colors.primary + '20' }]}
            >
              <Text style={[styles.tagText, { color: colors.primary }]}>
                Completed
              </Text>
            </View>
          </View>
        </View>

        {/* Transaction Details */}
        <View style={styles.detailsContainer}>
          <Text style={[styles.detailsTitle, { color: colors.text }]}>
            Transaction Details
          </Text>

          {[
            { label: 'Date & Time', value: '2024-02-14', Icon: CalendarIcon },
            {
              label: 'Merchant',
              value: 'Starbucks Coffee #4521',
              Icon: MerchantIcon,
            },
            {
              label: 'Payment Method',
              value: 'Chase Credit Card',
              Icon: CardIcon,
            },
            {
              label: 'Location',
              value: '123 Main Street, New York, NY',
              Icon: LocationIcon,
            },
            {
              label: 'Category',
              value: 'Food & Dining / Coffee & Tea',
              Icon: CategoryIcon,
            },
          ].map((item, index) => (
            <View
              key={index}
              style={[styles.detailItem, { borderBottomColor: colors.border }]}
            >
              {/* Icon Wrapper with border */}
              <View
                style={[styles.iconWrapper, { borderColor: colors.primary }]}
              >
                <item.Icon
                  width={wp('4.5%')}
                  height={wp('4.5%')}
                  stroke={colors.text}
                  fill="none"
                />
              </View>

              {/* Texts */}
              <View style={styles.detailTextContainer}>
                <Text style={[styles.detailLabel, { color: colors.primary }]}>
                  {item.label}
                </Text>
                <Text style={[styles.detailValue, { color: colors.text }]}>
                  {item.value}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Description & Notes Section */}
        <View style={[styles.notesContainer, { backgroundColor: colors.card }]}>
          <Text style={[styles.detailsTitle, { color: colors.text }]}>
            Description $ Notes
          </Text>
          <Text style={[styles.inputLabel, { color: colors.secondary }]}>
            Description
          </Text>
          <TextInput
            placeholder="Add a note..."
            placeholderTextColor={colors.secondary}
            multiline
            style={[
              styles.textInput,
              {
                color: colors.text,
                borderColor: colors.border,
              },
            ]}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  expenseCard: {
    marginHorizontal: wp('4%'),
    marginTop: hp('2%'),
    borderRadius: wp('3%'),
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('4%'),
    alignItems: 'center',
  },
  iconCircle: {
    width: wp('16%'),
    height: wp('16%'),
    borderRadius: wp('8%'),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp('1.5%'),
  },
  amount: {
    fontSize: wp('6%'),
    fontWeight: '700',
    marginBottom: hp('0.5%'),
  },
  merchant: {
    fontSize: wp('4%'),
    marginBottom: hp('2%'),
  },
  tagContainer: {
    flexDirection: 'row',
    gap: wp('2%'),
  },
  tag: {
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('0.5%'),
    borderRadius: wp('5%'),
  },
  tagText: {
    fontSize: wp('3.5%'),
    fontWeight: '500',
  },
  detailsContainer: {
    marginTop: hp('3%'),
    marginHorizontal: wp('4%'),
    borderRadius: wp('3%'),
    padding: wp('4%'),
  },
  detailsTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
    marginBottom: hp('2%'),
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp('1.5%'),
    borderBottomWidth: 1,
    gap: wp('4%'),
  },
  iconWrapper: {
    width: wp('9%'),
    height: wp('9%'),
    borderRadius: wp('4.5%'),
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailTextContainer: {
    flex: 1,
  },
  detailLabel: {
    fontSize: wp('3.5%'),
    fontWeight: '500',
    marginBottom: hp('0.5%'),
  },
  detailValue: {
    fontSize: wp('3.8%'),
  },
  notesContainer: {
    marginTop: hp('3%'),
    marginHorizontal: wp('4%'),
    borderRadius: wp('3%'),
    padding: wp('4%'),
  },
  inputLabel: {
    fontSize: wp('3.5%'),
    marginBottom: hp('1%'),
  },
  textInput: {
    borderWidth: 1,
    borderRadius: wp('2%'),
    padding: wp('3%'),
    fontSize: wp('3.8%'),
    minHeight: hp('10%'),
    textAlignVertical: 'top',
  },
});

export default ExpenseDetail;
