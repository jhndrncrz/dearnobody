import { LetterCreateRequest } from "@/models/letters";
import { prisma } from "@/utilities/database/prisma";

export async function createLetter(data: LetterCreateRequest) {
  return await prisma.letter.create({
    data: {
      sender: data.sender,
      receiver: data.receiver,
      content: data.content
    },
  });
}