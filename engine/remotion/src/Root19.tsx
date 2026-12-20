import React from 'react';
import { Composition } from 'remotion';
import { News19R, NEWS19R_DURATION } from './News19R';
export const Root19: React.FC = () => <Composition id="News19R" component={News19R} durationInFrames={NEWS19R_DURATION} fps={30} width={1080} height={1920} />;
