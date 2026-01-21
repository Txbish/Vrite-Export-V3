import { type Editor } from '@tiptap/react';
import { create } from 'zustand';

/**
 * Editor store state interface
 */
interface EditorState {
  /** Current TipTap editor instance */
  editor: Editor | null;
  /** Sets the editor instance */
  setEditor: (editor: Editor | null) => void;
  /** Whether the editor is in focus */
  isFocused: boolean;
  /** Sets the editor focus state */
  setIsFocused: (focused: boolean) => void;
  /** Current word count */
  wordCount: number;
  /** Sets the word count */
  setWordCount: (count: number) => void;
  /** Currently selected content */
  selectedContent: string | null;
  /** Sets the selected content */
  setSelectedContent: (content: string | null) => void;
  /** Whether there are unsaved changes */
  hasUnsavedChanges: boolean;
  /** Sets the unsaved changes flag */
  setHasUnsavedChanges: (hasChanges: boolean) => void;
  /** Current character count */
  characterCount: number;
  /** Sets the character count */
  setCharacterCount: (count: number) => void;
  /** Resets all editor state to defaults */
  resetEditorState: () => void;
}

/**
 * Global editor state store using Zustand
 */
export const useEditorStore = create<EditorState>((set) => ({
  editor: null,
  setEditor: (editor) => set({ editor }),
  isFocused: false,
  setIsFocused: (focused) => set({ isFocused: focused }),
  wordCount: 0,
  setWordCount: (count) => set({ wordCount: count }),
  
  // Additional state management
  selectedContent: null,
  setSelectedContent: (content) => set({ selectedContent: content }),

  hasUnsavedChanges: false,
  setHasUnsavedChanges: (hasChanges) => set({ hasUnsavedChanges: hasChanges }),

  characterCount: 0,
  setCharacterCount: (count) => set({ characterCount: count }),

  resetEditorState: () =>
    set({
      editor: null,
      isFocused: false,
      wordCount: 0,
      selectedContent: null,
      hasUnsavedChanges: false,
      characterCount: 0,
    }),
}));
