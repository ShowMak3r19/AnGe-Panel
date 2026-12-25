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
  style: PanelPanelConfigStyleEnum
  isMobile?: boolean
}

const props = withDefaults(defineProps<Prop>(), {
  size: 56,
  isMobile: false,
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
    <!-- 详情图标模式：通透液态玻璃信息卡 -->
    <div
      v-if="style === PanelPanelConfigStyleEnum.info"
      class="app-icon-info lg-card"
    >
      <div class="app-icon-info-icon" :style="customCardTint ? { backgroundColor: customCardTint } : undefined">
        <ItemIcon :item-icon="itemInfo?.icon" :fallback-text="itemInfo?.title" force-background="transparent" :size="50" />
      </div>

      <div class="app-icon-info-body">
        <div class="app-icon-info-title" :style="titleColorStyle">
          <NEllipsis>
            {{ itemInfo?.title }}
          </NEllipsis>
        </div>
        <div v-if="!iconTextInfoHideDescription && itemInfo?.description" class="app-icon-info-desc">
          <NEllipsis :line-clamp="2">
            {{ itemInfo?.description }}
          </NEllipsis>
        </div>
      </div>
    </div>

    <!-- 极简图标模式：突出圆形玻璃图标 + 护字标题 -->
    <div v-if="style === PanelPanelConfigStyleEnum.icon" class="app-icon-small">
      <div
        class="app-icon-small-icon"
        :style="{ width: `${effectiveSmallSize}px`, height: `${effectiveSmallSize}px` }"
        :title="itemInfo?.description || itemInfo?.title"
      >
        <ItemIcon :item-icon="itemInfo?.icon" :fallback-text="itemInfo?.title" :size="effectiveSmallSize" />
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
/* ===== Detail Card Mode ===== */
.app-icon-info {
  display: flex;
  align-items: center;
  gap: 13px;
  width: 100%;
  min-height: 78px;
  padding: 12px 15px;
  border-radius: 16px;
}

.app-icon-info:hover {
  transform: translateY(-2px);
}

.app-icon-info-icon {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.app-icon-info:hover .app-icon-info-icon {
  transform: scale(1.04);
}

.app-icon-info-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.app-icon-info-title {
  font-size: 14.5px;
  font-weight: var(--lg-font-weight-title);
  line-height: 1.3;
  letter-spacing: 0.012em;
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow);
}

.app-icon-info-desc {
  font-size: 12px;
  line-height: 1.4;
  font-weight: 500;
  color: var(--lg-ink-2);
  text-shadow: var(--lg-text-shadow);
}

/* ===== Small Icon Mode (Circular Glass Ready) ===== */
.app-icon-small {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 6px 4px 4px;
  border-radius: 16px;
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.app-icon-small:hover {
  transform: translateY(-2px);
}

.app-icon-small-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--lg-border-subtle);
  background: var(--lg-surface-card);
  box-shadow: 0 6px 14px -8px rgba(0, 0, 0, 0.4);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), filter 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.app-icon-small:hover .app-icon-small-icon {
  transform: scale(1.07);
  border-color: rgba(255, 255, 255, 0.38);
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.16), 0 10px 20px -6px rgba(0, 0, 0, 0.42);
}

.app-icon-small-title {
  width: 100%;
  margin-top: 7px;
  padding: 0 2px;
  text-align: center;
  font-size: 12.5px;
  line-height: 1.32;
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
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85), 0 0 10px rgba(255, 255, 255, 0.26);
}

@media (min-width: 1680px) {
  .app-icon-small {
    padding: 7px 5px 5px;
  }

  .app-icon-small-title {
    margin-top: 8px;
    font-size: 13px;
  }
}

@media (min-width: 2200px) {
  .app-icon-small {
    padding: 8px 6px 6px;
  }

  .app-icon-small-title {
    margin-top: 8px;
    font-size: 13.5px;
  }
}

@media (min-width: 2800px) {
  .app-icon-small {
    padding: 9px 6px 6px;
  }

  .app-icon-small-title {
    margin-top: 9px;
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
    min-height: 64px;
    padding: 9px 12px;
  }
}
</style>
