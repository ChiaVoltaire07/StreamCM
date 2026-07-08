import test from 'node:test';
import assert from 'node:assert/strict';
import { errorResponse, successResponse } from '../../src/utils/apiResponse.js';

test('successResponse builds the documented data/meta envelope', () => {
  assert.deepEqual(successResponse({ ok: true }, { total: 1 }), {
    data: { ok: true },
    meta: { total: 1 }
  });
});

test('errorResponse builds the documented error envelope', () => {
  assert.deepEqual(errorResponse('AUTH_ERROR', 'Invalid credentials'), {
    error: {
      code: 'AUTH_ERROR',
      message: 'Invalid credentials'
    }
  });
});
