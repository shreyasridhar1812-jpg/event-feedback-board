import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateFeedbackDto } from './dto/create-feedback.dto';
import { Feedback } from './schemas/feedback.schema';

@Injectable()
export class FeedbackService {
  constructor(@InjectModel(Feedback.name) private readonly model: Model<Feedback>) {}

  create(dto: CreateFeedbackDto) {
    return this.model.create(dto);
  }

  findAll() {
    return this.model.find().sort({ createdAt: -1, _id: -1 }).exec();
  }

  async getSummary() {
    const [result] = await this.model.aggregate([
      { $group: {
        _id: null,
        count: { $sum: 1 },
        averageRating: { $avg: '$rating' },
      }},
    ]);

    return result
      ? { count: result.count, averageRating: Math.round(result.averageRating * 100) / 100 }
      : { count: 0, averageRating: 0 };
  }
}
