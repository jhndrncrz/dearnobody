import { Letter } from "@/generated/prisma/client";

import { LetterCardUI } from "./ui.types";

export function mapLetterToCardUI(letter: Letter): LetterCardUI {
    return {
        sender: letter.sender ?? undefined,
        receiver: letter.receiver ?? undefined,
        content: letter.content,
        createdAt: letter.createdAt,
    };
}