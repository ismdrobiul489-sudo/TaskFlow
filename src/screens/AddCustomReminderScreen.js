import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput, Switch } from 'react-native';
import { theme } from '../theme/theme';
import Button from '../components/Button';

const AddCustomReminderScreen = ({ navigation }) => {
  const [isSilent, setIsSilent] = React.useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Custom Reminder</Text>
      <TextInput
        style={styles.input}
        placeholder="Reminder Name"
        placeholderTextColor={theme.light.colors.darkGray}
      />
      {/* Add more fields here like time, type, frequency */}
      <View style={styles.switchContainer}>
        <Text style={styles.switchLabel}>Silent Notification</Text>
        <Switch
          trackColor={{ false: theme.light.colors.gray, true: theme.light.colors.primary }}
          thumbColor={isSilent ? theme.light.colors.secondary : theme.light.colors.gray}
          onValueChange={setIsSilent}
          value={isSilent}
        />
      </View>
      <Button title="Save Reminder" onPress={() => navigation.goBack()} />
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
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.l,
  },
  switchLabel: {
    fontSize: theme.typography.fontSize.body,
  },
});

export default AddCustomReminderScreen;
