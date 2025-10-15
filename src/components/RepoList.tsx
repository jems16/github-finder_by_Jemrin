import React from 'react';
import { GitHubRepo } from '../types';

interface Props {
  repos: GitHubRepo[];
}

const RepoList: React.FC<Props> = ({ repos }) => {
  return (
    <div className="grid gap-4 md:grid-cols-2 w-full">
      {repos.map(r => (
        <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer" className="block bg-white dark:bg-slate-800 rounded-xl p-4 shadow hover:shadow-lg transition transform hover:-translate-y-1">
          <h3 className="text-blue-600 dark:text-blue-400 font-semibold">{r.name}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{r.description || 'No description available'}</p>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-3">⭐ {r.stargazers_count}</div>
        </a>
      ))}
    </div>
  );
};

export default RepoList;
