'use client';

import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useState } from 'react';
import { ActionIcon, Group, TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';

export function LettersSearch() {
  const [query, setQuery] = useState<string>('');

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  function onSearch(query: string | undefined) {
    const params = new URLSearchParams(searchParams);

    if (query) {
      params.set('q', query);
    } else {
      params.delete('q');
    }

    router.replace(`${pathname}?${params.toString()}`);
  }

  return (
    <>
      <Group>
        <TextInput 
          placeholder='Search letters...'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          flex={1}
        />

        <ActionIcon 
          variant='filled'
          onClick={() => onSearch(query)}
        >
          <IconSearch />
        </ActionIcon>
      </Group>
    </>      
  );
}