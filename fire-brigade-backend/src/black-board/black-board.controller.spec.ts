import { Test, TestingModule } from '@nestjs/testing';
import { BlackBoardController } from './black-board.controller';

describe('BlackBoardController', () => {
  let controller: BlackBoardController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BlackBoardController],
    }).compile();

    controller = module.get<BlackBoardController>(BlackBoardController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
