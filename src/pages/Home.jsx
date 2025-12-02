// src/pages/Home.jsx
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to Hour of Worship</h1>
      <Link to="/register">
        <button className="bg-blue-700 text-white px-6 py-3 rounded hover:bg-blue-600 transition">
          Register Now
        </button>
      </Link>
    </div>
  );
}
