<script setup lang="ts">
import { computed } from 'vue'
import { NEllipsis } from 'naive-ui'
import { ItemIcon } from '@/components/common'
import { PanelPanelConfigStyleEnum } from '@/enums'

interface Prop {
  itemInfo?: Panel.ItemInfo
  size?: number
  forceBackground?: string
  iconTextColor?: string
  iconTextInfoHideDescription: boolean
  iconTextIconHideTitle: boolean
  style?: PanelPanelConfigStyleEnum
  displayStyle?: PanelPanelConfigStyleEnum
  isMobile?: boolean
}

const props = withDefaults(defineProps<Prop>(), {
  size: 56,
  isMobile: false,
})

const effectiveStyle = computed<PanelPanelConfigStyleEnum>(() => {
  if (props.displayStyle !== undefined)
    return props.displayStyle
  if (props.style !== undefined)
    return props.style
  return PanelPanelConfigStyleEnum.icon
})

const effectiveSmallSize = computed(() => (props.isMobile ? 54 : props.size))

const customCardTint = computed(() => {
  const bg = props.itemInfo?.icon?.backgroundColor
  if (!bg || bg === '#2a2a2a6b' || bg === '#00000000' || bg === 'transparent')
    return undefined
  return bg
})

const capsuleSubtitle = computed(() => {
  if (props.iconTextInfoHideDescription)
    return ''
  const desc = props.itemInfo?.description?.trim()
  if (desc)
    return desc
  const rawUrl = props.itemInfo?.url || props.itemInfo?.lanUrl || ''
  if (!rawUrl)
    return ''
  try {
    const normalized = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`
    const parsed = new URL(normalized)
    const host = parsed.hostname.replace(/^www\./i, '')
    return parsed.port ? `${host}:${parsed.port}` : host
  }
  catch {
    return ''
  }
})

const titleColorStyle = computed(() => {
  if (!props.iconTextColor || props.iconTextColor.toLowerCase() === '#ffffff')
    return undefined
  return { color: props.iconTextColor }
})
</script>

<template>
  <div class="app-icon w-full group">
    <!-- 长条胶囊模式：参考图同款紧凑液态玻璃胶囊 -->
    <div
      v-if="effectiveStyle === PanelPanelConfigStyleEnum.info"
      class="app-icon-info lg-card"
    >
      <div class="app-icon-info-icon" :style="customCardTint ? { backgroundColor: customCardTint } : undefined">
        <ItemIcon :item-icon="itemInfo?.icon" :fallback-text="itemInfo?.title" force-background="transparent" :size="36" />
      </div>

      <div class="app-icon-info-body">
        <div class="app-icon-info-title" :style="titleColorStyle">
          <NEllipsis :line-clamp="1">
            {{ itemInfo?.title }}
          </NEllipsis>
        </div>
        <div v-if="capsuleSubtitle" class="app-icon-info-desc">
          <NEllipsis :line-clamp="1">
            {{ capsuleSubtitle }}
          </NEllipsis>
        </div>
      </div>

      <span class="app-icon-info-dot" aria-hidden="true" />
    </div>

    <!-- 图标矩阵模式：统一暗玻方砖 / 晶透方砖 / 正圆玻璃 -->
    <div v-else class="app-icon-small">
      <div
        class="app-icon-small-icon"
        :style="{ width: `${effectiveSmallSize}px`, height: `${effectiveSmallSize}px` }"
        :title="itemInfo?.description || itemInfo?.title"
      >
        <span
          v-if="customCardTint"
          class="app-icon-tint-glow"
          :style="{ background: `radial-gradient(circle at 50% 42%, ${customCardTint}, transparent 74%)` }"
        />
        <ItemIcon :item-icon="itemInfo?.icon" :fallback-text="itemInfo?.title" force-background="transparent" :size="effectiveSmallSize" />
      </div>

      <div
        v-if="!iconTextIconHideTitle"
        class="app-icon-small-title"
        :style="titleColorStyle"
        :title="itemInfo?.title"
      >
        {{ itemInfo?.title }}
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ===== Capsule Pill Mode (Nexus-inspired Horizontal Glass Pill) ===== */
.app-icon-info {
  display: flex;
  align-items: center;
  gap: 11px;
  width: 100%;
  min-height: 54px;
  padding: 8px 14px 8px 10px;
  border-radius: 999px;
}

.app-icon-info:hover {
  transform: translateY(-2px);
}

.app-icon-info-icon {
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.app-icon-info:hover .app-icon-info-icon {
  transform: scale(1.06);
}

.app-icon-info-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.app-icon-info-title {
  font-size: 13.5px;
  font-weight: var(--lg-font-weight-title);
  line-height: 1.28;
  letter-spacing: 0.01em;
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow);
}

.app-icon-info-desc {
  font-size: 11.5px;
  line-height: 1.3;
  font-weight: 500;
  color: var(--lg-ink-3);
  text-shadow: var(--lg-text-shadow);
  opacity: 0.92;
}

.app-icon-info-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  flex-shrink: 0;
  background: rgba(110, 231, 183, 0.85);
  box-shadow: 0 0 8px rgba(110, 231, 183, 0.55);
  opacity: 0.72;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.app-icon-info:hover .app-icon-info-dot {
  opacity: 1;
  transform: scale(1.25);
}

/* ===== Small Icon Mode (Unified Squircle / Crystal / Circle) ===== */
.app-icon-small {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 5px 4px 4px;
  border-radius: 16px;
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.app-icon-small:hover {
  transform: translateY(-1px);
}

.app-icon-small-icon {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 25%;
  overflow: hidden;
  border: 1px solid var(--lg-border-subtle);
  background: var(--lg-surface-card);
  box-shadow: 0 6px 14px -8px rgba(0, 0, 0, 0.42);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), filter 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.app-icon-tint-glow {
  position: absolute;
  inset: 0;
  opacity: 0.28;
  pointer-events: none;
}

.app-icon-small-title {
  width: 100%;
  margin-top: 7px;
  padding: 0 2px;
  text-align: center;
  font-size: 12px;
  line-height: 1.3;
  font-weight: var(--lg-font-weight-body);
  letter-spacing: 0.012em;
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: text-shadow 0.2s ease, color 0.2s ease;
}

.app-icon-small:hover .app-icon-small-title {
  color: #ffffff;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85), 0 0 10px rgba(255, 255, 255, 0.28);
}

@media (min-width: 1680px) {
  .app-icon-small {
    padding: 6px 5px 4px;
  }

  .app-icon-small-title {
    margin-top: 8px;
    font-size: 12.5px;
  }

  .app-icon-info {
    min-height: 56px;
    padding: 9px 15px 9px 10px;
  }
}

@media (min-width: 2200px) {
  .app-icon-small-title {
    font-size: 13px;
  }

  .app-icon-info-title {
    font-size: 14px;
  }
}

@media (max-width: 520px) {
  .app-icon-small {
    padding: 4px 2px 2px;
  }

  .app-icon-small-title {
    margin-top: 5px;
    font-size: 11.5px;
  }

  .app-icon-info {
    min-height: 50px;
    padding: 7px 12px 7px 9px;
  }
}
</style>
