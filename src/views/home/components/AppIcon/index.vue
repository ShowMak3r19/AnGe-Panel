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

const titleColorStyle = computed(() => {
  if (!props.iconTextColor || props.iconTextColor.toLowerCase() === '#ffffff')
    return undefined
  return { color: props.iconTextColor }
})
</script>

<template>
  <div class="app-icon w-full group">
    <!-- 长条胶囊模式：仅展示图标与名称，简洁利落 -->
    <div
      v-if="effectiveStyle === PanelPanelConfigStyleEnum.info"
      class="app-icon-info lg-card"
    >
      <div class="app-icon-info-icon" :style="customCardTint ? { backgroundColor: customCardTint } : undefined">
        <ItemIcon :item-icon="itemInfo?.icon" :fallback-text="itemInfo?.title" force-background="transparent" :size="28" />
      </div>

      <div class="app-icon-info-body">
        <div class="app-icon-info-title" :style="titleColorStyle">
          <NEllipsis :line-clamp="1">
            {{ itemInfo?.title }}
          </NEllipsis>
        </div>
      </div>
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
/* ===== Capsule Pill Mode (Compact Icon + Title) ===== */
.app-icon-info {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 38px;
  padding: 4px 10px 4px 5px;
  border-radius: 999px;
}

.app-icon-info:hover {
  transform: translateY(-2px);
}

.app-icon-info-icon {
  width: 28px;
  height: 28px;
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
  align-items: center;
}

.app-icon-info-title {
  font-size: 12.5px;
  font-weight: var(--lg-font-weight-title);
  line-height: 1.25;
  letter-spacing: 0.01em;
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow);
}

/* ===== Small Icon Mode (Unified Squircle / Crystal / Circle) ===== */
.app-icon-small {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 3px 3px 2px;
  border-radius: 14px;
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
  margin-top: 5px;
  padding: 0 2px;
  text-align: center;
  font-size: 11.5px;
  line-height: 1.25;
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
    padding: 4px 4px 3px;
  }

  .app-icon-small-title {
    margin-top: 6px;
    font-size: 12px;
  }

  .app-icon-info {
    min-height: 40px;
    padding: 5px 11px 5px 6px;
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
    min-height: 44px;
    padding: 5px 12px 5px 7px;
  }
}
</style>
