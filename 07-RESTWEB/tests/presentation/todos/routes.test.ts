import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import request from 'supertest';
import { prisma } from '../../../src/data/postgres';
import { testServer } from '../../test-server';

describe('Todo route testing', () => {
  beforeAll(async () => {
    await testServer.start();
  });

  afterAll(async () => {
    try {
      await testServer.close();
    } finally {
      await prisma.close();
    }
  });

  test('should return TODOs api/todos', async () => {
    const response = await request(testServer.app)
      .get('/api/todos')
      .expect(200);

    console.log(response.body);
  });
});
