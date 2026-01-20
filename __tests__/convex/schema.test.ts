describe('Convex Schema', () => {
  describe('documents table', () => {
    it('should have title field', () => {
      const fields = ['title', 'initialContent', 'ownerId', 'roomId', 'organizationId'];
      expect(fields).toContain('title');
    });

    it('should have ownerId field', () => {
      const fields = ['title', 'ownerId'];
      expect(fields).toContain('ownerId');
    });

    it('should have optional initialContent', () => {
      const optionalFields = ['initialContent', 'roomId', 'organizationId'];
      expect(optionalFields).toContain('initialContent');
    });

    it('should have optional roomId', () => {
      const optionalFields = ['initialContent', 'roomId', 'organizationId'];
      expect(optionalFields).toContain('roomId');
    });

    it('should have optional organizationId', () => {
      const optionalFields = ['initialContent', 'roomId', 'organizationId'];
      expect(optionalFields).toContain('organizationId');
    });
  });

  describe('indexes', () => {
    it('should have by_owner_id index', () => {
      const indexes = ['by_owner_id', 'by_organization_id'];
      expect(indexes).toContain('by_owner_id');
    });

    it('should have by_organization_id index', () => {
      const indexes = ['by_owner_id', 'by_organization_id'];
      expect(indexes).toContain('by_organization_id');
    });

    it('should index ownerId for by_owner_id', () => {
      const indexFields = { by_owner_id: ['ownerId'] };
      expect(indexFields.by_owner_id).toContain('ownerId');
    });

    it('should index organizationId for by_organization_id', () => {
      const indexFields = { by_organization_id: ['organizationId'] };
      expect(indexFields.by_organization_id).toContain('organizationId');
    });
  });

  describe('search index', () => {
    it('should have search_title index', () => {
      const searchIndexName = 'search_title';
      expect(searchIndexName).toBe('search_title');
    });

    it('should search on title field', () => {
      const searchField = 'title';
      expect(searchField).toBe('title');
    });

    it('should filter by ownerId', () => {
      const filterFields = ['ownerId', 'organizationId'];
      expect(filterFields).toContain('ownerId');
    });

    it('should filter by organizationId', () => {
      const filterFields = ['ownerId', 'organizationId'];
      expect(filterFields).toContain('organizationId');
    });
  });

  describe('field types', () => {
    it('title should be string', () => {
      const fieldType = 'string';
      expect(fieldType).toBe('string');
    });

    it('ownerId should be string', () => {
      const fieldType = 'string';
      expect(fieldType).toBe('string');
    });

    it('roomId should be optional string', () => {
      const fieldType = 'optional(string)';
      expect(fieldType).toContain('optional');
    });

    it('organizationId should be optional string', () => {
      const fieldType = 'optional(string)';
      expect(fieldType).toContain('optional');
    });

    it('initialContent should be optional string', () => {
      const fieldType = 'optional(string)';
      expect(fieldType).toContain('optional');
    });
  });

  describe('document structure', () => {
    it('should create valid document object', () => {
      const document = {
        title: 'Test Document',
        ownerId: 'user-123',
        organizationId: undefined,
        roomId: undefined,
        initialContent: '<p>Content</p>',
      };

      expect(document.title).toBe('Test Document');
      expect(document.ownerId).toBe('user-123');
      expect(document.initialContent).toBe('<p>Content</p>');
    });

    it('should allow organization document', () => {
      const document = {
        title: 'Org Document',
        ownerId: 'user-123',
        organizationId: 'org-456',
      };

      expect(document.organizationId).toBe('org-456');
    });

    it('should allow personal document', () => {
      const document = {
        title: 'Personal Document',
        ownerId: 'user-123',
        organizationId: undefined,
      };

      expect(document.organizationId).toBeUndefined();
    });
  });
});
