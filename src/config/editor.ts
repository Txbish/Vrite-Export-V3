/**
 * Editor configuration constants
 */

/** Editor left and right margin in pixels */
export const editorMargin = 56; // in px

/** Editor content width in pixels */
export const editorWidth = 816; // in px

/** Number of ruler markers */
export const editorRulerMarkers = 83; // no of markers

/** Ruler markers margin in pixels */
export const editorRulerMarkersMargin = 100; // in px

/** Default editor font family */
export const defaultFontFamily = 'Arial';

/** Default editor font size */
export const defaultFontSize = '12pt';

/** Default editor line height */
export const defaultLineHeight = '1.15';

/** Editor minimum height in pixels */
export const editorMinHeight = 1056; // in px (11 inches at 96 DPI)

/** Maximum zoom level for editor */
export const editorMaxZoom = 200; // in percent

/** Minimum zoom level for editor */
export const editorMinZoom = 50; // in percent

/** Spelling check enabled by default */
export const spellCheckEnabled = true;

/** Auto-save interval in milliseconds */
export const autoSaveInterval = 30000; // 30 seconds

/** Calculate total editor width including margins */
export const getEditorTotalWidth = (): number => {
  return editorWidth + editorMargin * 2;
};

/** Validate editor dimensions */
export const validateEditorDimensions = (width: number, margin: number): boolean => {
  return width > 0 && margin >= 0 && width + margin * 2 > 100;
};

/** Get editor viewport ratio */
export const getEditorViewportRatio = (viewportHeight: number): number => {
  return viewportHeight / editorMinHeight;
};

