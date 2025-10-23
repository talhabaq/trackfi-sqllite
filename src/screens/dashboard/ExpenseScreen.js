import React, { useState, useEffect } from 'react';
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
import { useNavigation } from '@react-navigation/native';
import CustomModal from '../../components/CustomModal';
import CustomCalendarModal from '../../components/CustomCalendarModal';

// icons
import FoodIcon from '../../assets/svgs/food.svg';
import TransportIcon from '../../assets/svgs/transport.svg';
import HealthIcon from '../../assets/svgs/health.svg';
import ShoppingIcon from '../../assets/svgs/shopping.svg';
import EyeIcon from '../../assets/svgs/blueeye.svg';
import DeleteIcon from '../../assets/svgs/delete.svg';
import PlusIcon from '../../assets/svgs/plus.svg';
import DownIcon from '../../assets/svgs/down.svg';

// db
import { getAllExpenses, deleteExpense } from '../../utils/database';

const TransactionCard = ({
  icon: Icon,
  category,
  title,
  amount,
  id,
  onDelete,
}) => {
  const theme = useTheme();
  const navigation = useNavigation();

  return (
    <View style={[styles.transactionCard, { backgroundColor: theme.card }]}>
      <View style={styles.transLeft}>
        <View
          style={[styles.transIconWrapper, { backgroundColor: theme.primary }]}
        >
          {Icon && <Icon width={wp('6%')} height={wp('6%')} fill="#fff" />}
        </View>
        <View style={styles.transTextWrapper}>
          <Text style={[styles.transCategory, { color: theme.text }]}>
            {category}
          </Text>
          <Text style={[styles.transTitle, { color: theme.placeholder }]}>
            {title}
          </Text>
        </View>
      </View>
      <View style={styles.transRight}>
        <Text style={[styles.transAmount, { color: theme.text }]}>
          RS {amount}
        </Text>
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() =>
              navigation.navigate('ExpenseDetail', { expenseId: id })
            }
          >
            <EyeIcon width={wp('5.5%')} height={wp('5.5%')} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => onDelete(id)}
          >
            <DeleteIcon
              width={wp('5.5%')}
              height={wp('5.5%')}
              fill={'#EF4444'}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const AllExpensesScreen = () => {
  const navigation = useNavigation();
  const theme = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const [calendarVisible, setCalendarVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState('2025-08-01');
  const [expenses, setExpenses] = useState([]);
  const [selectedExpenseId, setSelectedExpenseId] = useState(null);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    const data = await getAllExpenses();
    setExpenses(data);
  };

  const handleDelete = async id => {
    setSelectedExpenseId(id);
    setModalVisible(true);
  };

  const confirmDelete = async () => {
    if (selectedExpenseId) {
      await deleteExpense(selectedExpenseId);
      await loadExpenses();
    }
    setModalVisible(false);
  };
  const getCategoryIcon = category => {
    switch (category?.toLowerCase()) {
      case 'food':
        return FoodIcon;
      case 'transport':
        return TransportIcon;
      case 'shopping':
        return ShoppingIcon;
      case 'entertainment':
        return require('../../assets/svgs/entertainment.svg').default;
      case 'bills':
        return require('../../assets/svgs/bills.svg').default;
      case 'health':
        return HealthIcon;
      default:
        return FoodIcon;
    }
  };

  const formatMonthYear = dateStr => {
    const date = new Date(dateStr);
    return date.toLocaleString('default', { month: 'short', year: 'numeric' });
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={{ paddingBottom: hp('4%') }}
      showsVerticalScrollIndicator={false}
      overScrollMode="never"
      bounces={false}
    >
      <Text style={[styles.headerTitle, { color: theme.text }]}>
        All Expenses
      </Text>

      <View style={[styles.totalCard, { backgroundColor: theme.card }]}>
        <TouchableOpacity
          style={styles.dateRow}
          onPress={() => setCalendarVisible(true)}
        >
          <Text style={[styles.totalLabel, { color: theme.text }]}>
            {formatMonthYear(selectedDate)}
          </Text>
          <DownIcon width={wp('4%')} height={wp('4%')} fill={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.totalValue, { color: theme.text }]}>
          RS {expenses.reduce((sum, item) => sum + (item.amount || 0), 0)}
        </Text>
        <Text style={[styles.totalSub, { color: theme.placeholder }]}>
          Total Amount
        </Text>
      </View>

      {expenses.map(expense => (
        <TransactionCard
          key={expense.id}
          icon={getCategoryIcon(expense.category)}
          category={expense.category}
          title={expense.title}
          amount={expense.amount}
          id={expense.id}
          onDelete={handleDelete}
        />
      ))}

      <View style={[styles.goalBox, { borderColor: theme.border }]}>
        <View
          style={[styles.goalIconWrapper, { backgroundColor: theme.primary }]}
        >
          <PlusIcon width={wp('6%')} height={wp('6%')} fill="#fff" />
        </View>
        <Text style={[styles.goalTitle, { color: theme.text }]}>
          Connect New Goal
        </Text>
        <Text style={[styles.goalSub, { color: theme.placeholder }]}>
          Start a new savings target and track your progress
        </Text>
        <TouchableOpacity
          style={[styles.goalBtn, { backgroundColor: theme.primary }]}
          onPress={() => navigation.navigate('AddGoal')}
        >
          <Text style={{ color: '#fff', fontWeight: '600' }}>Add Goal</Text>
        </TouchableOpacity>
      </View>

      <CustomModal
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onConfirm={confirmDelete}
      />

      <CustomCalendarModal
        visible={calendarVisible}
        onClose={() => setCalendarVisible(false)}
        selectedDate={selectedDate}
        onDateSelect={date => setSelectedDate(date)}
      />
    </ScrollView>
  );
};

export default AllExpensesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp('4%'),
  },
  headerTitle: {
    fontSize: wp('5%'),
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: hp('2%'),
  },
  totalCard: {
    borderRadius: wp('4%'),
    padding: wp('6%'),
    marginVertical: hp('2%'),
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: '100%',
    marginBottom: hp('1.5%'),
    gap: wp('2%'),
  },
  totalLabel: {
    fontSize: wp('3.8%'),
  },
  totalValue: {
    fontSize: wp('6%'),
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: hp('0.5%'),
  },
  totalSub: {
    fontSize: wp('3.5%'),
    textAlign: 'center',
  },
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: wp('4%'),
    borderRadius: wp('3%'),
    marginBottom: hp('1.2%'),
    alignItems: 'center',
  },
  transLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('3%'),
    flex: 1,
  },
  transIconWrapper: {
    width: wp('10%'),
    height: wp('10%'),
    borderRadius: wp('5%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  transTextWrapper: {
    maxWidth: wp('55%'),
  },
  transCategory: {
    fontSize: wp('3.8%'),
    fontWeight: '600',
  },
  transTitle: {
    fontSize: wp('3.3%'),
    flexWrap: 'wrap',
  },
  transRight: {
    width: wp('25%'),
    flexDirection: 'column',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: hp('1%'),
  },
  transAmount: {
    fontSize: wp('4%'),
    fontWeight: '700',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('3%'),
  },
  actionBtn: {
    padding: wp('1%'),
    borderRadius: wp('2%'),
  },
  goalBox: {
    borderWidth: 1,
    borderRadius: wp('3%'),
    padding: wp('6%'),
    marginTop: hp('3%'),
    alignItems: 'center',
  },
  goalIconWrapper: {
    width: wp('12%'),
    height: wp('12%'),
    borderRadius: wp('6%'),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp('1.5%'),
  },
  goalTitle: {
    fontSize: wp('4%'),
    fontWeight: '600',
    marginBottom: hp('0.5%'),
  },
  goalSub: {
    fontSize: wp('3.3%'),
    textAlign: 'center',
    marginBottom: hp('2%'),
  },
  goalBtn: {
    paddingVertical: hp('1.2%'),
    paddingHorizontal: wp('6%'),
    borderRadius: wp('2%'),
  },
});
