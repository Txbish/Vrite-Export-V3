import React from 'react';
import { render, screen } from '@testing-library/react';

// Mock lucide-react
jest.mock('lucide-react', () => ({
  Loader2Icon: ({ className }: { className?: string }) => (
    <div data-testid="loader-icon" className={className}>Loading...</div>
  ),
}));

// Mock cn function
jest.mock('@/lib/utils', () => ({
  cn: (...args: (string | undefined)[]) => args.filter(Boolean).join(' '),
}));

// Import component after mocks
import { FullscreenLoader } from '@/components/fullscreen-loader';

describe('FullscreenLoader Component', () => {
  describe('rendering', () => {
    it('should render without crashing', () => {
      render(<FullscreenLoader />);
      expect(screen.getByTestId('loader-icon')).toBeInTheDocument();
    });

    it('should render loader icon', () => {
      render(<FullscreenLoader />);
      const loaderIcon = screen.getByTestId('loader-icon');
      expect(loaderIcon).toBeInTheDocument();
    });

    it('should have fullscreen container styles', () => {
      const { container } = render(<FullscreenLoader />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain('min-h-screen');
      expect(wrapper.className).toContain('flex');
    });

    it('should center content', () => {
      const { container } = render(<FullscreenLoader />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain('items-center');
      expect(wrapper.className).toContain('justify-center');
    });
  });

  describe('label prop', () => {
    it('should not render label when not provided', () => {
      render(<FullscreenLoader />);
      expect(screen.queryByRole('paragraph')).not.toBeInTheDocument();
    });

    it('should render label when provided', () => {
      render(<FullscreenLoader label="Loading content..." />);
      expect(screen.getByText('Loading content...')).toBeInTheDocument();
    });

    it('should render custom label text', () => {
      render(<FullscreenLoader label="Please wait" />);
      expect(screen.getByText('Please wait')).toBeInTheDocument();
    });

    it('should render empty label gracefully', () => {
      render(<FullscreenLoader label="" />);
      // Component should render even with empty label
      expect(screen.getByTestId('loader-icon')).toBeInTheDocument();
    });

    it('should handle whitespace label', () => {
      render(<FullscreenLoader label="   " />);
      // Component should render with whitespace label
      expect(screen.getByTestId('loader-icon')).toBeInTheDocument();
    });
  });

  describe('className prop', () => {
    it('should accept custom className', () => {
      const { container } = render(<FullscreenLoader className="custom-class" />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain('custom-class');
    });

    it('should merge custom className with default', () => {
      const { container } = render(<FullscreenLoader className="extra-padding" />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain('min-h-screen');
      expect(wrapper.className).toContain('extra-padding');
    });

    it('should handle undefined className', () => {
      const { container } = render(<FullscreenLoader className={undefined} />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain('min-h-screen');
    });
  });

  describe('accessibility', () => {
    it('should be visible to screen readers', () => {
      render(<FullscreenLoader label="Loading" />);
      expect(screen.getByText('Loading')).toBeInTheDocument();
    });

    it('should have appropriate text color for accessibility', () => {
      render(<FullscreenLoader label="Loading" />);
      const label = screen.getByText('Loading');
      expect(label.className).toContain('text-muted-foreground');
    });
  });

  describe('animation', () => {
    it('should have spinning animation class on icon', () => {
      render(<FullscreenLoader />);
      const icon = screen.getByTestId('loader-icon');
      expect(icon.className).toContain('animate-spin');
    });
  });
});
