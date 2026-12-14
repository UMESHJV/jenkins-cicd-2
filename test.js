const assert = require('assert');

const message = 'Hello! Jenkins CI/CD Pipeline is working!';

assert.strictEqual(typeof message, 'string');
assert.ok(message.includes('Jenkins CI/CD'));

console.log('TEST PASSED');
