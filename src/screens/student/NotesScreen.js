// // src/screens/student/NotesScreen.js
// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import { globalStyles } from '../../styles/global';
// import { theme } from '../../styles/theme';

// const NotesScreen = () => {
//   return (
//     <View style={globalStyles.screenContainer}>
//       <Text style={styles.title}>Notes & PYQs</Text>
//       <Text style={styles.subtitle}>Access study materials and previous year questions</Text>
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

// export default NotesScreen;
// src/screens/student/NotesScreen.js
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { globalStyles } from '../../styles/global';
import NotesGrid from '../../components/student/NotesGrid';
import { getStudentData } from '../../data/mockData/studentData';

const NotesScreen = () => {
  const studentData = getStudentData();

  // Mock notes data
  const notesData = [
    {
      id: 1,
      title: "Linked Lists Complete Guide",
      course: "Data Structures",
      type: "Notes",
      semester: "4th",
      uploadDate: "2024-01-10",
      size: 2400000,
      downloads: 145
    },
    {
      id: 2,
      title: "2023 Final Exam Paper",
      course: "Algorithms",
      type: "PYQs",
      semester: "4th",
      uploadDate: "2024-01-08",
      size: 1800000,
      downloads: 203
    },
    {
      id: 3,
      title: "Database Normalization",
      course: "Database Systems",
      type: "Slides",
      semester: "4th",
      uploadDate: "2024-01-05",
      size: 3200000,
      downloads: 89
    },
    {
      id: 4,
      title: "Operating System Concepts",
      course: "Operating Systems",
      type: "Books",
      semester: "4th",
      uploadDate: "2024-01-03",
      size: 5400000,
      downloads: 167
    },
    {
      id: 5,
      title: "Sorting Algorithms Comparison",
      course: "Algorithms",
      type: "Notes",
      semester: "4th",
      uploadDate: "2024-01-02",
      size: 1200000,
      downloads: 98
    },
    {
      id: 6,
      title: "SQL Queries Practice Set",
      course: "Database Systems",
      type: "PYQs",
      semester: "4th",
      uploadDate: "2023-12-28",
      size: 900000,
      downloads: 234
    }
  ];

  const handleNotePress = (note) => {
    console.log('Note pressed:', note);
    // Navigate to note detail or open PDF
  };

  const handleDownload = (note) => {
    console.log('Download note:', note);
    // Handle download logic
  };

  const handleSummarize = (note) => {
    console.log('AI Summarize:', note);
    // Handle AI summarization
  };

  return (
    <View style={globalStyles.container}>
      <NotesGrid 
        notes={notesData}
        onNotePress={handleNotePress}
        onDownload={handleDownload}
        onSummarize={handleSummarize}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default NotesScreen;