export type RiskLevel = 'High risk' | 'Be cautious' | 'Low signals';

export type MessageAnalysis = {
  risk: RiskLevel;
  score: number;
  reasons: string[];
  advice: string;
};

const indicators = [
  { pattern: /\b(urgent|immediately|act now|final notice)\b/i, label: 'Uses urgent or pressuring language' },
  { pattern: /\b(password|passcode|otp|verification code)\b/i, label: 'Requests a password or verification code' },
  { pattern: /\b(click|tap|open)\b.{0,30}\b(link|here|below|account)\b/i, label: 'Pushes you to open a link' },
  { pattern: /\b(prize|winner|giveaway|claim your reward)\b/i, label: 'Promises a prize or unexpected reward' },
  { pattern: /\b(bank|account|payment|refund)\b/i, label: 'Mentions a financial account or payment' },
  { pattern: /\b(delivery|parcel|package)\b/i, label: 'Uses a delivery or parcel notice' },
];

export function analyzeMessage(message: string): MessageAnalysis {
  const reasons = indicators
    .filter(({ pattern }) => pattern.test(message))
    .map(({ label }) => label);

  if (reasons.length >= 2) {
    return {
      risk: 'High risk',
      score: 88,
      reasons,
      advice: 'Do not tap links or share information. Verify the claim using the organisation’s official app or contact details.',
    };
  }

  if (reasons.length === 1) {
    return {
      risk: 'Be cautious',
      score: 56,
      reasons,
      advice: 'Pause before responding. Check the sender and confirm the message through an official channel.',
    };
  }

  return {
    risk: 'Low signals',
    score: 14,
    reasons: ['No common scam phrases were detected'],
    advice: 'This demo did not find common warning signs. Still check the sender carefully before sharing information or opening links.',
  };
}
