
export const translations = {
  en: {
    nav: { home: "Home", forecast: "Forecast", routes: "Routes", calendar: "Calendar", profile: "Profile" },
    onboarding: { title: "BreatheEasy", subtitle: "Your clean air companion", start: "Get Started", city: "Where do you live?", next: "Next", sensitivity: "Sensitivity", finish: "Start Breathing Easier" },
    dashboard: { welcome: "Hi", currentAQI: "Current Air Quality", riskAssessment: "AI Risk Assessment", upgrade: "Upgrade to Pro", unlock: "Unlock AI Insights" },
    forecast: { title: "Forecast", trend: "AQI Trend", bestTime: "Best Outdoor Time" },
    routes: { title: "Clean Routes", search: "Find Routes", start: "Starting Point", end: "Destination" },
    calendar: { title: "Calendar", log: "Log Symptom", insights: "Health Insights", recent: "Recent Logs" },
    profile: { title: "Settings", plan: "Current Plan", language: "Language", alert: "Alert Settings" }
  },
  kk: {
    nav: { home: "Басты", forecast: "Болжам", routes: "Маршруттар", calendar: "Күнтізбе", profile: "Профиль" },
    onboarding: { title: "BreatheEasy", subtitle: "Таза ауа серігіңіз", start: "Бастау", city: "Қайда тұрасыз?", next: "Келесі", sensitivity: "Сезімталдық", finish: "Жеңіл тыныс алуды бастаңыз" },
    dashboard: { welcome: "Сәлем", currentAQI: "Ағымдағы ауа сапасы", riskAssessment: "AI тәуекелдерді бағалау", upgrade: "Pro-ға өту", unlock: "AI түсініктемелерін ашу" },
    forecast: { title: "Болжам", trend: "AQI тренді", bestTime: "Сыртқа шығудың ең қолайлы уақыты" },
    routes: { title: "Таза маршруттар", search: "Маршруттарды табу", start: "Бастапқы нүкте", end: "Межелі жер" },
    calendar: { title: "Күнтізбе", log: "Симптомды тіркеу", insights: "Денсаулық түсініктемелері", recent: "Соңғы жазбалар" },
    profile: { title: "Баптаулар", plan: "Ағымдағы жоспар", language: "Тіл", alert: "Хабарландыру баптаулары" }
  },
  ru: {
    nav: { home: "Главная", forecast: "Прогноз", routes: "Маршруты", calendar: "Календарь", profile: "Профиль" },
    onboarding: { title: "BreatheEasy", subtitle: "Ваш спутник чистого воздуха", start: "Начать", city: "Где вы живете?", next: "Далее", sensitivity: "Чувствительность", finish: "Начните дышать легче" },
    dashboard: { welcome: "Привет", currentAQI: "Текущее качество воздуха", riskAssessment: "AI Оценка рисков", upgrade: "Перейти на Pro", unlock: "Открыть AI аналитику" },
    forecast: { title: "Прогноз", trend: "Тренд AQI", bestTime: "Лучшее время для прогулки" },
    routes: { title: "Чистые маршруты", search: "Найти маршруты", start: "Точка отправления", end: "Пункт назначения" },
    calendar: { title: "Календарь", log: "Лог симптомов", insights: "Аналитика здоровья", recent: "Последние записи" },
    profile: { title: "Настройки", plan: "Текущий план", language: "Язык", alert: "Настройки уведомлений" }
  }
};

export type TranslationKey = typeof translations.en;
