// // src/screens/student/AssignmentsScreen.js
// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import { globalStyles } from '../../styles/global';
// import { theme } from '../../styles/theme';

// const AssignmentsScreen = () => {
//   return (
//     <View style={globalStyles.screenContainer}>
//       <Text style={styles.title}>Assignments</Text>
//       <Text style={styles.subtitle}>Submit and track your assignments</Text>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   title: {
//     fontSize: theme.typography.h2.fontSize,
//     fontWeight: theme.typography.h2.fontWeight,
//     color: theme.colors.text.primary,
//     marginBottom: theme.spacing.sm,
//   },
//   subtitle: {
//     fontSize: theme.typography.body.fontSize,
//     color: theme.colors.text.secondary,
//   },
// });

// export default AssignmentsScreen;
// src/screens/student/AssignmentsScreen.js
import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { globalStyles } from '../../styles/global';
import { theme } from '../../styles/theme';
import AssignmentCard from '../../components/student/AssignmentCard';

const AssignmentsScreen = () => {
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      title: "Binary Search Tree Implementation",
      course: "Data Structures",
      dueDate: "2024-01-20T23:59:00",
      status: "pending",
      priority: "high",
      color: "#3B82F6",
      instructions: "Implement BST with insert, delete, and search operations. Submit code files.",
      maxMarks: 100
    },
    {
      id: 2,
      title: "SQL Queries Practice",
      course: "Database Systems",
      dueDate: "2024-01-25T23:59:00",
      status: "submitted",
      priority: "medium",
      color: "#10B981",
      instructions: "Write complex SQL queries for the given scenarios.",
      maxMarks: 50
    },
    {
      id: 3,
      title: "Sorting Algorithm Analysis",
      course: "Algorithms",
      dueDate: "2024-01-22T23:59:00",
      status: "pending",
      priority: "high",
      color: "#F59E0B",
      instructions: "Compare time complexity of different sorting algorithms.",
      maxMarks: 75
    },
    {
      id: 4,
      title: "Process Scheduling Simulation",
      course: "Operating Systems",
      dueDate: "2024-01-30T23:59:00",
      status: "checked",
      priority: "medium",
      color: "#8B5CF6",
      instructions: "Simulate different CPU scheduling algorithms.",
      maxMarks: 100,
      obtainedMarks: 85
    }
  ]);

  const handleAssignmentPress = (assignment) => {
    console.log('Assignment pressed:', assignment);
    // Navigate to assignment details
  };

  const handleSubmit = (assignment) => {
    console.log('Submit assignment:', assignment);
    // Handle assignment submission
    setAssignments(prev => 
      prev.map(a => 
        a.id === assignment.id ? { ...a, status: 'submitted' } : a
      )
    );
  };

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Assignments</Text>
        <Text style={styles.subtitle}>Manage your submissions and deadlines</Text>
      </View>

      <FlatList
        data={assignments}
        renderItem={({ item }) => (
          <AssignmentCard 
            assignment={item}
            onPress={handleAssignmentPress}
            onSubmit={handleSubmit}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.h2.fontSize,
    fontWeight: theme.typography.h2.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
  },
  listContent: {
    padding: theme.spacing.md,
    paddingTop: 0,
  },
});

export default AssignmentsScreen;