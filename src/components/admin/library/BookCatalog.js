// src/components/admin/library/BookCatalog.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../../../styles/theme';
import { globalStyles } from '../../../../styles/global';

const BookCatalog = ({ books, onEditBook, onDeleteBook, onAddBook }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'Literature', 'Engineering'];

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.isbn.includes(searchQuery);
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getAvailabilityColor = (available, total) => {
    const ratio = available / total;
    if (ratio >= 0.5) return '#10B981';
    if (ratio >= 0.2) return '#F59E0B';
    return '#EF4444';
  };

  return (
    <View style={globalStyles.container}>
      {/* Search and Filter Section */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={theme.colors.text.muted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search books by title, author, or ISBN..."
            placeholderTextColor={theme.colors.text.muted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={theme.colors.text.muted} />
            </TouchableOpacity>
          )}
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

      {/* Books Grid */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.booksGrid}>
          {filteredBooks.map((book) => (
            <View key={book.id} style={[globalStyles.card, styles.bookCard]}>
              <View style={styles.bookHeader}>
                <View style={styles.bookIcon}>
                  <Ionicons name="book" size={24} color="#10B981" />
                </View>
                <View style={styles.bookInfo}>
                  <Text style={styles.bookTitle} numberOfLines={2}>{book.title}</Text>
                  <Text style={styles.bookAuthor}>by {book.author}</Text>
                </View>
              </View>

              <View style={styles.bookDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>ISBN:</Text>
                  <Text style={styles.detailValue}>{book.isbn}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Category:</Text>
                  <Text style={styles.detailValue}>{book.category}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Location:</Text>
                  <Text style={styles.detailValue}>{book.location}</Text>
                </View>
              </View>

              <View style={styles.availabilitySection}>
                <View style={styles.availabilityInfo}>
                  <Text style={styles.availabilityText}>
                    Available: {book.available}/{book.copies}
                  </Text>
                  <View style={[
                    styles.availabilityDot,
                    { backgroundColor: getAvailabilityColor(book.available, book.copies) }
                  ]} />
                </View>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill,
                      { 
                        width: `${(book.available / book.copies) * 100}%`,
                        backgroundColor: getAvailabilityColor(book.available, book.copies)
                      }
                    ]} 
                  />
                </View>
              </View>

              <View style={styles.bookActions}>
                <TouchableOpacity 
                  style={[styles.actionButton, styles.editButton]}
                  onPress={() => onEditBook(book)}
                >
                  <Ionicons name="create" size={16} color={theme.colors.primary} />
                  <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.actionButton, styles.deleteButton]}
                  onPress={() => onDeleteBook(book.id)}
                >
                  <Ionicons name="trash" size={16} color={theme.colors.status.error} />
                  <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {filteredBooks.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="book-outline" size={64} color={theme.colors.text.muted} />
            <Text style={styles.emptyTitle}>No books found</Text>
            <Text style={styles.emptySubtitle}>
              Try adjusting your search or add new books to the catalog
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Add Book Button */}
      <TouchableOpacity style={styles.addButton} onPress={onAddBook}>
        <Ionicons name="add" size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  searchSection: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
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
    marginRight: theme.spacing.sm,
    color: theme.colors.text.primary,
    fontSize: theme.typography.body.fontSize,
  },
  categoryContainer: {
    marginBottom: theme.spacing.sm,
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
  },
  booksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: theme.spacing.md,
  },
  bookCard: {
    width: '48%',
    margin: '1%',
    marginBottom: theme.spacing.md,
    padding: theme.spacing.md,
  },
  bookHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  bookIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#10B98120',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.sm,
  },
  bookInfo: {
    flex: 1,
  },
  bookTitle: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: 2,
    lineHeight: 18,
  },
  bookAuthor: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
  },
  bookDetails: {
    marginBottom: theme.spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  detailLabel: {
    fontSize: 10,
    color: theme.colors.text.muted,
  },
  detailValue: {
    fontSize: 10,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  availabilitySection: {
    marginBottom: theme.spacing.sm,
  },
  availabilityInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  availabilityText: {
    fontSize: 12,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  availabilityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  progressBar: {
    height: 4,
    backgroundColor: theme.colors.border,
    borderRadius: 2,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  bookActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.sm,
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
    paddingHorizontal: theme.spacing.xl,
  },
  emptyTitle: {
    fontSize: theme.typography.h3.fontSize,
    color: theme.colors.text.primary,
    marginTop: theme.spacing.md,
    fontWeight: '600',
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
    textAlign: 'center',
    lineHeight: 20,
  },
  addButton: {
    position: 'absolute',
    bottom: theme.spacing.lg,
    right: theme.spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.lg,
  },
});

export default BookCatalog;