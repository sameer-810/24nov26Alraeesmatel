import arContent from './ar-content.js';
import arProducts from './ar-products.js';
import arUi from './ar-ui.js';

// Arabic translations, keyed by the English source text (see lib/i18n.js).
const ar = { ...arUi, ...arContent, ...arProducts };

export default ar;
