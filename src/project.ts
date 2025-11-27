import { makeProject } from '@motion-canvas/core';

import intro from './scenes/1_intro?scene';
import problem from './scenes/2_problem?scene';
import meaning from './scenes/3_meaning?scene';
import solution from './scenes/4_solution?scene';
import vectorSpace from './scenes/5_vector_space?scene';
import mechanics from './scenes/6_mechanics?scene';
import architecture from './scenes/7_architecture?scene';
import useCases from './scenes/8_use_cases?scene';
import summary from './scenes/9_summary?scene';

import audio from './audio/Recording.wav';

export default makeProject({
  scenes: [
    intro,
    problem,
    meaning,
    solution,
    vectorSpace,
    mechanics,
    architecture,
    useCases,
    summary,
  ],
  audio,
});
