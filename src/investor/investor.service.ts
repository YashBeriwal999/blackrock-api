import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class InvestorService {

    constructor(
        private prisma: PrismaService) {
    }

    /**
     * @description Retrieve consolidated investor data
     * @returns {Object[]} - Array of Object(s) where each object represents unique investor data
     */
    async getConsolidatedInvestorData() {
        try {
            const result = await this.prisma.investor.groupBy({
                by: ['name', 'type', 'country', 'date_added'],
                _sum: {
                    amount: true
                },
                orderBy: { //Order by sum
                    _sum: {
                        amount: 'asc'
                    }
                }
            })
            const finalResult = result.map((item, index) => {
                return {
                    "id": index + 1,
                    "investorName": item.name,
                    "type": item.type,
                    "dateAdded": item.date_added,
                    "investorCountry": item.country,
                    "totalCommitment": item?._sum?.amount
                }
            })
            return finalResult;
        } catch (error) {
            console.error(`Error in getConsolidatedInvestorData API: ${error}`)
        }
    }

    /**
     * @description Retrieve specific investor's all commitment data
     * @param {string} investorName - Unique Investor Name
     * @returns {Object[]} - Array of Object(s) where each object represents specific investor's commitment data grouped by commitment class 
     */
    async getInvestorAllCommitmentData(investorName: string) {
        try {
            const result = await this.prisma.investor.groupBy({
                by: ['commitment_asset_class'],
                _sum: {
                    amount: true
                },
                orderBy: { //Order by sum
                    _sum: {
                        amount: 'asc'
                    }
                },
                where: {
                    name: {
                        equals: investorName as string,
                    }
                }
            })
            let total: bigint = 0n;
            const finalResult = result.map((item) => {
                if (item?._sum?.amount) {
                    total += item?._sum?.amount
                }
                return {
                    "commitmentClass": item.commitment_asset_class,
                    "totalSum": item?._sum?.amount
                }
            })
            finalResult.push({
                "commitmentClass": "All",
                "totalSum": total
            })
            return finalResult;
        } catch (error) {
            console.error(`Error in getInvestorAllCommitmentData API: ${error}`)
        }
    }

    /**
     * @description Retrieve specific investor's particular commitment data
     * @param {string} investorName - Unique Investor Name
     * @param {string} commitmentClass - Commitment Class
     * @returns {Object} - Object containing specific investor's particular commitment data 
     */
    async getInvestorSpecificCommitmentData(investorName: string, commitmentClass: string) {
        try {
            if (commitmentClass.toLocaleLowerCase() === 'all') {
                const result = await this.prisma.investor.findMany({
                    where: {
                        name: {
                            equals: investorName as string,
                        },
                    }
                })
                return {
                    recordCount: result.length,
                    data: result
                }
            }
            const result = await this.prisma.investor.findMany({
                where: {
                    name: {
                        equals: investorName as string,
                    },
                    commitment_asset_class: {
                        equals: commitmentClass as string
                    }
                }
            })

            return {
                recordCount: result.length,
                data: result
            }
        } catch (error) {
            console.error(`Error in getInvestorSpecificCommitmentData API: ${error}`)
        }
    }
}
