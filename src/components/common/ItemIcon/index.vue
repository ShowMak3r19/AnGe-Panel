<script setup lang="ts">
import { NAvatar } from 'naive-ui'
import { computed, onBeforeUnmount, ref, watch, withDefaults } from 'vue'
import { SvgIconOnline } from '@/components/common'
import { buildIconSrcCandidates } from '@/utils/iconProxy'

interface Prop {
  itemIcon?: Panel.ItemIcon | null
  size?: number // 默认70
  forceBackground?: string // 强制背景色
  fallbackText?: string // 图片加载彻底失败时的首字兜底
}

const props = withDefaults(defineProps<Prop>(), { size: 70, fallbackText: '' })
const defaultBackground = 'rgba(255, 255, 255, 0.14)'

const sizeStyle = computed(() => ({
  width: `${props.size}px`,
  height: `${props.size}px`,
}))

const resolvedBg = computed(() => {
  if (props.forceBackground !== undefined)
    return props.forceBackground
  const bg = props.itemIcon?.backgroundColor
  if (!bg || bg === '#2a2a2a6b')
    return defaultBackground
  return bg
})

const fallbackBg = computed(() => {
  const bg = resolvedBg.value
  if (!bg || bg === 'transparent' || bg === '#00000000')
    return defaultBackground
  return bg
})

const fallbackLabel = computed(() => {
  const text = (props.fallbackText || props.itemIcon?.text || '').trim()
  if (!text)
    return '?'
  return Array.from(text)[0].toUpperCase()
})

const candidates = computed(() => buildIconSrcCandidates(props.itemIcon?.src))
const candidateIndex = ref(0)
const loadFailed = ref(false)
let retryTimer: ReturnType<typeof setTimeout> | null = null

const currentSrc = computed(() => candidates.value[candidateIndex.value] || '')

function clearRetryTimer() {
  if (retryTimer !== null) {
    clearTimeout(retryTimer)
    retryTimer = null
  }
}

watch(() => props.itemIcon?.src, () => {
  clearRetryTimer()
  candidateIndex.value = 0
  loadFailed.value = false
})

function handleImgError() {
  clearRetryTimer()
  if (candidateIndex.value + 1 < candidates.value.length) {
    const delay = candidateIndex.value === 0 ? 500 : 1200
    retryTimer = setTimeout(() => {
      retryTimer = null
      candidateIndex.value += 1
    }, delay)
  }
  else {
    loadFailed.value = true
  }
}

onBeforeUnmount(clearRetryTimer)
</script>

<template>
  <div class="item-icon" :style="sizeStyle">
    <slot>
      <template v-if="itemIcon">
        <template v-if="itemIcon?.itemType === 1">
          <NAvatar
            :size="props.size"
            class="item-icon-avatar"
            :style="{ backgroundColor: resolvedBg }"
          >
            {{ itemIcon.text }}
          </NAvatar>
        </template>

        <template v-else-if="itemIcon?.itemType === 2">
          <div
            v-if="!loadFailed && currentSrc"
            class="icon-img-wrapper"
            :style="{ backgroundColor: resolvedBg, ...sizeStyle }"
          >
            <img
              :src="currentSrc"
              class="icon-img"
              alt=""
              loading="lazy"
              decoding="async"
              @error="handleImgError"
            >
          </div>
          <NAvatar
            v-else
            :size="props.size"
            class="item-icon-avatar item-icon-fallback"
            :style="{ backgroundColor: fallbackBg }"
          >
            {{ fallbackLabel }}
          </NAvatar>
        </template>

        <template v-else-if="itemIcon?.itemType === 3">
          <NAvatar
            :size="props.size"
            class="item-icon-avatar"
            :style="{ backgroundColor: resolvedBg }"
          >
            <SvgIconOnline :style="{ fontSize: `${Math.round(props.size * 0.5)}px` }" :icon="itemIcon.text" />
          </NAvatar>
        </template>
      </template>

      <template v-else>
        <NAvatar :size="props.size" class="item-icon-avatar" :style="{ backgroundColor: defaultBackground }" />
      </template>
    </slot>
  </div>
</template>

<style scoped>
.item-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.item-icon-avatar {
  border-radius: 18px !important;
  font-weight: 600;
  color: #ffffff;
}

.icon-img-wrapper {
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 10px;
}

.icon-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  display: block;
}
</style>
