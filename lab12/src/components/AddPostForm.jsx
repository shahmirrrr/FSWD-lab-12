import { useState } from 'react';
import { API_URL } from '../config';
import Button from './ui/Button';
import ErrorMessage from './ui/ErrorMessage';
import SearchInput from './ui/SearchInput';

export default function AddPostForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(null);
  const canSubmit = Boolean(title.trim() && body.trim()) && !pending;

  async function submitPost() {
    if (!canSubmit) return;
    setPending(true);
    setError(null);
    const draft = { title: title.trim(), body: body.trim(), userId: 1 };

    try {
      const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const saved = await response.json();
      onAdd({ ...draft, id: `local-${crypto.randomUUID()}`, apiId: saved.id, isNew: true });
      setTitle('');
      setBody('');
    } catch (error) {
      setError(`Could not add post. ${error.message}`);
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="post-form" onSubmit={(event) => { event.preventDefault(); submitPost(); }}>
      <fieldset disabled={pending}>
        <SearchInput label="Title" value={title} onChange={setTitle} placeholder="Give your post a title" />
        <label className="body-field">
          <span>Text</span>
          <textarea value={body} onChange={(event) => setBody(event.target.value)} rows={3}
            placeholder="Write your post" />
        </label>
        <Button type="submit" disabled={!canSubmit}>{pending ? 'Adding...' : 'Add post'}</Button>
      </fieldset>
      {error && <ErrorMessage message={error} onRetry={canSubmit ? submitPost : undefined} />}
    </form>
  );
}
