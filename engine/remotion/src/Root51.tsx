import React from 'react';
import { Composition } from 'remotion';
import { Day13R, DAY13R_DURATION } from './Day13R';
import { Day14R, DAY14R_DURATION } from './Day14R';
import { Day15R, DAY15R_DURATION } from './Day15R';
import { Day16R, DAY16R_DURATION } from './Day16R';
import { Day17R, DAY17R_DURATION } from './Day17R';
import { Day18R, DAY18R_DURATION } from './Day18R';
import { Day19R, DAY19R_DURATION } from './Day19R';
const c = (id: string, C: React.FC, d: number) => <Composition key={id} id={id} component={C} durationInFrames={d} fps={30} width={1080} height={1920} />;
export const Root: React.FC = () => (
  <>
    {c('Day13R', Day13R, DAY13R_DURATION)}
    {c('Day14R', Day14R, DAY14R_DURATION)}
    {c('Day15R', Day15R, DAY15R_DURATION)}
    {c('Day16R', Day16R, DAY16R_DURATION)}
    {c('Day17R', Day17R, DAY17R_DURATION)}
    {c('Day18R', Day18R, DAY18R_DURATION)}
    {c('Day19R', Day19R, DAY19R_DURATION)}
  </>
);
