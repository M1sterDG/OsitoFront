import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { Button } from '../components/common/Button';

export function NotFound() {
  return (
    <div className="min-h-screen bg-sky-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-center"
      >
        <p className="text-8xl font-extrabold text-sky-200 mb-4">404</p>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Página no encontrada</h1>
        <p className="text-slate-500 mb-8 max-w-xs mx-auto">
          La página que buscas no existe o fue movida.
        </p>
        <Link to="/">
          <Button icon={<Home className="w-4 h-4" />}>Ir al inicio</Button>
        </Link>
      </motion.div>
    </div>
  );
}
