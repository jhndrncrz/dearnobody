import { Text, Title } from '@mantine/core';

import classes from './Hero.module.css';

export function Hero() {
  return (
    <>
      <Title 
        className={classes.title} 
        ta="center" 
      >
        dear{' '}
        
        {/* TODO: Make this text animated. This should be deleted and rewritten and cycle between different names, like "dear Jamie", "dear John Mark", "dear Racy", "dear Nobody" */}
        <Text 
          component="span"
          variant="gradient" 
          gradient={{ from: 'violet', to: 'purple' }}
          inherit 
        >
          Nobody
        </Text>
      </Title>
      
      <Text 
        c="dimmed" 
        ta="center" 
      >
        A graveyard for messages left unsent.
      </Text>
    </>
  );
}
