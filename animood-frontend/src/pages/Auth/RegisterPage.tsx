import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/auth';
import { AuthenticationService } from '../../api';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function RegisterPage() {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});
  const setToken = useAuthStore((state) => state.setToken);
  const navigate = useNavigate();

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!name.trim()) newErrors.name = t('register.error_name_required');
    if (!email.trim()) newErrors.email = t('register.error_email_required');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = t('register.error_email_invalid');
    if (!password) newErrors.password = t('register.error_password_required');
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await AuthenticationService.registerUser({ name, email, password });
      setToken(res.token);
      toast.success(t('register.toast_success'));
      navigate('/anime');
    } catch (err) {
      toast.error(t('register.toast_failed'));
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black px-4">
      <motion.form
        onSubmit={handleRegister}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl shadow-xl p-8 w-full max-w-md text-white"
      >
        <h1 className="text-3xl font-extrabold mb-6 text-center">{t('register.title')}</h1>

        <div className="flex flex-col space-y-4 w-full">
          <div className="w-full">
            <input
              type="text"
              placeholder={t('register.name_placeholder')}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full bg-white/10 border rounded px-4 py-3 placeholder-gray-400 text-white focus:outline-none focus:ring-2 ${
                errors.name ? 'border-red-500 focus:ring-red-500' : 'border-white/20 focus:ring-white'
              }`}
            />
            {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
          </div>

          <div className="w-full">
            <input
              type="email"
              placeholder={t('register.email_placeholder')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full bg-white/10 border rounded px-4 py-3 placeholder-gray-400 text-white focus:outline-none focus:ring-2 ${
                errors.email ? 'border-red-500 focus:ring-red-500' : 'border-white/20 focus:ring-white'
              }`}
            />
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
          </div>

          <div className="w-full">
            <input
              type="password"
              placeholder={t('register.password_placeholder')}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full bg-white/10 border rounded px-4 py-3 placeholder-gray-400 text-white focus:outline-none focus:ring-2 ${
                errors.password ? 'border-red-500 focus:ring-red-500' : 'border-white/20 focus:ring-white'
              }`}
            />
            {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-white hover:bg-gray-200 transition-colors font-semibold py-3 rounded shadow-md"
          >
            {t('register.register')}
          </button>
        </div>

        <div className="mt-6 text-center text-sm text-gray-400">
          {t('register.already_account')}{' '}
          <Link
            to="/login"
            className="text-white hover:text-gray-300 font-medium transition-colors"
          >
            {t('register.login')}
          </Link>
        </div>
      </motion.form>
    </div>
  );
}
