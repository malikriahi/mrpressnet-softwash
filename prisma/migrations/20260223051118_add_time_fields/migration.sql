/*
  Warnings:

  - You are about to drop the column `scheduledTime` on the `Job` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Job" DROP COLUMN "scheduledTime",
ADD COLUMN     "durationMinutes" INTEGER,
ADD COLUMN     "endTime" TEXT,
ADD COLUMN     "startTime" TEXT;
