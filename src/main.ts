import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.modules';
import { ValidationPipe } from '@nestjs/common';
import * as dotenv from 'dotenv';
dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  const port: number = parseInt(process.env.PORT || '3000', 10);
  app.enableCors({
    origin: `http://localhost:3000`, // ✅ allow frontend origin
    credentials: true,              // ✅ allow cookies/auth headers if needed
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // optional: restrict allowed methods
    allowedHeaders: ['Content-Type', 'Authorization'], // optional: customize headers
  });
  await app.listen(port);
  console.log(`Application is running on: http://localhost:${port}`);
}
bootstrap();
