/*
  Warnings:

  - The primary key for the `Subscriber` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Subscriber` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Added the required column `token` to the `Subscriber` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Subscriber` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Subscriber" DROP CONSTRAINT "Subscriber_pkey",
ADD COLUMN     "token" TEXT NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "verified" BOOLEAN NOT NULL DEFAULT false,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Subscriber_pkey" PRIMARY KEY ("id");
