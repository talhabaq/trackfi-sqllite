import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';
import { useNavigation } from '@react-navigation/native';

// components
import CustomHeader from '../../components/CustomHeader';
import CustomTextInput from '../../components/CustomTextInput';
import CustomButton from '../../components/CustomButton';

// icons
import ManualIcon from '../../assets/svgs/camera.svg';
import VoiceIcon from '../../assets/svgs/mic.svg';
import ReceiptIcon from '../../assets/svgs/plus.svg';
import FoodIcon from '../../assets/svgs/food.svg';
import TransportIcon from '../../assets/svgs/transport.svg';
import ShoppingIcon from '../../assets/svgs/shopping.svg';
import EntertainmentIcon from '../../assets/svgs/entertainment.svg';
import BillsIcon from '../../assets/svgs/bills.svg';
import HealthcareIcon from '../../assets/svgs/health.svg';
import CardIcon from '../../assets/svgs/card.svg';
import BankIcon from '../../assets/svgs/bank.svg';
import CashIcon from '../../assets/svgs/cash.svg'; // fixed duplicate
import SuccessIcon from '../../assets/svgs/success.svg';

// db
import { addExpense, initDB } from '../../utils/database';

const quickOptions = [
  { key: 'manual', label: 'Manual Expense', icon: ManualIcon },
  { key: 'voice', label: 'Voice Entry', icon: VoiceIcon },
  { key: 'receipt', label: 'Receipt Scanning', icon: ReceiptIcon },
];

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

const ManualExpense = () => {
  const colors = useTheme();
  const navigation = useNavigation();

  const [expenseTitle, setExpenseTitle] = useState('');
  const [merchant, setMerchant] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [subcategories, setSubcategories] = useState(['Work', 'Personal']);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [lastInsertId, setLastInsertId] = useState(null);

  useEffect(() => {
    initDB().catch(err => console.warn('DB Init Error:', err));
  }, []);

  const removeTag = tag => {
    setSubcategories(prev => prev.filter(item => item !== tag));
  };

  const handleSaveExpense = async () => {
    if (!expenseTitle.trim()) {
      Alert.alert('Validation', 'Expense title is required.');
      return;
    }
    if (!selectedCategory) {
      Alert.alert('Validation', 'Please select a category.');
      return;
    }

    try {
      const newExpense = {
        title: expenseTitle.trim(),
        merchant: merchant.trim(),
        amount: parseFloat(amount) || 0,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString(),
        category: selectedCategory,
        payment_method: selectedPayment || '',
        description,
        location,
        subcategories,
        receipt_uri: '',
      };

      const insertId = await addExpense(newExpense);
      if (insertId) {
        setShowSuccessModal(true);
        setLastInsertId(insertId);
        setExpenseTitle('');
        setMerchant('');
        setAmount('');
        setSelectedCategory(null);
        setSelectedPayment(null);
        setDescription('');
        setLocation('');
      } else {
        Alert.alert('Error', 'Failed to save expense.');
      }
    } catch (error) {
      console.error('Save Expense Error:', error);
      Alert.alert('Error', 'Something went wrong while saving.');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={[styles.sheet, { backgroundColor: colors.card }]}>
        <CustomHeader
          title="Manual Expense"
          onBackPress={() => navigation.goBack()}
          isCross
        />

        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: wp('4%'),
            paddingBottom: hp('5%'),
          }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* QUICK OPTIONS */}
          <View style={styles.quickRow}>
            {quickOptions.map(item => {
              const Icon = item.icon;
              const isSelected = item.key === 'manual';
              return (
                <View
                  key={item.key}
                  style={[
                    styles.quickCard,
                    {
                      borderColor: isSelected ? colors.border : 'transparent',
                      borderWidth: isSelected ? 1 : 0,
                      backgroundColor: colors.background,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.iconCircle,
                      { backgroundColor: colors.primary },
                    ]}
                  >
                    <Icon width={wp('7%')} height={wp('7%')} />
                  </View>
                  <Text style={[styles.quickLabel, { color: colors.text }]}>
                    {item.label}
                  </Text>
                </View>
              );
            })}
          </View>

          {/* AMOUNT */}
          <View style={[styles.amountBox, { borderColor: colors.border }]}>
            <TextInput
              style={[styles.amountText, { color: colors.text }]}
              value={amount}
              onChangeText={setAmount}
              placeholder="RS 0.00"
              placeholderTextColor={colors.text + '60'}
              keyboardType="numeric"
              textAlign="center"
            />
          </View>

          {/* BASIC INFO */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Basic Information
          </Text>
          <CustomTextInput
            placeholder="Expense Title *"
            value={expenseTitle}
            onChangeText={setExpenseTitle}
          />
          <CustomTextInput
            placeholder="Merchant / Store"
            value={merchant}
            onChangeText={setMerchant}
          />

          {/* DATE + TIME */}
          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.dateTimeBox, { borderColor: colors.border }]}
            >
              <Text style={{ color: colors.text }}>
                {new Date().toLocaleDateString()}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.dateTimeBox, { borderColor: colors.border }]}
            >
              <Text style={{ color: colors.text }}>
                {new Date().toLocaleTimeString()}
              </Text>
            </TouchableOpacity>
          </View>

          {/* CATEGORY */}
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
                      backgroundColor: colors.background,
                      borderColor: isSelected ? colors.border : 'transparent',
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

          {/* PAYMENT METHOD */}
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
                  <Text
                    style={[styles.paymentSubtitle, { color: colors.text }]}
                  >
                    {item.subtitle}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}

          {/* ADDITIONAL DETAILS */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Additional Details
          </Text>
          <Text style={[styles.label, { color: colors.text }]}>
            Description
          </Text>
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

          {/* SUBCATEGORIES */}
          <Text style={[styles.label, { color: colors.text }]}>
            Subcategory
          </Text>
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

          {/* BUTTONS */}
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

        {/* SUCCESS MODAL */}
        <Modal
          transparent
          visible={showSuccessModal}
          animationType="slide"
          onRequestClose={() => setShowSuccessModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <SuccessIcon width={wp('15%')} height={wp('15%')} />
              <Text style={styles.modalTitle}>Expense Saved</Text>
              <Text style={styles.modalSubtitle}>
                Your expense has been saved successfully
              </Text>
              <CustomButton
                title="View Expense"
                onPress={() => {
                  setShowSuccessModal(false);
                  navigation.navigate('ExpenseDetail', {
                    expenseId: lastInsertId,
                  });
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
      </View>
    </KeyboardAvoidingView>
  );
};

export default ManualExpense;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    height: hp('90%'),
    borderTopLeftRadius: wp('6%'),
    borderTopRightRadius: wp('6%'),
    paddingTop: hp('1%'),
  },
  quickRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: hp('3%'),
    marginTop: hp('4%'),
  },
  quickCard: {
    alignItems: 'center',
    width: '30%',
    borderRadius: wp('3%'),
    paddingVertical: hp('1.5%'),
  },
  iconCircle: {
    width: wp('14%'),
    height: wp('14%'),
    borderRadius: wp('7%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickLabel: {
    marginTop: hp('1%'),
    fontSize: wp('3.5%'),
    fontWeight: '500',
    textAlign: 'center',
  },
  amountBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: wp('3%'),
    paddingVertical: hp('2%'),
    alignItems: 'center',
    marginBottom: hp('3%'),
  },
  amountText: { fontSize: wp('6%'), fontWeight: '700' },
  sectionTitle: {
    fontSize: wp('4%'),
    fontWeight: '600',
    marginTop: hp('2%'),
    marginBottom: hp('1%'),
    paddingHorizontal: wp('1%'),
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
