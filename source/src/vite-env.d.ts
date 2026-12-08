/// <reference types="vite/client" />
declare module '*?scene' {
  import { FullSceneDescription } from '@motion-canvas/core';
  const scene: FullSceneDescription;
  export default scene;
}
declare module '*?project' {
  import { Project } from '@motion-canvas/core';
  const project: Project;
  export default project;
}
