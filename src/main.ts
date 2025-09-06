import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { seedData } from 'seed/seed';

// Override BigInt serialization globally
(BigInt.prototype as any).toJSON = function () {
  return this.toString(); // Convert BigInt to string
};

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); // Allow cross-origin requests
  seedData();
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
