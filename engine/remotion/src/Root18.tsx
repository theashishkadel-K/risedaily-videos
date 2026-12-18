import React from 'react';
import { Composition } from 'remotion';
import { News18R, NEWS18R_DURATION } from './News18R';
export const Root18: React.FC = () => <Composition id="News18R" component={News18R} durationInFrames={NEWS18R_DURATION} fps={30} width={1080} height={1920} />;
