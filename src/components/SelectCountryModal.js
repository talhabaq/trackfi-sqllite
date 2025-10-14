import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  FlatList,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../theme/ThemeProvider';

// SVGs
import GlobeIconDark from '../assets/svgs/globe.svg';
import GlobeIconLight from '../assets/svgs/globe-light.svg';
import CloseIcon from '../assets/svgs/close.svg';
import TickIcon from '../assets/svgs/tick.svg';

const countries = ['United Kingdom', 'Australia', 'Pakistan', 'United States'];

const SelectCountryModal = ({
  visible,
  onClose,
  selectedCountry,
  onSelect,
}) => {
  const colors = useTheme();

  return (
    <Modal transparent visible={visible} animationType="slide">
      <View style={styles.overlay}>
        <View style={[styles.modalContainer, { backgroundColor: colors.card }]}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              {/* 🌍 Globe inside bordered circle */}
              <View
                style={[styles.globeContainer, { borderColor: colors.primary }]}
              >
                {colors.isDark ? (
                  <GlobeIconDark width={wp('5%')} height={wp('5%')} />
                ) : (
                  <GlobeIconLight width={wp('5%')} height={wp('5%')} />
                )}
              </View>

              <Text style={[styles.title, { color: colors.text }]}>
                Select Country
              </Text>
            </View>

            <TouchableOpacity onPress={onClose}>
              <CloseIcon width={wp('5%')} height={wp('5%')} />
            </TouchableOpacity>
          </View>

          {/* Country List */}
          <FlatList
            data={countries}
            keyExtractor={item => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.countryItem}
                onPress={() => onSelect(item)}
              >
                <Text style={[styles.countryText, { color: colors.text }]}>
                  {item}
                </Text>
                {selectedCountry === item && (
                  <TickIcon
                    width={wp('5%')}
                    height={wp('5%')}
                    color={colors.primary}
                  />
                )}
              </TouchableOpacity>
            )}
            ItemSeparatorComponent={() => (
              <View
                style={[styles.separator, { borderColor: colors.border }]}
              />
            )}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalContainer: {
    borderTopLeftRadius: wp('4%'),
    borderTopRightRadius: wp('4%'),
    padding: wp('5%'),
    maxHeight: hp('60%'),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('2%'),
  },
  globeContainer: {
    padding: wp(2),
    borderWidth: wp(0.3),
    borderRadius: wp(2),
  },
  title: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
  },
  countryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp('2%'),
  },
  countryText: {
    fontSize: wp('4%'),
  },
  separator: {
    borderBottomWidth: 1,
    opacity: 0.3,
  },
});

export default SelectCountryModal;
