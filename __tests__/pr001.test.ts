
const fs = require('fs');
const path = require('path');

describe('PR-001 F2P Test', () => {
    it('should have useThrottle hook', () => {
        const hookPath = path.resolve(__dirname, '../src/hooks/use-debounce.ts');

        if (!fs.existsSync(hookPath)) {
            // If missing on base, fail.
            throw new Error("use-debounce.ts missing");
        }

        const content = fs.readFileSync(hookPath, 'utf-8');
        if (!content.includes('useThrottle')) {
            throw new Error("useThrottle missing (Expected failure on base)");
        }
    });
});
