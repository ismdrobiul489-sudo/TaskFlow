import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import BottomTabNavigator from './BottomTabNavigator';
import AddWeeklyPlanScreen from '../screens/AddWeeklyPlanScreen';
import AddDailyTaskScreen from '../screens/AddDailyTaskScreen';
import AddCustomReminderScreen from '../screens/AddCustomReminderScreen';
import WeeklyPlannerScreen from '../screens/WeeklyPlannerScreen';

const Stack = createStackNavigator();

const MainStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={BottomTabNavigator} />
      <Stack.Screen name="AddWeeklyPlan" component={AddWeeklyPlanScreen} />
      <Stack.Screen name="AddDailyTask" component={AddDailyTaskScreen} />
      <Stack.Screen name="AddCustomReminder" component={AddCustomReminderScreen} />
      <Stack.Screen name="WeeklyPlanner" component={WeeklyPlannerScreen} />
    </Stack.Navigator>
  );
};

export default MainStackNavigator;
