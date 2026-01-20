// Mock zustand module
const mockSet = jest.fn();
const mockCreate = jest.fn((createFn: (set: typeof mockSet) => object) => {
  const store = createFn(mockSet);
  return () => store;
});

jest.mock('zustand', () => ({
  create: mockCreate,
}));

// Mock Editor type
const mockEditor = {
  commands: {
    setContent: jest.fn(),
    focus: jest.fn(),
    blur: jest.fn(),
  },
  getHTML: jest.fn(() => '<p>Test content</p>'),
  getText: jest.fn(() => 'Test content'),
  isActive: jest.fn(() => false),
  isEmpty: false,
  isEditable: true,
  view: {},
};

describe('useEditorStore', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('store creation', () => {
    it('should call create with a function', () => {
      // Re-import to trigger store creation
      jest.isolateModules(() => {
        require('@/store/use-editor-store');
        expect(mockCreate).toHaveBeenCalled();
        expect(typeof mockCreate.mock.calls[0][0]).toBe('function');
      });
    });

    it('should initialize with null editor', () => {
      jest.isolateModules(() => {
        require('@/store/use-editor-store');
        const createFn = mockCreate.mock.calls[0][0];
        const initialState = createFn(mockSet);
        expect(initialState.editor).toBeNull();
      });
    });

    it('should have setEditor function', () => {
      jest.isolateModules(() => {
        require('@/store/use-editor-store');
        const createFn = mockCreate.mock.calls[0][0];
        const state = createFn(mockSet);
        expect(typeof state.setEditor).toBe('function');
      });
    });
  });

  describe('setEditor function', () => {
    it('should call set with editor value', () => {
      jest.isolateModules(() => {
        require('@/store/use-editor-store');
        const createFn = mockCreate.mock.calls[0][0];
        const state = createFn(mockSet);
        
        state.setEditor(mockEditor);
        expect(mockSet).toHaveBeenCalledWith({ editor: mockEditor });
      });
    });

    it('should allow setting editor to null', () => {
      jest.isolateModules(() => {
        require('@/store/use-editor-store');
        const createFn = mockCreate.mock.calls[0][0];
        const state = createFn(mockSet);
        
        state.setEditor(null);
        expect(mockSet).toHaveBeenCalledWith({ editor: null });
      });
    });

    it('should be able to update editor multiple times', () => {
      jest.isolateModules(() => {
        require('@/store/use-editor-store');
        const createFn = mockCreate.mock.calls[0][0];
        const state = createFn(mockSet);
        
        state.setEditor(mockEditor);
        state.setEditor(null);
        state.setEditor(mockEditor);
        
        expect(mockSet).toHaveBeenCalledTimes(3);
      });
    });

    it('should pass different editor instances', () => {
      jest.isolateModules(() => {
        require('@/store/use-editor-store');
        const createFn = mockCreate.mock.calls[0][0];
        const state = createFn(mockSet);
        
        const editor1 = { ...mockEditor, id: 1 };
        const editor2 = { ...mockEditor, id: 2 };
        
        state.setEditor(editor1);
        expect(mockSet).toHaveBeenCalledWith({ editor: editor1 });
        
        state.setEditor(editor2);
        expect(mockSet).toHaveBeenCalledWith({ editor: editor2 });
      });
    });
  });

  describe('state structure', () => {
    it('should have only editor and setEditor properties', () => {
      jest.isolateModules(() => {
        require('@/store/use-editor-store');
        const createFn = mockCreate.mock.calls[0][0];
        const state = createFn(mockSet);
        
        expect(Object.keys(state)).toContain('editor');
        expect(Object.keys(state)).toContain('setEditor');
        expect(Object.keys(state).length).toBe(2);
      });
    });

    it('editor should be nullable', () => {
      jest.isolateModules(() => {
        require('@/store/use-editor-store');
        const createFn = mockCreate.mock.calls[0][0];
        const state = createFn(mockSet);
        
        expect(state.editor).toBeNull();
      });
    });
  });
});
