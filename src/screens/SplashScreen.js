import React from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView } from 'react-native';
import { theme } from '../theme/theme';

const SplashScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image source={require('../assets/images/logo.png')} style={styles.logo} />
        <Text style={styles.title}>TaskFlow</Text>
        <Text style={styles.subtitle}>Organize your day, effortlessly.</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.light.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: theme.spacing.m,
  },
  title: {
    fontSize: theme.typography.fontSize.largeTitle,
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.light.colors.text,
    marginBottom: theme.spacing.s,
  },
  subtitle: {
    fontSize: theme.typography.fontSize.headline,
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.light.colors.darkGray,
  },
});

export default SplashScreen;
