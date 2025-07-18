import type { StepType } from "@reactour/tour";

export const onboardingSteps: StepType[] = [
  {
    selector: 'body',
    content: () => (
      <div>
        <h2 className="text-xl font-bold mb-2">👋 Добро пожаловать в AniMood!</h2>
        <p>Это твой личный дневник эмоций после просмотра аниме. Здесь всё — про чувства, а не просто оценки.</p>
      </div>
    ),
  },
  {
    selector: '.anime-select',
    content: () => (
      <div>
        <h2 className="text-lg font-semibold mb-2">🎬 Выбор аниме</h2>
        <p>Добавь аниме, которое ты сейчас смотришь, или выбери из уже добавленных. С этого всё начинается.</p>
      </div>
    ),
  },
  {
    selector: '.recommendation-box',
    content: () => (
      <div>
        <h2 className="text-lg font-semibold mb-2">✨ Рекомендации</h2>
        <p>На основе твоих эмоций мы подберём аниме, которое тебе подойдёт не по жанру, а по душе.</p>
      </div>
    ),
  },
  {
    selector: '.top-emotions-box',
    content: () => (
      <div>
        <h2 className="text-lg font-semibold mb-2">📊 Твои эмоции</h2>
        <p>Следи за тем, какие эмоции ты чаще испытываешь при просмотре. Это поможет лучше понять себя.</p>
      </div>
    ),
  },
  {
    selector: '.recent-logs-box',
    content: () => (
      <div>
        <h2 className="text-lg font-semibold mb-2">📝 Последние записи</h2>
        <p>Здесь отображаются последние эмоции, которые ты зафиксировал. Можно пересмотреть или проанализировать.</p>
      </div>
    ),
  },
];
