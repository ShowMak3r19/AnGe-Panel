<script setup lang="ts">
import { computed } from 'vue'
import { NEllipsis, NTooltip } from 'naive-ui'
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
  opsMetric?: Panel.LocalOpsMetric
  showOps?: boolean
}

const props = withDefaults(defineProps<Prop>(), {
  size: 56,
  isMobile: false,
  showOps: false,
})

const effectiveStyle = computed<PanelPanelConfigStyleEnum>(() => {
  if (props.displayStyle !== undefined)
    return props.displayStyle
  if (props.style !== undefined)
    return props.style
  return PanelPanelConfigStyleEnum.icon
})

const effectiveSmallSize = computed(() => (props.isMobile ? 54 : props.size))

const hasOpsSlot = computed(() => Boolean(props.showOps && props.opsMetric))

const isOpsStopped = computed(() => Boolean(hasOpsSlot.value && props.opsMetric && !props.opsMetric.online))

const stoppedLabel = computed(() => {
  const m = props.opsMetric
  if (!m)
    return ''
  if (m.kind === 'tcp')
    return '离线'
  if (m.state === 'restarting')
    return '重启中'
  if (m.state === 'missing')
    return '未找到'
  return '已停止'
})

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
    <!-- 长条胶囊模式：本地服务启用 1D 轻透微槽运维信息，其他场景保持单行极简胶囊 -->
    <template v-if="effectiveStyle === PanelPanelConfigStyleEnum.info">
      <NTooltip
        v-if="hasOpsSlot && opsMetric"
        trigger="hover"
        placement="top"
        :delay="260"
        :keep-alive-on-hover="false"
        :content-style="{ padding: '8px 11px', borderRadius: '12px' }"
      >
        <template #trigger>
          <div
            class="app-icon-info lg-card has-ops"
            :class="{ 'is-ops-stopped': isOpsStopped }"
          >
            <div class="app-icon-info-icon" :style="customCardTint ? { backgroundColor: customCardTint } : undefined">
              <ItemIcon :item-icon="itemInfo?.icon" :fallback-text="itemInfo?.title" force-background="transparent" :size="36" />
            </div>

            <div class="app-icon-info-body">
              <div class="app-icon-info-title" :style="titleColorStyle">
                <NEllipsis :line-clamp="1" :tooltip="false">
                  {{ itemInfo?.title }}
                </NEllipsis>
              </div>

              <!-- 1D 轻透微槽：图标 + 紧凑数值单位 -->
              <div class="app-ops-slot">
                <template v-if="opsMetric.kind === 'docker' && opsMetric.online">
                  <span class="app-ops-pair is-cpu" :class="`is-${opsMetric.cpuLevel || 'ok'}`">
                    <svg class="app-ops-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="4" y="4" width="8" height="8" rx="1.6" />
                      <rect x="6.4" y="6.4" width="3.2" height="3.2" rx="0.6" fill="currentColor" stroke="none" />
                      <path d="M6 1.8V4M10 1.8V4M6 12V14.2M10 12V14.2M1.8 6H4M1.8 10H4M12 6H14.2M12 10H14.2" />
                    </svg>
                    <span class="app-ops-val">{{ opsMetric.cpuText || '0.0%' }}</span>
                  </span>

                  <span class="app-ops-pair is-ram" :class="`is-${opsMetric.memLevel || 'ok'}`">
                    <svg class="app-ops-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="1.8" y="4" width="12.4" height="6.8" rx="1.5" />
                      <path d="M5 6.2V8.6M8 6.2V8.6M11 6.2V8.6" />
                      <path d="M4.4 10.8V13M8 10.8V13M11.6 10.8V13" />
                    </svg>
                    <span class="app-ops-val">{{ opsMetric.memText || '0M' }}</span>
                  </span>
                </template>

                <template v-else-if="opsMetric.kind === 'tcp' && opsMetric.online">
                  <span class="app-ops-pair is-tcp">
                    <svg class="app-ops-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M1.8 8.2H4.5L6.3 3.8L9.3 12.2L11.2 8.2H14.2" />
                    </svg>
                    <span class="app-ops-val">{{ opsMetric.latencyText || '在线' }}</span>
                  </span>
                </template>

                <template v-else>
                  <span class="app-ops-pair is-stopped">
                    <svg class="app-ops-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" aria-hidden="true">
                      <path d="M8 2.4V7.4" />
                      <path d="M4.5 4.4A5.2 5.2 0 1 0 11.5 4.4" />
                    </svg>
                    <span class="app-ops-val">{{ stoppedLabel }}</span>
                  </span>
                </template>
              </div>
            </div>
          </div>
        </template>

        <!-- 悬停液态玻璃运维明细 -->
        <div class="ops-tip">
          <div class="ops-tip-head">
            <span class="ops-tip-name">{{ itemInfo?.title }}</span>
            <span v-if="opsMetric.containerName" class="ops-tip-tag">{{ opsMetric.containerName }}</span>
            <span v-else-if="opsMetric.target" class="ops-tip-tag">{{ opsMetric.target }}</span>
          </div>
          <div v-if="opsMetric.kind === 'docker' && opsMetric.online" class="ops-tip-rows">
            <span>CPU <b>{{ opsMetric.cpuText || '0.0%' }}</b></span>
            <span>内存 <b>{{ opsMetric.memDetail || opsMetric.memText }}</b></span>
            <span v-if="opsMetric.netText">流量 <b>{{ opsMetric.netText }}</b></span>
            <span v-if="opsMetric.statusText">{{ opsMetric.statusText }}</span>
          </div>
          <div v-else-if="opsMetric.kind === 'tcp'" class="ops-tip-rows">
            <span>{{ opsMetric.online ? `TCP 在线 · ${opsMetric.latencyText}` : 'TCP 连接超时' }}</span>
          </div>
          <div v-else class="ops-tip-rows">
            <span>{{ opsMetric.statusText || stoppedLabel }}</span>
          </div>
        </div>
      </NTooltip>

      <div
        v-else
        class="app-icon-info lg-card"
      >
        <div class="app-icon-info-icon" :style="customCardTint ? { backgroundColor: customCardTint } : undefined">
          <ItemIcon :item-icon="itemInfo?.icon" :fallback-text="itemInfo?.title" force-background="transparent" :size="34" />
        </div>

        <div class="app-icon-info-body">
          <div class="app-icon-info-title" :style="titleColorStyle">
            <NEllipsis :line-clamp="1">
              {{ itemInfo?.title }}
            </NEllipsis>
          </div>
        </div>
      </div>
    </template>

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
/* ===== Capsule Pill Mode (Spacious Icon + Title) ===== */
.app-icon-info {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 48px;
  padding: 6px 14px 6px 8px;
  border-radius: 999px;
}

.app-icon-info:hover {
  transform: translateY(-2px);
}

.app-icon-info-icon {
  width: 34px;
  height: 34px;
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
  font-size: 13.5px;
  font-weight: var(--lg-font-weight-title);
  line-height: 1.3;
  letter-spacing: 0.01em;
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow);
  width: 100%;
}

/* ===== 1D Soft Recessed Ops Slot (Local Services Capsule Only) ===== */
.app-icon-info.has-ops {
  min-height: 56px;
  padding: 7px 13px 7px 9px;
  border-radius: 16px;
  gap: 10px;
}

.app-icon-info.has-ops.is-ops-stopped {
  opacity: 0.80;
}

.app-icon-info.has-ops .app-icon-info-icon {
  width: 36px;
  height: 36px;
}

.app-icon-info.has-ops .app-icon-info-body {
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 4px;
}

.app-ops-slot {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  padding: 1.5px 7px;
  border-radius: 7px;
  background: rgba(0, 0, 0, 0.22);
  border: 1px solid rgba(255, 255, 255, 0.11);
  font-size: 11.5px;
  line-height: 16px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-shadow: var(--lg-text-shadow);
}

.app-ops-pair {
  display: inline-flex;
  align-items: center;
  gap: 2.5px;
  min-width: 0;
  color: rgba(255, 255, 255, 0.90);
}

.app-ops-ico {
  width: 11.5px;
  height: 11.5px;
  flex-shrink: 0;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.72));
}

.app-ops-val {
  letter-spacing: 0.01em;
}

.app-ops-pair.is-cpu .app-ops-ico {
  color: #7dd3fc;
}

.app-ops-pair.is-ram .app-ops-ico {
  color: #6ee7b7;
}

.app-ops-pair.is-tcp .app-ops-ico {
  color: #5eead4;
}

.app-ops-pair.is-tcp .app-ops-val {
  color: rgba(255, 255, 255, 0.84);
}

.app-ops-pair.is-warn .app-ops-ico {
  color: #fcd34d;
}

.app-ops-pair.is-warn .app-ops-val {
  color: #fde68a;
}

.app-ops-pair.is-hot .app-ops-ico,
.app-ops-pair.is-stopped .app-ops-ico {
  color: #fda4af;
}

.app-ops-pair.is-hot .app-ops-val,
.app-ops-pair.is-stopped .app-ops-val {
  color: #fecdd3;
}

.ops-tip {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}

.ops-tip-head {
  display: flex;
  align-items: center;
  gap: 6px;
}

.ops-tip-name {
  font-weight: 700;
  color: #ffffff;
}

.ops-tip-tag {
  padding: 0 5px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.14);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.88);
}

.ops-tip-rows {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
  color: rgba(255, 255, 255, 0.82);
}

.ops-tip-rows b {
  color: #ffffff;
  font-weight: 600;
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
    min-height: 50px;
    padding: 7px 14px 7px 8px;
  }

  .app-icon-info.has-ops {
    min-height: 58px;
    padding: 7px 14px 7px 10px;
  }

  .app-ops-slot {
    font-size: 11.5px;
  }
}

@media (min-width: 2200px) {
  .app-icon-small-title {
    font-size: 13px;
  }

  .app-icon-info-title {
    font-size: 14px;
  }

  .app-icon-info.has-ops {
    min-height: 62px;
  }

  .app-ops-slot {
    font-size: 12px;
    line-height: 16px;
  }

  .app-ops-ico {
    width: 12.5px;
    height: 12.5px;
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

  .app-icon-info.has-ops {
    min-height: 54px;
    padding: 6px 10px 6px 8px;
  }
}
</style>
