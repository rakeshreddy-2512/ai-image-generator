import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 text-slate-100">
        <Link className="text-xl font-bold" to="/">PixelPrompt AI</Link>
        <div className="flex items-center gap-4 text-sm">
          {user ? (
            <>
              <span className="hidden sm:inline">{user.name}</span>
              <button onClick={logout} className="rounded bg-rose-500 px-3 py-2 font-medium">Logout</button>
            </>
          ) : (
            <>
              <Link className="rounded bg-slate-700 px-3 py-2" to="/login">Login</Link>
              <Link className="rounded bg-indigo-600 px-3 py-2" to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
