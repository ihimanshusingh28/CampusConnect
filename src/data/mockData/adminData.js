// Add to src/data/mockData.js
export const adminData = {
  mainAdmin: {
    stats: {
      pendingIssues: 24,
      electiveRequests: 15,
      examFormIssues: 8,
      resultDiscrepancies: 12,
      documentVerifications: 19,
      resolvedToday: 32
    },
    pendingIssues: [
      {
        id: 1,
        studentName: "Aarav Sharma",
        studentId: "STU2024001",
        issueType: "Elective Change",
        description: "Want to change from French to German",
        priority: "high",
        submittedDate: "2024-01-15",
        status: "pending"
      },
      {
        id: 2,
        studentName: "Priya Patel",
        studentId: "STU2024002",
        issueType: "Exam Form",
        description: "Payment failed but amount deducted",
        priority: "urgent",
        submittedDate: "2024-01-15",
        status: "pending"
      },
      {
        id: 3,
        studentName: "Rohan Kumar",
        studentId: "STU2024003",
        issueType: "Document Verification",
        description: "Degree certificate verification",
        priority: "medium",
        submittedDate: "2024-01-14",
        status: "pending"
      }
    ],
    electiveRequests: [
      {
        id: 1,
        studentName: "Neha Singh",
        currentElective: "French",
        requestedElective: "German",
        reason: "Schedule conflict",
        status: "pending"
      },
      {
        id: 2,
        studentName: "Amit Verma",
        currentElective: "Music",
        requestedElective: "Photography",
        reason: "Interest change",
        status: "approved"
      }
    ]
  },

  libraryAdmin: {
    stats: {
      totalBooks: 12547,
      issuedBooks: 892,
      overdueBooks: 34,
      totalMembers: 2845,
      pendingReturns: 56,
      totalFines: 12500
    },
    recentTransactions: [
      {
        id: 1,
        memberName: "Aarav Sharma",
        memberId: "STU2024001",
        bookTitle: "Data Structures and Algorithms",
        transactionType: "issue",
        date: "2024-01-15",
        dueDate: "2024-01-29"
      },
      {
        id: 2,
        memberName: "Dr. Priya Patel",
        memberId: "FAC2024001",
        bookTitle: "Advanced Database Systems",
        transactionType: "return",
        date: "2024-01-15",
        fine: 0
      }
    ],
    overdueBooks: [
      {
        id: 1,
        memberName: "Rohan Kumar",
        memberId: "STU2024003",
        bookTitle: "Operating System Concepts",
        dueDate: "2024-01-10",
        daysOverdue: 5,
        fine: 250
      }
    ]
  }
};

export const getMainAdminData = () => adminData.mainAdmin;
export const getLibraryAdminData = () => adminData.libraryAdmin;