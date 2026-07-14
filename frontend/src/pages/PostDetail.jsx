import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get(`/posts/${id}`)
      .then((res) => setPost(res.data))
      .catch(() => setError('Post not found'));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await api.delete(`/posts/${id}`);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete post');
    }
  };

  if (error) return <div className="container error">{error}</div>;
  if (!post) return <div className="container">Loading...</div>;

  const isOwner = user && post.author && user.id === post.author._id;

  return (
    <div className="container">
      <div className="card">
        <h2>{post.title}</h2>
        <div className="meta">
          By {post.author?.name} on {new Date(post.createdAt).toLocaleDateString()}
        </div>
        <p style={{ whiteSpace: 'pre-wrap' }}>{post.content}</p>
        {isOwner && (
          <div className="actions">
            <Link className="btn secondary" to={`/edit/${post._id}`}>Edit</Link>
            <button className="btn danger" onClick={handleDelete}>Delete</button>
          </div>
        )}
      </div>
      <Link to="/">&larr; Back to all posts</Link>
    </div>
  );
}
