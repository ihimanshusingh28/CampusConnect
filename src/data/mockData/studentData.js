
export const studentData = {
  student: {
    name: "Himanshu Singh",
    id: "STU2024001",
    semester: "4th",
    department: "Computer Science",
    overallAttendance: 87,
    pendingAssignments: 2,
    unreadAnnouncements: 3,
    
    courses: [
      {
        id: 1,
        name: "Data Structures",
        code: "CS201",
        instructor: "Dr. Priya Patel",
        attendance: 85,
        color: "#3B82F6",
        nextClass: "Today, 10:00 AM"
      },
      {
        id: 2,
        name: "Database Systems",
        code: "CS202",
        instructor: "Prof. Rajesh Kumar",
        attendance: 92,
        color: "#10B981",
        nextClass: "Tomorrow, 11:00 AM"
      },
      {
        id: 3,
        name: "Algorithms",
        code: "CS203",
        instructor: "Dr. Anjali Desai",
        attendance: 78,
        color: "#F59E0B",
        nextClass: "Today, 2:00 PM"
      },
      {
        id: 4,
        name: "Operating Systems",
        code: "CS204",
        instructor: "Prof. Sanjay Verma",
        attendance: 91,
        color: "#8B5CF6",
        nextClass: "Tomorrow, 9:00 AM"
      }
    ],
    
    announcements: [
      {
        id: 1,
        title: "Midterm Schedule Released",
        message: "The midterm examination schedule for all courses has been published on the portal. Check your timetable now.",
        author: "Academic Office",
        timestamp: "2024-01-15T10:30:00",
        priority: "high",
        isRead: false
      },
      {
        id: 2,
        title: "Library Extended Hours",
        message: "Main library will remain open until 11 PM during examination period. Study rooms available for booking.",
        author: "Library Department",
        timestamp: "2024-01-14T16:45:00",
        priority: "medium",
        isRead: false
      },
      {
        id: 3,
        title: "Programming Contest",
        message: "Annual coding competition registration open. Last date: Jan 25th. Great prizes await!",
        author: "CS Department",
        timestamp: "2024-01-13T14:20:00",
        priority: "medium",
        isRead: true
      }
    ],
    
    assignments: [
      {
        id: 1,
        title: "Binary Search Tree Implementation",
        course: "Data Structures",
        dueDate: "2024-01-20T23:59:00",
        status: "pending",
        priority: "high",
        daysLeft: 2
      },
      {
        id: 2,
        title: "SQL Queries Practice",
        course: "Database Systems",
        dueDate: "2024-01-25T23:59:00",
        status: "submitted",
        priority: "medium",
        daysLeft: 7
      },
      {
        id: 3,
        title: "Sorting Algorithm Analysis",
        course: "Algorithms",
        dueDate: "2024-01-22T23:59:00",
        status: "pending",
        priority: "high",
        daysLeft: 4
      }
    ],
    
    attendanceTrend: [85, 82, 88, 90, 87, 85, 92, 89, 87, 90, 88, 85, 87, 92, 90],
    
    quickStats: {
      classesToday: 3,
      pendingTasks: 5,
      upcomingExams: 2
    }
  }
};

export const getStudentData = () => studentData.student;