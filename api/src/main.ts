import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  // Allow the React dev server (Vite) to call this API from the browser
  app.enableCors({
    origin: process.env.CLIENT_URL ?? 'http://localhost:5173',
  });

  // Makes the class-validator rules in your DTOs actually run.
  // whitelist: strips unknown fields from request bodies.
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();