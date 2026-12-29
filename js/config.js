// НАСТРОЙКИ ПО УМОЛЧАНИЮ. Здесь можно менять пороги правил.
window.TRACE = { rules: [], pages: {} };

TRACE.defaultSettings = () => ({
  weights: {},                       // пусто = берутся баллы из самих правил
  off: {},                           // выключенные правила
  thresholds: { medium: 30, high: 60 },
  params: {
    largeMultiplier: 5,
    frequencyCount: 6, frequencyWindowMin: 60,
    rapidCount: 3, rapidGapMin: 5,
    behaviorMultiplier: 4, behaviorMinHistory: 4,
    manySenders: 5, manyWindowHours: 6,
    newRelationshipMinHistory: 3,
    patternMinHistory: 5,
    cycleWindowHours: 72, cycleMaxLength: 5,
  },
});

TRACE.STATUSES = { new: 'New', review: 'In review', closed: 'Closed' };
TRACE.DISCLAIMER = 'Risk scores are rule-based anomaly indicators. They are not proof of fraud and need human review.';
