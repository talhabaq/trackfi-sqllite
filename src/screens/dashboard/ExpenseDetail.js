import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';
import CustomHeader from '../../components/CustomHeader';
import CustomTextInput from '../../components/CustomTextInput';
import CustomButton from '../../components/CustomButton';

// Dark Theme SVG Icons
import FoodIcon from '../../assets/svgs/food.svg';
import CalendarIcon from '../../assets/svgs/calendar.svg';
import MerchantIcon from '../../assets/svgs/merchant.svg';
import CardIcon from '../../assets/svgs/card.svg';
import LocationIcon from '../../assets/svgs/location.svg';
import CategoryIcon from '../../assets/svgs/category.svg';
import ShareIcon from '../../assets/svgs/share.svg';
import DownloadIcon from '../../assets/svgs/download.svg';
import ArrowRight from '../../assets/svgs/arrow-right.svg';
import CloseIcon from '../../assets/svgs/close.svg';

// Light Theme SVG Icons
import FoodIconLight from '../../assets/svgs/food.svg';
import CalendarIconLight from '../../assets/svgs/calendar-light.svg';
import MerchantIconLight from '../../assets/svgs/merchant-light.svg';
import CardIconLight from '../../assets/svgs/card-light.svg';
import LocationIconLight from '../../assets/svgs/location-light.svg';
import CategoryIconLight from '../../assets/svgs/category-light.svg';

const ExpenseDetail = ({ navigation }) => {
  const colors = useTheme();
  const isDark = colors.mode === 'dark';

  const [description, setDescription] = useState('');
  const [notes, setNotes] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  // Conditionally set icons based on theme
  const icons = {
    calendar: isDark ? CalendarIcon : CalendarIconLight,
    merchant: isDark ? MerchantIcon : MerchantIconLight,
    card: isDark ? CardIcon : CardIconLight,
    location: isDark ? LocationIcon : LocationIconLight,
    category: isDark ? CategoryIcon : CategoryIconLight,
  };

  const FoodUsed = isDark ? FoodIcon : FoodIconLight;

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
            <FoodUsed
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
        <View
          style={[styles.detailsContainer, { backgroundColor: colors.card }]}
        >
          <Text style={[styles.detailsTitle, { color: colors.text }]}>
            Transaction Details
          </Text>

          {[
            {
              label: 'Date & Time',
              value: '2024-02-14',
              Icon: icons.calendar,
            },
            {
              label: 'Merchant',
              value: 'Starbucks Coffee #4521',
              Icon: icons.merchant,
            },
            {
              label: 'Payment Method',
              value: 'Chase Credit Card',
              Icon: icons.card,
            },
            {
              label: 'Location',
              value: '123 Main Street, New York, NY',
              Icon: icons.location,
            },
            {
              label: 'Category',
              value: 'Food & Dining / Coffee & Tea',
              Icon: icons.category,
            },
          ].map((item, index) => (
            <View
              key={index}
              style={[styles.detailItem, { borderBottomColor: colors.border }]}
            >
              {/* Icon Wrapper */}
              <View
                style={[styles.iconWrapper, { borderColor: colors.primary }]}
              >
                <item.Icon width={wp('4.5%')} height={wp('4.5%')} fill="none" />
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
            Description & Notes
          </Text>

          <Text style={[styles.inputLabel, { color: colors.primary }]}>
            Description
          </Text>
          <CustomTextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Morning coffee before work meeting"
          />

          <Text style={[styles.inputLabel, { color: colors.primary }]}>
            Personal Notes
          </Text>
          <CustomTextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="123, Main Street New York"
          />
        </View>

        {/* Tags Section */}
        <View style={styles.tagsWrapper}>
          {['# Work', '# Morning', '# Coffee'].map((tag, index) => (
            <View
              key={index}
              style={[styles.tag, { backgroundColor: colors.secondary + '33' }]}
            >
              <Text style={[styles.tagText, { color: colors.text }]}>
                {tag}
              </Text>
            </View>
          ))}
        </View>

        {/* Receipt Section Header */}
        <View style={styles.receiptHeaderRow}>
          <Text style={[styles.detailsTitle, { color: colors.text }]}>
            Receipt
          </Text>
          <TouchableOpacity
            style={styles.viewFullRow}
            onPress={() => setModalVisible(true)}
          >
            <Text style={[styles.viewFullText, { color: colors.border }]}>
              View Full
            </Text>
            <ArrowRight
              width={wp('4%')}
              height={wp('4%')}
              stroke={colors.primary}
            />
          </TouchableOpacity>
        </View>

        {/* Receipt Card */}
        <View
          style={[
            styles.receiptContainer,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Image
            source={require('../../assets/images/receipt.png')}
            style={styles.receiptImage}
          />
          <View style={{ flex: 1 }}>
            <Text style={[styles.receiptTitle, { color: colors.text }]}>
              Receipt Available
            </Text>
            <Text style={{ color: colors.primary, marginBottom: hp('1%') }}>
              Scanned Automatically Via AI
            </Text>

            {/* Share & Download */}
            <View style={styles.receiptActions}>
              <TouchableOpacity style={styles.actionBtn}>
                <ShareIcon width={wp('5%')} height={wp('5%')} />
                <Text style={[styles.actionText, { color: colors.text }]}>
                  Share
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn}>
                <DownloadIcon width={wp('5%')} height={wp('5%')} />
                <Text style={[styles.actionText, { color: colors.text }]}>
                  Download
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <CustomButton
            title="Edit Expense"
            onPress={() => navigation.navigate('EditExpense')}
            style={[styles.editBtn, { backgroundColor: colors.primary }]}
            textStyle={{ color: '#fff' }}
            width={wp('42%')}
            height={hp('6.5%')}
          />
          <CustomButton
            title="Delete Expense"
            onPress={() => {}}
            style={[
              styles.deleteBtn,
              {
                borderColor: 'red',
                borderWidth: 1,
                backgroundColor: '#E71F371A',
              },
            ]}
            textStyle={{ color: 'red' }}
            width={wp('42%')}
            height={hp('6.5%')}
          />
        </View>
      </ScrollView>

      {/* Receipt Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>
                Receipt
              </Text>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={{ padding: wp('4%') }}
              >
                <CloseIcon
                  width={wp('6%')}
                  height={wp('6%')}
                  stroke={colors.text}
                />
              </TouchableOpacity>
            </View>

            <Image
              source={require('../../assets/images/receipt.png')}
              style={styles.modalImage}
            />
          </View>
        </View>
      </Modal>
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
    paddingVertical: hp('0.8%'),
    borderRadius: wp('5%'),
    alignSelf: 'flex-start',
  },
  tagText: {
    fontSize: wp('3.5%'),
    fontWeight: '500',
  },
  detailsContainer: {
    marginTop: hp('3%'),
    marginHorizontal: wp('4%'),
    borderRadius: wp('5%'),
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
    borderBottomWidth: 0.5,
    gap: wp('4%'),
  },
  iconWrapper: {
    padding: wp(2),
    borderWidth: wp(0.3),
    borderRadius: wp(2),
  },
  detailTextContainer: { flex: 1 },
  detailLabel: {
    fontSize: wp('3.5%'),
    fontWeight: '500',
    marginBottom: hp('0.5%'),
  },
  detailValue: { fontSize: wp('3.8%') },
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
  tagsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: wp('4%'),
    marginTop: hp('2%'),
    gap: wp('2%'),
  },
  receiptHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: wp('4%'),
    marginTop: hp('3%'),
  },
  viewFullRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('1%'),
  },
  viewFullText: {
    fontSize: wp('3.8%'),
    fontWeight: '500',
  },
  receiptContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: wp('3%'),
    marginTop: hp('1.5%'),
    marginHorizontal: wp('4%'),
    borderRadius: wp('3%'),
    borderWidth: 1,
  },
  receiptImage: {
    width: wp('20%'),
    height: wp('15%'),
    marginRight: wp('3%'),
    resizeMode: 'contain',
    borderRadius: wp('2%'),
  },
  receiptTitle: {
    fontSize: wp('4%'),
    fontWeight: '600',
  },
  receiptActions: {
    flexDirection: 'row',
    marginTop: hp('1%'),
    gap: wp('5%'),
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('1%'),
  },
  actionText: {
    fontSize: wp('3.5%'),
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: wp('6%'),
    marginTop: hp('2.5%'),
  },
  editBtn: {
    borderRadius: wp('3%'),
  },
  deleteBtn: {
    borderRadius: wp('3%'),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    width: '100%',
    borderRadius: wp('4%'),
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
    padding: wp('4%'),
  },
  modalImage: {
    width: '100%',
    height: hp('40%'),
    borderRadius: wp('3%'),
    resizeMode: 'contain',
    marginBottom: hp('4%'),
  },
});

export default ExpenseDetail;
