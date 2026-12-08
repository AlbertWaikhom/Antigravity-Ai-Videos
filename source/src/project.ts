import { makeProject } from '@motion-canvas/core';

import scene1Opening from './scenes/scene1Opening?scene';
import scene2Studio from './scenes/scene2Studio?scene';
import scene3Journey from './scenes/scene3Journey?scene';
import scene4Portfolio from './scenes/scene4Portfolio?scene';
import scene5Contact from './scenes/scene5Contact?scene';
import scene6Endcard from './scenes/scene6Endcard?scene';

export default makeProject({
  name: 'creative-vasishtha-intro',
  scenes: [
    scene1Opening,
    scene2Studio,
    scene3Journey,
    scene4Portfolio,
    scene5Contact,
    scene6Endcard,
  ],
});
