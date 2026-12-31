/**
 * Entry point for all site content. The JSON files next to this one are edited
 * at /admin (Sveltia CMS); identity, file paths, and navigation stay in code.
 */
import about from "./about.json";
import caseStudies from "./case-studies.json";
import education from "./education.json";
import journey from "./journey.json";
import projects from "./projects.json";
import stats from "./stats.json";

export { nav, site, twinStarters } from "./identity";
export { about, caseStudies, education, journey, projects, stats };
