

import { Card } from '@mantine/core';

import { LetterCardProps } from './LetterCard.types';

export function LetterCard({ senderName, message }: LetterCardProps) {
  return (
    <>
      <Card>
        <Card.Section>
          {senderName}
        </Card.Section>
        
        {message}
      </Card>
    </>
  );
}
