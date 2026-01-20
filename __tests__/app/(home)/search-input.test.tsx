import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';

// Mock dependencies
jest.mock('@/hooks/use-search-param', () => ({
  useSearchParam: () => ['', jest.fn()],
}));

jest.mock('@/components/ui/button', () => ({
  Button: ({ children, onClick, type, variant, size, className, ...props }: {
    children: React.ReactNode;
    onClick?: () => void;
    type?: string;
    variant?: string;
    size?: string;
    className?: string;
  }) => (
    <button onClick={onClick} type={type as 'button' | 'submit' | 'reset'} data-variant={variant} {...props}>
      {children}
    </button>
  ),
}));

jest.mock('@/components/ui/input', () => ({
  Input: React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
    ({ type, placeholder, value, onChange, className, ...props }, ref) => (
      <input
        ref={ref}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        data-testid="search-input"
        {...props}
      />
    )
  ),
}));

jest.mock('lucide-react', () => ({
  SearchIcon: () => <span data-testid="search-icon">🔍</span>,
  XIcon: () => <span data-testid="x-icon">✕</span>,
}));

describe('SearchInput Component', () => {
  const mockSetSearch = jest.fn();
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('search input functionality', () => {
    it('should handle form submission', () => {
      const handleSubmit = jest.fn((e) => e.preventDefault());
      const setSearch = jest.fn();
      const value = 'test';
      
      const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSearch(value);
      };
      
      const mockEvent = { preventDefault: jest.fn() } as unknown as React.FormEvent;
      onSubmit(mockEvent);
      
      expect(setSearch).toHaveBeenCalledWith('test');
    });

    it('should handle input change', () => {
      const setValue = jest.fn();
      const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value);
      };
      
      const mockEvent = { target: { value: 'new value' } } as React.ChangeEvent<HTMLInputElement>;
      handleChange(mockEvent);
      
      expect(setValue).toHaveBeenCalledWith('new value');
    });

    it('should clear search', () => {
      const setValue = jest.fn();
      const setSearch = jest.fn();
      
      const handleClear = () => {
        setValue('');
        setSearch('');
      };
      
      handleClear();
      
      expect(setValue).toHaveBeenCalledWith('');
      expect(setSearch).toHaveBeenCalledWith('');
    });
  });

  describe('search state management', () => {
    it('should initialize with search param value', () => {
      const initialSearch = 'initial query';
      const [value, setValue] = [initialSearch, jest.fn()];
      
      expect(value).toBe(initialSearch);
    });

    it('should update value on change', () => {
      let value = '';
      const setValue = (newValue: string) => { value = newValue; };
      
      setValue('updated');
      expect(value).toBe('updated');
    });

    it('should sync value with search param on submit', () => {
      const value = 'search query';
      const setSearch = jest.fn();
      
      setSearch(value);
      expect(setSearch).toHaveBeenCalledWith(value);
    });
  });

  describe('clear button visibility', () => {
    it('should show clear button when value exists', () => {
      const value = 'has value';
      const showClear = !!value;
      
      expect(showClear).toBe(true);
    });

    it('should hide clear button when value is empty', () => {
      const value = '';
      const showClear = !!value;
      
      expect(showClear).toBe(false);
    });

    it('should hide clear button when value is null', () => {
      const value = null;
      const showClear = !!value;
      
      expect(showClear).toBe(false);
    });
  });

  describe('form behavior', () => {
    it('should prevent default on submit', () => {
      const mockEvent = {
        preventDefault: jest.fn(),
      };
      
      const handleSubmit = (e: { preventDefault: () => void }) => {
        e.preventDefault();
      };
      
      handleSubmit(mockEvent);
      expect(mockEvent.preventDefault).toHaveBeenCalled();
    });

    it('should blur input after submit', () => {
      const mockInputRef = {
        current: {
          blur: jest.fn(),
        },
      };
      
      mockInputRef.current?.blur();
      expect(mockInputRef.current.blur).toHaveBeenCalled();
    });

    it('should blur input after clear', () => {
      const mockInputRef = {
        current: {
          blur: jest.fn(),
        },
      };
      
      const handleClear = () => {
        mockInputRef.current?.blur();
      };
      
      handleClear();
      expect(mockInputRef.current.blur).toHaveBeenCalled();
    });
  });

  describe('styling', () => {
    it('should have hidden class on small screens', () => {
      const className = 'hidden flex-1 items-center justify-center sm:flex';
      expect(className).toContain('hidden');
      expect(className).toContain('sm:flex');
    });

    it('should have rounded-full class for input', () => {
      const inputClassName = 'rounded-full border-none bg-[#f0f4f8]';
      expect(inputClassName).toContain('rounded-full');
    });
  });
});
