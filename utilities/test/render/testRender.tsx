import { render } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';

import { theme } from '@/utilities/ui/theme';

export function testRender(ui: React.ReactNode) {
  return render(<>{ui}</>, {
    wrapper: ({ children }: { children: React.ReactNode }) => (
      <MantineProvider theme={theme} env="test">
        {children}
      </MantineProvider>
    ),
  });
}
