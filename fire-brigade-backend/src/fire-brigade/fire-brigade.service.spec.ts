import { Test, TestingModule } from '@nestjs/testing';
import { FireBrigadeService } from './fire-brigade.service';

describe('FireBrigadeService', () => {
  let service: FireBrigadeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FireBrigadeService],
    }).compile();

    service = module.get<FireBrigadeService>(FireBrigadeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
