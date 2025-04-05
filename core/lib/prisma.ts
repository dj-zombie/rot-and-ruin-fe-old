// lib/prisma.ts
import { PrismaClient } from '@prisma/client';

let prisma: PrismaClient;

if (process.env.NODE_ENV === 'production') {
  // In production, use a single Prisma Client instance to avoid exhausting DB connections
  prisma = new PrismaClient();
} else {
  // In development, use a new Prisma Client instance for each request
  // to enable hot reloading of Prisma Client during development
  if (!global.prisma) {
    global.prisma = new PrismaClient();
  }
  prisma = global.prisma;
}

export { prisma };
