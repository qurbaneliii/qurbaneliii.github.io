import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';
import { useState } from 'react';
import { profile } from '../data/profile';
import { fetchPublicRepos } from '../lib/github';

type RepoState = { status: 'idle' | 'loading' } | Awaited<ReturnType<typeof fetchPublicRepos>>;

export function GitHubStats() {
  const [state, setState] = useState<RepoState>({ status: 'idle' });

  async function loadRepos() {
    setState({ status: 'loading' });
    setState(await fetchPublicRepos());
  }

  let message;
  if (state.status === 'loading') message = 'Loading repositories…';
  if (state.status === 'limited') message = 'GitHub temporarily limited requests. The profile link is still available.';
  if (state.status === 'error') message = 'Could not load repositories. Try again or view the profile.';
  if (state.status === 'ready' && !state.repos.length) message = 'No additional recent repositories to display.';

  return (
    <details
      className="github-disclosure"
      onToggle={(event) => {
        if (event.currentTarget.open && state.status === 'idle') void loadRepos();
      }}
    >
      <summary>
        <Github size={18} aria-hidden="true" /> Recent GitHub activity
        <ChevronDown className="disclosure-chevron" size={17} aria-hidden="true" />
      </summary>
      <div className="github-content">
        <div role="status">{message}</div>
        {state.status === 'ready' && state.repos.length > 0 && (
          <ul className="recent-repos">
            {state.repos.map((repo) => (
              <li key={repo.id}>
                <a href={repo.html_url}>{repo.name} <ArrowUpRight size={14} aria-hidden="true" /></a>
                {repo.language && <span>{repo.language}</span>}
              </li>
            ))}
          </ul>
        )}
        <div className="github-actions">
          <a href={profile.github}>View GitHub profile <ArrowUpRight size={15} aria-hidden="true" /></a>
          {state.status === 'error' && <button type="button" onClick={loadRepos}>Try again</button>}
        </div>
      </div>
    </details>
  );
}
