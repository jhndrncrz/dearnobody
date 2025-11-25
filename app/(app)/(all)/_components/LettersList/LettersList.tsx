import { Paper, SimpleGrid, Text } from '@mantine/core';
import { LetterCardUI } from '@/models/letters';
import { LetterCard } from './LetterCard';

export interface LettersListProps {
  data: LetterCardUI[];
}

export function LettersList({ data }: LettersListProps) {
  return (
    <>
      <Paper>
        {data.length === 0 ? (
          <Text>No letters found.</Text>
        ) : (
          <SimpleGrid 
            cols={{
              sm: 2,
              lg: 4
            }} 
            spacing='xs' 
            verticalSpacing='xs'
          >
              {...data.map((l) => <LetterCard letter={l} />)}
          </SimpleGrid>
        )}
      </Paper>
    </>
  );
}
