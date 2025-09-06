import { InvestorService } from './investor.service';
export declare class InvestorController {
    private investorService;
    constructor(investorService: InvestorService);
    getConsolidatedInvestorData(): Promise<{
        id: number;
        investorName: string;
        type: string;
        dateAdded: Date | null;
        investorCountry: string;
        totalCommitment: bigint | null;
    }[] | undefined>;
    getInvestorAllCommitmentData(investorName: string): Promise<{
        commitmentClass: string;
        totalSum: bigint | null;
    }[] | undefined>;
    getInvestorSpecificCommitmentData(investorName: string, commitmentClass: string): Promise<{
        recordCount: number;
        data: {
            name: string;
            type: string;
            country: string;
            date_added: Date | null;
            last_updated: Date | null;
            commitment_asset_class: string;
            amount: bigint;
            currency: string | null;
            id: number;
        }[];
    } | undefined>;
}
