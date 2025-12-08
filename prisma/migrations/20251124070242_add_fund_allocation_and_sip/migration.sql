-- AlterTable
ALTER TABLE "accounts" ADD COLUMN     "allocatedForInvestment" DECIMAL(65,30) NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "sip_investments" (
    "id" TEXT NOT NULL,
    "fundName" TEXT NOT NULL,
    "fundCode" TEXT NOT NULL,
    "monthlyAmount" DECIMAL(65,30) NOT NULL,
    "expectedReturn" DECIMAL(65,30) NOT NULL,
    "duration" INTEGER NOT NULL,
    "category" TEXT NOT NULL,
    "riskLevel" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sip_investments_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "sip_investments_userId_idx" ON "sip_investments"("userId");

-- CreateIndex
CREATE INDEX "sip_investments_accountId_idx" ON "sip_investments"("accountId");

-- AddForeignKey
ALTER TABLE "sip_investments" ADD CONSTRAINT "sip_investments_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sip_investments" ADD CONSTRAINT "sip_investments_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "accounts"("id") ON DELETE CASCADE ON UPDATE CASCADE;
