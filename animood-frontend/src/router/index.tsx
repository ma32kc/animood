import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/auth';
import AnimeListPage from '@/pages/Anime/AnimeListPage';
import LoginPage from '@/pages/Auth/LoginPage';
import RegisterPage from '@/pages/Auth/RegisterPage';
import PrivateRoute from './PrivateRoute';
import Layout from '@/components/Layout';
import ProfilePage from '../pages/ProfilePage';
import LogsPage from '../pages/LogsPage';
import RecommendationsPage from '../pages/RecommendationsPage';
import AnalyticsPage from '../pages/AnalyticsPage';
import AnimeDetailPage from '../pages/Anime/AnimeDetailPage';
import LandingPage from '@/pages/Home/LandingPage';
import DashboardPage from '@/pages/Home/DashboardPage';
import CustomizationShopPage from '@/pages/customizations';

const AppRouter = () => {
  const token = useAuthStore((state) => state.token);

  const router = createBrowserRouter([
    { path: '/login', element: <LoginPage /> },
    { path: '/register', element: <RegisterPage /> },

    // Для гостей — LandingPage на корне /
    ...(token
      ? []
      : [
          {
            path: '/',
            element: <LandingPage />,
          },
        ]),

    // Для авторизованных — всё через PrivateRoute + Layout
    {
      path: '/',
      element: <PrivateRoute />,
      children: [
        {
          path: '/',
          element: <Layout />,
          children: [
            { path: '', element: <DashboardPage /> }, // Dashboard на / для авторизованных
            { path: 'anime', element: <AnimeListPage /> },
            { path: 'anime/:id', element: <AnimeDetailPage /> },
            { path: 'profile', element: <ProfilePage /> },
            { path: 'logs', element: <LogsPage /> },
            { path: 'recommendations', element: <RecommendationsPage /> },
            { path: 'analytics', element: <AnalyticsPage /> },
            { path: 'store', element: <CustomizationShopPage /> },
          ],
        },
      ],
    },

    // Если ничего не совпало — редирект на /
    { path: '*', element: <Navigate to="/" /> },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;
