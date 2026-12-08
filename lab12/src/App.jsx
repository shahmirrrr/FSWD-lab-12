import TaskManager from './components/TaskManager';
import PostsPage from './components/PostsPage';
import UsersSection from './components/UsersSection';

export default function App() {
  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top">Post Explorer</a>
          <nav aria-label="Sections">
            <a href="#tasks">Tasks</a>
            <a href="#posts">Posts</a>
            <a href="#users">Users</a>
          </nav>
        </div>
      </header>
      <main id="top" className="shell">
        <div className="hero">
          <p className="course">CS-301L · LAB 12</p>
          <h1>Post Explorer</h1>
          <p>Browse posts and comments, explore user profiles, and track your own tasks.</p>
        </div>
        <TaskManager />
        <PostsPage />
        <UsersSection />
      </main>
    </>
  );
}
