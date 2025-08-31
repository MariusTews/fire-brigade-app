import { Test, TestingModule } from '@nestjs/testing';
import { FireBrigadeController } from './fire-brigade.controller';

describe('FireBrigadeController', () => {
  let controller: FireBrigadeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FireBrigadeController],
    }).compile();

    controller = module.get<FireBrigadeController>(FireBrigadeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
