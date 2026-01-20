// Mock nuqs module
const mockUseQueryState = jest.fn();
const mockParseAsString = {
  withDefault: jest.fn(() => ({
    withOptions: jest.fn(() => ({})),
  })),
};

jest.mock('nuqs', () => ({
  useQueryState: mockUseQueryState,
  parseAsString: mockParseAsString,
}));

describe('useSearchParam hook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseQueryState.mockReturnValue(['', jest.fn()]);
  });

  describe('hook initialization', () => {
    it('should call useQueryState with "search" key', () => {
      jest.isolateModules(() => {
        const { useSearchParam } = require('@/hooks/use-search-param');
        useSearchParam();
        expect(mockUseQueryState).toHaveBeenCalledWith('search', expect.anything());
      });
    });

    it('should export useSearchParam as a function', () => {
      jest.isolateModules(() => {
        const { useSearchParam } = require('@/hooks/use-search-param');
        expect(typeof useSearchParam).toBe('function');
      });
    });

    it('should be callable as a hook', () => {
      jest.isolateModules(() => {
        const { useSearchParam } = require('@/hooks/use-search-param');
        expect(useSearchParam).toBeDefined();
        expect(typeof useSearchParam).toBe('function');
      });
    });

    it('should use search parameter name', () => {
      jest.isolateModules(() => {
        const { useSearchParam } = require('@/hooks/use-search-param');
        useSearchParam();
        // Verify it uses 'search' as the key
        const callArgs = mockUseQueryState.mock.calls[0];
        expect(callArgs[0]).toBe('search');
      });
    });
  });

  describe('return value', () => {
    it('should return tuple with search value and setter', () => {
      const mockSetter = jest.fn();
      mockUseQueryState.mockReturnValue(['test-search', mockSetter]);
      
      jest.isolateModules(() => {
        const { useSearchParam } = require('@/hooks/use-search-param');
        const result = useSearchParam();
        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBe(2);
      });
    });

    it('should return current search value', () => {
      mockUseQueryState.mockReturnValue(['current-value', jest.fn()]);
      
      jest.isolateModules(() => {
        const { useSearchParam } = require('@/hooks/use-search-param');
        const [search] = useSearchParam();
        expect(search).toBe('current-value');
      });
    });

    it('should return setter function', () => {
      const mockSetter = jest.fn();
      mockUseQueryState.mockReturnValue(['', mockSetter]);
      
      jest.isolateModules(() => {
        const { useSearchParam } = require('@/hooks/use-search-param');
        const [, setSearch] = useSearchParam();
        expect(typeof setSearch).toBe('function');
      });
    });

    it('should allow updating search value', () => {
      const mockSetter = jest.fn();
      mockUseQueryState.mockReturnValue(['', mockSetter]);
      
      jest.isolateModules(() => {
        const { useSearchParam } = require('@/hooks/use-search-param');
        const [, setSearch] = useSearchParam();
        setSearch('new-value');
        expect(mockSetter).toHaveBeenCalledWith('new-value');
      });
    });
  });

  describe('search scenarios', () => {
    it('should handle empty search', () => {
      mockUseQueryState.mockReturnValue(['', jest.fn()]);
      
      jest.isolateModules(() => {
        const { useSearchParam } = require('@/hooks/use-search-param');
        const [search] = useSearchParam();
        expect(search).toBe('');
      });
    });

    it('should handle search with special characters', () => {
      mockUseQueryState.mockReturnValue(['test@query#123', jest.fn()]);
      
      jest.isolateModules(() => {
        const { useSearchParam } = require('@/hooks/use-search-param');
        const [search] = useSearchParam();
        expect(search).toBe('test@query#123');
      });
    });

    it('should handle search with spaces', () => {
      mockUseQueryState.mockReturnValue(['hello world', jest.fn()]);
      
      jest.isolateModules(() => {
        const { useSearchParam } = require('@/hooks/use-search-param');
        const [search] = useSearchParam();
        expect(search).toBe('hello world');
      });
    });

    it('should handle unicode characters', () => {
      mockUseQueryState.mockReturnValue(['搜索测试', jest.fn()]);
      
      jest.isolateModules(() => {
        const { useSearchParam } = require('@/hooks/use-search-param');
        const [search] = useSearchParam();
        expect(search).toBe('搜索测试');
      });
    });

    it('should handle clearing search', () => {
      const mockSetter = jest.fn();
      mockUseQueryState.mockReturnValue(['existing', mockSetter]);
      
      jest.isolateModules(() => {
        const { useSearchParam } = require('@/hooks/use-search-param');
        const [, setSearch] = useSearchParam();
        setSearch('');
        expect(mockSetter).toHaveBeenCalledWith('');
      });
    });
  });
});
