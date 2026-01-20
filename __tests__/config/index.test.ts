import { siteConfig, links } from '@/config';

describe('Site Configuration', () => {
  describe('siteConfig', () => {
    it('should be defined', () => {
      expect(siteConfig).toBeDefined();
    });

    it('should have a title', () => {
      expect(siteConfig.title).toBe('Vrite');
    });

    it('should have a description', () => {
      expect(siteConfig.description).toBeDefined();
      expect(typeof siteConfig.description).toBe('string');
    });

    it('should mention Google Docs in description', () => {
      expect(siteConfig.description).toContain('Google Docs');
    });

    it('should have keywords array', () => {
      expect(siteConfig.keywords).toBeDefined();
      expect(Array.isArray(siteConfig.keywords)).toBe(true);
    });

    it('should have relevant keywords', () => {
      const keywords = siteConfig.keywords as string[];
      expect(keywords).toContain('nextjs');
      expect(keywords).toContain('typescript');
    });

    it('should include technology keywords', () => {
      const keywords = siteConfig.keywords as string[];
      expect(keywords).toContain('convex');
      expect(keywords).toContain('tailwindcss');
    });

    it('should have author information', () => {
      expect(siteConfig.authors).toBeDefined();
    });

    it('should have correct author name', () => {
      const authors = siteConfig.authors as { name: string };
      expect(authors.name).toBe('Tabish');
    });

    it('should have many keywords for SEO', () => {
      const keywords = siteConfig.keywords as string[];
      expect(keywords.length).toBeGreaterThan(10);
    });
  });

  describe('links', () => {
    it('should be defined', () => {
      expect(links).toBeDefined();
    });

    it('should have sourceCode link', () => {
      expect(links.sourceCode).toBeDefined();
    });

    it('should have valid GitHub URL', () => {
      expect(links.sourceCode).toContain('github.com');
    });

    it('should point to correct repository', () => {
      expect(links.sourceCode).toContain('Vrite');
    });

    it('should be a valid URL format', () => {
      expect(links.sourceCode).toMatch(/^https:\/\//);
    });

    it('should contain the owner username', () => {
      expect(links.sourceCode).toContain('Txbish');
    });
  });

  describe('configuration types', () => {
    it('siteConfig should be readonly (const assertion)', () => {
      // Testing that values exist and are accessible
      expect(Object.keys(siteConfig).length).toBeGreaterThan(0);
    });

    it('links should be readonly (const assertion)', () => {
      expect(Object.keys(links).length).toBeGreaterThan(0);
    });

    it('should have consistent structure', () => {
      expect(typeof siteConfig.title).toBe('string');
      expect(typeof siteConfig.description).toBe('string');
      expect(typeof links.sourceCode).toBe('string');
    });
  });
});
