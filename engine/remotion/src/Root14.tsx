import React from 'react';
import { Composition } from 'remotion';
import { News14R, NEWS14R_DURATION } from './News14R';
export const Root14: React.FC = () => <Composition id="News14R" component={News14R} durationInFrames={NEWS14R_DURATION} fps={30} width={1080} height={1920} />;
