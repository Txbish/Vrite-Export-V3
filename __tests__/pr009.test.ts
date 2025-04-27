
const fs = require('fs');
const path = require('path');

describe('PR-009 UI Components F2P Test', () => {
  it('sanity check', () => {
    expect(true).toBe(true);
  });

  it('should have new UI components', () => {
    const src = path.resolve(__dirname, '../src');
    const components = path.join(src, 'components');
    if (!fs.existsSync(components)) throw new Error("Components missing. Src: " + fs.readdirSync(src).join(','));

    const ui = path.join(components, 'ui');
    if (!fs.existsSync(ui)) throw new Error("UI missing. Components: " + fs.readdirSync(components).join(','));

    const label = path.join(ui, 'label.tsx');
    if (!fs.existsSync(label)) throw new Error("Label missing. UI: " + fs.readdirSync(ui).join(','));

    expect(true).toBe(true);
  });
});
