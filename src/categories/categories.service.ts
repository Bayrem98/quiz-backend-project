import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Category, CategoryDocument } from './schemas/category.schema';
import { Question, QuestionDocument } from '../questions/schemas/question.schema';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel(Category.name) private categoryModel: Model<CategoryDocument>,
    @InjectModel(Question.name) private questionModel: Model<QuestionDocument>, // Ajoutez cette ligne
  ) {}

  async findAll(): Promise<Category[]> {
    return this.categoryModel
      .find({ isActive: true })
      .populate('questions')
      .exec();
  }

  async findOne(id: string): Promise<Category> {
    const category = await this.categoryModel
      .findById(id)
      .populate('questions')
      .exec();

    if (!category) {
      throw new NotFoundException(`Catégorie avec l'ID ${id} non trouvée`);
    }

    return category;
  }

  async create(category: Partial<Category>): Promise<Category> {
    const newCategory = new this.categoryModel(category);
    return newCategory.save();
  }

  async debugStatus() {
    const categories = await this.categoryModel.find().lean();
    const questions = await this.questionModel.find().lean();
    
    const status = {
      categories: categories.map(cat => ({
        id: cat._id,
        name: cat.name,
        questionCount: cat.questions ? cat.questions.length : 0
      })),
      questions: questions.map(q => ({
        id: q._id,
        text: q.text.substring(0, 50) + '...',
        category: q.category,
        categoryName: categories.find(c => c._id.toString() === q.category.toString())?.name || 'Unknown'
      })),
      totals: {
        categories: categories.length,
        questions: questions.length
      }
    };

    return status;
  }
}