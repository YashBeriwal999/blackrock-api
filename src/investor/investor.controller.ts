import { Controller, Get, Param  } from '@nestjs/common';
import { InvestorService } from './investor.service';

@Controller('investor')
export class InvestorController {
    constructor(
        private investorService: InvestorService
    ) {}

    @Get('/')
    async getConsolidatedInvestorData(
    ) {
        return this.investorService.getConsolidatedInvestorData();
    }

    @Get('/:investorName/commitments')
    async getInvestorAllCommitmentData(
        @Param('investorName') investorName: string
    ) {
        return this.investorService.getInvestorAllCommitmentData(investorName);
    }

    @Get('/:investorName/commitments/:commitmentClass')
    async getInvestorSpecificCommitmentData(
        @Param('investorName') investorName: string,
        @Param('commitmentClass') commitmentClass: string
    ) {
        return this.investorService.getInvestorSpecificCommitmentData(investorName, commitmentClass);
    }
}
 