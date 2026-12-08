import { useState } from 'react';
import { API_URL } from '../config';
import useFetch from '../hooks/useFetch';
import AddPostForm from './AddPostForm';
import PostComments from './PostComments';
import Accordion from './ui/Accordion';
import AccordionItem from './ui/AccordionItem';
import Button from './ui/Button';
import ButtonGroup from './ui/ButtonGroup';
import Card from './ui/Card';
import ErrorMessage from './ui/ErrorMessage';
import SearchInput from './ui/SearchInput';
import Spinner from './ui/Spinner';

const PAGE_SIZE = 5;

export default function PostsPage() {
  const { data, loading, error, refetch } = useFetch(`${API_URL}/posts?_limit=20`);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [addedPosts, setAddedPosts] = useState([]);
  const [deletedIds, setDeletedIds] = useState([]);
  const [deletions, setDeletions] = useState({});

  const posts = [...addedPosts, ...(data ?? [])].filter((post) => !deletedIds.includes(post.id));
  const matches = posts.filter((post) => post.title.toLowerCase().includes(query.trim().toLowerCase()));
  const totalPages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  if (!loading && !error && page !== currentPage) setPage(currentPage);
  const visiblePosts = matches.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function changeQuery(text) {
    setQuery(text);
    setPage(1);
  }

  function addPost(post) {
    setAddedPosts((current) => [post, ...current]);
    changeQuery('');
  }

  async function deletePost(post) {
    const { id, apiId } = post;
    setDeletions((current) => ({ ...current, [id]: { pending: true } }));

    try {
      const response = await fetch(`${API_URL}/posts/${apiId ?? id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      if (post.isNew) {
        setAddedPosts((current) => current.filter((item) => item.id !== id));
      } else {
        setDeletedIds((current) => [...current, id]);
      }
      setDeletions((current) => {
        const { [id]: finished, ...otherDeletions } = current;
        return otherDeletions;
      });
    } catch (error) {
      setDeletions((current) => ({ ...current, [id]: { error: `Could not delete post. ${error.message}` } }));
    }
  }

  return (
    <section id="posts" aria-labelledby="posts-heading">
      <h2 id="posts-heading">Posts</h2>
      <div className="posts-grid">
        <Card title="Browse posts" footer={
          <div className="card-actions">
            <span aria-live="polite">Page {currentPage} of {totalPages}</span>
            <ButtonGroup size="sm" variant="secondary">
              <Button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Previous</Button>
              <Button disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)}>Next</Button>
            </ButtonGroup>
          </div>
        }>
          <SearchInput label="Search by title" value={query} onChange={changeQuery} placeholder="Search posts" />
          {loading && <Spinner label="Loading posts..." />}
          {error && <ErrorMessage message={`Could not load posts. ${error}`} onRetry={refetch} />}
          {!loading && !error && matches.length === 0 && <p className="empty">No posts found</p>}
          {visiblePosts.length > 0 && (
            <Accordion key={JSON.stringify(visiblePosts.map((post) => post.id))}>
              {visiblePosts.map((post) => (
                <AccordionItem key={post.id} title={
                  <>{post.title}{post.isNew && <span className="new-label">New</span>}</>
                }>
                  <p className="post-body">{post.body}</p>
                  <Button
                    variant="danger"
                    size="sm"
                    disabled={deletions[post.id]?.pending}
                    onClick={() => deletePost(post)}
                  >
                    {deletions[post.id]?.pending ? 'Deleting...' : 'Delete'}
                  </Button>
                  {deletions[post.id]?.error && (
                    <ErrorMessage message={deletions[post.id].error} onRetry={() => deletePost(post)} />
                  )}
                  <PostComments postId={post.id} isLocal={post.isNew} />
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </Card>
        <Card title="Add a post">
          <p className="form-note">Added and deleted posts stay in this session until you reload.</p>
          <AddPostForm onAdd={addPost} />
        </Card>
      </div>
    </section>
  );
}
