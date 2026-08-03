import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import PostsFeed from "./PostsFeed";
import NewPostForm from "./NewPostForm";
import { UserListSkeleton } from "./Skeleton";

const API_BASE = "http://localhost:5000/api";

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE}/users`);
      setUsers(response.data);
    } catch (err) {
      setError("Could not load users. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = () => {
    setRefreshKey((prevKey) => prevKey + 1);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>PulseBoard</h1>
        <p>User activity, at a glance.</p>
      </header>

      {loading && <UserListSkeleton />}

      {error && (
        <div className="status-message error">
          <p>{error}</p>
          <button onClick={fetchUsers}>Retry</button>
        </div>
      )}

      {!loading && !error && (
        <div className="layout">
          <aside className="user-list" aria-label="User list" role="list">
            {users.map((user) => (
              <button
                key={user.id}
                className={`user-list-item ${selectedUser?.id === user.id ? "active" : ""
                  }`}
                onClick={() => setSelectedUser(user)}
              >
                {user.name}
              </button>
            ))}
          </aside>

          <main className="user-detail">
            {selectedUser ? (
              <>
                <div className="user-card">
                  <h2>{selectedUser.name}</h2>
                  <p>{selectedUser.email}</p>
                  <p>{selectedUser.company.name}</p>
                  <p>
                    {selectedUser.address.street}, {selectedUser.address.city}
                  </p>
                </div>

                <PostsFeed userId={selectedUser.id} refreshKey={0} />
                <NewPostForm userId={selectedUser.id} onPostCreated={() => { }} />
              </>
            ) : (
              <p className="status-message">
                Select a user from the list to see their profile.
              </p>
            )}
          </main>
        </div>
      )}
    </div>
  );
}

export default App;