import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AuthPage = ({ mode = 'login' }) => {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const isLogin = mode === 'login';

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) await login(form.email, form.password);
      else await register(form.name, form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <div className="mx-auto mt-12 max-w-md rounded-xl border border-slate-800 bg-slate-900 p-6 text-slate-100">
      <h1 className="mb-4 text-2xl font-semibold">{isLogin ? 'Welcome back' : 'Create account'}</h1>
      <form className="space-y-4" onSubmit={submit}>
        {!isLogin && <input className="w-full rounded bg-slate-800 p-3" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />}
        <input className="w-full rounded bg-slate-800 p-3" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="w-full rounded bg-slate-800 p-3" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <p className="text-sm text-rose-400">{error}</p>}
        <button className="w-full rounded bg-indigo-600 py-3 font-medium">{isLogin ? 'Login' : 'Register'}</button>
      </form>
      <p className="mt-4 text-sm text-slate-400">{isLogin ? 'No account?' : 'Already have one?'} <Link className="text-indigo-400" to={isLogin ? '/register' : '/login'}>{isLogin ? 'Register' : 'Login'}</Link></p>
    </div>
  );
};

export default AuthPage;
