import { Test } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { FeedbackService } from './feedback.service';
import { Feedback } from './schemas/feedback.schema';

describe('FeedbackService', () => {
  let service: FeedbackService;
  const model = { create: jest.fn(), find: jest.fn(), aggregate: jest.fn() };

  beforeEach(async () => {
    jest.resetAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        FeedbackService,
        { provide: getModelToken(Feedback.name), useValue: model },
      ],
    }).compile();
    service = module.get(FeedbackService);
  });

  it('creates feedback', async () => {
    const dto = { name: 'Ann', rating: 5, comment: 'Great event' };
    model.create.mockResolvedValue(dto);
    await expect(service.create(dto)).resolves.toEqual(dto);
    expect(model.create).toHaveBeenCalledWith(dto);
  });

  it('returns newest feedback first', async () => {
    const records = [{ rating: 5 }];
    const exec = jest.fn().mockResolvedValue(records);
    const sort = jest.fn().mockReturnValue({ exec });
    model.find.mockReturnValue({ sort });
    await expect(service.findAll()).resolves.toEqual(records);
    expect(sort).toHaveBeenCalledWith({ createdAt: -1, _id: -1 });
  });

  it('calculates summary', async () => {
    model.aggregate.mockResolvedValue([{ count: 2, averageRating: 4.5 }]);
    await expect(service.getSummary()).resolves.toEqual({ count: 2, averageRating: 4.5 });
  });

  it('returns zero summary when empty', async () => {
    model.aggregate.mockResolvedValue([]);
    await expect(service.getSummary()).resolves.toEqual({ count: 0, averageRating: 0 });
  });
});
