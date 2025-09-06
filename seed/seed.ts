import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

interface InvestorData {
  "Investor Name": string;
  "Investory Type": string;
  "Investor Country": string;
  "Investor Date Added" : string,
  "Investor Last Updated": string,
  "Commitment Asset Class": string,
  "Commitment Amount": string,
  "Commitment Currency": string
}

// Function to convert YYYY-MM-DD string to Date object for Prisma
function convertToDateTime(dateString: string): Date {
  // Ensure the date string is in YYYY-MM-DD format
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    throw new Error(`Invalid date format: ${dateString}. Expected YYYY-MM-DD.`);
  }
  // Convert to Date object
  return new Date(`${dateString}T00:00:00.000Z`);
}

export async function seedData() {
  // const jsonPath = path.resolve(__dirname, 'output.json'); // or your file path
  const jsonPath = path.resolve(__dirname, '..', '..', 'seed', 'output.json'); // Points to seed/output.json
    if (!fs.existsSync(jsonPath)) {
        console.error('Error: output.json not found at', jsonPath);
        return;
    }
  const fileContent = fs.readFileSync(jsonPath, 'utf-8');
  const investors: InvestorData[] = JSON.parse(fileContent);

  await prisma.investor.deleteMany({})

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
    } catch (err) {
      console.error(`Failed to insert investor data: `, err);
    }
  }

  console.log(`Seeded Data.`);
  await prisma.$disconnect();
}

// seedData();
