import React from 'react';
import { Composition } from 'remotion';
import { News16R, NEWS16R_DURATION } from './News16R';
export const Root16: React.FC = () => <Composition id="News16R" component={News16R} durationInFrames={NEWS16R_DURATION} fps={30} width={1080} height={1920} />;
