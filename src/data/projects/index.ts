export { majorProjects } from "./majorProjects";
export { minorProjects } from "./minorProjects";
export { usersProjects } from "./usersProjects";
export { gamesProjects } from "./gamesProjects";

import { majorProjects } from "./majorProjects";
import { minorProjects } from "./minorProjects";
import { usersProjects } from "./usersProjects";
import { gamesProjects } from "./gamesProjects";

export const allProjects = [
  ...majorProjects,
  ...minorProjects,
  ...usersProjects,
  ...gamesProjects,
];

export const aiProjects = allProjects.filter((project) => project.tags.includes("ai"));
export const fullstackProjects = allProjects.filter((project) => project.tags.includes("fullstack"));

export const projectCounts = {
  major: majorProjects.length,
  minor: minorProjects.length,
  users: usersProjects.length,
  games: gamesProjects.length,
  ai: aiProjects.length,
  fullstack: fullstackProjects.length,
  total:
    majorProjects.length +
    minorProjects.length +
    usersProjects.length +
    gamesProjects.length,
};
