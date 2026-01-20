import { cn } from '@/lib/utils';

describe('cn utility function', () => {
  describe('basic functionality', () => {
    it('should merge class names', () => {
      const result = cn('class1', 'class2');
      expect(result).toBe('class1 class2');
    });

    it('should handle single class name', () => {
      const result = cn('single-class');
      expect(result).toBe('single-class');
    });

    it('should handle empty input', () => {
      const result = cn();
      expect(result).toBe('');
    });

    it('should handle undefined values', () => {
      const result = cn('class1', undefined, 'class2');
      expect(result).toBe('class1 class2');
    });

    it('should handle null values', () => {
      const result = cn('class1', null, 'class2');
      expect(result).toBe('class1 class2');
    });
  });

  describe('conditional classes', () => {
    it('should handle conditional classes with true', () => {
      const isActive = true;
      const result = cn('base', isActive && 'active');
      expect(result).toBe('base active');
    });

    it('should handle conditional classes with false', () => {
      const isActive = false;
      const result = cn('base', isActive && 'active');
      expect(result).toBe('base');
    });

    it('should handle object syntax', () => {
      const result = cn({ 'class-a': true, 'class-b': false });
      expect(result).toBe('class-a');
    });

    it('should handle mixed inputs', () => {
      const result = cn('base', { active: true, disabled: false }, 'extra');
      expect(result).toBe('base active extra');
    });
  });

  describe('tailwind merge functionality', () => {
    it('should merge conflicting tailwind classes', () => {
      const result = cn('px-2', 'px-4');
      expect(result).toBe('px-4');
    });

    it('should merge conflicting background colors', () => {
      const result = cn('bg-red-500', 'bg-blue-500');
      expect(result).toBe('bg-blue-500');
    });

    it('should merge conflicting text colors', () => {
      const result = cn('text-white', 'text-black');
      expect(result).toBe('text-black');
    });

    it('should preserve non-conflicting classes', () => {
      const result = cn('p-2', 'text-center', 'bg-white');
      expect(result).toBe('p-2 text-center bg-white');
    });

    it('should handle complex merging scenarios', () => {
      const result = cn(
        'flex items-center',
        'justify-center',
        'p-4',
        'p-2' // should override p-4
      );
      expect(result).toBe('flex items-center justify-center p-2');
    });
  });

  describe('array inputs', () => {
    it('should handle array of class names', () => {
      const result = cn(['class1', 'class2']);
      expect(result).toBe('class1 class2');
    });

    it('should handle nested arrays', () => {
      const result = cn(['class1', ['class2', 'class3']]);
      expect(result).toBe('class1 class2 class3');
    });

    it('should handle array with conditional values', () => {
      const result = cn(['base', false && 'conditional', 'extra']);
      expect(result).toBe('base extra');
    });
  });

  describe('edge cases', () => {
    it('should handle empty string', () => {
      const result = cn('');
      expect(result).toBe('');
    });

    it('should handle whitespace-only strings', () => {
      const result = cn('  ', 'class1');
      expect(result).toBe('class1');
    });

    it('should handle numbers (falsy check)', () => {
      const result = cn('class1', 0 && 'conditional');
      expect(result).toBe('class1');
    });

    it('should handle boolean false directly', () => {
      const result = cn('class1', false);
      expect(result).toBe('class1');
    });

    it('should handle boolean true directly', () => {
      const result = cn('class1', true && 'conditional');
      expect(result).toBe('class1 conditional');
    });
  });
});
