import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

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

  describe('deleteData', () => {
    it('returns success for UUID 1234', () => {
      expect(appController.deleteData('1234')).toBe('Deleted successfully');
    });

    it('returns not deleted for other UUIDs', () => {
      expect(appController.deleteData('other')).toBe('Not Deleted');
    });
  });
});
