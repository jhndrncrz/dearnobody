import { prisma } from "@/utilities/database/prisma";

export async function getLetters() {
  return await prisma.letter.findMany();
}