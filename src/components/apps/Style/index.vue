<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { UploadFileInfo } from 'naive-ui'
import { NButton, NButtonGroup, NCard, NCollapse, NCollapseItem, NColorPicker, NGrid, NGridItem, NInput, NInputGroup, NPopconfirm, NSelect, NSlider, NSpin, NSwitch, NUpload, NUploadDragger, useMessage } from 'naive-ui'
import { getList } from '@/api/system/file'
import { RoundCardModal } from '@/components/common'
import { useAuthStore, usePanelState } from '@/store'
import { DEFAULT_PRIMARY_GROUP_NAMES, GLASS_PRESETS } from '@/store/modules/panel/helper'
import { set as setUserConfig } from '@/api/panel/userConfig'
import { PanelPanelConfigStyleEnum } from '@/enums/panel'
import { t } from '@/locales'

const authStore = useAuthStore()
const panelState = usePanelState()
const ms = useMessage()
const showWallpaperInput = ref(false)

const wallpaperPickerShow = ref(false)
const wallpaperPickerLoading = ref(false)
const wallpaperList = ref<File.Info[]>([])
const wallpaperCountLabel = computed(() => wallpaperList.value.length)

const glassPresetCards = computed(() => [
  {
    key: 'crystal' as Panel.GlassPreset,
    title: t('apps.baseSettings.glassPresetCrystal'),
    desc: t('apps.baseSettings.glassPresetCrystalDesc'),
    meta: `${GLASS_PRESETS.crystal.opacity}% · ${GLASS_PRESETS.crystal.blur}px`,
  },
  {
    key: 'frosted' as Panel.GlassPreset,
    title: t('apps.baseSettings.glassPresetFrosted'),
    desc: t('apps.baseSettings.glassPresetFrostedDesc'),
    meta: `${GLASS_PRESETS.frosted.opacity}% · ${GLASS_PRESETS.frosted.blur}px`,
  },
  {
    key: 'obsidian' as Panel.GlassPreset,
    title: t('apps.baseSettings.glassPresetObsidian'),
    desc: t('apps.baseSettings.glassPresetObsidianDesc'),
    meta: `${GLASS_PRESETS.obsidian.opacity}% · ${GLASS_PRESETS.obsidian.blur}px`,
  },
])

const webpageDoubleCol = computed({
  get: () => panelState.panelConfig.webpageLayout === 'double',
  set: (val: boolean) => {
    panelState.panelConfig.webpageLayout = val ? 'double' : 'single'
  },
})

const iconShapeOptions = computed(() => [
  { label: t('apps.baseSettings.iconShapeCircle'), value: 'circle' },
  { label: t('apps.baseSettings.iconShapeCrystal'), value: 'crystal' },
  { label: t('apps.baseSettings.iconShapeSquircle'), value: 'squircle' },
])

const primaryGroupNamesText = computed({
  get: () => {
    const list = panelState.panelConfig.primaryGroupNames
    if (Array.isArray(list) && list.length > 0)
      return list.join(', ')
    return DEFAULT_PRIMARY_GROUP_NAMES.join(', ')
  },
  set: (val: string) => {
    const parsed = val
      .split(/[,，、\n]+/)
      .map(s => s.trim())
      .filter(Boolean)
    panelState.panelConfig.primaryGroupNames = parsed.length > 0 ? parsed : [...DEFAULT_PRIMARY_GROUP_NAMES]
  },
})

function applyGlassPreset(key: Panel.GlassPreset) {
  const preset = GLASS_PRESETS[key]
  panelState.panelConfig.glassPreset = preset.key
  panelState.panelConfig.glassOpacity = preset.opacity
  panelState.panelConfig.glassBlur = preset.blur
}

async function loadWallpaperList() {
  wallpaperPickerLoading.value = true
  try {
    const { data } = await getList<Common.ListResponse<File.Info[]>>('wallpaper')
    wallpaperList.value = data.list || []
  }
  finally {
    wallpaperPickerLoading.value = false
  }
}

function openWallpaperPicker() {
  wallpaperPickerShow.value = true
  if (wallpaperList.value.length === 0)
    loadWallpaperList()
}

function formatWallpaperName(name?: string) {
  return String(name || '').replace(/\.(webp|png|jpe?g|gif)$/i, '')
}

function handlePickWallpaper(src: string) {
  panelState.panelConfig.backgroundImageSrc = src
  setUserConfig({ panel: panelState.panelConfig })
  wallpaperPickerShow.value = false
}

const isSaveing = ref(false)

const iconTypeOptions = [
  { label: t('apps.baseSettings.detailIcon'), value: PanelPanelConfigStyleEnum.info },
  { label: t('apps.baseSettings.smallIcon'), value: PanelPanelConfigStyleEnum.icon },
]

const maxWidthUnitOption = [
  { label: 'px', value: 'px' },
  { label: '%', value: '%' },
]

watch(panelState.panelConfig, () => {
  if (!isSaveing.value) {
    isSaveing.value = true
    setTimeout(() => {
      panelState.recordState()
      isSaveing.value = false
      uploadCloud()
    }, 900)
  }
})

function handleUploadBackgroundFinish({
  file,
  event,
}: {
  file: UploadFileInfo
  event?: ProgressEvent
}) {
  const res = JSON.parse((event?.target as XMLHttpRequest).response)
  panelState.panelConfig.backgroundImageSrc = res.data.imageUrl
  return file
}

function uploadCloud() {
  setUserConfig({ panel: panelState.panelConfig }).then((res) => {
    if (res.code === 0)
      ms.success(t('apps.baseSettings.configSaved'))
    else
      ms.error(t('apps.baseSettings.configFailed', { message: res.msg }))
  })
}

function resetPanelConfig() {
  panelState.resetPanelConfig()
  uploadCloud()
}
</script>

<template>
  <div class="style-settings-wrap p-1.5 space-y-3 overflow-auto">
    <!-- 1. 液态玻璃光学材质 -->
    <NCard size="small">
      <div class="section-heading">
        {{ $t('apps.baseSettings.glassAppearance') }}
      </div>

      <div class="preset-grid">
        <button
          v-for="item in glassPresetCards"
          :key="item.key"
          type="button"
          class="preset-card"
          :class="{ 'is-active': panelState.panelConfig.glassPreset === item.key }"
          @click="applyGlassPreset(item.key)"
        >
          <div class="preset-card-top">
            <span class="preset-card-title">{{ item.title }}</span>
            <span class="preset-card-meta">{{ item.meta }}</span>
          </div>
          <div class="preset-card-desc">
            {{ item.desc }}
          </div>
        </button>
      </div>

      <div class="slider-grid mt-4">
        <div class="control-row">
          <div class="control-label">
            <span>{{ $t('apps.baseSettings.glassOpacity') }}</span>
            <span class="value-badge">{{ panelState.panelConfig.glassOpacity ?? 8 }}%</span>
          </div>
          <NSlider v-model:value="panelState.panelConfig.glassOpacity" :min="0" :max="95" :step="1" />
        </div>

        <div class="control-row">
          <div class="control-label">
            <span>{{ $t('apps.baseSettings.glassBlur') }}</span>
            <span class="value-badge">{{ panelState.panelConfig.glassBlur ?? 0 }}px</span>
          </div>
          <NSlider v-model:value="panelState.panelConfig.glassBlur" :min="0" :max="32" :step="1" />
        </div>
      </div>

      <div class="switch-grid mt-3">
        <div class="switch-item">
          <span>{{ $t('apps.baseSettings.groupTrayShow') }}</span>
          <NSwitch v-model:value="panelState.panelConfig.groupTrayShow" />
        </div>
        <div class="switch-item">
          <span>{{ $t('apps.baseSettings.webpageDoubleColumn') }}</span>
          <NSwitch v-model:value="webpageDoubleCol" />
        </div>
      </div>
    </NCard>

    <!-- 2. 壁纸与蒙层 -->
    <NCard size="small">
      <div class="section-heading">
        {{ $t('apps.baseSettings.wallpaper') }}
      </div>

      <NUpload
        action="/api/file/uploadImg?fileType=wallpaper"
        :show-file-list="false"
        name="imgfile"
        :headers="{ token: authStore.token as string }"
        :directory-dnd="true"
        @finish="handleUploadBackgroundFinish"
      >
        <NUploadDragger style="width: 100%; padding: 6px; border-radius: 14px;">
          <div
            class="h-[168px] w-full flex justify-center items-center cursor-pointer rounded-[12px] overflow-hidden"
            :style="{ background: `url(${panelState.panelConfig.backgroundImageSrc}) center / cover no-repeat` }"
          >
            <div class="px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md text-white text-xs font-medium">
              {{ $t('apps.baseSettings.uploadOrDragText') }}
            </div>
          </div>
        </NUploadDragger>
      </NUpload>

      <div class="flex items-center justify-between flex-wrap gap-2 mt-2.5">
        <div class="flex items-center gap-2 text-xs">
          <span>{{ $t('apps.baseSettings.customImageAddress') }}</span>
          <NSwitch v-model:value="showWallpaperInput" size="small" />
        </div>
        <NButton size="small" secondary type="info" @click="openWallpaperPicker">
          选择已上传壁纸（{{ wallpaperCountLabel }}）
        </NButton>
      </div>

      <div v-if="showWallpaperInput" class="mt-2">
        <NInput v-model:value="panelState.panelConfig.backgroundImageSrc" type="text" size="small" clearable />
      </div>

      <div class="slider-grid mt-3">
        <div class="control-row">
          <div class="control-label">
            <span>{{ $t('apps.baseSettings.vague') }}</span>
            <span class="value-badge">{{ panelState.panelConfig.backgroundBlur ?? 0 }}px</span>
          </div>
          <NSlider v-model:value="panelState.panelConfig.backgroundBlur" :step="1" :max="24" />
        </div>

        <div class="control-row">
          <div class="control-label">
            <span>{{ $t('apps.baseSettings.mask') }}</span>
            <span class="value-badge">{{ Math.round((panelState.panelConfig.backgroundMaskNumber ?? 0) * 100) }}%</span>
          </div>
          <NSlider v-model:value="panelState.panelConfig.backgroundMaskNumber" :step="0.05" :max="0.9" />
        </div>
      </div>

      <RoundCardModal v-model:show="wallpaperPickerShow" style="max-width: 860px; width: 92vw;" size="small" title="选择已上传壁纸">
        <div class="min-h-[180px]">
          <div class="flex items-center justify-between mb-3">
            <NButtonGroup size="small">
              <NButton :loading="wallpaperPickerLoading" @click="loadWallpaperList">
                刷新
              </NButton>
            </NButtonGroup>
          </div>

          <NSpin v-show="wallpaperPickerLoading" size="small" />
          <div v-if="!wallpaperPickerLoading && wallpaperList.length === 0" class="opacity-65 text-sm">
            暂无已上传壁纸
          </div>

          <NGrid v-else cols="2 500:3 800:4" :x-gap="10" :y-gap="10">
            <NGridItem v-for="(it, idx) in wallpaperList" :key="`wall-pick-${idx}`">
              <div class="wall-pick-card" @click="handlePickWallpaper(it.src)">
                <div class="wall-pick-thumb" :style="{ background: `url(${it.src}) center / cover no-repeat` }" />
                <div class="wall-pick-name">
                  {{ formatWallpaperName(it.fileName) }}
                </div>
              </div>
            </NGridItem>
          </NGrid>
        </div>
      </RoundCardModal>
    </NCard>

    <!-- 3. 首页模块与图标 -->
    <NCard size="small">
      <div class="section-heading">
        {{ $t('common.icon') }} & 首页模块
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <div class="field-caption">
            {{ $t('apps.baseSettings.iconShape') }}
          </div>
          <NSelect v-model:value="panelState.panelConfig.iconShape" :options="iconShapeOptions" size="small" />
        </div>

        <div>
          <div class="field-caption">
            {{ $t('common.style') }}
          </div>
          <NSelect v-model:value="panelState.panelConfig.iconStyle" :options="iconTypeOptions" size="small" />
        </div>

        <div>
          <div class="field-caption">
            {{ $t('common.textColor') }}
          </div>
          <NColorPicker
            v-model:value="panelState.panelConfig.iconTextColor"
            :show-alpha="false"
            size="small"
            :modes="['hex']"
            :swatches="['#ffffff', '#e2e8f0', '#000000', '#38bdf8', '#a7f3d0']"
          />
        </div>

        <div>
          <div class="field-caption">
            品牌 / 标题文字
          </div>
          <NInput v-model:value="panelState.panelConfig.logoText" size="small" type="text" show-count :maxlength="20" placeholder="Navio" />
        </div>

        <div class="sm:col-span-2 flex items-end">
          <div v-if="panelState.panelConfig.iconStyle === PanelPanelConfigStyleEnum.info" class="switch-item w-full">
            <span>{{ $t('apps.baseSettings.hideDescription') }}</span>
            <NSwitch v-model:value="panelState.panelConfig.iconTextInfoHideDescription" size="small" />
          </div>
          <div v-if="panelState.panelConfig.iconStyle === PanelPanelConfigStyleEnum.icon" class="switch-item w-full">
            <span>{{ $t('apps.baseSettings.hideTitle') }}</span>
            <NSwitch v-model:value="panelState.panelConfig.iconTextIconHideTitle" size="small" />
          </div>
        </div>
      </div>

      <div class="mt-3.5 space-y-2.5 pt-3 border-t border-white/10">
        <div class="switch-item">
          <span>{{ $t('apps.baseSettings.collapseSecondaryGroups') }}</span>
          <NSwitch v-model:value="panelState.panelConfig.collapseSecondaryGroups" size="small" />
        </div>

        <div v-if="panelState.panelConfig.collapseSecondaryGroups !== false">
          <div class="field-caption">
            {{ $t('apps.baseSettings.primaryGroupNames') }}
          </div>
          <NInput
            v-model:value="primaryGroupNamesText"
            size="small"
            type="text"
            placeholder="AI渠道, PT, 其他工具"
          />
        </div>

        <div class="control-row">
          <div class="control-label">
            <span>{{ $t('apps.baseSettings.groupPreviewLimit') }}</span>
            <span class="value-badge">{{ (panelState.panelConfig.groupPreviewLimit ?? 12) === 0 ? '全部展开' : `${panelState.panelConfig.groupPreviewLimit ?? 12} 项` }}</span>
          </div>
          <NSlider v-model:value="panelState.panelConfig.groupPreviewLimit" :min="0" :max="36" :step="2" />
        </div>
      </div>

      <div class="switch-grid mt-3.5">
        <div class="switch-item">
          <span>显示顶部标题与时钟</span>
          <NSwitch v-model:value="panelState.panelConfig.topHeaderShow" size="small" />
        </div>
        <div class="switch-item">
          <span>{{ $t('apps.baseSettings.clockSecondShow') }}</span>
          <NSwitch v-model:value="panelState.panelConfig.clockShowSecond" size="small" />
        </div>
        <div class="switch-item">
          <span>{{ $t('apps.baseSettings.searchBar') }}</span>
          <NSwitch v-model:value="panelState.panelConfig.searchBoxShow" size="small" />
        </div>
        <div v-if="panelState.panelConfig.searchBoxShow" class="switch-item">
          <span>{{ $t('apps.baseSettings.searchBarSearchItem') }}</span>
          <NSwitch v-model:value="panelState.panelConfig.searchBoxSearchIcon" size="small" />
        </div>
        <div class="switch-item">
          <span>显示顶部分组标签栏</span>
          <NSwitch v-model:value="panelState.panelConfig.leftCatalogShow" size="small" />
        </div>
        <div class="switch-item">
          <span>{{ $t('apps.baseSettings.netModeChangeButtonShow') }}</span>
          <NSwitch v-model:value="panelState.panelConfig.netModeChangeButtonShow" size="small" />
        </div>
        <div class="switch-item">
          <span>右侧滚动条</span>
          <NSwitch v-model:value="panelState.panelConfig.rightScrollBarShow" size="small" />
        </div>
      </div>
    </NCard>

    <!-- 4. 可折叠高级布局微调（完整保留老配置兼容） -->
    <NCard size="small">
      <NCollapse>
        <NCollapseItem :title="$t('apps.baseSettings.advancedLayout')" name="advanced">
          <div class="space-y-3 pt-1">
            <div class="flex items-center gap-3 flex-wrap">
              <span class="text-xs opacity-80">{{ $t('apps.baseSettings.maxWidth') }}</span>
              <NInputGroup style="width: 180px;">
                <NInput v-model:value="panelState.panelConfig.maxWidth" size="small" type="number" :maxlength="10" placeholder="1200" />
                <NSelect v-model:value="panelState.panelConfig.maxWidthUnit" :style="{ width: '72px' }" :options="maxWidthUnitOption" size="small" />
              </NInputGroup>
            </div>

            <div class="slider-grid">
              <div class="control-row">
                <div class="control-label">
                  <span>{{ $t('apps.baseSettings.leftRightMargin') }}</span>
                  <span class="value-badge">{{ panelState.panelConfig.marginX ?? 5 }}px</span>
                </div>
                <NSlider v-model:value="panelState.panelConfig.marginX" :step="1" :max="100" />
              </div>

              <div class="control-row">
                <div class="control-label">
                  <span>{{ $t('apps.baseSettings.topMargin') }} (%)</span>
                  <span class="value-badge">{{ panelState.panelConfig.marginTop ?? 10 }}%</span>
                </div>
                <NSlider v-model:value="panelState.panelConfig.marginTop" :step="1" :max="50" />
              </div>

              <div class="control-row">
                <div class="control-label">
                  <span>{{ $t('apps.baseSettings.bottomMargin') }} (%)</span>
                  <span class="value-badge">{{ panelState.panelConfig.marginBottom ?? 10 }}%</span>
                </div>
                <NSlider v-model:value="panelState.panelConfig.marginBottom" :step="1" :max="50" />
              </div>

              <div class="control-row">
                <div class="control-label">
                  <span>上内边距 (px)</span>
                  <span class="value-badge">{{ panelState.panelConfig.paddingTop ?? 0 }}px</span>
                </div>
                <NSlider v-model:value="panelState.panelConfig.paddingTop" :step="2" :max="200" />
              </div>

              <div class="control-row">
                <div class="control-label">
                  <span>下内边距 (px)</span>
                  <span class="value-badge">{{ panelState.panelConfig.paddingBottom ?? 0 }}px</span>
                </div>
                <NSlider v-model:value="panelState.panelConfig.paddingBottom" :step="2" :max="200" />
              </div>

              <div class="control-row">
                <div class="control-label">
                  <span>搜索框下方间距</span>
                  <span class="value-badge">{{ panelState.panelConfig.searchToBelowGapPx ?? 26 }}px</span>
                </div>
                <NSlider v-model:value="panelState.panelConfig.searchToBelowGapPx" :step="1" :max="100" />
              </div>

              <div class="control-row">
                <div class="control-label">
                  <span>顶栏到首分组间距</span>
                  <span class="value-badge">{{ panelState.panelConfig.tabsToFirstGroupGapPx ?? 28 }}px</span>
                </div>
                <NSlider v-model:value="panelState.panelConfig.tabsToFirstGroupGapPx" :step="1" :max="120" />
              </div>

              <div class="control-row">
                <div class="control-label">
                  <span>分组间距</span>
                  <span class="value-badge">{{ panelState.panelConfig.groupToGroupGapPx ?? 24 }}px</span>
                </div>
                <NSlider v-model:value="panelState.panelConfig.groupToGroupGapPx" :step="1" :max="120" />
              </div>

              <div class="control-row">
                <div class="control-label">
                  <span>网页列表行间距</span>
                  <span class="value-badge">{{ panelState.panelConfig.webpageListGapPx ?? 8 }}px</span>
                </div>
                <NSlider v-model:value="panelState.panelConfig.webpageListGapPx" :step="1" :max="30" />
              </div>
            </div>

            <div>
              <div class="field-caption">
                {{ $t('apps.baseSettings.customFooter') }}
              </div>
              <NInput v-model:value="panelState.panelConfig.footerHtml" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" clearable />
            </div>
          </div>
        </NCollapseItem>
      </NCollapse>
    </NCard>

    <!-- 操作栏 -->
    <div class="flex items-center justify-end gap-2 pt-1 pb-2">
      <NPopconfirm @positive-click="resetPanelConfig">
        <template #trigger>
          <NButton size="small" secondary type="error">
            {{ $t('common.reset') }}
          </NButton>
        </template>
        {{ $t('apps.baseSettings.resetWarnText') }}
      </NPopconfirm>

      <NButton size="small" type="primary" @click="uploadCloud">
        {{ $t('common.save') }}
      </NButton>
    </div>
  </div>
</template>

<style scoped>
.section-heading {
  font-size: 13.5px;
  font-weight: 700;
  margin-bottom: 12px;
  opacity: 0.9;
}

.field-caption {
  font-size: 12px;
  opacity: 0.72;
  margin-bottom: 5px;
}

.preset-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.preset-card {
  text-align: left;
  padding: 12px;
  border-radius: 13px;
  border: 1px solid var(--lg-modal-border);
  background: var(--lg-modal-panel-bg);
  color: inherit;
  cursor: pointer;
  transition: all 0.18s ease;
}

.preset-card:hover {
  border-color: rgba(143, 168, 255, 0.45);
  transform: translateY(-1px);
}

.preset-card.is-active {
  border-color: rgba(143, 168, 255, 0.75);
  background: rgba(143, 168, 255, 0.14);
}

.preset-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.preset-card-title {
  font-size: 13.5px;
  font-weight: 700;
}

.preset-card-meta {
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(143, 168, 255, 0.14);
  font-variant-numeric: tabular-nums;
}

.preset-card-desc {
  margin-top: 6px;
  font-size: 11.5px;
  line-height: 1.45;
  opacity: 0.74;
}

.slider-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 18px;
}

.control-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.control-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
}

.value-badge {
  font-size: 11.5px;
  opacity: 0.78;
  font-variant-numeric: tabular-nums;
}

.switch-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 18px;
}

.switch-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 13px;
  padding: 6px 10px;
  border-radius: 10px;
  background: var(--lg-modal-panel-bg);
}

.wall-pick-card {
  border: 1px solid var(--lg-modal-border);
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  background: var(--lg-modal-panel-bg);
  transition: transform 0.16s ease, border-color 0.16s ease;
}

.wall-pick-card:hover {
  transform: translateY(-2px);
  border-color: rgba(143, 168, 255, 0.55);
}

.wall-pick-thumb {
  height: 128px;
  width: 100%;
}

.wall-pick-name {
  padding: 7px 9px;
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (max-width: 640px) {
  .preset-grid,
  .slider-grid,
  .switch-grid {
    grid-template-columns: 1fr;
  }
}
</style>
