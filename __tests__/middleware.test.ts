import { clerkMiddleware } from '@clerk/nextjs/server';
import { config } from '@/middleware';

// Mock Clerk middleware
jest.mock('@clerk/nextjs/server', () => ({
  clerkMiddleware: jest.fn(() => jest.fn()),
}));

describe('Middleware Configuration', () => {
  describe('clerkMiddleware', () => {
    it('should be called', () => {
      expect(clerkMiddleware).toHaveBeenCalled();
    });

    it('should export a function', () => {
      jest.isolateModules(() => {
        const middleware = require('@/middleware');
        expect(typeof middleware.default).toBe('function');
      });
    });
  });

  describe('config matcher', () => {
    it('should have matcher configuration', () => {
      expect(config.matcher).toBeDefined();
      expect(Array.isArray(config.matcher)).toBe(true);
    });

    it('should have at least one matcher pattern', () => {
      expect(config.matcher.length).toBeGreaterThan(0);
    });

    it('should exclude Next.js internals', () => {
      const patterns = config.matcher;
      const mainPattern = patterns[0];
      expect(mainPattern).toContain('_next');
    });

    it('should include API routes', () => {
      const patterns = config.matcher;
      const apiPattern = patterns.find((p: string) => p.includes('api'));
      expect(apiPattern).toBeDefined();
    });

    it('should include trpc routes', () => {
      const patterns = config.matcher;
      const trpcPattern = patterns.find((p: string) => p.includes('trpc'));
      expect(trpcPattern).toBeDefined();
    });
  });

  describe('static file exclusions', () => {
    const mainPattern = config.matcher[0];

    it('should exclude HTML files', () => {
      expect(mainPattern).toContain('html');
    });

    it('should exclude CSS files', () => {
      expect(mainPattern).toContain('css');
    });

    it('should exclude image files', () => {
      expect(mainPattern).toContain('jpe?g');
      expect(mainPattern).toContain('png');
      expect(mainPattern).toContain('gif');
      expect(mainPattern).toContain('svg');
      expect(mainPattern).toContain('webp');
    });

    it('should exclude font files', () => {
      expect(mainPattern).toContain('ttf');
      expect(mainPattern).toContain('woff2?');
    });

    it('should exclude favicon', () => {
      expect(mainPattern).toContain('ico');
    });

    it('should exclude document files', () => {
      expect(mainPattern).toContain('docx?');
      expect(mainPattern).toContain('xlsx?');
    });

    it('should exclude archive files', () => {
      expect(mainPattern).toContain('zip');
    });
  });

  describe('pattern validation', () => {
    it('should have non-empty matcher patterns', () => {
      config.matcher.forEach((pattern: string) => {
        expect(pattern.length).toBeGreaterThan(0);
      });
    });

    it('should start with forward slash', () => {
      config.matcher.forEach((pattern: string) => {
        expect(pattern.startsWith('/')).toBe(true);
      });
    });
  });
});
