import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidateUserPipe } from './validation.pipe';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidateUserPipe());
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
