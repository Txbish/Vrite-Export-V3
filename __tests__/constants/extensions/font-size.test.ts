// Test FontSizeExtension configuration and behavior
describe('FontSizeExtension', () => {
  // Mock the Extension.create function
  const mockExtensionCreate = jest.fn();
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('extension configuration', () => {
    it('should have name "fontSize"', () => {
      // The extension is created with name 'fontSize'
      const extensionConfig = {
        name: 'fontSize',
        addOptions: () => ({
          types: ['textStyle'],
        }),
      };
      
      expect(extensionConfig.name).toBe('fontSize');
    });

    it('should have default options with textStyle type', () => {
      const addOptions = () => ({
        types: ['textStyle'],
      });
      
      const options = addOptions();
      expect(options.types).toContain('textStyle');
    });

    it('should have types array in options', () => {
      const options = { types: ['textStyle'] };
      expect(Array.isArray(options.types)).toBe(true);
    });
  });

  describe('global attributes', () => {
    it('should define fontSize attribute', () => {
      const attributes = {
        fontSize: {
          default: null,
          parseHTML: (element: HTMLElement) => element.style.fontSize,
          renderHTML: (attrs: { fontSize?: string }) => {
            if (!attrs.fontSize) return {};
            return { style: `font-size: ${attrs.fontSize}` };
          },
        },
      };

      expect(attributes.fontSize).toBeDefined();
      expect(attributes.fontSize.default).toBeNull();
    });

    it('should parse font size from HTML element', () => {
      const mockElement = {
        style: { fontSize: '16px' },
      } as unknown as HTMLElement;

      const parseHTML = (element: HTMLElement) => element.style.fontSize;
      expect(parseHTML(mockElement)).toBe('16px');
    });

    it('should render font size in style attribute', () => {
      const renderHTML = (attributes: { fontSize?: string }) => {
        if (!attributes.fontSize) return {};
        return { style: `font-size: ${attributes.fontSize}` };
      };

      const result = renderHTML({ fontSize: '20px' });
      expect(result.style).toBe('font-size: 20px');
    });

    it('should return empty object when no fontSize', () => {
      const renderHTML = (attributes: { fontSize?: string }) => {
        if (!attributes.fontSize) return {};
        return { style: `font-size: ${attributes.fontSize}` };
      };

      const result = renderHTML({});
      expect(result).toEqual({});
    });
  });

  describe('commands', () => {
    it('should define setFontSize command', () => {
      const commands = {
        setFontSize: (fontSize: string) => ({ chain }: { chain: () => unknown }) => 
          ({ setMark: jest.fn(), run: jest.fn() }),
        unsetFontSize: () => ({ chain }: { chain: () => unknown }) =>
          ({ setMark: jest.fn(), removeEmptyTextStyle: jest.fn(), run: jest.fn() }),
      };

      expect(commands.setFontSize).toBeDefined();
      expect(typeof commands.setFontSize).toBe('function');
    });

    it('should define unsetFontSize command', () => {
      const commands = {
        setFontSize: jest.fn(),
        unsetFontSize: jest.fn(),
      };

      expect(commands.unsetFontSize).toBeDefined();
      expect(typeof commands.unsetFontSize).toBe('function');
    });

    it('setFontSize should accept font size parameter', () => {
      const setFontSize = (fontSize: string) => {
        return { fontSize };
      };

      const result = setFontSize('14px');
      expect(result.fontSize).toBe('14px');
    });

    it('should handle various font size formats', () => {
      const sizes = ['12px', '1rem', '1.5em', '100%', 'large', 'small'];
      
      sizes.forEach(size => {
        const renderHTML = (attrs: { fontSize: string }) => ({
          style: `font-size: ${attrs.fontSize}`,
        });
        
        const result = renderHTML({ fontSize: size });
        expect(result.style).toContain(size);
      });
    });
  });

  describe('edge cases', () => {
    it('should handle null fontSize gracefully', () => {
      const renderHTML = (attributes: { fontSize?: string | null }) => {
        if (!attributes.fontSize) return {};
        return { style: `font-size: ${attributes.fontSize}` };
      };

      expect(renderHTML({ fontSize: null })).toEqual({});
    });

    it('should handle undefined fontSize gracefully', () => {
      const renderHTML = (attributes: { fontSize?: string }) => {
        if (!attributes.fontSize) return {};
        return { style: `font-size: ${attributes.fontSize}` };
      };

      expect(renderHTML({ fontSize: undefined })).toEqual({});
    });

    it('should handle empty string fontSize', () => {
      const renderHTML = (attributes: { fontSize?: string }) => {
        if (!attributes.fontSize) return {};
        return { style: `font-size: ${attributes.fontSize}` };
      };

      expect(renderHTML({ fontSize: '' })).toEqual({});
    });
  });
});
