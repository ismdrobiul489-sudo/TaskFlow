import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { theme } from '../theme/theme';
import Card from '../components/Card';
import Button from '../components/Button';

const WeeklyPlannerScreen = ({ navigation }) => {
  // Mock data for weekly tasks
  const weeklyTasks = {
    Monday: [{ id: '1', name: 'Team Standup', time: '10:00 AM' }],
    Tuesday: [],
    Wednesday: [{ id: '2', name: 'Design Sync', time: '2:00 PM' }],
    Thursday: [],
    Friday: [
      { id: '3', name: 'Team Standup', time: '10:00 AM' },
      { id: '4', name: 'Weekly Review', time: '4:00 PM' },
    ],
    Saturday: [],
    Sunday: [],
  };

  const days = Object.keys(weeklyTasks);

  const renderDay = ({ item: day }) => (
    <View style={styles.dayContainer}>
      <Text style={styles.dayHeader}>{day}</Text>
      {weeklyTasks[day].length > 0 ? (
        weeklyTasks[day].map(task => (
          <Card key={task.id} style={styles.taskItem}>
            <View style={styles.taskContent}>
              <Text style={styles.taskName}>{task.name}</Text>
              <Text style={styles.taskTime}>{task.time}</Text>
              <Text style={styles.recurringIcon}>🔁</Text>
            </View>
          </Card>
        ))
      ) : (
        <Text style={styles.noTasks}>No planned tasks.</Text>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Weekly Planner</Text>
      <FlatList
        data={days}
        renderItem={renderDay}
        keyExtractor={day => day}
        showsVerticalScrollIndicator={false}
      />
      <Button title="Add New Weekly Task" onPress={() => navigation.navigate('AddWeeklyPlan')} />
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
  dayContainer: {
    marginBottom: theme.spacing.l,
  },
  dayHeader: {
    fontSize: theme.typography.fontSize.title2,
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
  noTasks: {
    color: theme.light.colors.darkGray,
    fontStyle: 'italic',
  },
});

export default WeeklyPlannerScreen;
