import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/posts')
      .then((res) => setPosts(res.data))
      .catch(() => setError('Failed to load posts'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container">Loading posts...</div>;

  return (
    <div className="container">
      <h2>Latest Posts</h2>
      {error && <p className="error">{error}</p>}
      {posts.length === 0 && <p>No posts yet. Be the first to write one!</p>}
      {posts.map((post) => (
        <div className="card" key={post._id}>
          <h3>
            <Link to={`/posts/${post._id}`}>{post.title}</Link>
          </h3>
          <div className="meta">
            By {post.author?.name || 'Unknown'} on {new Date(post.createdAt).toLocaleDateString()}
          </div>
          <p>{post.content.slice(0, 150)}{post.content.length > 150 ? '...' : ''}</p>
        </div>
      ))}
    </div>
  );
}
