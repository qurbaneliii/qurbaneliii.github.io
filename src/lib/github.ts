import { projects } from '../data/projects';

export type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  language: string | null;
  size: number;
  fork: boolean;
  archived: boolean;
};

type RepoResult =
  | { status: 'ready'; repos: GitHubRepo[] }
  | { status: 'limited' | 'error' };

const portfolioRepos = new Set([
  'qurbaneliii.github.io',
  'teknofest',
  'my_teknofest_projects',
  ...projects.map(({ repository }) => new URL(repository).pathname.split('/')[2].toLowerCase()),
]);

export async function fetchPublicRepos(): Promise<RepoResult> {
  try {
    const response = await fetch(
      'https://api.github.com/users/qurbaneliii/repos?per_page=30&sort=updated&direction=desc',
      { signal: AbortSignal.timeout(6000) },
    );

    if (response.status === 403 || response.status === 429) return { status: 'limited' };
    if (!response.ok) return { status: 'error' };

    const repos: GitHubRepo[] = await response.json();

    return {
      status: 'ready',
      repos: repos.filter(({ name, size, fork, archived }) =>
        size > 0 && !fork && !archived && !portfolioRepos.has(name.toLowerCase()),
      ).slice(0, 3),
    };
  } catch {
    return { status: 'error' };
  }
}
