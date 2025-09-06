/*
  Warnings:

  - Made the column `name` on table `investor` required. This step will fail if there are existing NULL values in that column.
  - Made the column `type` on table `investor` required. This step will fail if there are existing NULL values in that column.
  - Made the column `country` on table `investor` required. This step will fail if there are existing NULL values in that column.
  - Made the column `commitment_asset_class` on table `investor` required. This step will fail if there are existing NULL values in that column.
  - Made the column `amount` on table `investor` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "blackRock"."investor" ALTER COLUMN "name" SET NOT NULL,
ALTER COLUMN "type" SET NOT NULL,
ALTER COLUMN "country" SET NOT NULL,
ALTER COLUMN "commitment_asset_class" SET NOT NULL,
ALTER COLUMN "amount" SET NOT NULL;
