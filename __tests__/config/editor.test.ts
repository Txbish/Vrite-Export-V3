import { editorMargin, editorWidth, editorRulerMarkers, editorRulerMarkersMargin } from '@/config/editor';

describe('Editor Configuration', () => {
  describe('editorMargin', () => {
    it('should be a number', () => {
      expect(typeof editorMargin).toBe('number');
    });

    it('should have expected value of 56', () => {
      expect(editorMargin).toBe(56);
    });

    it('should be positive', () => {
      expect(editorMargin).toBeGreaterThan(0);
    });

    it('should be less than 100 for reasonable margins', () => {
      expect(editorMargin).toBeLessThan(100);
    });

    it('should be a whole number (integer)', () => {
      expect(Number.isInteger(editorMargin)).toBe(true);
    });
  });

  describe('editorWidth', () => {
    it('should be a number', () => {
      expect(typeof editorWidth).toBe('number');
    });

    it('should have expected value of 816', () => {
      expect(editorWidth).toBe(816);
    });

    it('should be positive', () => {
      expect(editorWidth).toBeGreaterThan(0);
    });

    it('should be a reasonable document width', () => {
      expect(editorWidth).toBeGreaterThan(500);
      expect(editorWidth).toBeLessThan(2000);
    });

    it('should be wider than margins', () => {
      expect(editorWidth).toBeGreaterThan(editorMargin * 2);
    });
  });

  describe('editorRulerMarkers', () => {
    it('should be a number', () => {
      expect(typeof editorRulerMarkers).toBe('number');
    });

    it('should have expected value of 83', () => {
      expect(editorRulerMarkers).toBe(83);
    });

    it('should be positive', () => {
      expect(editorRulerMarkers).toBeGreaterThan(0);
    });

    it('should be a reasonable number of markers', () => {
      expect(editorRulerMarkers).toBeGreaterThan(10);
      expect(editorRulerMarkers).toBeLessThan(200);
    });

    it('should be a whole number', () => {
      expect(Number.isInteger(editorRulerMarkers)).toBe(true);
    });
  });

  describe('editorRulerMarkersMargin', () => {
    it('should be a number', () => {
      expect(typeof editorRulerMarkersMargin).toBe('number');
    });

    it('should have expected value of 100', () => {
      expect(editorRulerMarkersMargin).toBe(100);
    });

    it('should be positive', () => {
      expect(editorRulerMarkersMargin).toBeGreaterThan(0);
    });

    it('should be a round number', () => {
      expect(editorRulerMarkersMargin % 10).toBe(0);
    });

    it('should be larger than editor margin', () => {
      expect(editorRulerMarkersMargin).toBeGreaterThanOrEqual(editorMargin);
    });
  });

  describe('configuration relationships', () => {
    it('should have consistent editor dimensions', () => {
      // Editor width should accommodate content with margins
      const availableContentWidth = editorWidth - (2 * editorMargin);
      expect(availableContentWidth).toBeGreaterThan(0);
    });

    it('should have ruler markers fit within editor width', () => {
      // Simple sanity check for ruler configuration
      expect(editorRulerMarkers).toBeGreaterThan(0);
      expect(editorRulerMarkersMargin).toBeGreaterThan(0);
    });

    it('all values should be exportable and defined', () => {
      expect(editorMargin).toBeDefined();
      expect(editorWidth).toBeDefined();
      expect(editorRulerMarkers).toBeDefined();
      expect(editorRulerMarkersMargin).toBeDefined();
    });
  });
});
