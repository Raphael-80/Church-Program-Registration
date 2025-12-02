// src/components/Navbar.jsx
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-blue-800 text-white flex justify-between items-center p-4">
      <h1 className="text-2xl font-bold">Hour of Worship</h1>
      <ul className="flex gap-6">
        <li><Link to="/" className="hover:text-gray-300">Home</Link></li>
        <li><Link to="/register" className="hover:text-gray-300">Register</Link></li>
      </ul>
    </nav>
  );
}
