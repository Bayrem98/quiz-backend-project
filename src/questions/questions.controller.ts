import { Controller, Get, Param, Post, Body, Query } from '@nestjs/common';
import { QuestionsService } from './questions.service';

@Controller('questions')
export class QuestionsController {
  constructor(private readonly questionsService: QuestionsService) {}

  @Get('category/:categoryId')
  findByCategory(@Param('categoryId') categoryId: string) {
    return this.questionsService.findByCategory(categoryId);
  }

  @Get('category/:categoryId/random')
  getRandomQuestionsByCategory(
    @Param('categoryId') categoryId: string,
    @Query('limit') limit: string = '10'
  ) {
    const limitNumber = parseInt(limit, 10) || 10;
    return this.questionsService.getRandomQuestionsByCategory(categoryId, limitNumber);
  }

  @Post('validate')
  validateAnswer(@Body() body: { questionId: string; answer: any }) {
    return this.questionsService.validateAnswer(body.questionId, body.answer);
  }

 @Get('debug/all')
async debugAllQuestions() {
  const questions = await this.questionsService.findAll();
  
  // Utilisez un type any temporairement ou créez un DTO
  const questionsWithId = questions as any[];
  
  return {
    total: questions.length,
    questions: questionsWithId.map(q => ({
      id: q._id?.toString(),
      text: q.text,
      category: q.category?.toString(),
      type: q.type
    }))
  };
}
}