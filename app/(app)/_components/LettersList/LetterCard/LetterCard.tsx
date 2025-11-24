

import { Card, Group } from '@mantine/core';

import { LetterCardUI } from "@/models/letters";

import { formatLetterCardDate } from './_utilities/formatLetterCardDate';

export interface LetterCardProps {
  letter: LetterCardUI;
}

export function LetterCard({ letter }: LetterCardProps) {
  return (
    <>
      <Card>
        <Card.Section>
          <Group align='space-between'>
            <span>{letter.receiver}</span>
            <span>{formatLetterCardDate(letter.createdAt)}</span>
          </Group>
          
        </Card.Section>
        
        {letter.content}
      </Card>
    </>
  );
}
