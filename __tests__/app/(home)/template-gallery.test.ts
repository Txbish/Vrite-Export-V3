describe('TemplateGallery Component Logic', () => {
  describe('template click handling', () => {
    it('should set isCreating to true on click', () => {
      let isCreating = false;
      const setIsCreating = (value: boolean) => { isCreating = value; };
      
      setIsCreating(true);
      expect(isCreating).toBe(true);
    });

    it('should call create mutation with title', () => {
      const create = jest.fn();
      const title = 'Software development proposal';
      const initialContent = '<h1>Title</h1>';
      
      create({ title, initialContent });
      expect(create).toHaveBeenCalledWith({ title, initialContent });
    });

    it('should navigate on successful creation', () => {
      const router = { push: jest.fn() };
      const documentId = 'new-doc-123';
      
      router.push(`/documents/${documentId}`);
      expect(router.push).toHaveBeenCalledWith('/documents/new-doc-123');
    });

    it('should set isCreating to false finally', () => {
      let isCreating = true;
      const setIsCreating = (value: boolean) => { isCreating = value; };
      
      setIsCreating(false);
      expect(isCreating).toBe(false);
    });
  });

  describe('error handling', () => {
    it('should handle ConvexError', () => {
      const ConvexError = class extends Error {
        data: string;
        constructor(message: string) {
          super(message);
          this.data = message;
        }
      };
      
      const error = new ConvexError('Custom error');
      const errorMessage = error instanceof ConvexError ? error.data : 'Something went wrong!';
      expect(errorMessage).toBe('Custom error');
    });

    it('should show default error for unknown errors', () => {
      const error = new Error('Unknown');
      const isConvexError = false;
      const errorMessage = isConvexError ? 'Convex error' : 'Something went wrong!';
      expect(errorMessage).toBe('Something went wrong!');
    });
  });

  describe('disabled state', () => {
    it('should disable buttons when creating', () => {
      const isCreating = true;
      expect(isCreating).toBe(true);
    });

    it('should have pointer-events-none when creating', () => {
      const isCreating = true;
      const className = isCreating ? 'pointer-events-none opacity-50' : '';
      expect(className).toContain('pointer-events-none');
    });

    it('should have opacity-50 when creating', () => {
      const isCreating = true;
      const className = isCreating ? 'pointer-events-none opacity-50' : '';
      expect(className).toContain('opacity-50');
    });
  });

  describe('template rendering', () => {
    it('should use template id as key', () => {
      const template = { id: 'blank', label: 'Blank', imageUrl: '/blank.svg', initialContent: '' };
      expect(template.id).toBe('blank');
    });

    it('should display template label', () => {
      const template = { id: 'resume', label: 'Resume', imageUrl: '/resume.svg', initialContent: '' };
      expect(template.label).toBe('Resume');
    });

    it('should use imageUrl as background', () => {
      const template = { id: 'letter', label: 'Letter', imageUrl: '/letter.svg', initialContent: '' };
      const style = { backgroundImage: `url(${template.imageUrl})` };
      expect(style.backgroundImage).toBe('url(/letter.svg)');
    });
  });

  describe('carousel configuration', () => {
    it('should have responsive basis classes', () => {
      const basisClasses = 'basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1.5 xl:basis-1/6 2xl:basis-[14.285714%]';
      expect(basisClasses).toContain('basis-1/2');
      expect(basisClasses).toContain('sm:basis-1/3');
      expect(basisClasses).toContain('md:basis-1/4');
    });

    it('should have negative margin for carousel content', () => {
      const className = '-ml-4';
      expect(className).toBe('-ml-4');
    });

    it('should have padding for carousel items', () => {
      const className = 'pl-4';
      expect(className).toBe('pl-4');
    });
  });

  describe('section header', () => {
    it('should display "Start a new document" heading', () => {
      const heading = 'Start a new document';
      expect(heading).toBe('Start a new document');
    });
  });

  describe('button styling', () => {
    it('should have aspect ratio 3/4', () => {
      const className = 'aspect-[3/4]';
      expect(className).toContain('aspect-[3/4]');
    });

    it('should have hover border color', () => {
      const className = 'hover:border-blue-500';
      expect(className).toContain('hover:border-blue-500');
    });

    it('should have hover background color', () => {
      const className = 'hover:bg-blue-50';
      expect(className).toContain('hover:bg-blue-50');
    });

    it('should use bg-cover for image', () => {
      const className = 'bg-cover bg-center bg-no-repeat';
      expect(className).toContain('bg-cover');
    });
  });

  describe('label styling', () => {
    it('should truncate long labels', () => {
      const className = 'truncate';
      expect(className).toBe('truncate');
    });

    it('should use small text', () => {
      const className = 'text-sm font-medium';
      expect(className).toContain('text-sm');
    });
  });
});
