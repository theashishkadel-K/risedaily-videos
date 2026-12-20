import React from 'react';
import { Composition } from 'remotion';
import { News17R, NEWS17R_DURATION } from './News17R';
export const Root17: React.FC = () => <Composition id="News17R" component={News17R} durationInFrames={NEWS17R_DURATION} fps={30} width={1080} height={1920} />;
