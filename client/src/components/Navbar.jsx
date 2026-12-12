
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function Navbar() {
  const { readingList } = useReadingList();

  return (
    <nav>
      <Link to="/">Library</Link>

      <div>
        <Link to="/">Browse Books</Link>
        <Link to="/space-booking">Book a Space</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <span>Reading List: {readingList.length}</span>
      </div>
    </nav>
  );
}
