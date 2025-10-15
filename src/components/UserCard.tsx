import React from 'react';
import { GitHubUser } from '../types';

interface Props {
  user: GitHubUser;
  onSelect: (username: string) => void;
  selected?: boolean;
}

const UserCard: React.FC<Props> = ({ user, onSelect, selected }) => {
  return (
    <li onClick={() => onSelect(user.login)} className={`cursor-pointer bg-white dark:bg-slate-800 rounded-xl p-4 flex flex-col items-center transition transform hover:scale-105 hover:shadow-lg ${selected ? 'ring-2 ring-blue-500' : ''}`}>
      <img src={user.avatar_url} alt={user.login} className="w-16 h-16 rounded-full mb-2" />
      <span className="font-medium text-sm text-gray-800 dark:text-gray-100">{user.login}</span>
    </li>
  );
};

export default UserCard;
