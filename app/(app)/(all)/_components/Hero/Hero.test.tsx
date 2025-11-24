import { describe, it } from 'node:test';
import { screen } from '@/utilities/test/testingLibrary';
import { testRender } from '@/utilities/test/testRender';
import { Hero } from './Hero';

describe('Welcome component', () => {
  it('has correct Next.js theming section link', () => {
    testRender(<Hero />);
    expect(screen.getByText('this guide')).toHaveAttribute(
      'href',
      'https://mantine.dev/guides/next/'
    );
  });
});
