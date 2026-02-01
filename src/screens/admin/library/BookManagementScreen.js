// src/screens/admin/library/BookManagementScreen.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles } from '../../../styles/global';
import { theme } from '../../../styles/theme';

const BookManagementScreen = () => {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: "Data Structures and Algorithms",
      author: "Mark Allen",
      isbn: "978-0123456789",
      category: "Computer Science",
      copies: 15,
      available: 12,
      location: "CS-01-A",
      publishedYear: 2022
    },
    {
      id: 2,
      title: "Advanced Database Systems",
      author: "Raghu Ramakrishnan",
      isbn: "978-0123456790",
      category: "Computer Science",
      copies: 8,
      available: 3,
      location: "CS-02-B",
      publishedYear: 2021
    },
    {
      id: 3,
      title: "Operating System Concepts",
      author: "Abraham Silberschatz",
      isbn: "978-0123456791",
      category: "Computer Science",
      copies: 12,
      available: 5,
      location: "CS-03-C",
      publishedYear: 2020
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'Literature'];

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.isbn.includes(searchQuery);
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addNewBook = () => {
    // Implementation for adding new book
    console.log('Add new book');
  };

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Book Management</Text>
          <Text style={styles.subtitle}>Manage library book inventory</Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={addNewBook}>
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Add Book</Text>
        </TouchableOpacity>
      </View>

      {/* Search and Filter */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={theme.colors.text.muted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by title, author, or ISBN..."
            placeholderTextColor={theme.colors.text.muted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryContainer}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[styles.categoryTab, selectedCategory === category && styles.categoryTabActive]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[styles.categoryText, selectedCategory === category && styles.categoryTextActive]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Books List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {filteredBooks.map((book) => (
          <View key={book.id} style={[globalStyles.card, styles.bookCard]}>
            <View style={styles.bookHeader}>
              <View style={styles.bookInfo}>
                <Text style={styles.bookTitle}>{book.title}</Text>
                <Text style={styles.bookAuthor}>by {book.author}</Text>
                <View style={styles.bookMeta}>
                  <Text style={styles.bookIsbn}>ISBN: {book.isbn}</Text>
                  <Text style={styles.bookYear}>{book.publishedYear}</Text>
                </View>
              </View>
              <View style={styles.availability}>
                <Text style={styles.availableCount}>{book.available}/{book.copies}</Text>
                <Text style={styles.availableText}>Available</Text>
              </View>
            </View>

            <View style={styles.bookDetails}>
              <View style={styles.detailItem}>
                <Ionicons name="library" size={16} color={theme.colors.text.muted} />
                <Text style={styles.detailText}>{book.category}</Text>
              </View>
              <View style={styles.detailItem}>
                <Ionicons name="location" size={16} color={theme.colors.text.muted} />
                <Text style={styles.detailText}>{book.location}</Text>
              </View>
            </View>

            <View style={styles.bookActions}>
              <TouchableOpacity style={[styles.actionButton, styles.editButton]}>
                <Ionicons name="create" size={16} color={theme.colors.primary} />
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.actionButton, styles.deleteButton]}>
                <Ionicons name="trash" size={16} color={theme.colors.status.error} />
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {filteredBooks.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="library-outline" size={64} color={theme.colors.text.muted} />
            <Text style={styles.emptyTitle}>No books found</Text>
            <Text style={styles.emptySubtitle}>
              Try adjusting your search or add new books
            </Text>
          </View>
        )}

        {/* Library Stats */}
        <View style={styles.libraryStats}>
          <Text style={styles.statsTitle}>Library Overview</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Ionicons name="library" size={24} color="#10B981" />
              <Text style={styles.statNumber}>{books.length}</Text>
              <Text style={styles.statLabel}>Total Titles</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="book" size={24} color="#3B82F6" />
              <Text style={styles.statNumber}>
                {books.reduce((sum, book) => sum + book.copies, 0)}
              </Text>
              <Text style={styles.statLabel}>Total Copies</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="checkmark-circle" size={24} color="#8B5CF6" />
              <Text style={styles.statNumber}>
                {books.reduce((sum, book) => sum + book.available, 0)}
              </Text>
              <Text style={styles.statLabel}>Available Now</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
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
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B981',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    marginLeft: theme.spacing.xs,
  },
  searchSection: {
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  searchInput: {
    flex: 1,
    marginLeft: theme.spacing.sm,
    color: theme.colors.text.primary,
    fontSize: theme.typography.body.fontSize,
  },
  categoryContainer: {
    marginBottom: theme.spacing.md,
  },
  categoryTab: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.round,
    backgroundColor: theme.colors.surface,
    marginRight: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  categoryTabActive: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  categoryText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  bookCard: {
    marginBottom: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  bookHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  bookInfo: {
    flex: 1,
    marginRight: theme.spacing.md,
  },
  bookTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  bookAuthor: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.xs,
  },
  bookMeta: {
    flexDirection: 'row',
  },
  bookIsbn: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginRight: theme.spacing.md,
  },
  bookYear: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
  },
  availability: {
    alignItems: 'center',
  },
  availableCount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#10B981',
    marginBottom: 2,
  },
  availableText: {
    fontSize: 12,
    color: theme.colors.text.muted,
  },
  bookDetails: {
    flexDirection: 'row',
    marginBottom: theme.spacing.md,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: theme.spacing.lg,
  },
  detailText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginLeft: 6,
  },
  bookActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    marginLeft: theme.spacing.sm,
    borderWidth: 1,
  },
  editButton: {
    borderColor: theme.colors.primary,
    backgroundColor: `${theme.colors.primary}10`,
  },
  deleteButton: {
    borderColor: theme.colors.status.error,
    backgroundColor: `${theme.colors.status.error}10`,
  },
  editText: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  deleteText: {
    color: theme.colors.status.error,
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xxl,
  },
  emptyTitle: {
    fontSize: theme.typography.h3.fontSize,
    color: theme.colors.text.primary,
    marginTop: theme.spacing.md,
    fontWeight: '600',
  },
  emptySubtitle: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
    textAlign: 'center',
  },
  libraryStats: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginTop: theme.spacing.md,
  },
  statsTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.h3.fontWeight,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginVertical: theme.spacing.xs,
  },
  statLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
});

export default BookManagementScreen;