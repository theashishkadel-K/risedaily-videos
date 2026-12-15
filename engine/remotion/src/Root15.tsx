import React from 'react';
import { Composition } from 'remotion';
import { News15R, NEWS15R_DURATION } from './News15R';
export const Root15: React.FC = () => <Composition id="News15R" component={News15R} durationInFrames={NEWS15R_DURATION} fps={30} width={1080} height={1920} />;
