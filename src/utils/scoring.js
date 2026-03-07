export function calculateHouse(answers) {
  const scores = { gryffindor: 0, slytherin: 0, ravenclaw: 0, hufflepuff: 0 };

  for (const answer of answers) {
    for (const [house, points] of Object.entries(answer.scores)) {
      scores[house] += points;
    }
  }

  // Add ±15% random factor to each score to break ties and add unpredictability
  const randomized = {};
  for (const [house, score] of Object.entries(scores)) {
    const factor = 0.85 + Math.random() * 0.30; // 0.85 to 1.15
    randomized[house] = score * factor;
  }

  const sorted = Object.entries(randomized).sort((a, b) => b[1] - a[1]);
  return sorted[0][0];
}
