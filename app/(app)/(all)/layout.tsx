import { ReactNode } from 'react';
import { AppShell, AppShellHeader, AppShellMain, Box, Center, } from '@mantine/core';
import { Hero } from './_components/Hero';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <AppShell header={{ height: '100', offset: true }} padding="xl">
        <AppShellHeader
          component={Center}
        >
          <Box>
            <Hero />
          </Box>
        </AppShellHeader>
        <AppShellMain>{children}</AppShellMain>
      </AppShell>
    </>
  );
}
