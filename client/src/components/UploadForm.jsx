import { useState } from 'react';
import { api } from '../api.js';

export default function UploadForm({ onUploaded }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [visibility, setVisibility] = useState('students');
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const data = new FormData();
      data.append('title', title);
      data.append('description', description);
      data.append('visibility', visibility);
      data.append('file', file);
      await api.post('/documents', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      setTitle(''); setDescription(''); setVisibility('students'); setFile(null);
      onUploaded?.();
    } catch (err) {
      setError(err?.response?.data?.message || 'Upload failed');
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ marginTop: 16, marginBottom: 24 }}>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <select value={visibility} onChange={(e) => setVisibility(e.target.value)}>
          <option value="public">public</option>
          <option value="students">students</option>
          <option value="private">private</option>
        </select>
        <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} required />
        <button type="submit">Upload</button>
      </div>
      {error ? <div style={{ color: 'red', marginTop: 8 }}>{error}</div> : null}
    </form>
  );
}


