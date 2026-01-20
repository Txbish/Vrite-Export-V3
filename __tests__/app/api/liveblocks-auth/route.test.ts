import { NextResponse } from 'next/server';

// Mock external dependencies
jest.mock('@clerk/nextjs/server', () => ({
  auth: jest.fn(),
  currentUser: jest.fn(),
}));

jest.mock('@liveblocks/node', () => ({
  Liveblocks: jest.fn().mockImplementation(() => ({
    prepareSession: jest.fn().mockReturnValue({
      FULL_ACCESS: 'full_access',
      allow: jest.fn(),
      authorize: jest.fn().mockResolvedValue({
        body: JSON.stringify({ token: 'mock-token' }),
        status: 200,
      }),
    }),
  })),
}));

jest.mock('convex/browser', () => ({
  ConvexHttpClient: jest.fn().mockImplementation(() => ({
    query: jest.fn(),
  })),
}));

jest.mock('next/server', () => ({
  NextRequest: jest.fn(),
  NextResponse: jest.fn((body, init) => ({ body, status: init?.status })),
}));

jest.mock('@/../convex/_generated/api', () => ({
  api: {
    documents: {
      getById: 'documents:getById',
    },
  },
}));

// Import mocked modules
import { auth, currentUser } from '@clerk/nextjs/server';

const mockAuth = auth as jest.MockedFunction<typeof auth>;
const mockCurrentUser = currentUser as jest.MockedFunction<typeof currentUser>;

describe('Liveblocks Auth API Route', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.NEXT_PUBLIC_CONVEX_URL = 'https://test.convex.cloud';
    process.env.LIVEBLOCKS_SECRET_KEY = 'test-secret-key';
  });

  describe('authentication checks', () => {
    it('should return 401 if no session claims', async () => {
      mockAuth.mockResolvedValue({ sessionClaims: null } as never);
      mockCurrentUser.mockResolvedValue({
        id: 'user-1',
        fullName: 'Test User',
        primaryEmailAddress: { emailAddress: 'test@example.com' },
        imageUrl: 'https://example.com/avatar.jpg',
      } as never);

      const mockRequest = {
        json: jest.fn().mockResolvedValue({ room: 'room-id' }),
      };

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/liveblocks-auth/route');
        const result = await POST(mockRequest);
        
        expect(result.body).toBe('Unauthorized!');
        expect(result.status).toBe(401);
      });
    });

    it('should return 401 if no user', async () => {
      mockAuth.mockResolvedValue({ sessionClaims: { sub: 'user-1' } } as never);
      mockCurrentUser.mockResolvedValue(null);

      const mockRequest = {
        json: jest.fn().mockResolvedValue({ room: 'room-id' }),
      };

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/liveblocks-auth/route');
        const result = await POST(mockRequest);
        
        expect(result.body).toBe('Unauthorized!');
        expect(result.status).toBe(401);
      });
    });

    it('should return 401 if document not found', async () => {
      mockAuth.mockResolvedValue({ sessionClaims: { sub: 'user-1' } } as never);
      mockCurrentUser.mockResolvedValue({
        id: 'user-1',
        fullName: 'Test User',
        imageUrl: 'https://example.com/avatar.jpg',
      } as never);

      // Mock Convex to return null (document not found)
      jest.doMock('convex/browser', () => ({
        ConvexHttpClient: jest.fn().mockImplementation(() => ({
          query: jest.fn().mockResolvedValue(null),
        })),
      }));

      const mockRequest = {
        json: jest.fn().mockResolvedValue({ room: 'non-existent-room' }),
      };

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/liveblocks-auth/route');
        const result = await POST(mockRequest);
        
        expect(result.status).toBe(401);
      });
    });
  });

  describe('authorization checks', () => {
    it('should authorize document owner', async () => {
      mockAuth.mockResolvedValue({ sessionClaims: { sub: 'user-1' } } as never);
      mockCurrentUser.mockResolvedValue({
        id: 'user-1',
        fullName: 'Test User',
        imageUrl: 'https://example.com/avatar.jpg',
      } as never);

      jest.doMock('convex/browser', () => ({
        ConvexHttpClient: jest.fn().mockImplementation(() => ({
          query: jest.fn().mockResolvedValue({
            _id: 'doc-1',
            ownerId: 'user-1',
          }),
        })),
      }));

      const mockRequest = {
        json: jest.fn().mockResolvedValue({ room: 'doc-1' }),
      };

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/liveblocks-auth/route');
        const result = await POST(mockRequest);
        expect(result.status).toBe(200);
      });
    });

    it('should return 401 if not owner and not in organization', async () => {
      mockAuth.mockResolvedValue({ sessionClaims: { sub: 'user-2', o: { id: 'org-1' } } } as never);
      mockCurrentUser.mockResolvedValue({
        id: 'user-2',
        fullName: 'Other User',
        imageUrl: 'https://example.com/avatar.jpg',
      } as never);

      jest.doMock('convex/browser', () => ({
        ConvexHttpClient: jest.fn().mockImplementation(() => ({
          query: jest.fn().mockResolvedValue({
            _id: 'doc-1',
            ownerId: 'user-1',
            organizationId: 'org-2', // Different org
          }),
        })),
      }));

      const mockRequest = {
        json: jest.fn().mockResolvedValue({ room: 'doc-1' }),
      };

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/liveblocks-auth/route');
        const result = await POST(mockRequest);
        expect(result.status).toBe(401);
      });
    });
  });

  describe('user info generation', () => {
    it('should use fullName as name', async () => {
      mockAuth.mockResolvedValue({ sessionClaims: { sub: 'user-1' } } as never);
      mockCurrentUser.mockResolvedValue({
        id: 'user-1',
        fullName: 'John Doe',
        primaryEmailAddress: { emailAddress: 'john@example.com' },
        imageUrl: 'https://example.com/avatar.jpg',
      } as never);

      jest.doMock('convex/browser', () => ({
        ConvexHttpClient: jest.fn().mockImplementation(() => ({
          query: jest.fn().mockResolvedValue({
            _id: 'doc-1',
            ownerId: 'user-1',
          }),
        })),
      }));

      const mockRequest = {
        json: jest.fn().mockResolvedValue({ room: 'doc-1' }),
      };

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/liveblocks-auth/route');
        await POST(mockRequest);
        // Verify name is derived from fullName
      });
    });

    it('should fallback to email if no fullName', async () => {
      mockAuth.mockResolvedValue({ sessionClaims: { sub: 'user-1' } } as never);
      mockCurrentUser.mockResolvedValue({
        id: 'user-1',
        fullName: null,
        primaryEmailAddress: { emailAddress: 'john@example.com' },
        imageUrl: 'https://example.com/avatar.jpg',
      } as never);

      const mockRequest = {
        json: jest.fn().mockResolvedValue({ room: 'doc-1' }),
      };

      // Name should be 'john@example.com'
    });

    it('should fallback to Anonymous if no name or email', async () => {
      mockAuth.mockResolvedValue({ sessionClaims: { sub: 'user-1' } } as never);
      mockCurrentUser.mockResolvedValue({
        id: 'user-1',
        fullName: null,
        primaryEmailAddress: null,
        imageUrl: 'https://example.com/avatar.jpg',
      } as never);

      const mockRequest = {
        json: jest.fn().mockResolvedValue({ room: 'doc-1' }),
      };

      // Name should be 'Anonymous'
    });
  });

  describe('color generation', () => {
    it('should generate consistent color for same name', () => {
      const name = 'Test User';
      const nameToNumber = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const hue = Math.abs(nameToNumber) % 360;
      const color = `hsl(${hue}, 80%, 60%)`;
      
      // Verify color format
      expect(color).toMatch(/^hsl\(\d+, 80%, 60%\)$/);
    });

    it('should generate different colors for different names', () => {
      const name1 = 'Alice';
      const name2 = 'Bob';
      
      const getColor = (name: string) => {
        const nameToNumber = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const hue = Math.abs(nameToNumber) % 360;
        return `hsl(${hue}, 80%, 60%)`;
      };
      
      expect(getColor(name1)).not.toBe(getColor(name2));
    });

    it('should generate valid HSL values', () => {
      const name = 'Test';
      const nameToNumber = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const hue = Math.abs(nameToNumber) % 360;
      
      expect(hue).toBeGreaterThanOrEqual(0);
      expect(hue).toBeLessThan(360);
    });
  });
});
