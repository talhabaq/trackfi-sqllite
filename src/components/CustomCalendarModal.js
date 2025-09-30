import React from 'react';
import { Modal, View, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Calendar } from 'react-native-calendars';
import { useTheme } from '../theme/ThemeProvider';

const CustomCalendarModal = ({
  visible,
  onClose,
  selectedDate,
  onDateSelect,
}) => {
  const colors = useTheme();

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.calendarOverlay}>
        <View style={[styles.calendarBox, { backgroundColor: colors.card }]}>
          <Calendar
            theme={{
              backgroundColor: colors.card,
              calendarBackground: colors.card,
              textSectionTitleColor: colors.text,
              dayTextColor: colors.text,
              monthTextColor: colors.text,
              arrowColor: colors.primary,
              selectedDayBackgroundColor: colors.primary,
              selectedDayTextColor: '#fff',
            }}
            current={new Date().toISOString().split('T')[0]}
            onDayPress={day => {
              onDateSelect(day.dateString);
              onClose();
            }}
            markedDates={{
              [selectedDate]: {
                selected: true,
                selectedColor: colors.primary,
                selectedTextColor: '#fff',
              },
            }}
          />
        </View>
      </View>
    </Modal>
  );
};

export default CustomCalendarModal;

const styles = StyleSheet.create({
  calendarOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarBox: {
    width: wp('90%'),
    borderRadius: wp('4%'),
    overflow: 'hidden',
  },
});
