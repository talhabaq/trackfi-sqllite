import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';
import { useNavigation } from '@react-navigation/native';

import StatLightIcon from '../../assets/svgs/stat-light.svg';
import StatDarkIcon from '../../assets/svgs/stat-dark.svg';
import ArrowIcon from '../../assets/svgs/arrow-next.svg';

const initialData = [
  { id: 'today', title: 'Today', subtitle: 'See Your Daily Analytics' },
  { id: 'weekly', title: 'Weekly', subtitle: 'See Your Weekly Analytics' },
  { id: 'monthly', title: 'Monthly', subtitle: 'See Your Monthly Analytics' },
];

const StatsScreen = () => {
  const colors = useTheme();
  const isDark = colors.mode === 'dark';
  const navigation = useNavigation();
  const [selectedId, setSelectedId] = useState('today');

  const renderItem = ({ item }) => {
    const Icon = isDark ? StatDarkIcon : StatLightIcon;
    const active = selectedId === item.id;

    const onClick = () => {
      console.log('Card pressed:', item.title);
      setSelectedId(item.id);
      navigation.navigate('Analytics', {
        selectedFilter: item.id,
        selectedTitle: item.title,
      });
    };

    return (
      <TouchableOpacity
        style={[
          styles.card,
          { backgroundColor: active ? '#16A34A1F' : colors.card },
        ]}
        activeOpacity={0.7}
        onPress={onClick}
      >
        {/* Icon */}
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: colors.innercard,
              borderColor: colors.border,
              borderWidth: 1,
            },
          ]}
        >
          <Icon
            width={wp('6%')}
            height={wp('6%')}
            fill={active ? colors.background : colors.text}
          />
        </View>

        {/* Texts */}
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: colors.text }]}>
            {item.title}
          </Text>
          <Text style={[styles.subtitle, { color: colors.text }]}>
            {item.subtitle}
          </Text>
        </View>

        <ArrowIcon
          width={wp('4%')}
          height={wp('4%')}
          fill={active ? colors.background : colors.primary}
        />
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.header, { color: colors.text }]}>Analytics</Text>
      <FlatList
        data={initialData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingVertical: hp('2%') }}
        extraData={selectedId}
      />
    </View>
  );
};

export default StatsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp('5%'),
  },
  header: {
    fontSize: wp('6%'),
    fontWeight: '600',
    textAlign: 'center',
    marginTop: hp('5%'),
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: wp('4%'),
    borderRadius: 12,
    marginVertical: hp('1%'),
  },
  iconContainer: {
    width: wp('12%'),
    height: wp('12%'),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp('4%'),
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
  },
  subtitle: {
    fontSize: wp('3.5%'),
    marginTop: 2,
  },
});
