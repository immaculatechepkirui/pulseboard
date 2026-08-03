import { useState, useEffect } from "react";
import axios from "axios";
import { PostsFeedSkeleton } from "./Skeleton";

const API_BASE = "http://localhost:5000/api";

function PostsFeed({ userId, refreshKey }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, [userId, refreshKey]);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE}/users/${userId}/posts`);
      setPosts(response.data);
    } catch (err) {
      setError("Could not load posts.");
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (postId) => {
    setExpandedId(expandedId === postId ? null : postId);
  };

if (loading) return <PostsFeedSkeleton />;

  if (error) {
    return (
      <div className="status-message error">
        <p>{error}</p>
        <button onClick={fetchPosts}>Retry</button>
      </div>
    );
  }

  if (posts.length === 0) {
    return <p className="status-message">No posts yet for this user.</p>;
  }

  return (
    <div className="posts-feed">
      {posts.map((post) => {
        const isExpanded = expandedId === post.id;
        return (
          <div key={post.id} className="post-card">
            <button
              className="post-title-btn"
              onClick={() => toggleExpand(post.id)}
              aria-expanded={isExpanded}
            >
              {post.title}
              <span className="chevron">{isExpanded ? "▲" : "▼"}</span>
            </button>
            <p className={`post-body ${isExpanded ? "expanded" : "collapsed"}`}>
              {post.body}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default PostsFeed;