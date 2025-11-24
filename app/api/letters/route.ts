import { NextRequest } from 'next/server';
import { LetterCreateRequestSchema } from '@/models/letters';

import { createLetter } from './_utilities/createLetter';
import { getLetters } from './_utilities/getLetters';
import { getLettersByQuery } from './_utilities/getLettersByQuery';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');

  let letters; 

  if (query) {
    letters = await getLettersByQuery(query);
  } else {
    letters = await getLetters();
  }
  

  return Response.json(letters, {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

export async function POST(request: NextRequest) {
  const data = await request.json();

  const parsedData = LetterCreateRequestSchema.safeParse(data);

  if (!parsedData.success) {
    return Response.json(
      { errors: parsedData.error },
      {
        status: 400,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }

  const newLetter = await createLetter(parsedData.data);

  return Response.json(newLetter, {
    status: 201,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
