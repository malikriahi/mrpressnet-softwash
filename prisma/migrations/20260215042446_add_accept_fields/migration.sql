-- AlterTable
ALTER TABLE "Devis" ADD COLUMN     "acceptedAt" TIMESTAMP(3),
ADD COLUMN     "acceptedIp" TEXT,
ADD COLUMN     "conditionsVersion" TEXT;
