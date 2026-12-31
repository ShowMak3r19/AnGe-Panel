<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { SvgIconOnline } from '@/components/common'
import { t } from '@/locales'

const props = withDefaults(defineProps<{
  hideSecond?: boolean
  compact?: boolean
  sidebar?: boolean
  hero?: boolean
}>(), {
  hideSecond: false,
  compact: false,
  sidebar: false,
  hero: false,
})

interface CurrentDate {
  hours: string
  minutes: string
  seconds: string
  time: string
  date: string
  fullDate: string
  week: string
  lunar: string
  greeting: string
  greetingIcon: string
  greetingTone: string
}

const LUNAR_DAYS = [
  '', '初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
  '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
  '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十',
]
const LUNAR_MONTHS = ['', '正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '冬月', '腊月']

function formatLunarDate(now: Date): string {
  try {
    const formatter = new Intl.DateTimeFormat('zh-CN-u-ca-chinese', {
      month: 'long',
      day: 'numeric',
    })
    const parts = formatter.formatToParts(now)
    const rawMonth = parts.find(p => p.type === 'month')?.value || ''
    const rawDay = parts.find(p => p.type === 'day')?.value || ''
    if (!rawMonth || !rawDay)
      return ''

    const isLeap = rawMonth.startsWith('闰')
    const baseMonth = isLeap ? rawMonth.slice(1) : rawMonth
    let monthLabel = baseMonth
    if (baseMonth === '一月')
      monthLabel = '正月'
    else if (baseMonth === '十一月')
      monthLabel = '冬月'
    else if (baseMonth === '十二月')
      monthLabel = '腊月'
    else if (/^\d+$/.test(baseMonth))
      monthLabel = LUNAR_MONTHS[Number(baseMonth)] || `${baseMonth}月`

    const dayNum = Number(rawDay.replace(/[^\d]/g, ''))
    const dayLabel = (dayNum >= 1 && dayNum <= 30) ? LUNAR_DAYS[dayNum] : rawDay
    if (!monthLabel || !dayLabel)
      return ''

    return `${isLeap ? '闰' : ''}${monthLabel}${dayLabel}`
  }
  catch {
    return ''
  }
}

function getGreetingMeta(hour: number): { text: string; icon: string; tone: string } {
  if (hour < 5)
    return { text: '夜深了', icon: 'solar:moon-stars-bold-duotone', tone: '#c4b5fd' }
  if (hour < 9)
    return { text: '早安', icon: 'solar:sunrise-bold-duotone', tone: '#fde68a' }
  if (hour < 12)
    return { text: '上午好', icon: 'solar:sun-2-bold-duotone', tone: '#fef08a' }
  if (hour < 14)
    return { text: '午安', icon: 'solar:sun-bold-duotone', tone: '#fcd34d' }
  if (hour < 18)
    return { text: '下午好', icon: 'solar:cloud-sun-2-bold-duotone', tone: '#bae6fd' }
  if (hour < 20)
    return { text: '傍晚好', icon: 'solar:sunset-bold-duotone', tone: '#fdba74' }
  return { text: '晚上好', icon: 'solar:moon-stars-bold-duotone', tone: '#a5b4fc' }
}

const currentDate = ref<CurrentDate>({
  hours: '--',
  minutes: '--',
  seconds: '--',
  time: '--:--',
  date: '--/--',
  fullDate: '----年--月--日',
  week: '--',
  lunar: '',
  greeting: '',
  greetingIcon: 'solar:sun-2-bold-duotone',
  greetingTone: '#bae6fd',
})

function updateCurrentDate() {
  const now = new Date()
  const hourNum = now.getHours()
  const hours = String(hourNum).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const seconds = String(now.getSeconds()).padStart(2, '0')

  currentDate.value.hours = hours
  currentDate.value.minutes = minutes
  currentDate.value.seconds = seconds
  currentDate.value.time = props.hideSecond ? `${hours}:${minutes}` : `${hours}:${minutes}:${seconds}`

  const year = now.getFullYear()
  const day = String(now.getDate()).padStart(2, '0')
  const month = String(now.getMonth() + 1).padStart(2, '0')

  const daysOfWeek = [
    t('deskModule.clock.sun'),
    t('deskModule.clock.mon'),
    t('deskModule.clock.tue'),
    t('deskModule.clock.wed'),
    t('deskModule.clock.thu'),
    t('deskModule.clock.fri'),
    t('deskModule.clock.sat'),
  ]
  currentDate.value.week = daysOfWeek[now.getDay()]
  currentDate.value.date = `${month}/${day}`
  currentDate.value.fullDate = `${year}年${Number(month)}月${Number(day)}日`
  currentDate.value.lunar = formatLunarDate(now)

  const greeting = getGreetingMeta(hourNum)
  currentDate.value.greeting = greeting.text
  currentDate.value.greetingIcon = greeting.icon
  currentDate.value.greetingTone = greeting.tone
}

let intervalId: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  updateCurrentDate()
  intervalId = setInterval(updateCurrentDate, 1000)
})

onBeforeUnmount(() => {
  if (intervalId)
    clearInterval(intervalId)
})
</script>

<template>
  <!-- Hero 轻杂志风时钟 + 微玻璃胶囊信息条 -->
  <div v-if="hero" class="navio-clock is-hero select-none">
    <div class="navio-hero-time-row" aria-live="off">
      <span class="navio-time-digits">{{ currentDate.hours }}</span>
      <span class="navio-time-colon" aria-hidden="true">:</span>
      <span class="navio-time-digits">{{ currentDate.minutes }}</span>
      <span v-if="!hideSecond" class="navio-time-seconds">{{ currentDate.seconds }}</span>
    </div>

    <div class="navio-clock-pill">
      <span v-if="currentDate.greeting" class="navio-clock-greeting">
        <SvgIconOnline
          class="navio-greeting-icon"
          :style="{ color: currentDate.greetingTone }"
          :icon="currentDate.greetingIcon"
        />
        <span>{{ currentDate.greeting }}</span>
      </span>
      <span v-if="currentDate.greeting" class="navio-pill-sep" aria-hidden="true" />
      <span class="navio-pill-date">{{ currentDate.fullDate }}</span>
      <span class="navio-clock-dot">·</span>
      <span class="navio-pill-week">{{ currentDate.week }}</span>
      <template v-if="currentDate.lunar">
        <span class="navio-clock-dot">·</span>
        <span class="navio-pill-lunar">农历{{ currentDate.lunar }}</span>
      </template>
      <slot name="meta" />
    </div>
  </div>

  <!-- 兼容 compact / sidebar / 默认模式 -->
  <div v-else class="navio-clock select-none" :class="{ 'is-compact': compact, 'is-sidebar': sidebar }">
    <span class="navio-clock-time">
      {{ currentDate.time }}
    </span>
    <span class="navio-clock-meta">
      <span>{{ currentDate.date }}</span>
      <span class="navio-clock-dot">·</span>
      <span>{{ currentDate.week }}</span>
      <slot name="meta" />
    </span>
  </div>
</template>

<style scoped>
.navio-clock {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  line-height: 1.06;
}

/* =========================================================================
 * Hero Editorial Light-Weight Clock + Micro Glass Pill
 * ========================================================================= */
.navio-clock.is-hero {
  gap: 7px;
}

.navio-hero-time-row {
  display: inline-flex;
  align-items: baseline;
  justify-content: center;
  font-family: 'SF Pro Display', 'Inter', 'Segoe UI Variable Display', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif;
  font-variant-numeric: tabular-nums;
  line-height: 0.94;
  filter: drop-shadow(0 8px 20px rgba(10, 12, 26, 0.38)) drop-shadow(0 1px 2px rgba(0, 0, 0, 0.62));
}

.navio-time-digits {
  font-size: clamp(2.65rem, 4.4vw, 3.95rem);
  font-weight: 300;
  letter-spacing: -0.025em;
  background: linear-gradient(180deg, #ffffff 0%, #f1f7ff 58%, #d7e8ff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.navio-time-colon {
  font-size: clamp(2.3rem, 3.85vw, 3.45rem);
  font-weight: 300;
  margin: 0 0.02em;
  transform: translateY(-0.075em);
  color: rgba(255, 255, 255, 0.9);
  animation: navio-colon-breathe 2.4s ease-in-out infinite;
}

.navio-time-seconds {
  margin-left: 0.22em;
  font-size: clamp(0.95rem, 1.5vw, 1.28rem);
  font-weight: 300;
  letter-spacing: 0.04em;
  color: rgba(235, 244, 255, 0.82);
}

@keyframes navio-colon-breathe {
  0%, 100% {
    opacity: 0.92;
  }
  50% {
    opacity: 0.34;
  }
}

.navio-clock-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 6px;
  padding: 3.5px 13px;
  border-radius: 999px;
  background: rgba(18, 16, 28, 0.26);
  border: 1px solid rgba(255, 255, 255, 0.24);
  box-shadow: 0 8px 24px -12px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.30);
  backdrop-filter: blur(12px) saturate(140%);
  -webkit-backdrop-filter: blur(12px) saturate(140%);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.03em;
  color: rgba(255, 255, 255, 0.95);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.55);
}

.navio-clock-greeting {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-weight: 600;
  color: #ffffff;
}

.navio-greeting-icon {
  font-size: 14.5px;
  flex-shrink: 0;
  filter: drop-shadow(0 0 6px rgba(255, 255, 255, 0.28));
}

.navio-pill-sep {
  width: 1px;
  height: 11px;
  background: rgba(255, 255, 255, 0.28);
  flex-shrink: 0;
}

.navio-pill-date,
.navio-pill-week {
  color: rgba(255, 255, 255, 0.94);
}

.navio-pill-lunar {
  color: rgba(226, 236, 255, 0.86);
}

/* =========================================================================
 * Default / Sidebar / Compact Modes
 * ========================================================================= */
.navio-clock-time {
  font-size: clamp(2.1rem, 4.2vw, 3.15rem);
  font-weight: 700;
  letter-spacing: 0.015em;
  font-variant-numeric: tabular-nums;
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow-strong);
}

.navio-clock-meta {
  margin-top: 5px;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: var(--lg-font-weight-body);
  letter-spacing: 0.025em;
  color: var(--lg-ink-2);
  text-shadow: var(--lg-text-shadow);
}

.navio-clock.is-sidebar {
  display: flex;
  flex-direction: row;
  align-items: baseline;
  justify-content: space-between;
  width: 100%;
  gap: 8px;
}

.navio-clock.is-sidebar .navio-clock-time {
  font-size: 28px;
  font-weight: 800;
  letter-spacing: 0.02em;
}

.navio-clock.is-sidebar .navio-clock-meta {
  margin-top: 0;
  font-size: 12.5px;
  color: var(--lg-ink-2);
  white-space: nowrap;
}

.navio-clock.is-compact {
  flex-direction: row;
  align-items: baseline;
  gap: 8px;
  line-height: 1;
}

.navio-clock.is-compact .navio-clock-time {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.navio-clock.is-compact .navio-clock-meta {
  margin-top: 0;
  font-size: 12px;
  color: var(--lg-ink-2);
  white-space: nowrap;
}

.navio-clock-dot {
  opacity: 0.56;
}

@media (min-width: 900px) and (max-height: 820px) {
  .navio-clock.is-hero {
    gap: 5px;
  }

  .navio-time-digits {
    font-size: clamp(2.25rem, 3.6vw, 3.05rem);
  }

  .navio-time-colon {
    font-size: clamp(1.95rem, 3.1vw, 2.65rem);
  }

  .navio-clock-pill {
    padding: 2.5px 11px;
    font-size: 11.5px;
  }
}

@media (max-width: 520px) {
  .navio-clock.is-hero {
    gap: 8px;
  }

  .navio-clock-pill {
    padding: 4px 11px;
    gap: 5px;
    font-size: 11.5px;
  }

  .navio-clock.is-compact .navio-clock-meta {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .navio-time-colon {
    animation: none;
  }
}
</style>
