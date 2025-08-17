import React, from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Modal } from 'react-native';
import { theme } from '../theme/theme';
import Card from '../components/Card';
import Button from '../components/Button';

const HomeScreen = ({ navigation }) => {
  const [isPopupVisible, setPopupVisible] = React.useState(false);

  const handleTaskCompletion = (status) => {
    console.log(`Task status: ${status}`);
    setPopupVisible(false);
  };

  // Mock data for tasks
  const nowTask = {
    name: 'Team Standup Meeting',
    timeLeft: '15 mins left',
    location: 'Conference Room B',
  };

  const nextTask = {
    name: 'Design Review',
    startTime: 'Starts at 11:00 AM',
    location: 'Zoom Call',
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.greeting}>Hi Robiul 👋</Text>

      <TouchableOpacity onPress={() => navigation.navigate('TodaysFullPlan')}>
        <Card style={styles.taskCard}>
          <Text style={styles.taskCardTitle}>Now</Text>
          <Text style={styles.taskName}>{nowTask.name}</Text>
          <Text style={styles.taskDetail}>{nowTask.timeLeft}</Text>
          <Text style={styles.taskDetail}>{nowTask.location}</Text>
        </Card>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('TodaysFullPlan')}>
        <Card style={styles.taskCard}>
          <Text style={styles.taskCardTitle}>Next</Text>
          <Text style={styles.taskName}>{nextTask.name}</Text>
          <Text style={styles.taskDetail}>{nextTask.startTime}</Text>
          <Text style={styles.taskDetail}>{nextTask.location}</Text>
        </Card>
      </TouchableOpacity>

      {/* This is just a placeholder for the trigger */}
      <Button title="Simulate Task End" onPress={() => setPopupVisible(true)} />

      <Modal
        animationType="slide"
        transparent={true}
        visible={isPopupVisible}
        onRequestClose={() => setPopupVisible(false)}
      >
        <View style={styles.popupContainer}>
          <View style={styles.popup}>
            <Text style={styles.popupTitle}>Did you finish or skip?</Text>
            <View style={styles.popupButtons}>
              <TouchableOpacity style={styles.button} onPress={() => handleTaskCompletion('Done')}>
                <Text style={styles.buttonText}>✅ Done</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={() => handleTaskCompletion('Skipped')}>
                <Text style={styles.buttonText}>⏭️ Skipped</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.light.colors.background,
    padding: theme.spacing.m,
  },
  greeting: {
    fontSize: theme.typography.fontSize.largeTitle,
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.light.colors.text,
    marginBottom: theme.spacing.l,
  },
  taskCard: {
    marginBottom: theme.spacing.m,
  },
  taskCardTitle: {
    fontSize: theme.typography.fontSize.headline,
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.light.colors.primary,
    marginBottom: theme.spacing.s,
  },
  taskName: {
    fontSize: theme.typography.fontSize.title2,
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.light.colors.text,
    marginBottom: theme.spacing.xs,
  },
  taskDetail: {
    fontSize: theme.typography.fontSize.body,
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.light.colors.darkGray,
  },
  popupContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  popup: {
    backgroundColor: theme.light.colors.white,
    padding: theme.spacing.l,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
  },
  popupTitle: {
    fontSize: theme.typography.fontSize.title2,
    fontFamily: theme.typography.fontFamily.bold,
    marginBottom: theme.spacing.m,
  },
  popupButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  button: {
    backgroundColor: theme.light.colors.secondary,
    padding: theme.spacing.m,
    borderRadius: 15,
    width: '45%',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: theme.typography.fontSize.headline,
  },
});

export default HomeScreen;
