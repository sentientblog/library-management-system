import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <article style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
      <h3 style={{ margin: '0 0 4px' }}>
        <Link to={`/books/${book.id}`}>{book.title}</Link>
      </h3>
      <p style={{ margin: 0 }}>by {book.author}</p>
      {book.genre && <small>{book.genre.name}</small>}
    </article>
  );
}
