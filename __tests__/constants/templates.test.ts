import { templates } from '@/constants/templates';

describe('Templates Configuration', () => {
  describe('templates array', () => {
    it('should be defined', () => {
      expect(templates).toBeDefined();
    });

    it('should be an array', () => {
      expect(Array.isArray(templates)).toBe(true);
    });

    it('should have at least one template', () => {
      expect(templates.length).toBeGreaterThan(0);
    });

    it('should have multiple templates', () => {
      expect(templates.length).toBeGreaterThanOrEqual(5);
    });
  });

  describe('template structure', () => {
    it('each template should have an id', () => {
      templates.forEach((template) => {
        expect(template.id).toBeDefined();
        expect(typeof template.id).toBe('string');
      });
    });

    it('each template should have a label', () => {
      templates.forEach((template) => {
        expect(template.label).toBeDefined();
        expect(typeof template.label).toBe('string');
      });
    });

    it('each template should have an imageUrl', () => {
      templates.forEach((template) => {
        expect(template.imageUrl).toBeDefined();
        expect(typeof template.imageUrl).toBe('string');
      });
    });

    it('each template should have initialContent', () => {
      templates.forEach((template) => {
        expect(template).toHaveProperty('initialContent');
        expect(typeof template.initialContent).toBe('string');
      });
    });

    it('template ids should be unique', () => {
      const ids = templates.map((t) => t.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });
  });

  describe('blank template', () => {
    it('should have a blank template', () => {
      const blankTemplate = templates.find((t) => t.id === 'blank');
      expect(blankTemplate).toBeDefined();
    });

    it('blank template should have empty initialContent', () => {
      const blankTemplate = templates.find((t) => t.id === 'blank');
      expect(blankTemplate?.initialContent).toBe('');
    });

    it('blank template should have appropriate label', () => {
      const blankTemplate = templates.find((t) => t.id === 'blank');
      expect(blankTemplate?.label).toContain('Blank');
    });
  });

  describe('software proposal template', () => {
    it('should have software proposal template', () => {
      const template = templates.find((t) => t.id === 'software-proposal');
      expect(template).toBeDefined();
    });

    it('should have HTML content', () => {
      const template = templates.find((t) => t.id === 'software-proposal');
      expect(template?.initialContent).toContain('<h1>');
    });

    it('should have project structure elements', () => {
      const template = templates.find((t) => t.id === 'software-proposal');
      expect(template?.initialContent).toContain('Project Overview');
    });
  });

  describe('resume template', () => {
    it('should have resume template', () => {
      const template = templates.find((t) => t.id === 'resume');
      expect(template).toBeDefined();
    });

    it('should have resume sections', () => {
      const template = templates.find((t) => t.id === 'resume');
      expect(template?.initialContent).toContain('Skills');
      expect(template?.initialContent).toContain('Experience');
    });
  });

  describe('cover letter template', () => {
    it('should have cover letter template', () => {
      const template = templates.find((t) => t.id === 'cover-letter');
      expect(template).toBeDefined();
    });

    it('should have proper greeting', () => {
      const template = templates.find((t) => t.id === 'cover-letter');
      expect(template?.initialContent).toContain('Dear');
    });
  });

  describe('business letter template', () => {
    it('should have business letter template', () => {
      const template = templates.find((t) => t.id === 'business-letter');
      expect(template).toBeDefined();
    });

    it('should have date placeholder', () => {
      const template = templates.find((t) => t.id === 'business-letter');
      expect(template?.initialContent).toContain('MM/DD/YYYY');
    });
  });

  describe('image URLs', () => {
    it('all image URLs should be valid paths', () => {
      templates.forEach((template) => {
        expect(template.imageUrl).toMatch(/^\//);
        expect(template.imageUrl).toMatch(/\.svg$/);
      });
    });

    it('should have consistent naming convention', () => {
      templates.forEach((template) => {
        // Images should start with / and end with .svg
        expect(template.imageUrl.startsWith('/')).toBe(true);
        expect(template.imageUrl.endsWith('.svg')).toBe(true);
      });
    });
  });
});
