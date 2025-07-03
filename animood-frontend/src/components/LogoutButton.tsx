import { useAuthStore } from '@/store/auth';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

type LogoutButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function LogoutButton({ className = '', ...props }: LogoutButtonProps) {
  const setToken = useAuthStore((state) => state.setToken);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleLogout = () => {
    setToken(null);
    toast.success(t('common.logged_out'));
    navigate('/login');
  };

  return (
    <motion.button
      onClick={handleLogout}
      whileTap={{ scale: 0.95 }}
      className={`bg-white hover:bg-gray-200 transition-colors  font-semibold px-4 py-2 rounded ${className}`}
      {...props}
    >
      {t('common.logout')}
    </motion.button>
  );
}
