<script setup lang="ts">
import {ref, watch, computed} from 'vue';

interface TagPerformance {
  tag: string;
  correct: number;
  total: number;
  percentage: number;
}

interface DifficultyStats {
  correct: number;
  total: number;
  percentage: number;
}

interface CategoryPerformance {
  category: string;
  correct: number;
  total: number;
  percentage: number;
}

interface MBTIScores {
  EI: number;  // Extraversion (+) vs Introversion (-)
  NS: number;  // Intuition (+) vs Sensing (-)
  TF: number;  // Thinking (+) vs Feeling (-)
  JP: number;  // Judging (+) vs Perceiving (-)
}

interface StatisticsData {
  totalAttempts: number;
  correctAnswers: number;
  incorrectAnswers: number;
  accuracyRate: number;
  totalMmrGained: number;
  tagPerformance: TagPerformance[];
  strongestTopics: TagPerformance[];
  weakestTopics: TagPerformance[];
  difficultyBreakdown: {
    easy?: DifficultyStats;
    medium?: DifficultyStats;
    hard?: DifficultyStats;
    extreme?: DifficultyStats;
  };
  categoryBreakdown?: CategoryPerformance[];
  questionerType?: 'developer' | 'mbti';
  mbtiPersonalityType?: string;
  mbtiScores?: MBTIScores;
}

const props = defineProps<{
  show: boolean;
  sessionId: string;
  hostAddress: string;
  questionerType: 'developer' | 'mbti';
}>();

const emit = defineEmits<{
  close: [];
}>();

const stats = ref<StatisticsData | null>(null);
const loading = ref(true);

const isDevQuiz = computed(() => props.questionerType === 'developer');
const isMBTIQuiz = computed(() => props.questionerType === 'mbti');

// Use MBTI type from the API response
const calculatedMBTIType = computed(() => {
  if (!stats.value?.mbtiPersonalityType) return '';
  return stats.value.mbtiPersonalityType;
});

// Calculate MBTI dimension data from scale scores
const mbtiDimensionData = computed(() => {
  if (!stats.value?.mbtiScores) return [];

  const scores = stats.value.mbtiScores;

  // Each dimension can range theoretically from -infinity to +infinity based on number of questions
  // But we'll normalize to a percentage for visualization
  // For display, we'll show which side of the spectrum they lean towards

  return [
    {
      dimension: 'E/I',
      score: scores.EI,
      label: scores.EI >= 0 ? 'Extraversion' : 'Introversion',
      emoji: scores.EI >= 0 ? '🗣️' : '🤫',
      letter: scores.EI >= 0 ? 'E' : 'I',
      percentage: Math.abs(scores.EI),
      tendency: scores.EI > 0 ? 'Extraverted' : scores.EI < 0 ? 'Introverted' : 'Balanced',
      description: scores.EI > 0
        ? 'You gain energy from external interaction and collaboration'
        : scores.EI < 0
          ? 'You recharge through solitude and deep, focused work'
          : 'You balance social interaction with independent work'
    },
    {
      dimension: 'N/S',
      score: scores.NS,
      label: scores.NS >= 0 ? 'Intuition' : 'Sensing',
      emoji: scores.NS >= 0 ? '💡' : '👁️',
      letter: scores.NS >= 0 ? 'N' : 'S',
      percentage: Math.abs(scores.NS),
      tendency: scores.NS > 0 ? 'Intuitive' : scores.NS < 0 ? 'Sensing' : 'Balanced',
      description: scores.NS > 0
        ? 'You focus on patterns, possibilities, and big-picture thinking'
        : scores.NS < 0
          ? 'You prefer concrete facts, details, and practical solutions'
          : 'You balance abstract thinking with practical implementation'
    },
    {
      dimension: 'T/F',
      score: scores.TF,
      label: scores.TF >= 0 ? 'Thinking' : 'Feeling',
      emoji: scores.TF >= 0 ? '🧠' : '❤️',
      letter: scores.TF >= 0 ? 'T' : 'F',
      percentage: Math.abs(scores.TF),
      tendency: scores.TF > 0 ? 'Thinking' : scores.TF < 0 ? 'Feeling' : 'Balanced',
      description: scores.TF > 0
        ? 'You make decisions based on logic, objectivity, and technical merit'
        : scores.TF < 0
          ? 'You prioritize values, empathy, and team harmony in decisions'
          : 'You balance logical analysis with people considerations'
    },
    {
      dimension: 'J/P',
      score: scores.JP,
      label: scores.JP >= 0 ? 'Judging' : 'Perceiving',
      emoji: scores.JP >= 0 ? '📋' : '🎲',
      letter: scores.JP >= 0 ? 'J' : 'P',
      percentage: Math.abs(scores.JP),
      tendency: scores.JP > 0 ? 'Judging' : scores.JP < 0 ? 'Perceiving' : 'Balanced',
      description: scores.JP > 0
        ? 'You prefer structure, planning, and decisive action'
        : scores.JP < 0
          ? 'You thrive with flexibility, spontaneity, and keeping options open'
          : 'You balance planning with adaptability'
    }
  ];
});

const fetchStatistics = async () => {
  try {
    loading.value = true;
    stats.value = await fetch(`${props.hostAddress}/api/statistics?session_id=${props.sessionId}`)
        .then(x => x.json());
  } catch (error) {
    console.error('Error fetching statistics:', error);
  } finally {
    loading.value = false;
  }
};

watch(() => props.show, (newValue) => {
  if (newValue) {
    fetchStatistics();
  }
}, { immediate: true });

const getPerformanceClass = (percentage: number): string => {
  if (percentage >= 80) return 'performance-excellent';
  if (percentage >= 60) return 'performance-good';
  if (percentage >= 40) return 'performance-average';
  return 'performance-poor';
};

const getDifficultyLabel = (difficulty: string): string => {
  const developerLabels: { [key: string]: string } = {
    easy: '🟢 Junior Developer',
    medium: '🟡 Mid-Level Developer',
    hard: '🟠 Senior Developer',
    extreme: '🔴 Staff Developer'
  };

  // If it's a known developer difficulty, use that
  if (developerLabels[difficulty]) {
    return developerLabels[difficulty];
  }

  // Otherwise return the category as-is (for MBTI dimensions)
  return difficulty;
};

// Calculate position on scale from -100 to +100 (or actual score range)
// Maps score to percentage from 0% (left/negative) to 100% (right/positive)
const getScalePosition = (score: number): number => {
  // For a balanced view, we'll use a max range of ±60 for visualization
  // This means scores beyond ±60 will be at the edges
  const maxRange = 60;
  const clampedScore = Math.max(-maxRange, Math.min(maxRange, score));
  // Convert from [-maxRange, +maxRange] to [0, 100]
  return ((clampedScore + maxRange) / (maxRange * 2)) * 100;
};


// Map each of the 16 MBTI types to funny senior developer names with famous coders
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
    'ESFP': '🎤 The Entertainer - "Demo Time!"'
  };

  return typeNames[mbtiType] || mbtiType;
};

// Get funny 4-sentence descriptions for each MBTI type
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
    'ESFP': 'You make every demo engaging, every presentation memorable, and every retrospective fun somehow. Your enthusiasm is contagious and you can get anyone excited about even the most boring features. You\'re the life of every team event and you probably have more LinkedIn connections than lines of code. Your code is solid but your real contribution is keeping morale high when deadlines loom.'
  };

  return descriptions[mbtiType] || '';
};
</script>

<template>
  <div v-if="show" class="statistics-overlay" @click="emit('close')">
    <div class="statistics-modal" @click.stop>
      <button class="close-button" @click="emit('close')">✕</button>

      <h2>📊 Performance Statistics</h2>

      <div v-if="loading" class="loading">Loading statistics...</div>

      <div v-else-if="stats" class="stats-content">
        <!-- Overall Performance (Developer Quiz Only) -->
        <section v-if="isDevQuiz" class="stats-section">
          <h3>📈 Overall Performance</h3>
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-value">{{ stats.correctAnswers }}/{{ stats.totalAttempts }}</div>
              <div class="stat-label">Questions Answered</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ stats.accuracyRate.toFixed(1) }}%</div>
              <div class="stat-label">Accuracy Rate</div>
            </div>
            <div class="stat-card">
              <div class="stat-value" :class="stats.totalMmrGained >= 0 ? 'positive' : 'negative'">
                {{ stats.totalMmrGained >= 0 ? '+' : '' }}{{ stats.totalMmrGained }}
              </div>
              <div class="stat-label">Total MMR Change</div>
            </div>
          </div>
        </section>

        <!-- MBTI Type Result (MBTI Quiz Only) -->
        <section v-if="isMBTIQuiz && calculatedMBTIType" class="stats-section mbti-result">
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

        <!-- Difficulty Breakdown (Developer Quiz) -->
        <section v-if="isDevQuiz && stats.difficultyBreakdown" class="stats-section">
          <h3>🎯 Performance by Difficulty</h3>
          <div class="difficulty-list">
            <div
              v-for="[difficulty, data] in Object.entries(stats.difficultyBreakdown)"
              :key="difficulty"
              class="difficulty-item"
            >
              <div class="difficulty-header">
                <span class="difficulty-name">{{ getDifficultyLabel(difficulty) }}</span>
                <span class="difficulty-score">{{ data.correct }}/{{ data.total }}</span>
              </div>
              <div class="progress-bar">
                <div
                  class="progress-fill"
                  :class="getPerformanceClass(data.percentage)"
                  :style="{ width: `${data.percentage}%` }"
                ></div>
              </div>
              <div class="difficulty-percentage">{{ data.percentage.toFixed(1) }}%</div>
            </div>
          </div>
        </section>

        <!-- MBTI Dimension Breakdown (MBTI Quiz) -->
        <section v-if="isMBTIQuiz && mbtiDimensionData.length > 0" class="stats-section">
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

        <!-- Strongest Topics (Developer Quiz Only) -->
        <section class="stats-section" v-if="isDevQuiz && stats.strongestTopics.length > 0">
          <h3>💪 Your Strongest Topics</h3>
          <div class="topic-list">
            <div
              v-for="topic in stats.strongestTopics"
              :key="topic.tag"
              class="topic-item"
            >
              <div class="topic-info">
                <span class="topic-name">{{ topic.tag }}</span>
                <span class="topic-score">{{ topic.correct }}/{{ topic.total }}</span>
              </div>
              <div class="progress-bar small">
                <div
                  class="progress-fill performance-excellent"
                  :style="{ width: `${topic.percentage}%` }"
                ></div>
              </div>
              <span class="topic-percentage">{{ topic.percentage.toFixed(0) }}%</span>
            </div>
          </div>
        </section>

        <!-- Strongest Topics (MBTI Quiz) -->
        <section class="stats-section" v-if="isMBTIQuiz && stats.strongestTopics.length > 0">
          <h3>💪 Your Strongest Areas</h3>
          <div class="topic-list">
            <div
              v-for="topic in stats.strongestTopics"
              :key="topic.tag"
              class="topic-item"
            >
              <div class="topic-info">
                <span class="topic-name">{{ topic.tag }}</span>
                <span class="topic-score">{{ topic.correct }}/{{ topic.total }}</span>
              </div>
              <div class="progress-bar small">
                <div
                  class="progress-fill performance-excellent"
                  :style="{ width: `${topic.percentage}%` }"
                ></div>
              </div>
              <span class="topic-percentage">{{ topic.percentage.toFixed(0) }}%</span>
            </div>
          </div>
        </section>

        <!-- Weakest Topics (Developer Quiz Only) -->
        <section class="stats-section" v-if="isDevQuiz && stats.weakestTopics.length > 0">
          <h3>📚 Areas for Improvement</h3>
          <div class="topic-list">
            <div
              v-for="topic in stats.weakestTopics"
              :key="topic.tag"
              class="topic-item"
            >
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

        <!-- Weakest Topics (MBTI Quiz) -->
        <section class="stats-section" v-if="isMBTIQuiz && stats.weakestTopics.length > 0">
          <h3>📚 Areas to Explore</h3>
          <div class="topic-list">
            <div
              v-for="topic in stats.weakestTopics"
              :key="topic.tag"
              class="topic-item"
            >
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

        <!-- All Topics (Developer Quiz Only) -->
        <section class="stats-section" v-if="isDevQuiz && stats.tagPerformance.length > 0">
          <h3>📖 All Topics Covered</h3>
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

        <!-- All Topics (MBTI Quiz) -->
        <section class="stats-section" v-if="isMBTIQuiz && stats.tagPerformance.length > 0">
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
      </div>
    </div>
  </div>
</template>

<style scoped>
.statistics-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.statistics-modal {
  background-color: #1a1a2e;
  border-radius: 12px;
  padding: 2rem;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
}

.close-button {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  font-size: 1.5rem;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.2s;
}

.close-button:hover {
  background: rgba(255, 255, 255, 0.2);
}

h2 {
  margin-top: 0;
  margin-bottom: 1.5rem;
  color: #61dafb;
  font-size: 2rem;
}

h3 {
  margin-top: 0;
  margin-bottom: 1rem;
  color: #fff;
  font-size: 1.3rem;
}

.loading {
  text-align: center;
  padding: 2rem;
  color: #ccc;
}

.stats-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.stats-section {
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 1.5rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}

.stat-card {
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 1rem;
  text-align: center;
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
  color: #61dafb;
  margin-bottom: 0.5rem;
}

.stat-value.positive {
  color: #4ade80;
}

.stat-value.negative {
  color: #f87171;
}

.stat-label {
  font-size: 0.9rem;
  color: #ccc;
}

.difficulty-list,
.topic-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.difficulty-item,
.topic-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.difficulty-header,
.topic-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.difficulty-name,
.topic-name {
  font-weight: 500;
  color: #fff;
}

.difficulty-score,
.topic-score {
  color: #ccc;
  font-size: 0.9rem;
}

.progress-bar {
  height: 24px;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  overflow: hidden;
}

.progress-bar.small {
  height: 16px;
}

.progress-fill {
  height: 100%;
  transition: width 0.3s ease;
  border-radius: 12px;
}

.performance-excellent {
  background: linear-gradient(90deg, #4ade80, #22c55e);
}

.performance-good {
  background: linear-gradient(90deg, #60a5fa, #3b82f6);
}

.performance-average {
  background: linear-gradient(90deg, #fbbf24, #f59e0b);
}

.performance-poor {
  background: linear-gradient(90deg, #f87171, #ef4444);
}

.difficulty-percentage,
.topic-percentage {
  font-size: 0.85rem;
  color: #ccc;
  text-align: right;
}

.all-topics {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.topic-chip {
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.chip-name {
  font-weight: 500;
}

.chip-score {
  opacity: 0.8;
  font-size: 0.8rem;
}

/* MBTI Type Result Card */
.mbti-result {
  background: linear-gradient(135deg, rgba(97, 218, 251, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%);
  border: 2px solid rgba(97, 218, 251, 0.3);
}

.mbti-type-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
}

.mbti-type-large {
  font-size: 4rem;
  font-weight: bold;
  color: #61dafb;
  letter-spacing: 0.5rem;
  text-shadow: 0 0 20px rgba(97, 218, 251, 0.5);
}

.mbti-type-name {
  font-size: 1.5rem;
  font-weight: 600;
  color: #a855f7;
  text-align: center;
  line-height: 1.4;
}

.mbti-type-description {
  font-size: 0.95rem;
  color: #ccc;
  text-align: center;
  font-style: italic;
  margin-bottom: 1rem;
}

.mbti-type-details {
  font-size: 1rem;
  color: #e0e0e0;
  text-align: center;
  line-height: 1.8;
  max-width: 700px;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  border-left: 3px solid #a855f7;
}

.mbti-disclaimer {
  font-size: 0.85rem;
  color: #fbbf24;
  text-align: center;
  font-style: italic;
  margin-top: 1.5rem;
  padding: 0.75rem;
  background: rgba(251, 191, 36, 0.1);
  border-radius: 6px;
  border: 1px solid rgba(251, 191, 36, 0.3);
}

/* Scrollbar styling */
.statistics-modal::-webkit-scrollbar {
  width: 8px;
}

.statistics-modal::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
}

.statistics-modal::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
}

.statistics-modal::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.3);
}

/* MBTI Dimension Scale Styles */
.mbti-dimensions-list {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.mbti-dimension-item {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
  border-left: 3px solid rgba(97, 218, 251, 0.5);
}

.dimension-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.dimension-name {
  font-size: 1.1rem;
  font-weight: 600;
  color: #61dafb;
}

.dimension-tendency {
  font-size: 0.9rem;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-weight: 500;
}

.tendency-e, .tendency-n, .tendency-t, .tendency-j {
  background: rgba(97, 218, 251, 0.2);
  color: #61dafb;
}

.tendency-i, .tendency-s, .tendency-f, .tendency-p {
  background: rgba(168, 85, 247, 0.2);
  color: #a855f7;
}

.dimension-description {
  font-size: 0.9rem;
  color: #ccc;
  line-height: 1.5;
}

.scale-bar {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 0.5rem;
}

.scale-left, .scale-right {
  font-size: 0.85rem;
  font-weight: 600;
  color: #a855f7;
  min-width: 20px;
  text-align: center;
}

.scale-right {
  color: #61dafb;
}

.scale-center {
  flex: 1;
  position: relative;
}

.scale-track {
  height: 8px;
  background: linear-gradient(90deg,
    rgba(168, 85, 247, 0.3) 0%,
    rgba(255, 255, 255, 0.1) 50%,
    rgba(97, 218, 251, 0.3) 100%
  );
  border-radius: 4px;
  position: relative;
}

.scale-track::before {
  content: '';
  position: absolute;
  left: 50%;
  top: -4px;
  bottom: -4px;
  width: 2px;
  background: rgba(255, 255, 255, 0.3);
  transform: translateX(-50%);
}

.scale-marker {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}

.marker-dot {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: linear-gradient(135deg, #61dafb, #a855f7);
  border: 3px solid #1a1a2e;
  box-shadow: 0 0 10px rgba(97, 218, 251, 0.5);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    box-shadow: 0 0 10px rgba(97, 218, 251, 0.5);
  }
  50% {
    box-shadow: 0 0 20px rgba(97, 218, 251, 0.8);
  }
}

.marker-label {
  font-size: 0.75rem;
  font-weight: bold;
  color: #fff;
  background: rgba(0, 0, 0, 0.6);
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  white-space: nowrap;
  margin-top: 0.5rem;
}
</style>
