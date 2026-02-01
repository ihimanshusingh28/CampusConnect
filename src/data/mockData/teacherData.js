// Mock data for teacher dashboard and components
export const getTeacherData = () => {
  return {
    id: 'TEA2024001',
    name: 'Dr. VS Dixit',
    title: 'Professor',
    department: 'Computer Science',
    email: 'xyz@gmail.com',
    phone: '+1 (555) 123-4567',
    office: 'CS Building, Room 305',
    officeHours: [
      { day: 'Monday', time: '10:00 AM - 12:00 PM' },
      { day: 'Wednesday', time: '2:00 PM - 4:00 PM' },
      { day: 'Friday', time: '9:00 AM - 11:00 AM' }
    ],
    
    // Current semester information
    currentSemester: 'Spring 2024',
    semesters: ['Spring 2024', 'Fall 2023', 'Spring 2023', 'Fall 2022'],
    
    // Courses taught
    courses: [
      {
        id: 'CS101',
        name: 'Introduction to Computer Science',
        code: 'CS101',
        schedule: 'Mon, Wed, Fri 9:00-10:00 AM',
        room: 'CS-101',
        students: 45,
        credits: 3,
        avgGrade: 82,
        engagement: 85
      },
      {
        id: 'CS301',
        name: 'Data Structures and Algorithms',
        code: 'CS301',
        schedule: 'Tue, Thu 11:00 AM-12:30 PM',
        room: 'CS-205',
        students: 32,
        credits: 4,
        avgGrade: 78,
        engagement: 76
      },
      {
        id: 'CS450',
        name: 'Machine Learning',
        code: 'CS450',
        schedule: 'Mon, Wed 2:00-3:30 PM',
        room: 'CS-310',
        students: 28,
        credits: 4,
        avgGrade: 85,
        engagement: 92
      }
    ],

    // Course engagement data for charts
    courseEngagement: [
      { course: 'CS101', engagement: 85 },
      { course: 'CS301', engagement: 76 },
      { course: 'CS450', engagement: 92 }
    ],

    // Analytics data
    analytics: {
      averageGrades: 81.7,
      attendanceRate: 88.5,
      assignmentCompletion: 84.2,
      studentSatisfaction: 4.3
    },

    // Upcoming classes
    upcomingClasses: [
      {
        id: 1,
        course: 'CS101',
        title: 'Introduction to Computer Science',
        date: '2024-03-20',
        time: '9:00 AM - 10:00 AM',
        room: 'CS-101',
        topic: 'Introduction to Python Programming'
      },
      {
        id: 2,
        course: 'CS450',
        title: 'Machine Learning',
        date: '2024-03-20',
        time: '2:00 PM - 3:30 PM',
        room: 'CS-310',
        topic: 'Neural Networks - Backpropagation'
      },
      {
        id: 3,
        course: 'CS301',
        title: 'Data Structures and Algorithms',
        date: '2024-03-21',
        time: '11:00 AM - 12:30 PM',
        room: 'CS-205',
        topic: 'Binary Search Trees'
      }
    ],

    // Assignments to grade
    assignmentsToGrade: [
      {
        id: 'A101',
        course: 'CS101',
        title: 'Python Basics Assignment',
        dueDate: '2024-03-18',
        submissions: 42,
        totalStudents: 45,
        graded: 15,
        priority: 'high'
      },
      {
        id: 'A301',
        course: 'CS301',
        title: 'Linked List Implementation',
        dueDate: '2024-03-22',
        submissions: 28,
        totalStudents: 32,
        graded: 0,
        priority: 'medium'
      },
      {
        id: 'A450',
        course: 'CS450',
        title: 'Linear Regression Project',
        dueDate: '2024-03-25',
        submissions: 25,
        totalStudents: 28,
        graded: 8,
        priority: 'low'
      }
    ],

    // Attendance data
    attendanceData: {
      overallRate: 88.5,
      recentClasses: [
        {
          course: 'CS101',
          date: '2024-03-18',
          present: 42,
          absent: 3,
          rate: 93.3
        },
        {
          course: 'CS450',
          date: '2024-03-19',
          present: 26,
          absent: 2,
          rate: 92.9
        },
        {
          course: 'CS301',
          date: '2024-03-15',
          present: 30,
          absent: 2,
          rate: 93.8
        }
      ]
    },

    // Recent activity
    recentActivity: [
      {
        id: 1,
        type: 'attendance',
        icon: 'checkmark-circle',
        color: '#10B981',
        description: 'Marked attendance for CS101',
        time: '2 hours ago'
      },
      {
        id: 2,
        type: 'grading',
        icon: 'document-text',
        color: '#3B82F6',
        description: 'Graded Python Basics Assignment',
        time: '5 hours ago'
      },
      {
        id: 3,
        type: 'announcement',
        icon: 'megaphone',
        color: '#F59E0B',
        description: 'Posted announcement about midterm',
        time: '1 day ago'
      },
      {
        id: 4,
        type: 'message',
        icon: 'chatbubble',
        color: '#8B5CF6',
        description: 'Replied to student query',
        time: '1 day ago'
      }
    ],

    // Student performance
    studentPerformance: [
      {
        id: 'S2024001',
        name: 'John Smith',
        course: 'CS101',
        grade: 92,
        attendance: 95,
        assignments: 100,
        trend: 'up'
      },
      {
        id: 'S2024002',
        name: 'Emma Wilson',
        course: 'CS101',
        grade: 88,
        attendance: 92,
        assignments: 95,
        trend: 'up'
      },
      {
        id: 'S2024003',
        name: 'Michael Brown',
        course: 'CS101',
        grade: 76,
        attendance: 85,
        assignments: 80,
        trend: 'down'
      },
      {
        id: 'S2024004',
        name: 'Sophia Davis',
        course: 'CS450',
        grade: 94,
        attendance: 98,
        assignments: 100,
        trend: 'up'
      }
    ],

    // Top performers
    topPerformers: [
      {
        name: 'Sophia Davis',
        course: 'CS450 - Machine Learning',
        achievement: 'Consistent 95%+ across all assignments',
        grade: 94
      },
      {
        name: 'John Smith',
        course: 'CS101 - Introduction to Computer Science',
        achievement: 'Perfect scores in last 3 assignments',
        grade: 92
      },
      {
        name: 'Emma Wilson',
        course: 'CS301 - Data Structures',
        achievement: 'Most improved student this semester',
        grade: 88
      }
    ],

    // Announcements
    announcements: [
      {
        id: 'ANN001',
        title: 'Midterm Exam Schedule',
        content: 'The midterm exam will be held on April 15th. Please bring your student ID and calculator.',
        date: '2024-03-15',
        course: 'All Courses',
        priority: 'high'
      },
      {
        id: 'ANN002',
        title: 'Office Hours Change',
        content: 'My office hours for this Friday are moved to 1:00-3:00 PM due to a department meeting.',
        date: '2024-03-14',
        course: 'All Courses',
        priority: 'medium'
      },
      {
        id: 'ANN003',
        title: 'Project Submission Reminder',
        content: 'Remember to submit your Machine Learning projects by March 25th. Late submissions will be penalized.',
        date: '2024-03-12',
        course: 'CS450',
        priority: 'medium'
      }
    ],

    // Chat data
    recentChats: [
      {
        id: 'CHAT001',
        studentName: 'John Smith',
        studentId: 'S2024001',
        course: 'CS101',
        lastMessage: 'Hi Professor, I have a question about the assignment...',
        timestamp: '2024-03-20 14:30',
        unread: true
      },
      {
        id: 'CHAT002',
        studentName: 'Emma Wilson',
        studentId: 'S2024002',
        course: 'CS301',
        lastMessage: 'Thank you for clarifying the project requirements',
        timestamp: '2024-03-19 11:15',
        unread: false
      },
      {
        id: 'CHAT003',
        studentName: 'Michael Brown',
        studentId: 'S2024003',
        course: 'CS101',
        lastMessage: 'Can I schedule a meeting to discuss my grade?',
        timestamp: '2024-03-18 16:45',
        unread: false
      }
    ]
  };
};

// Export additional helper functions if needed
export const getTeacherCourses = () => {
  const data = getTeacherData();
  return data.courses;
};

export const getUpcomingClasses = () => {
  const data = getTeacherData();
  return data.upcomingClasses;
};

export const getAssignmentsToGrade = () => {
  const data = getTeacherData();
  return data.assignmentsToGrade;
};

export default getTeacherData;