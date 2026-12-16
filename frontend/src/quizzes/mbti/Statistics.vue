<script setup lang="ts">
import { computed } from 'vue';
import type { StatisticsData, MBTIScores } from '../statistics-types';
import { getPerformanceFillClass, getPerformanceChipClass } from '../statistics-types';

const properties = defineProps<{
  stats: StatisticsData;
}>();

const calculatedMBTIType = computed(() => properties.stats.personalityType ?? '');

const byLean = (score: number, positive: string, negative: string, balanced: string): string => {
  if (score > 0) {return positive;}
  if (score < 0) {return negative;}
  return balanced;
};

const mbtiDimensionData = computed(() => {
  if (!properties.stats.personalityScores) {return [];}
  const scores = properties.stats.personalityScores as unknown as MBTIScores;

  const energy = {
    dimension: 'E/I',
    score: scores.EI,
    emoji: scores.EI >= 0 ? '🗣️' : '🤫',
    letter: scores.EI >= 0 ? 'E' : 'I',
    tendency: byLean(scores.EI, 'Extraverted', 'Introverted', 'Balanced'),
    description: byLean(
      scores.EI,
      'You gain energy from external interaction and collaboration',
      'You recharge through solitude and deep, focused work',
      'You balance social interaction with independent work',
    ),
  };
  const information = {
    dimension: 'N/S',
    score: scores.NS,
    emoji: scores.NS >= 0 ? '💡' : '👁️',
    letter: scores.NS >= 0 ? 'N' : 'S',
    tendency: byLean(scores.NS, 'Intuitive', 'Sensing', 'Balanced'),
    description: byLean(
      scores.NS,
      'You focus on patterns, possibilities, and big-picture thinking',
      'You prefer concrete facts, details, and practical solutions',
      'You balance abstract thinking with practical implementation',
    ),
  };
  const decisions = {
    dimension: 'T/F',
    score: scores.TF,
    emoji: scores.TF >= 0 ? '🧠' : '❤️',
    letter: scores.TF >= 0 ? 'T' : 'F',
    tendency: byLean(scores.TF, 'Thinking', 'Feeling', 'Balanced'),
    description: byLean(
      scores.TF,
      'You make decisions based on logic, objectivity, and technical merit',
      'You prioritize values, empathy, and team harmony in decisions',
      'You balance logical analysis with people considerations',
    ),
  };
  const structure = {
    dimension: 'J/P',
    score: scores.JP,
    emoji: scores.JP >= 0 ? '📋' : '🎲',
    letter: scores.JP >= 0 ? 'J' : 'P',
    tendency: byLean(scores.JP, 'Judging', 'Perceiving', 'Balanced'),
    description: byLean(
      scores.JP,
      'You prefer structure, planning, and decisive action',
      'You thrive with flexibility, spontaneity, and keeping options open',
      'You balance planning with adaptability',
    ),
  };
  return [energy, information, decisions, structure];
});

const getScalePosition = (score: number): number => {
  const maxRange = 60;
  const cappedScore = Math.min(maxRange, score);
  const clampedScore = Math.max(-maxRange, cappedScore);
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
  <section v-if="calculatedMBTIType" class="bg-bg rounded-lg p-5 text-center">
    <h3 class="mt-0 mb-4 text-text-primary font-heading text-[1.3rem]">Your Developer Personality Type</h3>
    <div class="bg-surface border border-border rounded-lg p-6 flex flex-col gap-3">
      <div id="mbti-type-large" class="text-[3rem] font-extrabold text-sage-hover tracking-[0.2rem]">{{ calculatedMBTIType }}</div>
      <div class="text-[1.2rem] font-semibold text-text-primary" style="white-space: pre-line;">{{ getMBTITypeName(calculatedMBTIType) }}</div>
      <div class="text-[0.9rem] text-text-secondary">
        Based on your responses, you lean towards this combination of traits
      </div>
      <div class="text-[0.85rem] text-text-primary leading-relaxed text-left">
        {{ getMBTIDescription(calculatedMBTIType) }}
      </div>
      <div class="text-[0.75rem] text-text-secondary mt-2">
        ⚠️ All data is AI Simulated. AI has guessed the personalities and description for you.
      </div>
    </div>
  </section>

  <!-- MBTI Dimension Breakdown -->
  <section v-if="mbtiDimensionData.length > 0" class="bg-bg rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-text-primary font-heading text-[1.3rem]">Your Personality Dimensions</h3>
    <div class="flex flex-col gap-6">
      <div
        v-for="dimension in mbtiDimensionData"
        :key="dimension.dimension"
        class="bg-surface border border-border rounded-lg p-4"
      >
        <div class="flex justify-between items-center mb-2">
          <span class="font-semibold text-base">{{ dimension.emoji }} {{ dimension.dimension }}</span>
          <span
            class="text-[0.9rem] text-text-secondary"
            :class="`tendency-${dimension.letter.toLowerCase()}`"
          >
            {{ dimension.tendency }} ({{ dimension.score >= 0 ? '+' : '' }}{{ dimension.score }})
          </span>
        </div>
        <div class="text-[0.85rem] text-text-secondary mb-3 leading-normal">{{ dimension.description }}</div>
        <div class="flex items-center gap-3">
          <div class="font-bold text-[0.9rem] text-text-primary w-6 text-center shrink-0">{{ dimension.dimension.split('/')[0] }}</div>
          <div class="flex-1">
            <div
              class="relative h-2 bg-border rounded after:content-[''] after:absolute after:left-1/2 after:top-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-0.5 after:h-4 after:bg-border-control after:rounded-[1px]"
            >
              <div
                class="absolute top-1/2 translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-0.5"
                :style="{ right: `${getScalePosition(dimension.score)}%` }"
              >
                <div class="w-4 h-4 bg-sage rounded-full border-2 border-surface shadow-sm"></div>
                <div class="text-xs font-bold text-sage-hover mt-1">{{ dimension.letter }}</div>
              </div>
            </div>
          </div>
          <div class="font-bold text-[0.9rem] text-text-primary w-6 text-center shrink-0">{{ dimension.dimension.split('/')[1] }}</div>
        </div>
      </div>
    </div>
  </section>

  <!-- Strongest Areas -->
  <section v-if="stats.strongestTopics.length > 0" class="bg-bg rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-text-primary font-heading text-[1.3rem]">Your Strongest Areas</h3>
    <div class="flex flex-col gap-3">
      <div v-for="topic in stats.strongestTopics" :key="topic.tag" class="flex flex-col gap-1">
        <div class="flex justify-between items-center">
          <span class="font-medium text-[0.95rem]">{{ topic.tag }}</span>
          <span class="text-[0.85rem] text-text-secondary">{{ topic.correct }}/{{ topic.total }}</span>
        </div>
        <div class="h-[6px] bg-border rounded-[5px] overflow-hidden">
          <div class="h-full rounded-[5px] transition-[width] duration-[400ms] ease-in-out bg-sage-hover" :style="{ width: `${topic.percentage}%` }"></div>
        </div>
        <span class="text-[0.8rem] text-text-secondary text-right">{{ topic.percentage.toFixed(0) }}%</span>
      </div>
    </div>
  </section>

  <!-- Areas to Explore -->
  <section v-if="stats.weakestTopics.length > 0" class="bg-bg rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-text-primary font-heading text-[1.3rem]">Areas to Explore</h3>
    <div class="flex flex-col gap-3">
      <div v-for="topic in stats.weakestTopics" :key="topic.tag" class="flex flex-col gap-1">
        <div class="flex justify-between items-center">
          <span class="font-medium text-[0.95rem]">{{ topic.tag }}</span>
          <span class="text-[0.85rem] text-text-secondary">{{ topic.correct }}/{{ topic.total }}</span>
        </div>
        <div class="h-[6px] bg-border rounded-[5px] overflow-hidden">
          <div
            class="h-full rounded-[5px] transition-[width] duration-[400ms] ease-in-out"
            :class="getPerformanceFillClass(topic.percentage)"
            :style="{ width: `${topic.percentage}%` }"
          ></div>
        </div>
        <span class="text-[0.8rem] text-text-secondary text-right">{{ topic.percentage.toFixed(0) }}%</span>
      </div>
    </div>
  </section>

  <!-- All Question Categories -->
  <section v-if="stats.tagPerformance.length > 0" class="bg-bg rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-text-primary font-heading text-[1.3rem]">All Question Categories</h3>
    <div class="flex flex-wrap gap-2">
      <div
        v-for="topic in stats.tagPerformance"
        :key="topic.tag"
        class="flex items-center gap-[0.4rem] px-3 py-[0.3rem] rounded-full text-[0.8rem] font-medium"
        :class="getPerformanceChipClass(topic.percentage)"
      >
        <span>{{ topic.tag }}</span>
        <span>{{ topic.correct }}/{{ topic.total }}</span>
      </div>
    </div>
  </section>
</template>
