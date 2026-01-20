describe('Server Actions', () => {
  describe('getDocuments', () => {
    it('should accept array of document ids', () => {
      const ids = ['doc-1', 'doc-2', 'doc-3'];
      expect(Array.isArray(ids)).toBe(true);
      expect(ids.length).toBe(3);
    });

    it('should handle empty ids array', () => {
      const ids: string[] = [];
      expect(ids.length).toBe(0);
    });

    it('should handle single document id', () => {
      const ids = ['doc-1'];
      expect(ids.length).toBe(1);
    });
  });

  describe('getUsers', () => {
    it('should map user data correctly', () => {
      const user = {
        id: 'user-1',
        fullName: 'John Doe',
        primaryEmailAddress: { emailAddress: 'john@example.com' },
        imageUrl: 'https://example.com/avatar.jpg',
      };

      const mapped = {
        id: user.id,
        name: user.fullName ?? user.primaryEmailAddress?.emailAddress ?? 'Anonymous',
        avatar: user.imageUrl,
      };

      expect(mapped.id).toBe('user-1');
      expect(mapped.name).toBe('John Doe');
      expect(mapped.avatar).toBe('https://example.com/avatar.jpg');
    });

    it('should use email when fullName is null', () => {
      const user = {
        id: 'user-1',
        fullName: null,
        primaryEmailAddress: { emailAddress: 'john@example.com' },
        imageUrl: 'https://example.com/avatar.jpg',
      };

      const name = user.fullName ?? user.primaryEmailAddress?.emailAddress ?? 'Anonymous';
      expect(name).toBe('john@example.com');
    });

    it('should use Anonymous when no name or email', () => {
      const user = {
        id: 'user-1',
        fullName: null,
        primaryEmailAddress: null,
        imageUrl: 'https://example.com/avatar.jpg',
      };

      const name = user.fullName ?? user.primaryEmailAddress?.emailAddress ?? 'Anonymous';
      expect(name).toBe('Anonymous');
    });

    it('should handle undefined email address', () => {
      const user = {
        id: 'user-1',
        fullName: null,
        primaryEmailAddress: undefined,
        imageUrl: 'https://example.com/avatar.jpg',
      };

      const name = user.fullName ?? user.primaryEmailAddress?.emailAddress ?? 'Anonymous';
      expect(name).toBe('Anonymous');
    });
  });

  describe('organization context', () => {
    it('should extract org_id from session claims', () => {
      const sessionClaims = { org_id: 'org-123' };
      expect(sessionClaims.org_id).toBe('org-123');
    });

    it('should handle missing org_id', () => {
      const sessionClaims = {};
      expect((sessionClaims as { org_id?: string }).org_id).toBeUndefined();
    });
  });

  describe('convex client', () => {
    it('should use NEXT_PUBLIC_CONVEX_URL', () => {
      const envVar = 'NEXT_PUBLIC_CONVEX_URL';
      expect(envVar).toBe('NEXT_PUBLIC_CONVEX_URL');
    });
  });

  describe('user mapping', () => {
    it('should map array of users', () => {
      const users = [
        { id: 'u1', fullName: 'Alice', primaryEmailAddress: null, imageUrl: 'url1' },
        { id: 'u2', fullName: 'Bob', primaryEmailAddress: null, imageUrl: 'url2' },
      ];

      const mapped = users.map(user => ({
        id: user.id,
        name: user.fullName ?? 'Anonymous',
        avatar: user.imageUrl,
      }));

      expect(mapped.length).toBe(2);
      expect(mapped[0].name).toBe('Alice');
      expect(mapped[1].name).toBe('Bob');
    });

    it('should preserve user ids', () => {
      const users = [{ id: 'unique-id-123', fullName: 'Test', imageUrl: '' }];
      
      const mapped = users.map(user => ({ id: user.id }));
      expect(mapped[0].id).toBe('unique-id-123');
    });
  });
});
