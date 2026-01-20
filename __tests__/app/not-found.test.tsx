import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';

// Mock dependencies
const mockBack = jest.fn();
const mockPush = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    back: mockBack,
    forward: jest.fn(),
  }),
}));

jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  );
});

jest.mock('lucide-react', () => ({
  ArrowLeft: ({ className }: { className?: string }) => (
    <div data-testid="arrow-left-icon" className={className}>←</div>
  ),
  FileQuestion: ({ className }: { className?: string }) => (
    <div data-testid="file-question-icon" className={className}>?</div>
  ),
  Home: ({ className }: { className?: string }) => (
    <div data-testid="home-icon" className={className}>Home</div>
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

import NotFoundPage from '@/app/not-found';

describe('NotFoundPage Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('rendering', () => {
    it('should render without crashing', () => {
      render(<NotFoundPage />);
      expect(screen.getByText('404 - Page Not Found')).toBeInTheDocument();
    });

    it('should render file question icon', () => {
      render(<NotFoundPage />);
      expect(screen.getByTestId('file-question-icon')).toBeInTheDocument();
    });

    it('should render 404 title', () => {
      render(<NotFoundPage />);
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('404 - Page Not Found');
    });

    it('should render descriptive message', () => {
      render(<NotFoundPage />);
      expect(screen.getByText(/the page you're looking for doesn't exist/i)).toBeInTheDocument();
    });

    it('should suggest page might be moved or renamed', () => {
      render(<NotFoundPage />);
      expect(screen.getByText(/moved or renamed/i)).toBeInTheDocument();
    });
  });

  describe('navigation buttons', () => {
    it('should render Go Back button', () => {
      render(<NotFoundPage />);
      expect(screen.getByText(/Go Back/i)).toBeInTheDocument();
    });

    it('should render Return to Home button', () => {
      render(<NotFoundPage />);
      expect(screen.getByText(/Return to Home/i)).toBeInTheDocument();
    });

    it('should call router.back when Go Back is clicked', () => {
      render(<NotFoundPage />);
      const goBackButton = screen.getByText(/Go Back/i);
      fireEvent.click(goBackButton);
      expect(mockBack).toHaveBeenCalledTimes(1);
    });

    it('should have link to home page', () => {
      render(<NotFoundPage />);
      const homeLink = screen.getByRole('link', { name: /Return to Home/i });
      expect(homeLink).toHaveAttribute('href', '/');
    });
  });

  describe('icons', () => {
    it('should render arrow left icon in Go Back button', () => {
      render(<NotFoundPage />);
      expect(screen.getByTestId('arrow-left-icon')).toBeInTheDocument();
    });

    it('should render home icon in Return to Home button', () => {
      render(<NotFoundPage />);
      expect(screen.getByTestId('home-icon')).toBeInTheDocument();
    });
  });

  describe('styling', () => {
    it('should have minimum full screen height', () => {
      const { container } = render(<NotFoundPage />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain('min-h-screen');
    });

    it('should have centered layout', () => {
      const { container } = render(<NotFoundPage />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain('flex');
      expect(wrapper.className).toContain('items-center');
      expect(wrapper.className).toContain('justify-center');
    });

    it('should have gray background', () => {
      const { container } = render(<NotFoundPage />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain('bg-gray-50');
    });
  });

  describe('button variants', () => {
    it('should have outline variant for Go Back button', () => {
      render(<NotFoundPage />);
      const goBackButton = screen.getByText(/Go Back/i);
      expect(goBackButton).toHaveAttribute('data-variant', 'outline');
    });
  });
});
