import { useCallback, useEffect, useState } from 'react';
import type { UserModel } from '../api/user.model';
import { fetchUsers } from '../api/users';

/** ready: the next page can be loaded. done: there are no more pages. */
export type UsersStatus = 'loading' | 'ready' | 'done' | 'error';

/** Loads the first page of users, and the next one every time loadMore is called. */
export function useUsers() {
  const [users, setUsers] = useState<UserModel[]>([]);
  const [status, setStatus] = useState<UsersStatus>('loading');
  // A new object starts a new request, also when the page is the same (after an error).
  const [request, setRequest] = useState({ page: 1 });

  useEffect(() => {
    const controller = new AbortController();

    fetchUsers(request.page, controller.signal)
      .then((result) => {
        if (controller.signal.aborted) {
          return;
        }
        setUsers((current) => [...current, ...result.data]);
        setStatus(result.page >= result.total_pages ? 'done' : 'ready');
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setStatus('error');
        }
      });

    return () => controller.abort();
  }, [request]);

  const loadMore = useCallback(() => {
    setStatus('loading');
    setRequest((current) => ({ page: current.page + 1 }));
  }, []);

  const retry = useCallback(() => {
    setStatus('loading');
    setRequest((current) => ({ page: current.page }));
  }, []);

  return { users, status, loadMore, retry };
}
