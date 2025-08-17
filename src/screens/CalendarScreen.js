import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { theme } from '../theme/theme';
import Card from '../components/Card';
import Button from '../components/Button';
// In a real app, you'd use a library like 'react-native-calendars'
// For this design, we'll mock the calendar view.

const CalendarScreen = ({ navigation }) => {
  const [selectedDate, setSelectedDate] = React.useState(new Date());

  // Mock data for tasks on the selected date
  const tasks = [
    { id: '1', name: 'Morning Jog', time: '7:00 AM', type: 'daily' },
    { id: '2', name: 'Team Standup', time: '10:00 AM', type: 'weekly', recurring: true },
    { id: '3', name: 'Dentist Appointment', time: '2:30 PM', type: 'daily' },
  ];

  // Mock for calendar grid display
  const renderCalendarGrid = () => (
    <View style={styles.calendarGrid}>
      <Text style={styles.monthHeader}>October 2024</Text>
      {/* A real calendar grid would go here. We're just showing the concept. */}
      <Text style={styles.calendarPlaceholder}>[Monthly Calendar Grid Placeholder]</Text>
      <Text style={styles.calendarPlaceholder}>Dots under dates indicate tasks.</Text>
    </View>
  );

  const renderTask = ({ item }) => (
    <Card style={styles.taskItem}>
      <View style={styles.taskContent}>
        <View>
          <Text style={styles.taskName}>{item.name}</Text>
          <Text style={styles.taskTime}>{item.time}</Text>
        </View>
        {item.recurring && <Text style={styles.recurringIcon}>🔁</Text>}
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Calendar</Text>
      {renderCalendarGrid()}
      <Text style={styles.listTitle}>Tasks for {selectedDate.toDateString()}</Text>
      <FlatList
        data={tasks}
        renderItem={renderTask}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
      />
      <Button title="View Weekly Planner" onPress={() => navigation.navigate('WeeklyPlanner')} />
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
  calendarGrid: {
    backgroundColor: theme.light.colors.secondary,
    borderRadius: 15,
    padding: theme.spacing.m,
    marginBottom: theme.spacing.l,
    alignItems: 'center',
  },
  monthHeader: {
    fontSize: theme.typography.fontSize.title2,
    fontFamily: theme.typography.fontFamily.bold,
    marginBottom: theme.spacing.m,
  },
  calendarPlaceholder: {
    fontSize: theme.typography.fontSize.body,
    color: theme.light.colors.darkGray,
    textAlign: 'center',
    padding: theme.spacing.l,
  },
  listTitle: {
    fontSize: theme.typography.fontSize.headline,
    fontFamily: theme.typography.fontFamily.bold,
    marginBottom: theme.spacing.m,
  },
  taskItem: {
    marginBottom: theme.spacing.m,
  },
  taskContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskName: {
    fontSize: theme.typography.fontSize.body,
    fontFamily: theme.typography.fontFamily.bold,
  },
  taskTime: {
    fontSize: theme.typography.fontSize.subhead,
    color: theme.light.colors.darkGray,
  },
  recurringIcon: {
    fontSize: 20,
  },
});

export default CalendarScreen;
