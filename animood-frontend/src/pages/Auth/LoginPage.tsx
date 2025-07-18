import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/auth';
import { AuthenticationService } from '../../api';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import GuestLayout from '@/components/GuestLayout';

export default function LoginPage() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const [loading, setLoading] = useState(false);
  const setToken = useAuthStore((state) => state.setToken);
  const navigate = useNavigate();

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!email) newErrors.email = t('login.error_email_required');
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = t('login.error_email_invalid');
    if (!password) newErrors.password = t('login.error_password_required');
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await AuthenticationService.loginUser({ email, password });
      setToken(res.token);
      // toast.success(t('login.toast_success'));
      navigate('/anime');
    } catch (err: any) {
      const message = err?.response?.data?.message || t('login.error_invalid_credentials');
      setErrors({ general: message });
      toast.error(t('login.toast_failed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <GuestLayout>
      <motion.form
        onSubmit={handleLogin}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl shadow-xl p-8 w-full max-w-md text-white"
      >
        <h1 className="text-3xl font-extrabold mb-6 text-center">{t('login.title')}</h1>

        <div className="flex flex-col space-y-4">
          <div>
            <input
              type="email"
              autoComplete='email'
              disabled={loading}
              placeholder={t('login.email_placeholder')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full bg-white/10 border ${
                errors.email ? 'border-red-500' : 'border-white/20'
              } rounded px-4 py-3 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-white disabled:opacity-50`}
            />
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <input
              type="password"
              disabled={loading}
              placeholder={t('login.password_placeholder')}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full bg-white/10 border ${
                errors.password ? 'border-red-500' : 'border-white/20'
              } rounded px-4 py-3 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-white disabled:opacity-50`}
            />
            {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
          </div>

          {errors.general && (
            <div className="bg-red-500/10 border border-red-500 text-red-400 text-sm p-3 rounded text-center">
              {errors.general}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-white hover:bg-gray-200 transition-colors font-semibold py-3 rounded shadow-md flex justify-center items-center gap-2 disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                {t('login.loading')}
              </>
            ) : (
              t('login.login')
            )}
          </button>
        </div>

        <div className="mt-6 text-center text-sm text-gray-400">
          {t('login.no_account')}{' '}
          <Link
            to="/register"
            className="text-white underline hover:text-gray-300 font-medium transition-colors"
          >
            {t('login.register')}
          </Link>
        </div>
      </motion.form>
    </GuestLayout>
  );
}
