import { Card, SimpleGrid, Text } from '@mantine/core';

import { LetterCardUI } from "@/models/letters";

import { LetterCard } from './LetterCard';

export interface LettersListProps {
    data: LetterCardUI[];
}

export function Letters({ data }: LettersListProps) {
  return (
    <>
      <Card>
        {
          data.length === 0 ? 
          (
            <Text>
              No letters found.
            </Text>
          ) :
          (<SimpleGrid>
            {...data.map(l => 
              <LetterCard letter={l} />)}
          </SimpleGrid>)
        }
      </Card>
    </>
  );
}
