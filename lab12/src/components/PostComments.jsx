import { API_URL } from '../config';
import useFetch from '../hooks/useFetch';
import ErrorMessage from './ui/ErrorMessage';
import Spinner from './ui/Spinner';

export default function PostComments({ postId, isLocal }) {
  const { data, loading, error, refetch } = useFetch(
    isLocal ? null : `${API_URL}/posts/${postId}/comments`,
  );

  return (
    <div className="comments">
      <h4>Comments</h4>
      {loading && <Spinner label="Loading comments..." />}
      {error && <ErrorMessage message={`Could not load comments. ${error}`} onRetry={refetch} />}
      {data?.length > 0 && (
        <ul>
          {data.map((comment) => (
            <li key={comment.id}>
              <strong>{comment.name}</strong>
              <a href={`mailto:${comment.email}`}>{comment.email}</a>
            </li>
          ))}
        </ul>
      )}
      {(isLocal || data?.length === 0) && <p className="empty">No comments yet</p>}
    </div>
  );
}
