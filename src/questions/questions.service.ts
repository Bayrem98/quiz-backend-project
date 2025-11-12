import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Question, QuestionDocument } from './schemas/question.schema';

@Injectable()
export class QuestionsService {
  private readonly logger = new Logger(QuestionsService.name);

  constructor(
    @InjectModel(Question.name) private questionModel: Model<QuestionDocument>,
  ) {}

  async findByCategory(categoryId: string): Promise<Question[]> {
    this.logger.log(`🔍 Recherche questions pour category: ${categoryId}`);
    
    try {
      // Convertir en ObjectId pour la recherche
      const objectId = new Types.ObjectId(categoryId);
      
      const questions = await this.questionModel
        .find({ category: objectId })
        .exec();
      
      this.logger.log(`📊 Questions trouvées: ${questions.length} pour category ${categoryId}`);
      
      // Debug: log des premières questions
      if (questions.length > 0) {
        this.logger.log(`📝 Exemple question: ${questions[0].text.substring(0, 50)}...`);
        this.logger.log(`🎯 Category de la question: ${questions[0].category}`);
      }
      
      return questions;
    } catch (error) {
      this.logger.error(`❌ Erreur recherche questions: ${error.message}`);
      return [];
    }
  }

  async getRandomQuestionsByCategory(categoryId: string, limit: number = 10): Promise<Question[]> {
    this.logger.log(`🎲 Questions aléatoires pour category: ${categoryId}, limit: ${limit}`);
    
    try {
      const allQuestions = await this.findByCategory(categoryId);
      
      if (allQuestions.length === 0) {
        this.logger.warn(`⚠️ Aucune question trouvée pour category: ${categoryId}`);
        
        // Debug supplémentaire: vérifier toutes les questions en base
        const allQuestionsInDb = await this.questionModel.find().exec();
        this.logger.log(`📋 Toutes les questions en base: ${allQuestionsInDb.length}`);
        allQuestionsInDb.forEach(q => {
          this.logger.log(`   - Question: "${q.text.substring(0, 30)}...", Category: ${q.category}`);
        });
        
        return [];
      }

      // Mélanger et sélectionner
      const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, Math.min(limit, allQuestions.length));
      
      this.logger.log(`✅ ${selected.length} questions sélectionnées aléatoirement`);
      return selected;
      
    } catch (error) {
      this.logger.error(`❌ Erreur questions aléatoires: ${error.message}`);
      return [];
    }
  }

  async validateAnswer(questionId: string, userAnswer: any) {
    // Vérifier si questionId est un ObjectId valide
    if (!Types.ObjectId.isValid(questionId)) {
      throw new Error('ID de question invalide');
    }

    const question = await this.questionModel.findById(questionId);
    
    if (!question) {
      throw new Error('Question non trouvée');
    }

    const isCorrect = this.normalizeAnswer(question.correctAnswer) === this.normalizeAnswer(userAnswer);
    const points = isCorrect ? question.points : 0;

    return {
      isCorrect,
      points,
      correctAnswer: question.correctAnswer,
      userAnswer
    };
  }

  private normalizeAnswer(answer: any): string {
    if (typeof answer === 'string') {
      return answer.toLowerCase().trim();
    }
    return String(answer).toLowerCase().trim();
  }

  // Méthode pour debug
  async findAll(): Promise<Question[]> {
    return this.questionModel.find().exec();
  }
}