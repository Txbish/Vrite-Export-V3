
const fs = require('fs');
const path = require('path');

describe('PR-010 Collaboration F2P Test', () => {
  it('sanity check', () => {
    expect(true).toBe(true);
  });

  it('should have tiptap collaboration extension', () => {
    const pkgPath = path.resolve(__dirname, '../package.json');

    if (!fs.existsSync(pkgPath)) {
      throw new Error("package.json missing");
    }

    const content = fs.readFileSync(pkgPath, 'utf-8');
    if (!content.includes('@tiptap/extension-collaboration')) {
      throw new Error("Collab extension missing (Expected failure on base)");
    }
  });
});
