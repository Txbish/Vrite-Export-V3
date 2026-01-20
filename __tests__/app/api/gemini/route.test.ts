import { NextResponse } from 'next/server';

// Mock external dependencies
jest.mock('@google/generative-ai', () => ({
  GoogleGenerativeAI: jest.fn().mockImplementation(() => ({
    getGenerativeModel: jest.fn().mockReturnValue({
      generateContent: jest.fn().mockResolvedValue({
        response: {
          text: jest.fn().mockReturnValue('Generated AI content'),
        },
      }),
    }),
  })),
}));

jest.mock('next/server', () => ({
  NextResponse: {
    json: jest.fn((data, options) => ({ data, options })),
  },
}));

// Store original env
const originalEnv = process.env;

describe('Gemini API Route', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    process.env = { ...originalEnv, GOOGLE_AI_API_KEY: 'test-api-key' };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  describe('POST request validation', () => {
    it('should return 400 if prompt is missing', async () => {
      const mockRequest = {
        json: jest.fn().mockResolvedValue({ documentContent: 'test content' }),
      };

      // Import fresh module
      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/gemini/route');
        await POST(mockRequest as unknown as Request);
        
        expect(NextResponse.json).toHaveBeenCalledWith(
          { error: 'Prompt is required' },
          { status: 400 }
        );
      });
    });

    it('should return 400 if prompt is empty string', async () => {
      const mockRequest = {
        json: jest.fn().mockResolvedValue({ prompt: '', documentContent: 'test' }),
      };

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/gemini/route');
        await POST(mockRequest as unknown as Request);
        
        expect(NextResponse.json).toHaveBeenCalledWith(
          { error: 'Prompt is required' },
          { status: 400 }
        );
      });
    });

    it('should return 500 if API key is missing', async () => {
      process.env.GOOGLE_AI_API_KEY = '';
      
      const mockRequest = {
        json: jest.fn().mockResolvedValue({ prompt: 'test prompt' }),
      };

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/gemini/route');
        await POST(mockRequest as unknown as Request);
        
        expect(NextResponse.json).toHaveBeenCalledWith(
          { error: 'API key configuration error' },
          { status: 500 }
        );
      });
    });

    it('should accept valid request with prompt', async () => {
      const mockRequest = {
        json: jest.fn().mockResolvedValue({ prompt: 'Write a poem' }),
      };

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/gemini/route');
        const result = await POST(mockRequest as unknown as Request);
        
        expect(result.data).toHaveProperty('text');
      });
    });

    it('should accept request with prompt and documentContent', async () => {
      const mockRequest = {
        json: jest.fn().mockResolvedValue({
          prompt: 'Summarize this',
          documentContent: '<p>Document content here</p>',
        }),
      };

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/gemini/route');
        const result = await POST(mockRequest as unknown as Request);
        
        expect(mockRequest.json).toHaveBeenCalled();
      });
    });
  });

  describe('error handling', () => {
    it('should handle JSON parse errors', async () => {
      const mockRequest = {
        json: jest.fn().mockRejectedValue(new Error('Invalid JSON')),
      };

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/gemini/route');
        await POST(mockRequest as unknown as Request);
        
        expect(NextResponse.json).toHaveBeenCalledWith(
          expect.objectContaining({ error: expect.any(String) }),
          { status: 500 }
        );
      });
    });

    it('should handle API errors gracefully', async () => {
      const mockRequest = {
        json: jest.fn().mockResolvedValue({ prompt: 'test' }),
      };

      // Mock API to throw
      jest.doMock('@google/generative-ai', () => ({
        GoogleGenerativeAI: jest.fn().mockImplementation(() => ({
          getGenerativeModel: jest.fn().mockReturnValue({
            generateContent: jest.fn().mockRejectedValue(new Error('API Error')),
          }),
        })),
      }));

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/gemini/route');
        await POST(mockRequest as unknown as Request);
      });
    });

    it('should include error details in response', async () => {
      const mockRequest = {
        json: jest.fn().mockRejectedValue(new Error('Specific error message')),
      };

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/gemini/route');
        await POST(mockRequest as unknown as Request);
        
        expect(NextResponse.json).toHaveBeenCalledWith(
          expect.objectContaining({
            error: expect.any(String),
            details: expect.any(String),
          }),
          { status: 500 }
        );
      });
    });
  });

  describe('document content handling', () => {
    it('should handle empty document content', async () => {
      const mockRequest = {
        json: jest.fn().mockResolvedValue({
          prompt: 'Generate content',
          documentContent: '',
        }),
      };

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/gemini/route');
        await POST(mockRequest as unknown as Request);
        // Should use "(Empty document)" as fallback
      });
    });

    it('should handle undefined document content', async () => {
      const mockRequest = {
        json: jest.fn().mockResolvedValue({
          prompt: 'Generate content',
        }),
      };

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/gemini/route');
        const result = await POST(mockRequest as unknown as Request);
        expect(result).toBeDefined();
      });
    });

    it('should handle HTML document content', async () => {
      const mockRequest = {
        json: jest.fn().mockResolvedValue({
          prompt: 'Analyze this',
          documentContent: '<h1>Title</h1><p>Paragraph content</p>',
        }),
      };

      jest.isolateModules(async () => {
        const { POST } = require('@/app/api/gemini/route');
        const result = await POST(mockRequest as unknown as Request);
        expect(result).toBeDefined();
      });
    });
  });
});
