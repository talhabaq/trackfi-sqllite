import React from 'react';
import { View, Text, Modal, StyleSheet, TouchableOpacity } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import DeleteIcon from '../assets/svgs/delete.svg';
import { useTheme } from '../theme/ThemeProvider';
import CustomButton from './CustomButton';

const CustomModal = ({
  visible,
  onCancel,
  onConfirm,
  title = 'Delete Expense',
  message = 'Are you sure you want to delete this expense?',
  confirmText = 'Delete',
  cancelText = 'Cancel',
}) => {
  const theme = useTheme();

  return (
    <Modal
      transparent
      animationType="slide"
      visible={visible}
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View
          style={[styles.modalContainer, { backgroundColor: theme.background }]}
        >
          <DeleteIcon
            width={wp('12%')}
            height={wp('12%')}
            fill={theme.danger}
          />

          <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
          <Text style={[styles.message, { color: theme.text }]}>{message}</Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={onCancel}
              activeOpacity={0.7}
            >
              <Text style={[styles.cancelText, { color: '#676AED' }]}>
                {cancelText}
              </Text>
            </TouchableOpacity>
            <CustomButton
              title={confirmText}
              onPress={onConfirm}
              style={[styles.deleteBtn, { backgroundColor: '#E71F37' }]}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default CustomModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    borderTopLeftRadius: wp('5%'),
    borderTopRightRadius: wp('5%'),
    padding: wp('5%'),
    alignItems: 'center',
  },
  title: {
    fontSize: wp('4.5%'),
    fontWeight: '700',
    marginTop: hp('1%'),
  },
  message: {
    fontSize: wp('3.8%'),
    textAlign: 'center',
    marginVertical: hp('1.5%'),
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: hp('2%'),
  },
  cancelBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp('1.5%'),
    borderRadius: wp('2.5%'),
  },
  cancelText: {
    fontSize: wp('4%'),
    fontWeight: '600',
  },
  deleteBtn: {
    flex: 1,
    marginLeft: wp('3%'),
  },
});
