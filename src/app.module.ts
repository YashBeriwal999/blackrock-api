import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { InvestorModule } from './investor/investor.module';

@Module({
  imports: [PrismaModule, InvestorModule],
})
export class AppModule {}
