const positiveWords = [
  "amazing",
  "great",
  "awesome",
  "fantastic",
  "excellent",
  "love",
  "brilliant",
  "masterpiece"
];

const negativeWords = [
  "bad",
  "boring",
  "worst",
  "poor",
  "disappointing",
  "slow",
  "waste"
];

const analyzeSentiment = (reviews) => {
  let positiveCount = 0;
  let negativeCount = 0;

  reviews.forEach((review) => {
    const lower = review.toLowerCase();

    positiveWords.forEach((word) => {
      if (lower.includes(word)) positiveCount++;
    });

    negativeWords.forEach((word) => {
      if (lower.includes(word)) negativeCount++;
    });
  });

  let overall = "Mixed";

  if (positiveCount > negativeCount) overall = "Positive";
  if (negativeCount > positiveCount) overall = "Negative";

  return {
    positiveCount,
    negativeCount,
    overall
  };
};

module.exports = { analyzeSentiment };