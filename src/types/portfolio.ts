export interface Identity {
  readonly name: string;
  readonly shortName: string;
  readonly email: string;
  readonly phone: string;
  readonly phoneHref: string;
  readonly location: string;
  readonly status: string;
  readonly roles: string;
  readonly github: string;
  readonly linkedin: string;
  readonly resumeUrl: string;
  readonly logo: string;
  readonly portrait: string;
  readonly aboutPhoto: string;
}

export interface ProjectDeepDive {
  readonly problem: string;
  readonly architecture: readonly string[];
  readonly outcome: string;
}

export interface Project {
  readonly id: string;
  readonly index: string;
  readonly category: string;
  readonly title: string;
  readonly image: string;
  readonly tags: readonly string[];
  readonly summary: string;
  readonly liveUrl: string;
  readonly sourceUrl: string;
  readonly deepDive: ProjectDeepDive;
}

export interface MiniProject {
  readonly index: string;
  readonly title: string;
  readonly type: string;
  readonly url: string;
}

export interface ExperienceItem {
  readonly index: string;
  readonly role: string;
  readonly org: string;
  readonly period: string;
  readonly bullets: readonly string[];
}

export interface EducationItem {
  readonly index: string;
  readonly degree: string;
  readonly institution: string;
  readonly period: string;
}

export type TechGroupKey = "languages" | "frontend" | "backend" | "tools";

export interface TechGroup {
  readonly key: TechGroupKey;
  readonly index: string;
  readonly group: string;
  readonly items: readonly string[];
}

export interface Credential {
  readonly index: string;
  readonly kind: string;
  readonly title: string;
  readonly issuer: string;
  readonly desc: string;
}

export interface ResearchPublication {
  readonly isbn: string;
  readonly title: string;
  readonly summary: string;
  readonly ensemble: string;
  readonly domain: string;
  readonly liveUrl: string;
  readonly repoUrl: string;
}
