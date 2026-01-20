import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';

// Mock dependencies
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    back: jest.fn(),
  }),
}));

jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  );
});

jest.mock('lucide-react', () => ({
  AlertCircle: ({ className }: { className?: string }) => (
    <div data-testid="alert-icon" className={className}>Alert</div>
  ),
  Home: ({ className }: { className?: string }) => (
    <div data-testid="home-icon" className={className}>Home</div>
  ),
  RefreshCw: ({ className }: { className?: string }) => (
    <div data-testid="refresh-icon" className={className}>Refresh</div>
  ),
}));

jest.mock('@/components/ui/button', () => ({
  Button: ({ children, onClick, variant, asChild, ...props }: {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: string;
    asChild?: boolean;
  }) => (
    <button onClick={onClick} data-variant={variant} {...props}>
      {children}
    </button>
  ),
}));

import ErrorPage from '@/app/error';

describe('ErrorPage Component', () => {
  const mockReset = jest.fn();
  const mockError = new Error('Test error') as Error & { digest?: string };

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('rendering', () => {
    it('should render without crashing', () => {
      render(<ErrorPage error={mockError} reset={mockReset} />);
      expect(screen.getByText('Oops! Something went wrong')).toBeInTheDocument();
    });

    it('should render alert icon', () => {
      render(<ErrorPage error={mockError} reset={mockReset} />);
      expect(screen.getByTestId('alert-icon')).toBeInTheDocument();
    });

    it('should render error title', () => {
      render(<ErrorPage error={mockError} reset={mockReset} />);
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Oops! Something went wrong');
    });

    it('should render error description', () => {
      render(<ErrorPage error={mockError} reset={mockReset} />);
      expect(screen.getByText(/there was an error processing your request/i)).toBeInTheDocument();
    });
  });

  describe('console error logging', () => {
    it('should log error to console on mount', () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      render(<ErrorPage error={mockError} reset={mockReset} />);
      expect(consoleSpy).toHaveBeenCalledWith(mockError);
    });

    it('should log different errors', () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      const customError = new Error('Custom error message');
      render(<ErrorPage error={customError} reset={mockReset} />);
      expect(consoleSpy).toHaveBeenCalledWith(customError);
    });
  });

  describe('navigation buttons', () => {
    it('should render Back to Home button', () => {
      render(<ErrorPage error={mockError} reset={mockReset} />);
      expect(screen.getByText(/Back to Home/i)).toBeInTheDocument();
    });

    it('should render Try again button', () => {
      render(<ErrorPage error={mockError} reset={mockReset} />);
      const buttons = screen.getAllByRole('button');
      const tryAgainButton = buttons.find(btn => btn.textContent?.includes('Try again'));
      expect(tryAgainButton).toBeInTheDocument();
    });

    it('should have link to home page', () => {
      render(<ErrorPage error={mockError} reset={mockReset} />);
      const homeLink = screen.getByRole('link', { name: /Back to Home/i });
      expect(homeLink).toHaveAttribute('href', '/');
    });

    it('should call reset when Try again is clicked', () => {
      render(<ErrorPage error={mockError} reset={mockReset} />);
      const buttons = screen.getAllByRole('button');
      const tryAgainButton = buttons.find(btn => btn.textContent?.includes('Try again'));
      if (tryAgainButton) fireEvent.click(tryAgainButton);
      expect(mockReset).toHaveBeenCalledTimes(1);
    });
  });

  describe('error with digest', () => {
    it('should handle error with digest', () => {
      const errorWithDigest = new Error('Error with digest') as Error & { digest?: string };
      errorWithDigest.digest = 'abc123';
      
      render(<ErrorPage error={errorWithDigest} reset={mockReset} />);
      expect(screen.getByText('Oops! Something went wrong')).toBeInTheDocument();
    });
  });

  describe('styling', () => {
    it('should have minimum full screen height', () => {
      const { container } = render(<ErrorPage error={mockError} reset={mockReset} />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain('min-h-screen');
    });

    it('should center content', () => {
      const { container } = render(<ErrorPage error={mockError} reset={mockReset} />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain('flex');
      expect(wrapper.className).toContain('items-center');
      expect(wrapper.className).toContain('justify-center');
    });
  });
});
