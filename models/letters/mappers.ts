import { Letter } from '@/generated/prisma/client';

import { LetterCardUI } from './ui.types';
import { LetterResponse } from './validators';

export function mapLetterToCardUI(letter: Letter): LetterCardUI {
  return {
    sender: letter.sender ?? undefined,
    receiver: letter.receiver ?? undefined,
    content: letter.content,
    createdAt: letter.createdAt,
  };
}

export function mapLetterResponseToCardUI(letter: LetterResponse): LetterCardUI {
  return {
    sender: letter.sender ?? undefined,
    receiver: letter.receiver ?? undefined,
    content: letter.content,
    createdAt: new Date(letter.createdAt),
  };
}
