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
}));
