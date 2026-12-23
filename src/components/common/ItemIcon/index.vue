<script setup lang="ts">
import { NAvatar } from 'naive-ui'
import { computed, withDefaults } from 'vue'
import { SvgIconOnline } from '@/components/common'

interface Prop {
  itemIcon?: Panel.ItemIcon | null
  size?: number // 默认70
  forceBackground?: string // 强制背景色
}

const props = withDefaults(defineProps<Prop>(), { size: 70 })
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
            class="icon-img-wrapper"
            :style="{ backgroundColor: resolvedBg, ...sizeStyle }"
          >
            <img :src="itemIcon?.src" class="icon-img" alt="icon" loading="lazy">
          </div>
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
