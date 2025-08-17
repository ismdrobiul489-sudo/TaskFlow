import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, SafeAreaView } from 'react-native';
import { theme } from '../theme/theme';

const AddTaskMenu = ({ visible, onClose, navigation }) => {
  const menuOptions = [
    { title: 'Weekly Plan', description: 'Repeats on the same weekday.', screen: 'AddWeeklyPlan' },
    { title: 'Daily Task', description: 'A one-time task for a specific date.', screen: 'AddDailyTask' },
    { title: 'Custom Reminder', description: 'Choose time, type, and frequency.', screen: 'AddCustomReminder' },
  ];

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <SafeAreaView style={styles.container}>
          <View style={styles.menu}>
            <Text style={styles.menuTitle}>Create New</Text>
            {menuOptions.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={styles.option}
                onPress={() => {
                  onClose();
                  navigation.navigate(option.screen);
                }}
              >
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionDescription}>{option.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </SafeAreaView>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: theme.light.colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  menu: {
    padding: theme.spacing.l,
  },
  menuTitle: {
    fontSize: theme.typography.fontSize.title2,
    fontFamily: theme.typography.fontFamily.bold,
    textAlign: 'center',
    marginBottom: theme.spacing.l,
  },
  option: {
    backgroundColor: theme.light.colors.secondary,
    padding: theme.spacing.m,
    borderRadius: 15,
    marginBottom: theme.spacing.m,
  },
  optionTitle: {
    fontSize: theme.typography.fontSize.headline,
    fontFamily: theme.typography.fontFamily.bold,
  },
  optionDescription: {
    fontSize: theme.typography.fontSize.subhead,
    color: theme.light.colors.darkGray,
  },
});

export default AddTaskMenu;
