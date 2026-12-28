const test = require('node:test');
const assert = require('node:assert');
const { page } = require('../app');

test('page shows the version', () => assert.match(page('abc123'), /abc123/));
