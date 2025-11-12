import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: {
      origin: '*',
    },
  });
  
  const port = process.env.PORT || 3009;
  await app.listen(port);
  console.log(`Application running on port ${port}`);
}
bootstrap();