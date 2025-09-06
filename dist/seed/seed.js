"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedData = seedData;
const client_1 = require("@prisma/client");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const prisma = new client_1.PrismaClient();
function convertToDateTime(dateString) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        throw new Error(`Invalid date format: ${dateString}. Expected YYYY-MM-DD.`);
    }
    return new Date(`${dateString}T00:00:00.000Z`);
}
async function seedData() {
    const jsonPath = path_1.default.resolve(__dirname, '..', '..', 'seed', 'output.json');
    if (!fs_1.default.existsSync(jsonPath)) {
        console.error('Error: output.json not found at', jsonPath);
        return;
    }
    const fileContent = fs_1.default.readFileSync(jsonPath, 'utf-8');
    const investors = JSON.parse(fileContent);
    await prisma.investor.deleteMany({});
    for (const investor of investors) {
        try {
            await prisma.investor.create({
                data: {
                    name: investor['Investor Name'],
                    type: investor['Investory Type'],
                    country: investor['Investor Country'],
                    date_added: convertToDateTime(investor['Investor Date Added']),
                    last_updated: convertToDateTime(investor['Investor Last Updated']),
                    commitment_asset_class: investor['Commitment Asset Class'],
                    amount: parseInt(investor['Commitment Amount']),
                    currency: investor['Commitment Currency']
                },
            });
        }
        catch (err) {
            console.error(`Failed to insert investor data: `, err);
        }
    }
    console.log(`Seeded Data.`);
    await prisma.$disconnect();
}
//# sourceMappingURL=seed.js.map