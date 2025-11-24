import { prisma } from "@/utilities/database/prisma";

export async function getLettersByQuery(query: string) {
  return await prisma.letter.findMany({
    where: {
      OR: [
        {
          sender: {
            contains: query
          },
        },
        {
          receiver: {
            contains: query
          },
        },
        {
          content: {
            contains: query
          },
        }
      ]
    }
  });
}