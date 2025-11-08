import { Test, TestingModule } from '@nestjs/testing';
import { describe, it, expect, beforeEach } from '@jest/globals';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(appController.getHello()).toBe('Hello World!');
    });
  });

  describe('health', () => {
    it('should return health status', () => {
      expect(appController.getHealthCheck()).toEqual({
        data: {
          status: 'ok',
        },
        status: 200,
      });
    });
  });

  describe('time', () => {
    it('should return current time', () => {
      const response = appController.getTime();
      expect(response.status).toBe(200);
      expect(new Date(response.data.time).getTime()).toBeLessThanOrEqual(Date.now());
    });
  });

  describe('hello', () => {
    it('should return hello message', () => {
      expect(appController.getHello()).toEqual({
        data: {
          message: 'Hello World!',
        },
        status: 200,
      });
    });
  });
});
