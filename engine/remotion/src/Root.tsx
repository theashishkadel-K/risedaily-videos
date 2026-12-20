import React from 'react';
import { Composition } from 'remotion';
import { Day6R, DAY6R_DURATION } from './Day6R';
import { Day7R, DAY7R_DURATION } from './Day7R';
export const Root: React.FC = () => (
  <>
    <Composition id="Day6R" component={Day6R} durationInFrames={DAY6R_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Day7R" component={Day7R} durationInFrames={DAY7R_DURATION} fps={30} width={1080} height={1920} />
  </>
);
