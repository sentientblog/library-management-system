import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(`${API_URL}/books/${id}`, { signal: controller.signal })
      .then((res) => {
        if (res.status === 404) throw new Error('Book not found');
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data) => {
        setBook(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  return (
    <main style={{ maxWidth: 640, margin: '0 auto', padding: 16 }}>
      <Link to="/">← Back to books</Link>
      {loading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}
      {book && (
        <>
          <h1>{book.title}</h1>
          <p>by {book.author}</p>
          <ul>
            <li>ISBN: {book.isbn}</li>
            <li>Genre: {book.genre?.name ?? 'Unknown'}</li>
            <li>Copies: {book.totalCopies}</li>
          </ul>
        </>
      )}
    </main>
  );
}
