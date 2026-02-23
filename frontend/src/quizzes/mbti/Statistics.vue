<script setup lang="ts">
import { computed } from 'vue';
import type { StatisticsData } from '../statistics-types';
import { getPerformanceClass } from '../statistics-types';

const props = defineProps<{
  stats: StatisticsData;
}>();

const calculatedMBTIType = computed(() => props.stats.mbtiPersonalityType ?? '');

const mbtiDimensionData = computed(() => {
  if (!props.stats.mbtiScores) return [];
  const scores = props.stats.mbtiScores;

  return [
    {
      dimension: 'E/I',
      score: scores.EI,
      emoji: scores.EI >= 0 ? '🗣️' : '🤫',
      letter: scores.EI >= 0 ? 'E' : 'I',
      tendency: scores.EI > 0 ? 'Extraverted' : scores.EI < 0 ? 'Introverted' : 'Balanced',
      description: scores.EI > 0
        ? 'You gain energy from external interaction and collaboration'
        : scores.EI < 0
          ? 'You recharge through solitude and deep, focused work'
          : 'You balance social interaction with independent work',
    },
    {
      dimension: 'N/S',
      score: scores.NS,
      emoji: scores.NS >= 0 ? '💡' : '👁️',
      letter: scores.NS >= 0 ? 'N' : 'S',
      tendency: scores.NS > 0 ? 'Intuitive' : scores.NS < 0 ? 'Sensing' : 'Balanced',
      description: scores.NS > 0
        ? 'You focus on patterns, possibilities, and big-picture thinking'
        : scores.NS < 0
          ? 'You prefer concrete facts, details, and practical solutions'
          : 'You balance abstract thinking with practical implementation',
    },
    {
      dimension: 'T/F',
      score: scores.TF,
      emoji: scores.TF >= 0 ? '🧠' : '❤️',
      letter: scores.TF >= 0 ? 'T' : 'F',
      tendency: scores.TF > 0 ? 'Thinking' : scores.TF < 0 ? 'Feeling' : 'Balanced',
      description: scores.TF > 0
        ? 'You make decisions based on logic, objectivity, and technical merit'
        : scores.TF < 0
          ? 'You prioritize values, empathy, and team harmony in decisions'
          : 'You balance logical analysis with people considerations',
    },
    {
      dimension: 'J/P',
      score: scores.JP,
      emoji: scores.JP >= 0 ? '📋' : '🎲',
      letter: scores.JP >= 0 ? 'J' : 'P',
      tendency: scores.JP > 0 ? 'Judging' : scores.JP < 0 ? 'Perceiving' : 'Balanced',
      description: scores.JP > 0
        ? 'You prefer structure, planning, and decisive action'
        : scores.JP < 0
          ? 'You thrive with flexibility, spontaneity, and keeping options open'
          : 'You balance planning with adaptability',
    },
  ];
});

const getScalePosition = (score: number): number => {
  const maxRange = 60;
  const clampedScore = Math.max(-maxRange, Math.min(maxRange, score));
  return ((clampedScore + maxRange) / (maxRange * 2)) * 100;
};

const getMBTITypeName = (mbtiType: string): string => {
  const typeNames: { [key: string]: string } = {
    'INTJ': '🏰 The Architect - "I Refactored Everything"',
    'INTP': '🔬 The Logician - "But Have You Considered..."',
    'ENTJ': '⚔️ The Commander - "Let\'s Scale This Now"',
    'ENTP': '🎪 The Debater - "What If We Rewrote It In Rust?"',
    'INFJ': '🔮 The Advocate - "Think of the Users"',
    'INFP': '🎨 The Mediator - "Code Should Be Beautiful"',
    'ENFJ': '🌟 The Protagonist - "Let\'s Ship This Together"',
    'ENFP': '🎉 The Campaigner - "I Have 47 Side Projects"',
    'ISTJ': '📚 The Logistician - "It\'s In The Documentation"',
    'ISFJ': '🛡️ The Defender - "Legacy Code Needs Love Too"',
    'ESTJ': '👔 The Executive - "Production Is Down"',
    'ESFJ': '🤝 The Consul - "How Can I Help The Team?"',
    'ISTP': '🔧 The Virtuoso - "I\'ll Fix It In Prod"',
    'ISFP': '🎭 The Adventurer - "Let\'s Try This New Framework"',
    'ESTP': '🏃 The Entrepreneur - "Move Fast, Break Things"',
    'ESFP': '🎤 The Entertainer - "Demo Time!"',
  };
  return typeNames[mbtiType] || mbtiType;
};

const getMBTIDescription = (mbtiType: string): string => {
  const descriptions: { [key: string]: string } = {
    'INTJ': 'You see systems where others see chaos, and your first instinct is always to optimize. Meetings are your kryptonite, but give you a whiteboard and three hours alone and you\'ll architect the next big thing. Your code reviews are legendary - half the team fears them, the other half takes notes. You\'ve probably already mapped out the next five years of the tech stack in your head.',
    'INTP': 'You can spend six hours debugging a problem that takes two minutes to fix, just because you want to understand WHY it happened. Your desk has at least three half-finished side projects and a stack of computer science papers you\'re "definitely going to read." You question every architectural decision ever made, including your own from last week. Your browser has 47 tabs open with Stack Overflow, GitHub issues, and that one weird blog post from 2009 that actually solved your problem.',
    'ENTJ': 'You don\'t just write code, you launch products and scale companies before breakfast. While others debate the best approach, you\'ve already shipped three iterations and gathered user feedback. Your GitHub contributions graph looks like a mountain range because "rest" isn\'t in your vocabulary. You terrify junior devs and inspire senior ones, often in the same stand-up meeting.',
    'ENTP': 'You have strong opinions about literally everything in tech, and you\'re ready to defend them at 2 AM in a Discord server. Your career path looks like someone threw a dart at a board: you\'ve done frontend, backend, mobile, ML, blockchain, and you\'re eyeing quantum computing next. You can talk your way into or out of anything, and you\'ve definitely convinced your team to try that new framework "just to see what happens." Every PR you submit comes with a manifesto about why this changes everything.',
    'INFJ': 'You write code with empathy, always thinking about the poor soul who will maintain it in three years (probably you). Documentation isn\'t a chore for you - it\'s an act of love for future developers. You can sense when a junior dev is struggling and you\'ll spend your lunch break helping them debug, even if you\'re swamped. Your commit messages tell a story because you believe code should be human-readable first, machine-readable second.',
    'INFP': 'You believe code is art and you won\'t compromise your aesthetic principles for "performance" or "deadlines." Your variable names are poetic, your functions read like prose, and you\'ve cried over particularly elegant algorithms. You have twelve passion projects but finishing them feels like losing a piece of yourself. Your ideal work environment is a cozy coffee shop at 11 PM with lo-fi beats and zero human interaction.',
    'ENFJ': 'You\'re the one who actually remembers everyone\'s birthday and organizes team building events that people genuinely enjoy. Your superpower is making every team member feel valued while shipping features at an impressive rate. You live for pair programming sessions and mentoring, often sacrificing your own coding time to level up others. Your stand-ups are motivational speeches disguised as status updates.',
    'ENFP': 'You started seven companies, three open source projects, and two YouTube channels, all running simultaneously in various states of "almost done." Your energy is infectious but your focus is... let\'s call it "agile." You can sell anyone on any idea, which is why you\'re always the one demoing at conferences. Your calendar is a beautiful mess of coffee chats, hackathons, and "quick calls" that turn into three-hour brainstorming sessions.',
    'ISTJ': 'You write tests before anyone asked, follow style guides religiously, and your code has never failed a lint check. While everyone else is chasing the hot new framework, you\'re over here mastering the fundamentals and reading the actual documentation. Your git history is a masterclass in atomic commits with clear, professional messages. You\'re the reason the legacy system still runs flawlessly after 10 years.',
    'ISFJ': 'You\'re the unsung hero who keeps the legacy codebase running while everyone else builds shiny new features. Your code reviews are thorough, kind, and you always find a gentle way to suggest improvements. You maintain the team wiki, write the onboarding docs, and somehow remember every edge case from 2019. You won\'t let anyone delete that "old" module until you\'re absolutely certain nothing depends on it.',
    'ESTJ': 'Your morning routine includes checking production metrics, sprint velocity, and server uptime before coffee. You run standups like a military operation - efficient, focused, and if someone goes off-topic you bring them back with surgical precision. Your deployment process has a 47-step checklist and you\'ve never skipped a single one. When you say "this will ship by Friday," the heat death of the universe couldn\'t stop you.',
    'ESFJ': 'You remember everyone\'s coffee order, notice when someone seems stressed, and somehow make even the most tedious code reviews feel collaborative. Your Slack messages include emojis and genuine enthusiasm that brightens everyone\'s day. You organize lunch-and-learns, keep the team Spotify playlist updated, and you\'re the reason people actually want to come to the office. You code well, but your real superpower is making sure everyone else can too.',
    'ISTP': 'You\'ll fix production issues at 3 AM with a Monster Energy and vibes, no stress, just pure problem-solving flow. Your debugging process looks random but somehow you always find the issue before anyone else can even reproduce it. You prefer action to planning, which is why your best work happens during incidents, not architectural meetings. Your desk probably has some disassembled hardware "for testing purposes."',
    'ISFP': 'Every project is a chance to try something new, which is why your GitHub is a gallery of diverse experiments. You thrive on exploration and learning by doing, and conventional paths bore you to tears. Your code is creative and sometimes unconventional, but it works and it\'s interesting. You need variety or you\'ll get restless, which is why you\'ve touched every corner of the stack.',
    'ESTP': 'You ship features faster than anyone can write specs for them because planning is for people who aren\'t confident. Your motto is "we can always roll back" and somehow you\'re usually right. You thrive in chaos - incidents, pivots, and tight deadlines make you perform better. Your coworkers are equally amazed and terrified by your ability to just... make things work.',
    'ESFP': 'You make every demo engaging, every presentation memorable, and every retrospective fun somehow. Your enthusiasm is contagious and you can get anyone excited about even the most boring features. You\'re the life of every team event and you probably have more LinkedIn connections than lines of code. Your code is solid but your real contribution is keeping morale high when deadlines loom.',
  };
  return descriptions[mbtiType] || '';
};
</script>

<template>
  <!-- MBTI Type Result -->
  <section v-if="calculatedMBTIType" class="stats-section mbti-result">
    <h3>🎯 Your Developer Personality Type</h3>
    <div class="mbti-type-card">
      <div class="mbti-type-large">{{ calculatedMBTIType }}</div>
      <div class="mbti-type-name" style="white-space: pre-line;">{{ getMBTITypeName(calculatedMBTIType) }}</div>
      <div class="mbti-type-description">
        Based on your responses, you lean towards this combination of traits
      </div>
      <div class="mbti-type-details">
        {{ getMBTIDescription(calculatedMBTIType) }}
      </div>
      <div class="mbti-disclaimer">
        ⚠️ All data is AI Simulated. AI has guessed the personalities and description for you.
      </div>
    </div>
  </section>

  <!-- MBTI Dimension Breakdown -->
  <section v-if="mbtiDimensionData.length > 0" class="stats-section">
    <h3>🧠 Your Personality Dimensions</h3>
    <div class="mbti-dimensions-list">
      <div
        v-for="dimension in mbtiDimensionData"
        :key="dimension.dimension"
        class="mbti-dimension-item"
      >
        <div class="dimension-header">
          <span class="dimension-name">{{ dimension.emoji }} {{ dimension.dimension }}</span>
          <span class="dimension-tendency" :class="`tendency-${dimension.letter.toLowerCase()}`">
            {{ dimension.tendency }} ({{ dimension.score >= 0 ? '+' : '' }}{{ dimension.score }})
          </span>
        </div>
        <div class="dimension-description">{{ dimension.description }}</div>
        <div class="scale-bar">
          <div class="scale-left">{{ dimension.dimension.split('/')[0] }}</div>
          <div class="scale-center">
            <div class="scale-track">
              <div class="scale-marker" :style="{ right: `${getScalePosition(dimension.score)}%` }">
                <div class="marker-dot"></div>
                <div class="marker-label">{{ dimension.letter }}</div>
              </div>
            </div>
          </div>
          <div class="scale-right">{{ dimension.dimension.split('/')[1] }}</div>
        </div>
      </div>
    </div>
  </section>

  <!-- Strongest Areas -->
  <section v-if="stats.strongestTopics.length > 0" class="stats-section">
    <h3>💪 Your Strongest Areas</h3>
    <div class="topic-list">
      <div v-for="topic in stats.strongestTopics" :key="topic.tag" class="topic-item">
        <div class="topic-info">
          <span class="topic-name">{{ topic.tag }}</span>
          <span class="topic-score">{{ topic.correct }}/{{ topic.total }}</span>
        </div>
        <div class="progress-bar small">
          <div class="progress-fill performance-excellent" :style="{ width: `${topic.percentage}%` }"></div>
        </div>
        <span class="topic-percentage">{{ topic.percentage.toFixed(0) }}%</span>
      </div>
    </div>
  </section>

  <!-- Areas to Explore -->
  <section v-if="stats.weakestTopics.length > 0" class="stats-section">
    <h3>📚 Areas to Explore</h3>
    <div class="topic-list">
      <div v-for="topic in stats.weakestTopics" :key="topic.tag" class="topic-item">
        <div class="topic-info">
          <span class="topic-name">{{ topic.tag }}</span>
          <span class="topic-score">{{ topic.correct }}/{{ topic.total }}</span>
        </div>
        <div class="progress-bar small">
          <div
            class="progress-fill"
            :class="getPerformanceClass(topic.percentage)"
            :style="{ width: `${topic.percentage}%` }"
          ></div>
        </div>
        <span class="topic-percentage">{{ topic.percentage.toFixed(0) }}%</span>
      </div>
    </div>
  </section>

  <!-- All Question Categories -->
  <section v-if="stats.tagPerformance.length > 0" class="stats-section">
    <h3>📖 All Question Categories</h3>
    <div class="all-topics">
      <div
        v-for="topic in stats.tagPerformance"
        :key="topic.tag"
        class="topic-chip"
        :class="getPerformanceClass(topic.percentage)"
      >
        <span class="chip-name">{{ topic.tag }}</span>
        <span class="chip-score">{{ topic.correct }}/{{ topic.total }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ── Shared section / topic / progress styles ── */
.stats-section {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 1.25rem;
}

.topic-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.topic-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.topic-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.topic-name {
  font-weight: 500;
  font-size: 0.95rem;
}

.topic-score {
  font-size: 0.85rem;
  color: #a0aec0;
}

.topic-percentage {
  font-size: 0.8rem;
  color: #a0aec0;
  text-align: right;
}

.progress-bar {
  height: 10px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 5px;
  overflow: hidden;
}

.progress-bar.small {
  height: 6px;
}

.progress-fill {
  height: 100%;
  border-radius: 5px;
  transition: width 0.4s ease;
}

.performance-excellent { background: #68d391; }
.performance-good      { background: #63b3ed; }
.performance-average   { background: #f6ad55; }
.performance-poor      { background: #fc8181; }

.all-topics {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.topic-chip {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.8rem;
  font-weight: 500;
}

.topic-chip.performance-excellent { background: rgba(104, 211, 145, 0.2); color: #68d391; }
.topic-chip.performance-good      { background: rgba(99, 179, 237, 0.2);  color: #63b3ed; }
.topic-chip.performance-average   { background: rgba(246, 173, 85, 0.2);  color: #f6ad55; }
.topic-chip.performance-poor      { background: rgba(252, 129, 129, 0.2); color: #fc8181; }

.chip-score {
  opacity: 0.75;
}

/* ── MBTI-specific styles ── */
.mbti-result {
  text-align: center;
}

.mbti-type-card {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.mbti-type-large {
  font-size: 3rem;
  font-weight: 800;
  color: #61dafb;
  letter-spacing: 0.2rem;
}

.mbti-type-name {
  font-size: 1.2rem;
  font-weight: 600;
  color: #e2e8f0;
}

.mbti-type-description {
  font-size: 0.9rem;
  color: #a0aec0;
}

.mbti-type-details {
  font-size: 0.85rem;
  color: #cbd5e0;
  line-height: 1.6;
  text-align: left;
}

.mbti-disclaimer {
  font-size: 0.75rem;
  color: #718096;
  margin-top: 0.5rem;
}

.mbti-dimensions-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.mbti-dimension-item {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 1rem;
}

.dimension-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.dimension-name {
  font-weight: 600;
  font-size: 1rem;
}

.dimension-tendency {
  font-size: 0.9rem;
  color: #a0aec0;
}

.dimension-description {
  font-size: 0.85rem;
  color: #a0aec0;
  margin-bottom: 0.75rem;
  line-height: 1.5;
}

.scale-bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.scale-left,
.scale-right {
  font-weight: 700;
  font-size: 0.9rem;
  color: #cbd5e0;
  width: 1.5rem;
  text-align: center;
  flex-shrink: 0;
}

.scale-center {
  flex: 1;
}

.scale-track {
  position: relative;
  height: 8px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 4px;
}

.scale-track::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 2px;
  height: 16px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 1px;
}

.scale-marker {
  position: absolute;
  top: 50%;
  transform: translate(50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.marker-dot {
  width: 16px;
  height: 16px;
  background: #61dafb;
  border-radius: 50%;
  border: 2px solid white;
  box-shadow: 0 0 6px rgba(97, 218, 251, 0.6);
}

.marker-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: #61dafb;
  margin-top: 4px;
}
</style>
