import { Card, CardSection, Group } from '@mantine/core';
import { LetterCardUI } from '@/models/letters';
import { formatLetterCardDate } from './_utilities/formatLetterCardDate';

export interface LetterCardProps {
  letter: LetterCardUI;
}

export function LetterCard({ letter }: LetterCardProps) {
  return (
    <>
      <Card>
        <CardSection>
          <Group justify="space-between">
            <span>{letter.receiver}</span>
            <span>{formatLetterCardDate(letter.createdAt)}</span>
          </Group>
        </CardSection>

        <div dangerouslySetInnerHTML={{ __html: letter.content }} />
      </Card>
    </>
  );
}
