import { useEffect, useState } from 'react';
import { Loader } from './components/Loader';
import { UserList } from './components/UserList';
import { useUsers } from './hooks/useUsers';

const LOADER_TIME = 3000;

export default function App() {
  // The first users are already fetched while the loader is on the screen.
  const { users, status, loadMore, retry } = useUsers();
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), LOADER_TIME);
    return () => clearTimeout(timer);
  }, []);

  return showLoader ? <Loader /> : <UserList users={users} status={status} onLoadMore={loadMore} onRetry={retry} />;
}
