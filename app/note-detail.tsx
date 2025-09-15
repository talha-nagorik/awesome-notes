import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FloatingActionButton } from "@/components/floating-action-button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useNotes } from "@/contexts/NotesContext";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function NoteDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const colorScheme = useColorScheme();
  const { getNote, addNote, updateNote, deleteNote } = useNotes();
  
  const existingNote = id ? getNote(id) : null;
  const [title, setTitle] = React.useState(existingNote?.title || "Untitled Note");
  const [content, setContent] = React.useState(existingNote?.content || "");
  const [isEditing, setIsEditing] = React.useState(!existingNote);

  const handleSave = () => {
    if (title.trim() === "") {
      Alert.alert("Error", "Please enter a title for your note");
      return;
    }

    if (existingNote) {
      // Update existing note
      updateNote(existingNote.id, { title: title.trim(), content: content.trim() });
    } else {
      // Create new note
      addNote({
        title: title.trim(),
        content: content.trim(),
        color: '#FF6B6B', // Default color, could be made configurable
      });
    }

    Alert.alert("Note Saved", "Your note has been saved successfully");
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (!existingNote) {
      Alert.alert("Error", "Cannot delete a note that hasn't been saved yet");
      return;
    }

    Alert.alert(
      "Delete Note",
      "Are you sure you want to delete this note? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteNote(existingNote.id);
            Alert.alert("Note Deleted", "The note has been deleted");
            router.back();
          },
        },
      ]
    );
  };

  const handleShare = () => {
    Alert.alert("Share Note", "This would open the share sheet");
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleDone = () => {
    setIsEditing(false);
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: Colors[colorScheme ?? "light"].background },
      ]}
    >
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Header */}
        <ThemedView style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.back()}
          >
            <IconSymbol
              name="chevron.left"
              size={24}
              color={Colors[colorScheme ?? "light"].tint}
            />
          </TouchableOpacity>

          <ThemedView style={styles.headerActions}>
            {isEditing ? (
              <>
                <TouchableOpacity
                  style={styles.headerButton}
                  onPress={handleDone}
                >
                  <ThemedText
                    style={[
                      styles.headerButtonText,
                      { color: Colors[colorScheme ?? "light"].tint },
                    ]}
                  >
                    Done
                  </ThemedText>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.headerButton}
                  onPress={handleSave}
                >
                  <IconSymbol
                    name="checkmark"
                    size={24}
                    color={Colors[colorScheme ?? "light"].tint}
                  />
                </TouchableOpacity>
              </>
            ) : (
              <>
                <TouchableOpacity
                  style={styles.headerButton}
                  onPress={handleShare}
                >
                  <IconSymbol
                    name="square.and.arrow.up"
                    size={20}
                    color={Colors[colorScheme ?? "light"].icon}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.headerButton}
                  onPress={handleEdit}
                >
                  <IconSymbol
                    name="pencil"
                    size={20}
                    color={Colors[colorScheme ?? "light"].icon}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.headerButton}
                  onPress={handleDelete}
                >
                  <IconSymbol name="trash" size={20} color="#FF3B30" />
                </TouchableOpacity>
              </>
            )}
          </ThemedView>
        </ThemedView>

        {/* Note Content */}
        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <ThemedView style={styles.noteContainer}>
            {/* Title Input */}
            <TextInput
              style={[
                styles.titleInput,
                {
                  color: Colors[colorScheme ?? "light"].text,
                  backgroundColor: isEditing
                    ? colorScheme === "dark"
                      ? "#2A2A2A"
                      : "#F8F8F8"
                    : "transparent",
                },
              ]}
              value={title}
              onChangeText={setTitle}
              placeholder="Note title..."
              placeholderTextColor={Colors[colorScheme ?? "light"].icon}
              editable={isEditing}
              multiline
              maxLength={100}
            />

            {/* Content Input */}
            <TextInput
              style={[
                styles.contentInput,
                {
                  color: Colors[colorScheme ?? "light"].text,
                  backgroundColor: isEditing
                    ? colorScheme === "dark"
                      ? "#2A2A2A"
                      : "#F8F8F8"
                    : "transparent",
                },
              ]}
              value={content}
              onChangeText={setContent}
              placeholder="Start writing your note..."
              placeholderTextColor={Colors[colorScheme ?? "light"].icon}
              editable={isEditing}
              multiline
              textAlignVertical="top"
            />

            {/* Character Count */}
            {isEditing && (
              <ThemedText style={styles.characterCount}>
                {content.length} characters
              </ThemedText>
            )}
          </ThemedView>
        </ScrollView>

        {/* Floating Action Button for Quick Actions */}
        {!isEditing && (
          <FloatingActionButton
            onPress={handleEdit}
            icon="pencil"
            size={20}
            style={styles.floatingButton}
          />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5E5",
  },
  headerButton: {
    padding: 8,
    borderRadius: 8,
  },
  headerButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  content: {
    flex: 1,
  },
  noteContainer: {
    padding: 20,
    minHeight: "100%",
  },
  titleInput: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 20,
    padding: 12,
    borderRadius: 12,
    minHeight: 60,
  },
  contentInput: {
    fontSize: 16,
    lineHeight: 24,
    padding: 12,
    borderRadius: 12,
    minHeight: 200,
    flex: 1,
  },
  characterCount: {
    fontSize: 12,
    opacity: 0.6,
    textAlign: "right",
    marginTop: 8,
  },
  floatingButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
  },
});
