import { API_URL } from '../config';
import useFetch from '../hooks/useFetch';
import UserCard from './UserCard';
import ErrorMessage from './ui/ErrorMessage';
import Spinner from './ui/Spinner';

const exampleUser = { id: 'example', name: 'Example user', email: 'example@example.com' };

export default function UsersSection() {
  const { data, loading, error, refetch } = useFetch(`${API_URL}/users`);

  return (
    <section id="users" aria-labelledby="users-heading">
      <h2 id="users-heading">Users</h2>
      {loading && <Spinner label="Loading users..." />}
      {error && <ErrorMessage message={`Could not load users. ${error}`} onRetry={refetch} />}
      <div className="user-grid">
        <UserCard user={exampleUser} />
        {data?.map((user) => <UserCard key={user.id} user={user} />)}
      </div>
    </section>
  );
}
