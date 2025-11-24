'use server';

import { environment } from '@/utilities/configuration/environment';
import { mapLetterToCardUI } from '@/models/letters';

import { Letters } from '../_components/LettersList';

export default async function Page() {
  const letters = await fetch(`${environment.siteUrl}/api/letters`).then((res) => res.json());

  return (
    <>
      <Letters data={letters.map(mapLetterToCardUI)} />
    </>
  );
}
