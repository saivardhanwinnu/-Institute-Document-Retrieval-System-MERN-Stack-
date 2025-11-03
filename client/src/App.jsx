import { Outlet, useNavigate } from 'react-router-dom';

export default function App() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;
  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 16 }}>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h2>Institute Document Retrieval</h2>
        <div>
          {token ? (
            <>
              <span style={{ marginRight: 12 }}>
                {user ? `${user.name} (${user.role})` : ''}
              </span>
              <button onClick={() => { localStorage.clear(); navigate('/login'); }}>Logout</button>
            </>
          ) : null}
        </div>
      </header>
      <Outlet />
    </div>
  );
}


