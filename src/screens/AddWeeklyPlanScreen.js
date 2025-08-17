import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput } from 'react-native';
import { theme } from '../theme/theme';
import Button from '../components/Button';

const AddWeeklyPlanScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Add Weekly Plan</Text>
      <TextInput
        style={styles.input}
        placeholder="Task Name"
        placeholderTextColor={theme.light.colors.darkGray}
      />
      {/* Add more fields here like day selector, time, etc. */}
      <Button title="Save Plan" onPress={() => navigation.goBack()} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.light.colors.background,
    padding: theme.spacing.m,
  },
  title: {
    fontSize: theme.typography.fontSize.largeTitle,
    fontFamily: theme.typography.fontFamily.bold,
    marginBottom: theme.spacing.l,
  },
  input: {
    backgroundColor: theme.light.colors.secondary,
    padding: theme.spacing.m,
    borderRadius: 10,
    fontSize: theme.typography.fontSize.body,
    marginBottom: theme.spacing.m,
  },
});

export default AddWeeklyPlanScreen;
