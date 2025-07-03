import { useQuery } from '@tanstack/react-query';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from 'recharts';
import { ProfileService } from '@/api';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const COLORS = [
  '#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF',
  '#A66DD4', '#FFA69E', '#00C49F', '#FFB347', '#1E90FF',
];

export default function AnalyticsPage() {
  const { t } = useTranslation();
  const { data, isLoading, error } = useQuery({
    queryKey: ['emotionsStats'],
    queryFn: () => ProfileService.getEmotionsStats(),
  });

  if (isLoading) return <p className="p-4">{t('analytics.loading')}</p>;
  if (error || !data) return <p className="p-4 text-red-500">{t('analytics.error')}</p>;

  const sortedData = [...data.data].sort((a, b) => b.count - a.count);
  const topThree = sortedData.slice(0, 3);
  const rareEmotions = sortedData.filter((e) => e.percentage < 5);
  const diversity = sortedData.length;

  return (
    <div>
      <PageHeader
        title={t('analytics.title')}
        description={t('analytics.description')}
      />

      {/* Mood Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
      >
        <Card className="mt-6 backdrop-blur-md bg-white/5 text-white border border-white/10">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">🎨 {t('analytics.mood_distribution')}</h2>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.data}
                    dataKey="percentage"
                    nameKey="mood"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ mood, percentage }) => `${t(`logs.moods.${mood}`, mood)}: ${percentage}%`}
                    isAnimationActive
                  >
                    {data.data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number, name: string) => [`${value}%`, t(`logs.moods.${name}`, name)]} />
                  <Legend
                    layout="horizontal"
                    verticalAlign="bottom"
                    iconType="circle"
                    formatter={(value: string) => t(`logs.moods.${value}`, value)}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Top 3 Emotions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
      >
        <Card className="mt-6 backdrop-blur-md bg-white/5 text-white border border-white/10">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">🏆 {t('analytics.top_3')}</h2>
            <ul className="list-disc pl-5 space-y-1 text-neutral-300">
              {topThree.map((emotion) => (
                <li key={emotion.mood}>
                  <strong className="capitalize text-white">{t(`logs.moods.${emotion.mood}`, emotion.mood)}</strong>: {emotion.count} {t('analytics.logs')} ({emotion.percentage}%)
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </motion.div>

      {/* Rare Emotions */}
      {rareEmotions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.5 }}
        >
          <Card className="mt-6 backdrop-blur-md bg-white/5 text-white border border-white/10">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4">🌙 {t('analytics.rare_emotions')}</h2>
              <div className="flex flex-wrap gap-3">
                {rareEmotions.map((e) => (
                  <span key={e.mood} className="bg-white/10 px-3 py-1 rounded-full text-sm">
                    {t(`logs.moods.${e.mood}`, e.mood)} ({e.percentage}%)
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Emotional Diversity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.7 }}
      >
        <Card className="mt-6 backdrop-blur-md bg-white/5 text-white border border-white/10">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">🌈 {t('analytics.diversity')}</h2>
            <p className="text-neutral-300">
              {t('analytics.diversity_text', { count: diversity })}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.9 }}
      >
        <Card className="mt-6 backdrop-blur-md bg-white/5 text-white border border-white/10">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">📊 {t('analytics.log_count')}</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.data}>
                <XAxis
                  dataKey="mood"
                  stroke="#ccc"
                  tickFormatter={(value) => t(`logs.moods.${value}`, value)}
                />
                <YAxis stroke="#ccc" />
                <Tooltip formatter={(value: number, name: string) => [value, t(`logs.moods.${name}`, name)]} />
                <Bar dataKey="count">
                  {data.data.map((_, index) => (
                    <Cell key={`bar-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
