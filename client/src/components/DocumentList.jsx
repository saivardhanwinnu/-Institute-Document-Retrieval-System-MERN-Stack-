export default function DocumentList({ documents, onDownload, onDelete, isAdmin }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Title</th>
          <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Visibility</th>
          <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Uploaded</th>
          <th style={{ borderBottom: '1px solid #ddd', padding: 8 }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {documents.map((doc) => (
          <tr key={doc._id}>
            <td style={{ padding: 8 }}>{doc.title}</td>
            <td style={{ padding: 8 }}>{doc.visibility}</td>
            <td style={{ padding: 8 }}>{new Date(doc.createdAt).toLocaleString()}</td>
            <td style={{ padding: 8, textAlign: 'right' }}>
              <button onClick={() => onDownload(doc)} style={{ marginRight: 8 }}>Download</button>
              {isAdmin ? (
                <button onClick={() => onDelete(doc)} style={{ color: 'white', background: 'crimson' }}>Delete</button>
              ) : null}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}


