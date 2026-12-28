import { useEffect, useRef } from 'react';
import type { UserModel } from '../api/user.model';
import type { UsersStatus } from '../hooks/useUsers';
import './UserList.css';

interface UserListProps {
  users: UserModel[];
  status: UsersStatus;
  onLoadMore: () => void;
  onRetry: () => void;
}

export function UserList({ users, status, onLoadMore, onRetry }: UserListProps) {
  const endRef = useRef<HTMLDivElement>(null);

  // Ask for more as soon as the end of the list is on the screen. That can also be right away on a tall screen.
  useEffect(() => {
    if (status !== 'ready' || !endRef.current) {
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        onLoadMore();
      }
    });
    observer.observe(endRef.current);
    return () => observer.disconnect();
  }, [status, onLoadMore]);

  return (
    <main className="users">
      <h1 className="users__title">Users</h1>
      <ul className="users__list">
        {users.map((user) => (
          <li className="user" key={user.id}>
            {/* The name is next to the picture, so the picture needs no text of its own. */}
            <img className="user__avatar" src={user.avatar} alt="" width="64" height="64" />
            <span className="user__name">
              {user.first_name} {user.last_name}
            </span>
          </li>
        ))}
      </ul>
      <div className="users__end" ref={endRef} role="status">
        {status === 'loading' && 'Loading…'}
        {status === 'done' && 'No more users'}
        {status === 'error' && (
          <>
            <p>The users could not be loaded.</p>
            <button type="button" onClick={onRetry}>
              Try again
            </button>
          </>
        )}
      </div>
    </main>
  );
}
