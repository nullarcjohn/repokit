import mit from '../templates/licenses/mit.mjs';
import apache2 from '../templates/licenses/apache2.mjs';
import gpl3 from '../templates/licenses/gpl3.mjs';
import bsd2 from '../templates/licenses/bsd2.mjs';
import bsd3 from '../templates/licenses/bsd3.mjs';
import isc from '../templates/licenses/isc.mjs';
import unlicense from '../templates/licenses/unlicense.mjs';

const templates = { mit, apache2, gpl3, bsd2, bsd3, isc, unlicense };

export function generateLicense({ license, author, year }) {
  const template = templates[license] || templates.mit;
  return template(author || 'Your Name', year || new Date().getFullYear());
}
