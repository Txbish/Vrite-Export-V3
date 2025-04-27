
const fs = require('fs');
const path = require('path');

describe('PR-012 Deps Update F2P Test', () => {
    it('sanity check', () => {
        expect(true).toBe(true);
    });

    it('should have updated liveblocks', () => {
        // repo/package.json
        const pkgPath = path.resolve(__dirname, '../package.json');

        if (!fs.existsSync(pkgPath)) {
            // Should exist.
            throw new Error("package.json missing");
        }

        const content = fs.readFileSync(pkgPath, 'utf-8');
        // Check for new version 2.23.2
        // Base has 2.16.0.
        if (!content.includes('2.23.2')) {
            throw new Error("New version 2.23.2 missing (Expected failure on base)");
        }
    });
});
