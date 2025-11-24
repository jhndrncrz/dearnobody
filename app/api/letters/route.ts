import { prisma } from '@/utilities/database/prisma';

import { LetterCreateRequestSchema } from '@/models/letters';

export async function GET() {
    const letters = await prisma.letter.findMany();

    return Response.json(letters, {
        status: 200,
        headers: {
            'Content-Type': 'application/json',
        }
    });
}

export async function POST(request: Request) {
    const data = await request.json();

    const parsedData = LetterCreateRequestSchema.safeParse(data);

    if (!parsedData.success) {
        return Response.json(
            { errors: parsedData.error },
            {
                status: 400,
                headers: {
                    'Content-Type': 'application/json',
                }
            }
        );
    }
    
    const newLetter = await prisma.letter.create({
        data: {
            sender: parsedData.data.sender,
            receiver: parsedData.data.receiver,
            content: parsedData.data.content,
        },
    });

    return Response.json(newLetter, {
        status: 201,
        headers: {
            'Content-Type': 'application/json',
        }
    }); 
}