"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvestorService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let InvestorService = class InvestorService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getConsolidatedInvestorData() {
        try {
            const result = await this.prisma.investor.groupBy({
                by: ['name', 'type', 'country', 'date_added'],
                _sum: {
                    amount: true
                },
                orderBy: {
                    _sum: {
                        amount: 'asc'
                    }
                }
            });
            const finalResult = result.map((item, index) => {
                return {
                    "id": index + 1,
                    "investorName": item.name,
                    "type": item.type,
                    "dateAdded": item.date_added,
                    "investorCountry": item.country,
                    "totalCommitment": item?._sum?.amount
                };
            });
            return finalResult;
        }
        catch (error) {
            console.error(`Error in getConsolidatedInvestorData API: ${error}`);
        }
    }
    async getInvestorAllCommitmentData(investorName) {
        try {
            const result = await this.prisma.investor.groupBy({
                by: ['commitment_asset_class'],
                _sum: {
                    amount: true
                },
                orderBy: {
                    _sum: {
                        amount: 'asc'
                    }
                },
                where: {
                    name: {
                        equals: investorName,
                    }
                }
            });
            let total = 0n;
            const finalResult = result.map((item) => {
                if (item?._sum?.amount) {
                    total += item?._sum?.amount;
                }
                return {
                    "commitmentClass": item.commitment_asset_class,
                    "totalSum": item?._sum?.amount
                };
            });
            finalResult.push({
                "commitmentClass": "All",
                "totalSum": total
            });
            return finalResult;
        }
        catch (error) {
            console.error(`Error in getInvestorAllCommitmentData API: ${error}`);
        }
    }
    async getInvestorSpecificCommitmentData(investorName, commitmentClass) {
        try {
            if (commitmentClass.toLocaleLowerCase() === 'all') {
                const result = await this.prisma.investor.findMany({
                    where: {
                        name: {
                            equals: investorName,
                        },
                    }
                });
                return {
                    recordCount: result.length,
                    data: result
                };
            }
            const result = await this.prisma.investor.findMany({
                where: {
                    name: {
                        equals: investorName,
                    },
                    commitment_asset_class: {
                        equals: commitmentClass
                    }
                }
            });
            return {
                recordCount: result.length,
                data: result
            };
        }
        catch (error) {
            console.error(`Error in getInvestorSpecificCommitmentData API: ${error}`);
        }
    }
};
exports.InvestorService = InvestorService;
exports.InvestorService = InvestorService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], InvestorService);
//# sourceMappingURL=investor.service.js.map