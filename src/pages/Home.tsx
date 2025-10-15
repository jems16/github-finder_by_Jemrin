import React, { useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar';
import UserCard from '../components/UserCard';
import RepoList from '../components/RepoList';
import { searchUsers, getUserRepos } from '../api';
import { GitHubUser, GitHubRepo } from '../types';

const Home: React.FC = () => {
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState<GitHubUser[]>([]);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [dark, setDark] = useState<boolean>(() => {

    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved === 'dark';
    }
    return false;
  });

  // Terapkan mode dark ke HTML root setiap kali dark berubah
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError('');
    setRepos([]);
    setSelectedUser(null);
    try {
      const res = await searchUsers(query);
      setUsers(res || []);
      if (!res || res.length === 0) setError('No users found.');
    } catch (e) {
      setError('Failed to fetch users. Check network or rate limit.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = async (username: string) => {
    setSelectedUser(username);
    setLoading(true);
    setError('');
    try {
      const r = await getUserRepos(username);
      setRepos(r || []);
    } catch {
      setError('Failed to fetch repositories.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 flex flex-col items-center p-6 transition-colors duration-300">
      {/* Header */}
      <header className="w-full max-w-4xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100">GitHub Finder</h1>

          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600 dark:text-gray-300">Made by Jemrin Simatupang</span>
            <button
              onClick={() => setDark((prev) => !prev)}
              aria-label="Toggle Dark Mode"
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-105 transition"
            >
              {dark ? (
                // Sun icon
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 5a1 1 0 100-2 1 1 0 000 2zM10 17a1 1 0 100-2 1 1 0 000 2zM5 10a1 1 0 10-2 0 1 1 0 002 0zM17 10a1 1 0 10-2 0 1 1 0 002 0zM4.22 4.22a1 1 0 10-1.44-1.44 1 1 0 001.44 1.44zM16.22 16.22a1 1 0 10-1.44-1.44 1 1 0 001.44 1.44zM4.22 15.78a1 1 0 10-1.44 1.44 1 1 0 001.44-1.44zM16.22 3.78a1 1 0 10-1.44 1.44 1 1 0 001.44-1.44z" />
                  <path d="M10 14a4 4 0 100-8 4 4 0 000 8z" />
                </svg>
              ) : (
                // Moon icon
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-800 dark:text-gray-100" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 116.707 2.707 6 6 0 1017.293 13.293z" />
                </svg>
              )}
            </button>
          </div>
        </div>

    <SearchBar 
      value={query}
      onChange={setQuery}
      onSearch={handleSearch}
      onToggleDark={() => setDark(d => !d)}  
      dark={dark}                           
    />

      </header>

      {/* Main */}
      <main className="w-full max-w-5xl mt-8 space-y-6">
        {loading && (
          <div className="flex justify-center">
            <div className="spinner" role="status" aria-label="loading" />
          </div>
        )}

        {error && <div className="text-center text-red-600">{error}</div>}

        <section aria-label="users" className="fade-in">
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 w-full max-w-5xl">
            {users.map((u) => (
              <UserCard key={u.id} user={u} onSelect={handleSelect} selected={selectedUser === u.login} />
            ))}
          </ul>
        </section>

        {selectedUser && (
          <section aria-label="repositories" className="mt-6 fade-in">
            <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-100 mb-4">
              Repositories by {selectedUser}
            </h2>
            {repos.length === 0 && !loading && (
              <div className="text-center text-gray-500 dark:text-gray-400">No repositories found.</div>
            )}
            <RepoList repos={repos} />
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 text-sm text-gray-500 dark:text-gray-400 text-center">
        View source on GitHub:{' '}
        <a
          href="https://github.com/jems16/github-finder_by_Jemrin"
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 dark:text-blue-400 hover:underline"
        >
          jems16/github-finder_by_Jemrin
        </a>
        <br />
        Made by <span className="font-semibold text-gray-700 dark:text-gray-200">Jemrin Simatupang</span>
      </footer>
    </div>
  );
};

export default Home;
