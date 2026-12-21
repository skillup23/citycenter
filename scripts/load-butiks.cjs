const { readFileSync } = require('node:fs');
const { join } = require('node:path');

// butiks.js — ES-модуль без импортов, а next.config.js использует CommonJS.
async function loadButiks() {
  const source = readFileSync(join(__dirname, '../public/data/butiks.js'), 'utf8');
  const { butiks } = await import('data:text/javascript;charset=utf-8,' + encodeURIComponent(source));
  return butiks;
}

module.exports = { loadButiks };
