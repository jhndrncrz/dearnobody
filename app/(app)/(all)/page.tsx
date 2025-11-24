'use server';

import { Stack } from '@mantine/core';

import { mapLetterToCardUI } from '@/models/letters';

import { LettersList } from './_components/LettersList';
import { LettersSearch } from './_components/LettersSearch/LettersSearch';
import { getLettersByQuery } from '@/app/api/letters/_utilities/getLettersByQuery';
import { getLetters } from '@/app/api/letters/_utilities/getLetters';

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function Page({
  searchParams
}: PageProps) {
  const query = (await searchParams).q as string | undefined;

  let letters;

  if (query) {
    letters = await getLettersByQuery(query)
  } else {
    letters = await getLetters();
  }

  return (
    <>
      <Stack>
        <LettersSearch />
        <LettersList data={letters.map(mapLetterToCardUI)} />
      </Stack>
    </>
  );
}
