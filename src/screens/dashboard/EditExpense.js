import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';
import CustomHeader from '../../components/CustomHeader';
import CustomTextInput from '../../components/CustomTextInput';
import CustomButton from '../../components/CustomButton';

// SQLite helper
import { updateExpense } from '../../utils/database';

// icons
import FoodIcon from '../../assets/svgs/food.svg';
import TransportIcon from '../../assets/svgs/transport.svg';
import ShoppingIcon from '../../assets/svgs/shopping.svg';
import EntertainmentIcon from '../../assets/svgs/entertainment.svg';
import BillsIcon from '../../assets/svgs/bills.svg';
import HealthcareIcon from '../../assets/svgs/health.svg';
import CardIcon from '../../assets/svgs/card.svg';
import BankIcon from '../../assets/svgs/bank.svg';
import CashIcon from '../../assets/svgs/bills.svg';
import SuccessIcon from '../../assets/svgs/success.svg';

const categories = [
  { key: 'food', title: 'Food & Dining', icon: FoodIcon },
  { key: 'transport', title: 'Transportation', icon: TransportIcon },
  { key: 'shopping', title: 'Shopping', icon: ShoppingIcon },
  { key: 'entertainment', title: 'Entertainment', icon: EntertainmentIcon },
  { key: 'bills', title: 'Bills & Utilities', icon: BillsIcon },
  { key: 'health', title: 'Healthcare', icon: HealthcareIcon },
];

const paymentMethods = [
  {
    key: 'card',
    title: 'Chase Credit Card',
    subtitle: 'Credit Card',
    icon: CardIcon,
  },
  {
    key: 'bank',
    title: 'Wells Fargo Checking',
    subtitle: 'Checking',
    icon: BankIcon,
  },
  { key: 'cash', title: 'Cash', subtitle: 'Cash', icon: CashIcon },
];

const EditExpense = ({ navigation, route }) => {
  const colors = useTheme();
  const { expense } = route.params || {};

  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [merchant, setMerchant] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [subcategories, setSubcategories] = useState([]);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    if (expense) {
      setAmount(expense.amount?.toString() || '');
      setTitle(expense.title || '');
      setMerchant(expense.merchant || '');
      setDate(expense.date || '');
      setTime(expense.time || '');
      setSelectedCategory(expense.category || '');
      setSelectedPayment(expense.payment_method || '');
      setDescription(expense.description || '');
      setLocation(expense.location || '');
      setSubcategories(expense.subcategories || []);
    }
  }, [expense]);

  const removeTag = tag =>
    setSubcategories(subcategories.filter(item => item !== tag));

  const handleSaveExpense = async () => {
    const updatedExpense = {
      id: expense.id,
      amount: parseFloat(amount) || 0,
      title,
      merchant,
      date,
      time,
      category: selectedCategory,
      payment_method: selectedPayment,
      description,
      location,
      subcategories,
      receipt_uri: expense.receipt_uri || null,
    };

    console.log('🧾 Updating Expense:', updatedExpense); // optional debug

    await updateExpense(updatedExpense.id, updatedExpense); // ✅ FIXED
    setShowSuccessModal(true);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? hp('2%') : 0}
    >
      <CustomHeader
        title="Edit Expense"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: wp('4%'),
          paddingBottom: hp('5%'),
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.amountBox, { borderColor: colors.border }]}>
          <TextInput
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            style={[styles.amountText, { color: colors.text }]}
            placeholder="$ 0.00"
            placeholderTextColor={colors.text + '60'}
          />
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Basic Information
        </Text>
        <CustomTextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Expense Title"
        />
        <CustomTextInput
          value={merchant}
          onChangeText={setMerchant}
          placeholder="Merchant / Store"
        />

        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.dateTimeBox, { borderColor: colors.border }]}
          >
            <Text style={{ color: colors.text }}>{date || 'Select Date'}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.dateTimeBox, { borderColor: colors.border }]}
          >
            <Text style={{ color: colors.text }}>{time || 'Select Time'}</Text>
          </TouchableOpacity>
        </View>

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

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Payment Method
        </Text>
        {paymentMethods.map(item => {
          const Icon = item.icon;
          const isSelected = selectedPayment === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              onPress={() => setSelectedPayment(item.key)}
              style={[
                styles.paymentItem,
                {
                  backgroundColor: isSelected ? '#16A34A33' : colors.card,
                  borderColor: colors.primary,
                  borderWidth: isSelected ? 1 : 0,
                },
              ]}
            >
              <View
                style={[
                  styles.paymentIcon,
                  { backgroundColor: colors.primary },
                ]}
              >
                <Icon width={wp('6%')} height={wp('6%')} />
              </View>
              <View>
                <Text style={[styles.paymentTitle, { color: colors.text }]}>
                  {item.title}
                </Text>
                <Text style={[styles.paymentSubtitle, { color: colors.text }]}>
                  {item.subtitle}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Additional Details
        </Text>

        <Text style={[styles.label, { color: colors.text }]}>Description</Text>
        <TextInput
          style={[
            styles.textArea,
            { borderColor: colors.border, color: colors.text },
          ]}
          value={description}
          onChangeText={setDescription}
          placeholder="Write description..."
          placeholderTextColor={colors.text + '80'}
          multiline
          maxLength={500}
        />
        <Text style={[styles.charCount, { color: colors.text }]}>
          {description.length}/500 Characters
        </Text>

        <Text style={[styles.label, { color: colors.text }]}>Location</Text>
        <TextInput
          style={[
            styles.input,
            { borderColor: colors.border, color: colors.text },
          ]}
          value={location}
          onChangeText={setLocation}
          placeholder="Enter location"
          placeholderTextColor={colors.text + '80'}
        />

        <Text style={[styles.label, { color: colors.text }]}>Subcategory</Text>
        <View style={styles.tagContainer}>
          {subcategories.map((tag, idx) => (
            <View
              key={idx}
              style={[styles.tag, { backgroundColor: colors.card }]}
            >
              <Text style={{ color: colors.text }}># {tag}</Text>
              <TouchableOpacity onPress={() => removeTag(tag)}>
                <Text style={{ color: colors.primary, marginLeft: wp('1%') }}>
                  ✕
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.buttonRow}>
          <CustomButton
            title="Cancel"
            onPress={() => navigation.goBack()}
            width={wp('42%')}
            style={{ backgroundColor: colors.cancel }}
            textStyle={{ color: '#0F0F0F' }}
          />
          <CustomButton
            title="Save Expense"
            onPress={handleSaveExpense}
            width={wp('42%')}
          />
        </View>
      </ScrollView>

      {/* Success Modal */}
      <Modal
        transparent
        visible={showSuccessModal}
        animationType="slide"
        onRequestClose={() => setShowSuccessModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <SuccessIcon width={wp('15%')} height={wp('15%')} />
            <Text style={styles.modalTitle}>Expense Updated</Text>
            <Text style={styles.modalSubtitle}>
              Your expense has been updated successfully
            </Text>
            <CustomButton
              title="View Expense"
              onPress={() => {
                setShowSuccessModal(false);
                navigation.navigate('ExpenseDetail', { expenseId: expense.id });
              }}
              width="100%"
              style={{ marginTop: hp('2%') }}
            />
            <TouchableOpacity
              onPress={() => {
                setShowSuccessModal(false);
                navigation.navigate('Tabs');
              }}
            >
              <Text style={styles.backHomeText}>Back to Home</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  amountBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: wp('3%'),
    paddingVertical: hp('2%'),
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  amountText: { fontSize: wp('7%'), fontWeight: '700' },
  sectionTitle: {
    fontSize: wp('4%'),
    fontWeight: '600',
    marginTop: hp('2%'),
    marginBottom: hp('1%'),
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  dateTimeBox: {
    flex: 1,
    borderWidth: 1,
    borderRadius: wp('3%'),
    paddingVertical: hp('1.5%'),
    alignItems: 'center',
    marginRight: wp('2%'),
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
  categoryText: { fontSize: wp('3.5%'), fontWeight: '500' },
  paymentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: wp('3%'),
    paddingVertical: hp('1.8%'),
    paddingHorizontal: wp('3%'),
    marginBottom: hp('1%'),
  },
  paymentIcon: {
    width: wp('10%'),
    height: wp('10%'),
    borderRadius: wp('5%'),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp('3%'),
  },
  paymentTitle: { fontSize: wp('3.8%'), fontWeight: '600' },
  paymentSubtitle: { fontSize: wp('3.2%'), opacity: 0.6 },
  label: { fontSize: wp('3.5%'), fontWeight: '500', marginTop: hp('1%') },
  textArea: {
    borderWidth: 1,
    borderRadius: wp('3%'),
    padding: wp('3%'),
    minHeight: hp('15%'),
    textAlignVertical: 'top',
  },
  charCount: { fontSize: wp('3%'), marginTop: hp('0.5%'), opacity: 0.6 },
  input: {
    borderWidth: 1,
    borderRadius: wp('3%'),
    padding: wp('3%'),
    marginTop: hp('0.5%'),
  },
  tagContainer: { flexDirection: 'row', flexWrap: 'wrap', marginTop: hp('1%') },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: wp('5%'),
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('0.8%'),
    marginRight: wp('2%'),
    marginBottom: hp('1%'),
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('2%'),
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalCard: {
    backgroundColor: '#0F0F0F',
    borderTopLeftRadius: wp('5%'),
    borderTopRightRadius: wp('5%'),
    padding: wp('6%'),
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: wp('5%'),
    fontWeight: '700',
    color: '#fff',
    marginTop: hp('2%'),
  },
  modalSubtitle: {
    fontSize: wp('3.5%'),
    color: '#aaa',
    textAlign: 'center',
    marginVertical: hp('1%'),
  },
  backHomeText: { color: '#fff', marginTop: hp('2%'), fontSize: wp('4%') },
});

export default EditExpense;
