function UserListSkeleton() {
  return (
    <div className="user-list">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="skeleton skeleton-list-item" />
      ))}
    </div>
  );
}

function PostsFeedSkeleton() {
  return (
    <div className="posts-feed">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="skeleton skeleton-post-card" />
      ))}
    </div>
  );
}

export { UserListSkeleton, PostsFeedSkeleton };