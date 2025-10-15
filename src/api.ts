import axios from 'axios';
const BASE = 'https://api.github.com';

export async function searchUsers(query: string) {
  const q = encodeURIComponent(query);
  const url = `${BASE}/search/users?q=${q}&per_page=5`;
  const res = await axios.get(url);
  return res.data.items;
}

export async function getUserRepos(username: string) {
  const url = `${BASE}/users/${encodeURIComponent(username)}/repos?per_page=100`;
  const res = await axios.get(url);
  return res.data;
}
