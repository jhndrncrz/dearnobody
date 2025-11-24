'use client';

import { useForm } from '@mantine/form';
import { zodResolver } from 'mantine-form-zod-resolver';

import { LetterCreateRequest, LetterCreateRequestSchema } from '@/models/letters';
import { Button, Group, Stack, TextInput } from '@mantine/core';
import { LetterEditor } from './_components/LetterEditor';
import { lettersClient } from '@/api/resources/letters';

export function SubmitLetterForm() {
  const form = useForm<LetterCreateRequest>({
    mode: 'uncontrolled',
    initialValues: {
      sender: '',
      receiver: '',
      content: ''
    },
    validate: zodResolver(LetterCreateRequestSchema)
  }); 

  const handleSubmit = (values: typeof form.values) => {
    lettersClient.createLetter({
      sender: values.sender,
      receiver: values.receiver,
      content: values.content
    });
  };

  return (
    <>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <Group>
            <TextInput 
              label='Sender' 
              description='The person writing the letter'
              placeholder='Sender' 
              {...form.getInputProps('sender')} 
              flex={1}
            />
            <TextInput 
              label='Receiver' 
              description='The person the letter is for'
              placeholder='Receiver' 
              {...form.getInputProps('receiver')} 
              flex={1}
            />
          </Group>
          
          <LetterEditor 
            label='Content'
            description='What you long to say'
            {...form.getInputProps('content')} 
          />

          <Button type='submit'>
              Submit Letter
            </Button>
        </Stack>
      </form>
    </>
  )
}