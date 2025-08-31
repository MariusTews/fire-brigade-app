import { Test, TestingModule } from '@nestjs/testing';
import { BlackBoardService } from './black-board.service';

describe('BlackBoardService', () => {
  let service: BlackBoardService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BlackBoardService],
    }).compile();

    service = module.get<BlackBoardService>(BlackBoardService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
