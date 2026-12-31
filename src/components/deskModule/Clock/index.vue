<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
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
  time: string
  date: string
  fullDate: string
  week: string
}

const currentDate = ref<CurrentDate>({
  time: '--:--',
  date: '--/--',
  fullDate: '----/--/--',
  week: '--',
})

function updateCurrentDate() {
  const now = new Date()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')

  if (!props.hideSecond) {
    const seconds = String(now.getSeconds()).padStart(2, '0')
    currentDate.value.time = `${hours}:${minutes}:${seconds}`
  }
  else {
    currentDate.value.time = `${hours}:${minutes}`
  }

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
  <div class="navio-clock select-none" :class="{ 'is-compact': compact, 'is-sidebar': sidebar, 'is-hero': hero }">
    <span class="navio-clock-time">
      {{ currentDate.time }}
    </span>
    <span class="navio-clock-meta">
      <span>{{ hero ? currentDate.fullDate : currentDate.date }}</span>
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
  line-height: 1.08;
}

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

/* Hero centered clock (Nexus style) */
.navio-clock.is-hero .navio-clock-time {
  font-size: clamp(2.5rem, 4.6vw, 3.6rem);
  font-weight: 600;
  letter-spacing: 0.02em;
}

.navio-clock.is-hero .navio-clock-meta {
  margin-top: 6px;
  font-size: 13px;
}

/* Sidebar mode: left-aligned crisp desktop dashboard clock */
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

/* Compact inline mode for mobile topbar */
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
  opacity: 0.65;
}

@media (max-width: 520px) {
  .navio-clock.is-compact .navio-clock-meta {
    display: none;
  }
}
</style>
