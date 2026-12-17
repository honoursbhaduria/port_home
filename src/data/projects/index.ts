export { majorProjects } from "./majorProjects";
export { minorProjects } from "./minorProjects";
export { usersProjects } from "./usersProjects";
export { gamesProjects } from "./gamesProjects";

import { majorProjects } from "./majorProjects";
import { minorProjects, olderMinorProjects } from "./minorProjects";
import { usersProjects } from "./usersProjects";
import { gamesProjects } from "./gamesProjects";

const olderTitles = new Set(olderMinorProjects.map((project) => project.title));

// Strongest work first; the older minor builds go last so they never lead a tab.
export const allProjects = [
  ...majorProjects,
  ...minorProjects.filter((project) => !olderTitles.has(project.title)),
  ...usersProjects,
  ...gamesProjects,
  ...olderMinorProjects,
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
