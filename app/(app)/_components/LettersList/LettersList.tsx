import { SimpleGrid } from '@mantine/core';

import { LettersProps } from './LettersList.types';
import { LetterCard } from './LetterCard';


export function Letters({ data }: LettersProps) {
  return (
    <>
      <SimpleGrid>
        {...data.map(l => <LetterCard senderName={l.senderName} message={l.message} />)}
      </SimpleGrid>
    </>
  );
}
