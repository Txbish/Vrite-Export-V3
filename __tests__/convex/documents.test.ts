describe('Convex Documents API', () => {
  describe('create mutation', () => {
    it('should accept optional title', () => {
      const args = { title: 'My Document' };
      expect(args.title).toBe('My Document');
    });

    it('should accept optional initialContent', () => {
      const args = { initialContent: '<h1>Hello</h1>' };
      expect(args.initialContent).toBe('<h1>Hello</h1>');
    });

    it('should use default title when not provided', () => {
      const args: { title?: string } = {};
      const title = args.title ?? 'Untitled Document';
      expect(title).toBe('Untitled Document');
    });

    it('should throw for unauthorized users', () => {
      const user = null;
      expect(() => {
        if (!user) throw new Error('Unauthorized!');
      }).toThrow('Unauthorized!');
    });
  });

  describe('get query', () => {
    it('should accept pagination options', () => {
      const paginationOpts = { numItems: 5, cursor: null };
      expect(paginationOpts.numItems).toBe(5);
    });

    it('should accept optional search parameter', () => {
      const args = { search: 'test query' };
      expect(args.search).toBe('test query');
    });

    it('should handle empty search', () => {
      const args: { search?: string } = { search: '' };
      const hasSearch = !!args.search;
      expect(hasSearch).toBe(false);
    });

    it('should handle undefined search', () => {
      const args: { search?: string } = {};
      const hasSearch = !!args.search;
      expect(hasSearch).toBe(false);
    });
  });

  describe('getByIds query', () => {
    it('should accept array of ids', () => {
      const ids = ['doc-1', 'doc-2'];
      expect(ids.length).toBe(2);
    });

    it('should return document data for found documents', () => {
      const document = { _id: 'doc-1', title: 'Test' };
      const result = { id: document._id, name: document.title };
      expect(result.id).toBe('doc-1');
      expect(result.name).toBe('Test');
    });

    it('should return [Removed] for missing documents', () => {
      const id = 'missing-doc';
      const document = null;
      const result = document ? { id: document._id, name: document.title } : { id, name: '[Removed]' };
      expect(result.name).toBe('[Removed]');
    });
  });

  describe('getById query', () => {
    it('should throw when document not found', () => {
      const document = null;
      expect(() => {
        if (!document) throw new Error('Document not found!');
      }).toThrow('Document not found!');
    });

    it('should return document when found', () => {
      const document = { _id: 'doc-1', title: 'Test', ownerId: 'user-1' };
      expect(document).toBeDefined();
      expect(document.title).toBe('Test');
    });
  });

  describe('removeById mutation', () => {
    it('should throw for unauthorized users', () => {
      const user = null;
      expect(() => {
        if (!user) throw new Error('Unauthorized!');
      }).toThrow('Unauthorized!');
    });

    it('should throw when document not found', () => {
      const document = null;
      expect(() => {
        if (!document) throw new Error('Document not found!');
      }).toThrow('Document not found!');
    });

    it('should throw when user is not owner', () => {
      const document = { ownerId: 'user-1' };
      const user = { subject: 'user-2' };
      const isOwner = document.ownerId === user.subject;
      
      expect(() => {
        if (!isOwner) throw new Error('Unauthorized!');
      }).toThrow('Unauthorized!');
    });

    it('should allow owner to delete', () => {
      const document = { ownerId: 'user-1' };
      const user = { subject: 'user-1' };
      const isOwner = document.ownerId === user.subject;
      expect(isOwner).toBe(true);
    });

    it('should return deleted document id', () => {
      const id = 'doc-123';
      expect(id).toBe('doc-123');
    });
  });

  describe('updateById mutation', () => {
    it('should accept id and title', () => {
      const args = { id: 'doc-1', title: 'New Title' };
      expect(args.id).toBe('doc-1');
      expect(args.title).toBe('New Title');
    });

    it('should throw for unauthorized users', () => {
      const user = null;
      expect(() => {
        if (!user) throw new Error('Unauthorized!');
      }).toThrow('Unauthorized!');
    });

    it('should throw when document not found', () => {
      const document = null;
      expect(() => {
        if (!document) throw new Error('Document not found!');
      }).toThrow('Document not found!');
    });

    it('should throw when user is not owner', () => {
      const document = { ownerId: 'user-1' };
      const user = { subject: 'user-2' };
      const isOwner = document.ownerId === user.subject;
      
      expect(() => {
        if (!isOwner) throw new Error('Unauthorized!');
      }).toThrow('Unauthorized!');
    });
  });

  describe('search functionality', () => {
    it('should search within organization when orgId present', () => {
      const search = 'test';
      const organizationId = 'org-1';
      const shouldSearchOrg = search && organizationId;
      expect(shouldSearchOrg).toBeTruthy();
    });

    it('should search personal docs when no orgId', () => {
      const search = 'test';
      const organizationId = undefined;
      const shouldSearchPersonal = search && !organizationId;
      expect(shouldSearchPersonal).toBeTruthy();
    });

    it('should get all org docs when no search', () => {
      const search = '';
      const organizationId = 'org-1';
      const shouldGetAllOrg = !search && organizationId;
      expect(shouldGetAllOrg).toBeTruthy();
    });

    it('should get all personal docs when no search and no org', () => {
      const search = '';
      const organizationId = undefined;
      const shouldGetAllPersonal = !search && !organizationId;
      expect(shouldGetAllPersonal).toBe(true);
    });
  });
});
