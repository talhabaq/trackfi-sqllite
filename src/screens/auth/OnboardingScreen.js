import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useTheme } from '../../theme/ThemeProvider';
import CustomButton from '../../components/CustomButton';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    title: 'Track Every Expense',
    subtitle: 'Log and manage expenses in seconds with Trackfi.',
    image: require('../../assets/images/onboarding1.png'),
    buttonText: 'Next',
  },
  {
    id: '2',
    title: 'Smart Insights',
    subtitle: 'View trends and track spending easily.',
    image: require('../../assets/images/onboarding2.png'),
    buttonText: 'Next',
  },
  {
    id: '3',
    title: 'Reach Your Goals',
    subtitle: 'Set targets and track your progress with ease.',
    image: require('../../assets/images/onboarding3.png'),
    buttonText: 'Get Started',
  },
];

const OnboardingScreen = ({ navigation, onFinish }) => {
  const colors = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const HEADER_WIDTH = wp('90%');
  const HEADER_HEIGHT = hp('65%');

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current.scrollToIndex({ index: currentIndex + 1 });
    } else {
      if (onFinish) {
        onFinish(); // ✅ set onboarding flag and go to AuthNavigator
      }
    }
  };

  const handleSkip = () => {
    if (onFinish) {
      onFinish();
    }
  };

  const onMomentumScrollEnd = e => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const newIndex = Math.round(offsetX / HEADER_WIDTH);
    setCurrentIndex(newIndex);
  };

  const renderItem = ({ item }) => (
    <View
      style={[styles.slide, { width: HEADER_WIDTH, height: HEADER_HEIGHT }]}
    >
      <View style={styles.textContainer}>
        <Text style={styles.headerTitle}>{item.title}</Text>
        <Text style={styles.headerSubtitle}>{item.subtitle}</Text>
      </View>
      <View style={styles.imageWrapper}>
        <Image
          source={item.image}
          style={[styles.image, { height: hp('50%'), width: wp('100%') }]}
          resizeMode="contain"
        />
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {currentIndex < slides.length - 1 && (
        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip}>
          <Text
            style={{
              color: colors.text,
              fontWeight: 'bold',
              fontSize: wp('4%'),
            }}
          >
            Skip
          </Text>
        </TouchableOpacity>
      )}

      <View
        style={[
          styles.headerContainer,
          {
            backgroundColor: colors.primary,
            width: HEADER_WIDTH,
            height: HEADER_HEIGHT,
          },
        ]}
      >
        <FlatList
          ref={flatListRef}
          data={slides}
          renderItem={renderItem}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id}
          onMomentumScrollEnd={onMomentumScrollEnd}
          getItemLayout={(_, index) => ({
            length: HEADER_WIDTH,
            offset: HEADER_WIDTH * index,
            index,
          })}
          decelerationRate="fast"
          snapToInterval={HEADER_WIDTH}
          snapToAlignment="center"
          contentContainerStyle={{ alignItems: 'center' }}
        />
      </View>

      <View style={styles.dotsContainer}>
        {slides.map((_, idx) => (
          <View
            key={idx}
            style={[
              styles.dot,
              {
                backgroundColor:
                  idx === currentIndex ? colors.primary : colors.border,
                width: idx === currentIndex ? wp('6%') : wp('3%'),
              },
            ]}
          />
        ))}
      </View>

      <CustomButton
        title={slides[currentIndex].buttonText}
        onPress={handleNext}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  skipBtn: {
    position: 'absolute',
    top: hp('5%'),
    right: wp('5%'),
    zIndex: 5,
  },
  headerContainer: {
    borderRadius: wp('8%'),
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginTop: hp('10%'),
  },
  slide: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp('2%'),
  },
  textContainer: {
    alignItems: 'center',
    paddingHorizontal: wp('4%'),
    marginTop: hp('2%'),
  },
  headerTitle: {
    fontSize: wp('6%'),
    fontWeight: '700',
    textAlign: 'center',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: wp('3.6%'),
    textAlign: 'center',
    marginTop: hp('1%'),
    lineHeight: hp('3.8%'),
    color: '#FFFFFF',
  },
  imageWrapper: {
    width: '100%',
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  image: {
    alignSelf: 'center',
    top: hp(5),
  },
  dotsContainer: {
    flexDirection: 'row',
    marginTop: hp('3%'),
    marginBottom: hp('2%'),
  },
  dot: {
    width: wp('3%'),
    height: wp('3%'),
    borderRadius: wp('1.5%'),
    marginHorizontal: wp('1%'),
  },
});

export default OnboardingScreen;
