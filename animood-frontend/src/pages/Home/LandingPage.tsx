import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white flex flex-col">
      <header className="py-6 px-8 flex justify-between items-center">
        <h1 className="text-2xl font-bold">AniMood</h1>
        <div>
          <Link to="/login">
            <Button className="mr-4">Войти</Button>
          </Link>
          <Link to="/register">
            <Button>Регистрация</Button>
          </Link>
        </div>
      </header>

      <main className="flex-grow flex flex-col justify-center items-center text-center px-4">
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
          Веди свой аниме-дневник эмоций
        </h2>
        <p className="text-lg sm:text-xl text-gray-300 max-w-xl mb-8">
          Записывай свои чувства после просмотра серий, анализируй их и получай уникальные рекомендации от AI.
        </p>
        <Link to="/register">
          <Button size="lg" className="text-lg">Начать свой путь</Button>
        </Link>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl">
          <div className="bg-white/10 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-2">📓 Личный дневник</h3>
            <p className="text-gray-300">Веди свои эмоции по каждому эпизоду и храни воспоминания.</p>
          </div>
          <div className="bg-white/10 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-2">🤖 AI-комментарии</h3>
            <p className="text-gray-300">Анализируй свои записи с помощью искусственного интеллекта.</p>
          </div>
          <div className="bg-white/10 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-2">🔍 Рекомендации по настроению</h3>
            <p className="text-gray-300">Открывай новые аниме, которые точно подойдут твоему состоянию.</p>
          </div>
        </div>
      </main>

      <footer className="py-6 text-center text-gray-500 text-sm">
        AniMood © {new Date().getFullYear()} | Все права защищены
      </footer>
    </div>
  );
}
