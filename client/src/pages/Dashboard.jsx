import { useEffect, useMemo, useState } from 'react';
import { api, getUser } from '../api.js';
import DocumentList from '../components/DocumentList.jsx';
import UploadForm from '../components/UploadForm.jsx';
import { io } from 'socket.io-client';

export default function Dashboard() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = getUser();
  const isAdmin = user?.role === 'admin';

  async function load() {
    setLoading(true);
    const { data } = await api.get('/documents');
    setDocuments(data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  const socket = useMemo(() => io(import.meta.env.VITE_API_BASE?.replace('/api','') || 'http://localhost:4000', { transports: ['websocket'] }), []);
  useEffect(() => {
    socket.on('connect', () => {});
    socket.on('documents:changed', () => load());
    return () => socket.disconnect();
  }, [socket]);

  async function onDownload(doc) {
    const token = localStorage.getItem('token');
    const base = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';
    const url = `${base}/documents/${doc._id}/download`;
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    const blob = await res.blob();
    const a = document.createElement('a');
    a.href = window.URL.createObjectURL(blob);
    a.download = doc.title;
    a.click();
  }

  async function onDelete(doc) {
    if (!confirm('Delete this document?')) return;
    await api.delete(`/documents/${doc._id}`);
    await load();
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3>Documents</h3>
      </div>
      {isAdmin ? <UploadForm onUploaded={load} /> : null}
      {loading ? <div>Loading...</div> : (
        <DocumentList documents={documents} onDownload={onDownload} onDelete={onDelete} isAdmin={isAdmin} />
      )}
    </div>
  );
}


