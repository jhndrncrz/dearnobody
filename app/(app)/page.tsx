import { Hero } from './_components';

import { Letters } from './_components/LettersList/LettersList';

export default function Page() {
  return (
    <>
      <Hero />

      <Letters data={[]} />
    </>
  );
}
