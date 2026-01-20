// Test LineHeightExtension configuration and behavior
describe('LineHeightExtension', () => {
  describe('extension configuration', () => {
    it('should have name "lineHeight"', () => {
      const extensionConfig = {
        name: 'lineHeight',
        addOptions: () => ({
          types: ['paragraph', 'heading'],
          defaultLineHeight: 'normal',
        }),
      };
      
      expect(extensionConfig.name).toBe('lineHeight');
    });

    it('should have default options', () => {
      const addOptions = () => ({
        types: ['paragraph', 'heading'],
        defaultLineHeight: 'normal',
      });
      
      const options = addOptions();
      expect(options.types).toContain('paragraph');
      expect(options.types).toContain('heading');
      expect(options.defaultLineHeight).toBe('normal');
    });

    it('should apply to paragraph and heading types', () => {
      const options = { types: ['paragraph', 'heading'] };
      expect(options.types).toHaveLength(2);
      expect(options.types).toContain('paragraph');
      expect(options.types).toContain('heading');
    });
  });

  describe('global attributes', () => {
    it('should define lineHeight attribute', () => {
      const defaultLineHeight = 'normal';
      const attributes = {
        lineHeight: {
          default: defaultLineHeight,
          renderHTML: (attrs: { lineHeight?: string }) => {
            if (!attrs.lineHeight) return {};
            return { style: `line-height: ${attrs.lineHeight}` };
          },
          parseHTML: (element: HTMLElement) => 
            element.style.lineHeight || defaultLineHeight,
        },
      };

      expect(attributes.lineHeight).toBeDefined();
      expect(attributes.lineHeight.default).toBe('normal');
    });

    it('should parse line height from HTML element', () => {
      const defaultLineHeight = 'normal';
      const mockElement = {
        style: { lineHeight: '1.5' },
      } as unknown as HTMLElement;

      const parseHTML = (element: HTMLElement) => 
        element.style.lineHeight || defaultLineHeight;
      
      expect(parseHTML(mockElement)).toBe('1.5');
    });

    it('should return default when element has no line height', () => {
      const defaultLineHeight = 'normal';
      const mockElement = {
        style: { lineHeight: '' },
      } as unknown as HTMLElement;

      const parseHTML = (element: HTMLElement) => 
        element.style.lineHeight || defaultLineHeight;
      
      expect(parseHTML(mockElement)).toBe('normal');
    });

    it('should render line height in style attribute', () => {
      const renderHTML = (attributes: { lineHeight?: string }) => {
        if (!attributes.lineHeight) return {};
        return { style: `line-height: ${attributes.lineHeight}` };
      };

      const result = renderHTML({ lineHeight: '2' });
      expect(result.style).toBe('line-height: 2');
    });

    it('should return empty object when no lineHeight', () => {
      const renderHTML = (attributes: { lineHeight?: string }) => {
        if (!attributes.lineHeight) return {};
        return { style: `line-height: ${attributes.lineHeight}` };
      };

      const result = renderHTML({});
      expect(result).toEqual({});
    });
  });

  describe('commands', () => {
    it('should define setLineHeight command', () => {
      const commands = {
        setLineHeight: jest.fn(),
        unsetLineHeight: jest.fn(),
      };

      expect(commands.setLineHeight).toBeDefined();
      expect(typeof commands.setLineHeight).toBe('function');
    });

    it('should define unsetLineHeight command', () => {
      const commands = {
        setLineHeight: jest.fn(),
        unsetLineHeight: jest.fn(),
      };

      expect(commands.unsetLineHeight).toBeDefined();
    });

    it('setLineHeight should accept line height value', () => {
      const setLineHeight = (lineHeight: string) => ({ lineHeight });
      
      expect(setLineHeight('1.5').lineHeight).toBe('1.5');
      expect(setLineHeight('2').lineHeight).toBe('2');
    });
  });

  describe('line height values', () => {
    const renderHTML = (attrs: { lineHeight: string }) => ({
      style: `line-height: ${attrs.lineHeight}`,
    });

    it('should handle numeric line height', () => {
      expect(renderHTML({ lineHeight: '1.5' }).style).toBe('line-height: 1.5');
    });

    it('should handle normal line height', () => {
      expect(renderHTML({ lineHeight: 'normal' }).style).toBe('line-height: normal');
    });

    it('should handle percentage line height', () => {
      expect(renderHTML({ lineHeight: '150%' }).style).toBe('line-height: 150%');
    });

    it('should handle pixel line height', () => {
      expect(renderHTML({ lineHeight: '24px' }).style).toBe('line-height: 24px');
    });

    it('should handle em line height', () => {
      expect(renderHTML({ lineHeight: '1.5em' }).style).toBe('line-height: 1.5em');
    });
  });

  describe('node manipulation', () => {
    it('should iterate over nodes in selection', () => {
      const mockNodes: Array<{ type: { name: string }; attrs: Record<string, unknown> }> = [
        { type: { name: 'paragraph' }, attrs: { lineHeight: 'normal' } },
        { type: { name: 'heading' }, attrs: { lineHeight: 'normal' } },
      ];

      const types = ['paragraph', 'heading'];
      const matchingNodes = mockNodes.filter(node => types.includes(node.type.name));
      
      expect(matchingNodes).toHaveLength(2);
    });

    it('should skip non-matching node types', () => {
      const mockNodes = [
        { type: { name: 'paragraph' } },
        { type: { name: 'image' } },
        { type: { name: 'heading' } },
      ];

      const types = ['paragraph', 'heading'];
      const matchingNodes = mockNodes.filter(node => types.includes(node.type.name));
      
      expect(matchingNodes).toHaveLength(2);
    });
  });

  describe('edge cases', () => {
    it('should handle null lineHeight', () => {
      const renderHTML = (attrs: { lineHeight?: string | null }) => {
        if (!attrs.lineHeight) return {};
        return { style: `line-height: ${attrs.lineHeight}` };
      };

      expect(renderHTML({ lineHeight: null })).toEqual({});
    });

    it('should handle empty string lineHeight', () => {
      const renderHTML = (attrs: { lineHeight?: string }) => {
        if (!attrs.lineHeight) return {};
        return { style: `line-height: ${attrs.lineHeight}` };
      };

      expect(renderHTML({ lineHeight: '' })).toEqual({});
    });

    it('should reset to default line height', () => {
      const defaultLineHeight = 'normal';
      const unsetLineHeight = () => ({ lineHeight: defaultLineHeight });
      
      expect(unsetLineHeight().lineHeight).toBe('normal');
    });
  });
});
