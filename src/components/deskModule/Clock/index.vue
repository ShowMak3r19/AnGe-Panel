<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { t } from '@/locales'

const props = defineProps<{
  hideSecond?: boolean
}>()

interface CurrentDate {
  time: string
  date: string
  week: string
}

const currentDate = ref<CurrentDate>({
  time: '--:--',
  date: '--/--',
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
  <div class="navio-clock select-none">
    <div class="navio-clock-time">
      {{ currentDate.time }}
    </div>
    <div class="navio-clock-meta">
      <span>{{ currentDate.date }}</span>
      <span class="navio-clock-dot">·</span>
      <span>{{ currentDate.week }}</span>
    </div>
  </div>
</template>

<style scoped>
.navio-clock {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  line-height: 1.1;
}

.navio-clock-time {
  font-size: clamp(2rem, 4.4vw, 3.1rem);
  font-weight: 700;
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow-strong);
}

.navio-clock-meta {
  margin-top: 4px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: var(--lg-font-weight-body);
  letter-spacing: 0.04em;
  color: var(--lg-ink-3);
  text-shadow: var(--lg-text-shadow);
}

.navio-clock-dot {
  opacity: 0.65;
}
</style>
