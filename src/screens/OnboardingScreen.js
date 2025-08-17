import React from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView, Dimensions } from 'react-native';
import { theme } from '../theme/theme';
import Button from '../components/Button'; // Assuming a Button component exists

const { width } = Dimensions.get('window');

const OnboardingScreen = ({ onComplete }) => {
  // This would typically be a FlatList or Swiper component
  // For this design, we'll just show the first slide's content statically
  // and include the data for all slides.

  const slides = [
    {
      key: '1',
      title: 'Plan Once, Repeat Forever',
      image: require('../assets/images/onboarding1.png'),
    },
    {
      key: '2',
      title: 'Track What’s Done or Skipped',
      image: require('../assets/images/onboarding2.png'),
    },
    {
      key: '3',
      title: 'Stay Focused and Consistent',
      image: require('../assets/images/onboarding3.png'),
    },
  ];

  // Displaying the first slide as an example
  const slide = slides[0];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.slide}>
        <Image source={slide.image} style={styles.image} />
        <Text style={styles.title}>{slide.title}</Text>
      </View>
      {/* Pagination dots would go here */}
      <View style={styles.pagination}>
        {/* Placeholder for dots */}
      </View>
      <Button title="Get Started" onPress={onComplete} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.light.colors.background,
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: theme.spacing.l,
  },
  slide: {
    alignItems: 'center',
    width: width - theme.spacing.l * 2,
  },
  image: {
    width: 250,
    height: 250,
    marginBottom: theme.spacing.xl,
  },
  title: {
    fontSize: theme.typography.fontSize.title1,
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.light.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.m,
  },
  pagination: {
    height: 20, // Placeholder for pagination dots
  },
});

export default OnboardingScreen;
