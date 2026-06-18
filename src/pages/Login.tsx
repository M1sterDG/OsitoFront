import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { Logo } from '../components/layout/Logo';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, loginDemo, isLoading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const ok = await login(email, password);
    if (ok) {
      showToast('success', '¡Bienvenido de vuelta!');
      navigate('/dashboard');
    } else {
      setError('Email o contraseña incorrectos.');
    }
  }

  function handleDemo() {
    loginDemo();
    showToast('success', 'Sesión demo iniciada');
    navigate('/dashboard');
  }

  return (
    <div className="min-h-screen bg-sky-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-sm"
      >
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
          <div className="text-center mb-7">
            <div className="flex justify-center mb-4"><Logo size="lg" /></div>
            <h1 className="text-xl font-bold text-slate-900">Iniciar sesión</h1>
            <p className="text-sm text-slate-500 mt-1">Accede a tu panel de monitoreo</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail className="w-4 h-4" />}
              required
              autoComplete="email"
            />
            <Input
              label="Contraseña"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock className="w-4 h-4" />}
              required
              autoComplete="current-password"
              error={error}
            />
            <Button type="submit" className="w-full mt-2" loading={isLoading}>
              Iniciar sesión
            </Button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={handleDemo}
              className="text-xs text-sky-500 hover:underline font-medium"
            >
              Acceso rápido demo (carlos@demo.com / demo1234)
            </button>
          </div>

          <p className="text-center text-sm text-slate-500 mt-6">
            ¿No tienes cuenta?{' '}
            <Link to="/register" className="text-sky-500 hover:underline font-medium">
              Regístrate
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
