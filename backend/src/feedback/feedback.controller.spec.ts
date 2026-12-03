import { Test } from '@nestjs/testing';
import { FeedbackController } from './feedback.controller';
import { FeedbackService } from './feedback.service';

describe('FeedbackController', () => {
  it('should be defined', async () => {
    const module = await Test.createTestingModule({
      controllers: [FeedbackController],
      providers: [{ provide: FeedbackService, useValue: {} }],
    }).compile();
    expect(module.get(FeedbackController)).toBeDefined();
  });
});
