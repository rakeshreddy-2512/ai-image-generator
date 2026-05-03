import { useEffect, useState } from 'react';
import api from '../services/api';

const HomePage = () => {
  const [prompt, setPrompt] = useState('A cinematic mountain landscape at sunrise, hyper realistic.');
  const [size, setSize] = useState('1024x1024');
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadGallery = async () => {
    const { data } = await api.get('/images/gallery');
    setGallery(data);
  };

  useEffect(() => {
    loadGallery().catch(() => setError('Please log in to access your gallery.'));
  }, []);

  const generateImage = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/images/generate', { prompt, size });
      await loadGallery();
    } catch (err) {
      setError(err.response?.data?.message || 'Image generation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 text-slate-100">
      <section className="mb-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h1 className="mb-2 text-3xl font-bold">AI Image Generator Platform</h1>
        <p className="mb-6 text-slate-400">Generate professional visuals using prompt-driven AI and manage creations in your private gallery.</p>
        <form onSubmit={generateImage} className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
          <input value={prompt} onChange={(e) => setPrompt(e.target.value)} className="rounded bg-slate-800 p-3" placeholder="Describe your image..." />
          <select value={size} onChange={(e) => setSize(e.target.value)} className="rounded bg-slate-800 px-3">
            <option>1024x1024</option><option>1024x1536</option><option>1536x1024</option>
          </select>
          <button disabled={loading} className="rounded bg-indigo-600 px-4 py-3 font-semibold disabled:opacity-50">{loading ? 'Generating...' : 'Generate'}</button>
        </form>
        {error && <p className="mt-3 text-sm text-rose-400">{error}</p>}
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Your Gallery</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-lg border border-slate-800 bg-slate-900">
              <img src={item.url} alt={item.prompt} className="h-64 w-full object-cover" />
              <div className="p-3">
                <p className="line-clamp-2 text-sm">{item.prompt}</p>
                <p className="mt-2 text-xs text-slate-400">{new Date(item.createdAt).toLocaleString()}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
