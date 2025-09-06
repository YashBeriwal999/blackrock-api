-- CreateTable
CREATE TABLE "blackRock"."investor" (
    "id" SERIAL NOT NULL,
    "name" TEXT,
    "type" TEXT,
    "country" TEXT,
    "date_added" TIMESTAMP(3),
    "last_updated" TIMESTAMP(3),
    "commitment_asset_class" TEXT,
    "amount" INTEGER,
    "currency" TEXT,

    CONSTRAINT "investor_pkey" PRIMARY KEY ("id")
);
