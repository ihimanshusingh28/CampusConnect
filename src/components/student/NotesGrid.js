// src/components/student/NotesGrid.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../styles/theme';
import { globalStyles } from '../../styles/global';

const NotesGrid = ({ notes, onNotePress, onDownload, onSummarize }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  const semesters = ['All', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];
  const types = ['All', 'Notes', 'PYQs', 'Slides', 'Books'];

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         note.course.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSemester = selectedSemester === 'All' || note.semester === selectedSemester;
    const matchesType = selectedType === 'All' || note.type === selectedType;
    
    return matchesSearch && matchesSemester && matchesType;
  });

  const getFileIcon = (type) => {
    switch (type) {
      case 'Notes': return 'document-text';
      case 'PYQs': return 'school';
      case 'Slides': return 'layers';
      case 'Books': return 'library';
      default: return 'document';
    }
  };

  const getFileColor = (type) => {
    switch (type) {
      case 'Notes': return theme.colors.primary;
      case 'PYQs': return theme.colors.secondary;
      case 'Slides': return theme.colors.accent;
      case 'Books': return theme.colors.status.success;
      default: return theme.colors.text.muted;
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const renderNoteCard = ({ item }) => (
    <TouchableOpacity 
      style={[globalStyles.card, styles.noteCard]}
      onPress={() => onNotePress(item)}
      activeOpacity={0.8}
    >
      <View style={styles.cardHeader}>
        <View style={[styles.fileIcon, { backgroundColor: `${getFileColor(item.type)}20` }]}>
          <Ionicons name={getFileIcon(item.type)} size={24} color={getFileColor(item.type)} />
        </View>
        
        <View style={styles.actions}>
          {onSummarize && (
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => onSummarize(item)}
            >
              <Ionicons name="sparkles" size={16} color={theme.colors.accent} />
            </TouchableOpacity>
          )}
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => onDownload(item)}
          >
            <Ionicons name="download" size={16} color={theme.colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.noteTitle} numberOfLines={2}>
          {item.title}
        </Text>
        
        <Text style={styles.courseName} numberOfLines={1}>
          {item.course}
        </Text>
        
        <View style={styles.metaInfo}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={12} color={theme.colors.text.muted} />
            <Text style={styles.metaText}>
              {new Date(item.uploadDate).toLocaleDateString()}
            </Text>
          </View>
          
          <View style={styles.metaItem}>
            <Ionicons name="download-outline" size={12} color={theme.colors.text.muted} />
            <Text style={styles.metaText}>{item.downloads}</Text>
          </View>
        </View>
      </View>

      <View style={styles.cardFooter}>
        <View style={[styles.typeBadge, { backgroundColor: getFileColor(item.type) }]}>
          <Text style={styles.typeText}>{item.type}</Text>
        </View>
        
        <Text style={styles.fileSize}>{formatFileSize(item.size)}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderFilterChip = ({ item, type, selected, onSelect }) => (
    <TouchableOpacity
      style={[
        styles.filterChip,
        selected === item && styles.filterChipActive
      ]}
      onPress={() => onSelect(item)}
    >
      <Text style={[
        styles.filterChipText,
        selected === item && styles.filterChipTextActive
      ]}>
        {item}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={globalStyles.container}>
      {/* Search Bar */}
      <View style={[globalStyles.card, styles.searchContainer]}>
        <Ionicons name="search" size={20} color={theme.colors.text.muted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search notes, courses..."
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

      {/* Semester Filter */}
      <View style={styles.filterSection}>
        <Text style={styles.filterLabel}>Semester</Text>
        <FlatList
          horizontal
          data={semesters}
          renderItem={({ item }) => renderFilterChip({
            item,
            selected: selectedSemester,
            onSelect: setSelectedSemester
          })}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}
        />
      </View>

      {/* Type Filter */}
      <View style={styles.filterSection}>
        <Text style={styles.filterLabel}>Type</Text>
        <FlatList
          horizontal
          data={types}
          renderItem={({ item }) => renderFilterChip({
            item,
            selected: selectedType,
            onSelect: setSelectedType
          })}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}
        />
      </View>

      {/* Results Count */}
      <View style={styles.resultsHeader}>
        <Text style={styles.resultsText}>
          {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'} found
        </Text>
        
        <View style={styles.sortButton}>
          <Ionicons name="filter" size={16} color={theme.colors.text.muted} />
          <Text style={styles.sortText}>Sort</Text>
        </View>
      </View>

      {/* Notes Grid */}
      <FlatList
        data={filteredNotes}
        renderItem={renderNoteCard}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.notesGrid}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.notesContainer}
      />

      {filteredNotes.length === 0 && (
        <View style={styles.emptyState}>
          <Ionicons name="document-outline" size={64} color={theme.colors.text.muted} />
          <Text style={styles.emptyTitle}>No notes found</Text>
          <Text style={styles.emptySubtitle}>
            Try adjusting your search or filters
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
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
  filterSection: {
    marginBottom: theme.spacing.md,
  },
  filterLabel: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.sm,
    marginLeft: theme.spacing.md,
    fontWeight: '600',
  },
  filterList: {
    paddingHorizontal: theme.spacing.md,
  },
  filterChip: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.round,
    backgroundColor: theme.colors.surface,
    marginRight: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  filterChipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  filterChipText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  resultsText: {
    fontSize: theme.typography.body.fontSize,
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortText: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.muted,
    marginLeft: 4,
  },
  notesContainer: {
    padding: theme.spacing.md,
  },
  notesGrid: {
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  noteCard: {
    width: '48%',
    padding: theme.spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  fileIcon: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: 4,
    marginLeft: 4,
  },
  cardContent: {
    flex: 1,
    marginBottom: theme.spacing.md,
  },
  noteTitle: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: 4,
    lineHeight: 18,
  },
  courseName: {
    fontSize: theme.typography.caption.fontSize,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.sm,
  },
  metaInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 10,
    color: theme.colors.text.muted,
    marginLeft: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
  },
  typeText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  fileSize: {
    fontSize: 10,
    color: theme.colors.text.muted,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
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
});

export default NotesGrid;