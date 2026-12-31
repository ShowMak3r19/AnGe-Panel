<script setup lang="ts">
import { VueDraggable } from 'vue-draggable-plus'
import { NBackTop, NDropdown, NEllipsis, NModal, NSkeleton, NSpin, useDialog, useMessage } from 'naive-ui'
import { computed, h, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { AppIcon, AppStarter, EditItem } from './components'
import navioLogoSvg from '@/assets/logo.svg'
import { Clock, SearchBox } from '@/components/deskModule'
import { SvgIcon, SvgIconOnline } from '@/components/common'
import { deletes, edit, getListByGroupId, saveSort } from '@/api/panel/itemIcon'
import { getList as getGroupList } from '@/api/panel/itemIconGroup'
import { getLocalOpsMetrics } from '@/api/panel/localOps'
import { set as setUserConfig } from '@/api/panel/userConfig'
import { getList as getFileList } from '@/api/system/file'

import { setTitle, updateLocalUserInfo } from '@/utils/cmn'
import { resolveIconProxyUrl } from '@/utils/iconProxy'
import { useAuthStore, usePanelState } from '@/store'
import { DEFAULT_PRIMARY_GROUP_NAMES, GLASS_PRESETS } from '@/store/modules/panel/helper'
import { PanelPanelConfigStyleEnum, PanelStateNetworkModeEnum } from '@/enums'
import { VisitMode } from '@/enums/auth'
import { router } from '@/router'
import { t } from '@/locales'

interface ItemGroup extends Panel.ItemIconGroup {
  sortStatus?: boolean
  hoverStatus?: boolean
  items?: Panel.ItemInfo[]
}

const ms = useMessage()
const dialog = useDialog()
const panelState = usePanelState()
const authStore = useAuthStore()

const scrollContainerRef = ref<HTMLElement | undefined>(undefined)
const searchBoxRef = ref<{ focusInput?: () => void } | null>(null)
const viewportWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1440)
const viewportHeight = ref(typeof window !== 'undefined' ? window.innerHeight : 900)
const brokenFavicons = ref<Record<number, boolean>>({})

const isMobile = computed(() => viewportWidth.value <= 640)
const isDesktopWide = computed(() => viewportWidth.value >= 900)
const isBentoCapable = computed(() => viewportWidth.value >= 1024)

const responsiveIconSize = computed(() => {
  if (viewportWidth.value <= 520)
    return 54
  if (viewportHeight.value <= 820 && viewportWidth.value >= 900)
    return 46
  if (viewportWidth.value >= 2400)
    return 58
  if (viewportWidth.value >= 1680)
    return 54
  return 50
})

function updateViewportWidth() {
  viewportWidth.value = window.innerWidth
  viewportHeight.value = window.innerHeight
}

const editItemInfoShow = ref<boolean>(false)
const editItemInfoData = ref<Panel.ItemInfo | null>(null)
const editItemGroupType = ref<Panel.GroupType | undefined>()
const windowShow = ref<boolean>(false)
const windowSrc = ref<string>('')
const windowTitle = ref<string>('')
const windowIframeRef = ref(null)
const windowIframeIsLoad = ref<boolean>(false)

const dropdownMenuX = ref(0)
const dropdownMenuY = ref(0)
const dropdownShow = ref(false)
const currentRightSelectItem = ref<Panel.ItemInfo | null>(null)
const currentAddItenIconGroupId = ref<number | undefined>()

const settingModalShow = ref(false)
const brandMenuShow = ref(false)
const moreMenuShow = ref(false)
const skinPanelShow = ref(false)
const quickSearchRevealed = ref(false)

const wallpaperLoading = ref(false)
const wallpaperLoaded = ref(false)
const wallpaperList = ref<File.Info[]>([])

const items = ref<ItemGroup[]>([])
const filterItems = ref<ItemGroup[]>([])
const currentGroupType = ref<Panel.GroupType>('local')
const currentSearchKeyword = ref('')
const groupsCache = ref<Partial<Record<Panel.GroupType, ItemGroup[]>>>({})
const GROUP_TYPE_ORDER: Panel.GroupType[] = ['local', 'website', 'webpage']
const GROUP_TYPE_LABELS: Record<Panel.GroupType, string> = {
  local: '本地服务',
  website: '常用导航',
  webpage: '网页收藏',
}
let crossSearchPreloading = false

// 'all' = 全览流式展示；number = 聚焦展示单个分组（含常用导航中从「更多」选中的旧分组）
const selectedFilterByType = ref<Record<Panel.GroupType, 'all' | number>>({
  local: 'all',
  website: 'all',
  webpage: 'all',
})

const expandedGroupIds = ref<Record<number, boolean>>({})
const collapsedGroupIds = ref<Record<number, boolean>>({})

const selectedFilter = computed({
  get: () => selectedFilterByType.value[currentGroupType.value],
  set: (val: 'all' | number) => {
    selectedFilterByType.value[currentGroupType.value] = val
  },
})

const isSearching = computed(() => {
  return Boolean(currentSearchKeyword.value.trim() && panelState.panelConfig.searchBoxSearchIcon !== false)
})

const primaryGroupNameSet = computed(() => {
  const configured = panelState.panelConfig.primaryGroupNames
  const list = (Array.isArray(configured) && configured.length > 0)
    ? configured
    : DEFAULT_PRIMARY_GROUP_NAMES
  return new Set(list.map(s => String(s || '').trim().toLowerCase()).filter(Boolean))
})

const splitWebsiteGroups = computed(() => {
  if (currentGroupType.value !== 'website' || panelState.panelConfig.collapseSecondaryGroups === false) {
    return {
      primary: items.value,
      secondary: [] as ItemGroup[],
    }
  }

  const nameSet = primaryGroupNameSet.value
  const matched: ItemGroup[] = []
  const rest: ItemGroup[] = []

  for (const g of items.value) {
    const normalized = (g.title || '').trim().toLowerCase()
    if (nameSet.has(normalized))
      matched.push(g)
    else
      rest.push(g)
  }

  // 智能兜底：若当前库里没有任何分组命中主力名称，则展示全部以免空屏
  if (matched.length === 0) {
    return {
      primary: items.value,
      secondary: [] as ItemGroup[],
    }
  }

  return {
    primary: matched,
    secondary: rest,
  }
})

const primaryGroups = computed(() => splitWebsiteGroups.value.primary)
const secondaryGroups = computed(() => splitWebsiteGroups.value.secondary)

const selectedSecondaryGroup = computed<ItemGroup | null>(() => {
  if (typeof selectedFilter.value !== 'number')
    return null
  return secondaryGroups.value.find(g => g.id === selectedFilter.value) ?? null
})

const visibleGroups = computed<ItemGroup[]>(() => {
  if (isSearching.value)
    return filterItems.value
  if (items.value.length === 0)
    return []
  if (selectedFilter.value === 'all')
    return currentGroupType.value === 'website' ? primaryGroups.value : items.value
  const target = items.value.find(g => g.id === selectedFilter.value)
  if (target)
    return [target]
  return currentGroupType.value === 'website' ? primaryGroups.value : items.value
})

const totalMatchedCount = computed<number | null>(() => {
  if (!isSearching.value)
    return null
  return filterItems.value.reduce((acc, g) => acc + (g.items?.length ?? 0), 0)
})

const showSearchBox = computed(() => {
  return panelState.panelConfig.searchBoxShow !== false || quickSearchRevealed.value
})

const currentGlassPresetLabel = computed(() => {
  const preset = panelState.panelConfig.glassPreset || 'crystal'
  if (preset === 'crystal')
    return t('apps.baseSettings.glassPresetCrystal')
  if (preset === 'frosted')
    return t('apps.baseSettings.glassPresetFrosted')
  return t('apps.baseSettings.glassPresetObsidian')
})

const currentGlassShortLabel = computed(() => {
  const preset = panelState.panelConfig.glassPreset || 'crystal'
  if (preset === 'crystal')
    return '极透'
  if (preset === 'frosted')
    return '磨砂'
  return '暗玻'
})

const currentIconShape = computed<Panel.IconShape>(() => {
  const shape = panelState.panelConfig.iconShape
  return (shape === 'squircle' || shape === 'crystal') ? shape : 'circle'
})

const isWebpageDoubleCol = computed(() => {
  return currentGroupType.value === 'webpage' && panelState.panelConfig.webpageLayout === 'double' && isDesktopWide.value
})

const showGroupTray = computed(() => panelState.panelConfig.groupTrayShow === true)
const showLocalOps = computed(() => panelState.panelConfig.localOpsMonitorShow !== false)

const localOpsMetrics = ref<Record<string, Panel.LocalOpsMetric>>({})
let opsPollTimer: ReturnType<typeof setInterval> | null = null
let opsWarmupTimer: ReturnType<typeof setTimeout> | null = null
let opsPollIntervalMs = 8000
let opsFetching = false

function isGroupShowingOps(group: ItemGroup): boolean {
  if (!showLocalOps.value || group.sortStatus)
    return false
  const gt = group.groupType || currentGroupType.value
  return gt === 'local' && getGroupViewStyle(group.id) === 'capsule'
}

const shouldPollLocalOps = computed(() => {
  if (!showLocalOps.value)
    return false
  return visibleGroups.value.some(g => isGroupShowingOps(g))
})

function stopLocalOpsPolling() {
  if (opsPollTimer) {
    clearInterval(opsPollTimer)
    opsPollTimer = null
  }
  if (opsWarmupTimer) {
    clearTimeout(opsWarmupTimer)
    opsWarmupTimer = null
  }
}

async function fetchLocalOpsMetrics(force = false) {
  if (opsFetching)
    return
  if (!force && typeof document !== 'undefined' && document.hidden)
    return
  if (!shouldPollLocalOps.value)
    return

  opsFetching = true
  try {
    const res = await getLocalOpsMetrics<Panel.LocalOpsMetricsResponse>()
    if (res.code === 0 && res.data) {
      localOpsMetrics.value = res.data.metrics || {}
      const nextMs = Math.max(3000, Math.min(120000, (res.data.refreshSeconds || 8) * 1000))
      if (nextMs !== opsPollIntervalMs) {
        opsPollIntervalMs = nextMs
        if (opsPollTimer) {
          clearInterval(opsPollTimer)
          opsPollTimer = setInterval(() => {
            fetchLocalOpsMetrics()
          }, opsPollIntervalMs)
        }
      }
      if (res.data.warmingUp && !opsWarmupTimer) {
        opsWarmupTimer = setTimeout(() => {
          opsWarmupTimer = null
          fetchLocalOpsMetrics(true)
        }, 1800)
      }
    }
  }
  catch {
    // 非 NAS / 离线环境下静默保持原样
  }
  finally {
    opsFetching = false
  }
}

function startLocalOpsPolling() {
  stopLocalOpsPolling()
  fetchLocalOpsMetrics(true)
  opsPollTimer = setInterval(() => {
    fetchLocalOpsMetrics()
  }, opsPollIntervalMs)
}

function handleVisibilityChange() {
  if (typeof document !== 'undefined' && !document.hidden && shouldPollLocalOps.value)
    fetchLocalOpsMetrics(true)
}

watch(shouldPollLocalOps, (active) => {
  if (active)
    startLocalOpsPolling()
  else
    stopLocalOpsPolling()
}, { immediate: true })

const iconShapeOptions: Array<{ key: Panel.IconShape; label: string }> = [
  { key: 'circle', label: '无框圆形' },
  { key: 'crystal', label: '透底方砖' },
  { key: 'squircle', label: '暗玻方砖' },
]

const glassPresetOptions: Array<{ key: Panel.GlassPreset; label: string }> = [
  { key: 'crystal', label: '水晶极透' },
  { key: 'frosted', label: '液态磨砂' },
  { key: 'obsidian', label: '沉稳暗玻' },
]

function getGroupViewStyle(groupId?: number): Panel.GroupViewStyle {
  if (groupId !== undefined) {
    const custom = panelState.panelConfig.groupViewStyles?.[String(groupId)]
    if (custom === 'icon' || custom === 'capsule')
      return custom
  }
  return panelState.panelConfig.iconStyle === PanelPanelConfigStyleEnum.info ? 'capsule' : 'icon'
}

function handleSetGroupViewStyle(groupId: number | undefined, style: Panel.GroupViewStyle) {
  if (groupId === undefined)
    return
  panelState.panelConfig.groupViewStyles = {
    ...(panelState.panelConfig.groupViewStyles || {}),
    [String(groupId)]: style,
  }
  persistQuickPanelSetting()
}

function getPreviewLimitForGroup(group: ItemGroup): number {
  const base = panelState.panelConfig.groupPreviewLimit ?? 16
  if (base <= 0)
    return 0
  const style = getGroupViewStyle(group.id)
  if (style === 'capsule')
    return Math.max(8, Math.min(base, 16))
  return base
}

interface BentoPlacement {
  span: number
  pairedRight: boolean
}

const bentoPlacementList = computed<BentoPlacement[]>(() => {
  const list = visibleGroups.value
  const result: BentoPlacement[] = list.map(() => ({ span: 24, pairedRight: false }))
  if (!isBentoCapable.value || selectedFilter.value !== 'all' || isSearching.value || list.length < 2)
    return result

  const iconCap = viewportWidth.value >= 2200
    ? 22
    : viewportWidth.value >= 1680
      ? 18
      : viewportWidth.value >= 1280
        ? 15
        : 13

  const capsuleCap = viewportWidth.value >= 2200
    ? 10
    : viewportWidth.value >= 1680
      ? 9
      : viewportWidth.value >= 1280
        ? 8
        : 6

  let i = 0
  while (i < list.length) {
    const g1 = list[i]
    if (g1.sortStatus || isGroupCollapsed(g1.id)) {
      i += 1
      continue
    }

    // 网页收藏：相邻两个小分组（<= 6 项）自动 12+12 并排
    if (isWebpageGroup(g1)) {
      const c1 = g1.items?.length ?? 0
      const g2 = list[i + 1]
      if (g2 && isWebpageGroup(g2) && !g2.sortStatus && !isGroupCollapsed(g2.id)) {
        const c2 = g2.items?.length ?? 0
        if (c1 <= 6 && c2 <= 6) {
          result[i] = { span: 12, pairedRight: false }
          result[i + 1] = { span: 12, pairedRight: true }
          i += 2
          continue
        }
      }
      i += 1
      continue
    }

    const s1 = getGroupViewStyle(g1.id)
    const c1 = getDisplayItems(g1).length

    // 图标模式分组：能同排不折行时，智能 3 组或 2 组按比例拼盘
    if (s1 === 'icon') {
      const g2 = list[i + 1]
      const g3 = list[i + 2]

      if (
        g2 && g3
        && !isWebpageGroup(g2) && !isWebpageGroup(g3)
        && !g2.sortStatus && !g3.sortStatus
        && !isGroupCollapsed(g2.id) && !isGroupCollapsed(g3.id)
        && getGroupViewStyle(g2.id) === 'icon'
        && getGroupViewStyle(g3.id) === 'icon'
      ) {
        const c2 = getDisplayItems(g2).length
        const c3 = getDisplayItems(g3).length
        if (c1 + c2 + c3 <= iconCap - 1) {
          const total = Math.max(1, c1 + c2 + c3)
          let span1 = Math.max(6, Math.round((c1 / total) * 24))
          let span2 = Math.max(6, Math.round((c2 / total) * 24))
          let span3 = 24 - span1 - span2
          if (span3 < 6) {
            const diff = 6 - span3
            if (span1 >= span2)
              span1 -= diff
            else
              span2 -= diff
            span3 = 6
          }
          result[i] = { span: span1, pairedRight: false }
          result[i + 1] = { span: span2, pairedRight: true }
          result[i + 2] = { span: span3, pairedRight: true }
          i += 3
          continue
        }
      }

      if (
        g2
        && !isWebpageGroup(g2)
        && !g2.sortStatus
        && !isGroupCollapsed(g2.id)
        && getGroupViewStyle(g2.id) === 'icon'
      ) {
        const c2 = getDisplayItems(g2).length
        if (c1 + c2 <= iconCap && c1 <= iconCap - 4 && c2 <= iconCap - 4) {
          const w1 = c1 + 0.6
          const w2 = c2 + 0.6
          const span1 = Math.max(7, Math.min(17, Math.round((w1 / (w1 + w2)) * 24)))
          result[i] = { span: span1, pairedRight: false }
          result[i + 1] = { span: 24 - span1, pairedRight: true }
          i += 2
          continue
        }
      }
    }

    // 长条胶囊模式：若相邻两组各自 <= 2 行就能在单视觉行内并排（如 9+5 -> 5列+3列），按列数精准分配 24 列
    if (s1 === 'capsule' && c1 <= capsuleCap + 2) {
      const g2 = list[i + 1]
      if (
        g2
        && !isWebpageGroup(g2)
        && !g2.sortStatus
        && !isGroupCollapsed(g2.id)
        && getGroupViewStyle(g2.id) === 'capsule'
      ) {
        const c2 = getDisplayItems(g2).length
        const needCols1 = Math.max(2, Math.ceil(c1 / 2))
        const needCols2 = Math.max(2, Math.ceil(c2 / 2))
        if (c2 <= capsuleCap && needCols1 + needCols2 <= capsuleCap) {
          const span1 = Math.max(8, Math.min(16, Math.round((needCols1 / (needCols1 + needCols2)) * 24)))
          result[i] = { span: span1, pairedRight: false }
          result[i + 1] = { span: 24 - span1, pairedRight: true }
          i += 2
          continue
        }
      }
    }

    i += 1
  }

  return result
})

function getBentoSectionStyle(idx: number) {
  if (!isBentoCapable.value)
    return undefined
  const span = bentoPlacementList.value[idx]?.span ?? 24
  return { gridColumn: `span ${span} / span ${span}` }
}

function getWebpageGridClass(idx: number) {
  if (!isWebpageDoubleCol.value)
    return ''
  const span = bentoPlacementList.value[idx]?.span ?? 24
  if (span < 24)
    return ''
  if (viewportWidth.value >= 1680)
    return 'is-quad-col'
  if (viewportWidth.value >= 1080)
    return 'is-triple-col'
  return 'is-double-col'
}

function isGroupCollapsed(groupId?: number): boolean {
  if (groupId === undefined || isSearching.value || selectedFilter.value !== 'all')
    return false
  return Boolean(collapsedGroupIds.value[groupId])
}

function toggleGroupCollapsed(group: ItemGroup) {
  if (group.id === undefined)
    return
  if (selectedFilter.value !== 'all' || isSearching.value)
    return
  collapsedGroupIds.value[group.id] = !collapsedGroupIds.value[group.id]
}

function isWebpageGroup(group?: ItemGroup | null): boolean {
  if (group?.groupType)
    return group.groupType === 'webpage'
  return currentGroupType.value === 'webpage'
}

function getGroupTypeBadge(group?: ItemGroup | null): string {
  if (!isSearching.value || !group?.groupType || group.groupType === currentGroupType.value)
    return ''
  return GROUP_TYPE_LABELS[group.groupType] || ''
}

function isGroupSliced(group: ItemGroup): boolean {
  if (isSearching.value || selectedFilter.value !== 'all' || isWebpageGroup(group) || group.sortStatus)
    return false
  const limit = getPreviewLimitForGroup(group)
  if (limit <= 0)
    return false
  if (group.id !== undefined && expandedGroupIds.value[group.id])
    return false
  return (group.items?.length ?? 0) > limit
}

function getHiddenCount(group: ItemGroup): number {
  const total = group.items?.length ?? 0
  const limit = getPreviewLimitForGroup(group)
  if (limit <= 0 || total <= limit)
    return 0
  return total - limit
}

function isGroupExpandable(group: ItemGroup): boolean {
  if (isSearching.value || selectedFilter.value !== 'all' || isWebpageGroup(group) || group.sortStatus)
    return false
  const limit = getPreviewLimitForGroup(group)
  return limit > 0 && (group.items?.length ?? 0) > limit
}

function isGroupExpanded(group: ItemGroup): boolean {
  return group.id !== undefined && Boolean(expandedGroupIds.value[group.id])
}

function toggleGroupExpanded(group: ItemGroup) {
  if (group.id === undefined)
    return
  collapsedGroupIds.value[group.id] = false
  expandedGroupIds.value[group.id] = !expandedGroupIds.value[group.id]
}

function getDisplayItems(group: ItemGroup): Panel.ItemInfo[] {
  const list = group.items || []
  if (!isGroupSliced(group))
    return list
  return list.slice(0, getPreviewLimitForGroup(group))
}

function extractDomain(url?: string): string {
  if (!url)
    return ''
  try {
    const normalized = /^https?:\/\//i.test(url) ? url : `https://${url}`
    const host = new URL(normalized).hostname
    return host.replace(/^www\./i, '')
  }
  catch {
    return ''
  }
}

function getWebpageFavicon(item: Panel.ItemInfo): string {
  if (item.icon?.itemType === 2 && item.icon.src)
    return resolveIconProxyUrl(item.icon.src)
  const domain = extractDomain(item.url)
  if (!domain || /^\d+\.\d+\.\d+\.\d+$/.test(domain) || domain === 'localhost')
    return ''
  return `https://${domain}/favicon.ico`
}

function markFaviconBroken(id?: number) {
  if (id)
    brokenFavicons.value[id] = true
}

function persistQuickPanelSetting() {
  panelState.recordState()
  if (authStore.visitMode === VisitMode.VISIT_MODE_LOGIN)
    setUserConfig({ panel: panelState.panelConfig }).catch(() => {})
}

function handleApplyGlassPreset(key: Panel.GlassPreset) {
  const nextPreset = GLASS_PRESETS[key]
  panelState.panelConfig.glassPreset = nextPreset.key
  panelState.panelConfig.glassOpacity = nextPreset.opacity
  panelState.panelConfig.glassBlur = nextPreset.blur
  persistQuickPanelSetting()
}

function handleCycleGlassPreset() {
  const order: Panel.GlassPreset[] = ['crystal', 'frosted', 'obsidian']
  const cur = panelState.panelConfig.glassPreset || 'crystal'
  const nextKey = order[(order.indexOf(cur) + 1) % order.length]
  handleApplyGlassPreset(nextKey)
  ms.info(`${t('apps.baseSettings.glassPreset')}：${currentGlassPresetLabel.value}`)
}

function handleSetIconShape(shape: Panel.IconShape) {
  panelState.panelConfig.iconShape = shape
  persistQuickPanelSetting()
}

function handleToggleGroupTray() {
  panelState.panelConfig.groupTrayShow = !panelState.panelConfig.groupTrayShow
  persistQuickPanelSetting()
}

function handleToggleLocalOpsMonitor() {
  panelState.panelConfig.localOpsMonitorShow = panelState.panelConfig.localOpsMonitorShow === false
  persistQuickPanelSetting()
}

function handleToggleCollapseSecondary() {
  panelState.panelConfig.collapseSecondaryGroups = panelState.panelConfig.collapseSecondaryGroups === false
  moreMenuShow.value = false
  brandMenuShow.value = false
  persistQuickPanelSetting()
}

function handleToggleWebpageLayout() {
  panelState.panelConfig.webpageLayout = panelState.panelConfig.webpageLayout === 'double' ? 'single' : 'double'
  persistQuickPanelSetting()
}

async function loadWallpapers(force = false) {
  if (wallpaperLoading.value || (wallpaperLoaded.value && !force))
    return
  if (authStore.visitMode !== VisitMode.VISIT_MODE_LOGIN)
    return
  wallpaperLoading.value = true
  try {
    const res = await getFileList<Common.ListResponse<File.Info[]>>('wallpaper')
    if (res.code === 0) {
      wallpaperList.value = res.data.list || []
      wallpaperLoaded.value = true
    }
  }
  catch {
    // 访客模式或网络波动时静默忽略
  }
  finally {
    wallpaperLoading.value = false
  }
}

function handleToggleSkinPanel() {
  const next = !skinPanelShow.value
  closeAllPopovers()
  skinPanelShow.value = next
  if (next)
    loadWallpapers()
}

function handlePickWallpaper(src: string) {
  panelState.panelConfig.backgroundImageSrc = src
  persistQuickPanelSetting()
  ms.success('已切换壁纸皮肤')
}

function formatWallpaperName(name?: string) {
  return String(name || '').replace(/\.(webp|png|jpe?g|gif)$/i, '')
}

function handleDockSearchClick() {
  quickSearchRevealed.value = true
  closeAllPopovers()
  if (scrollContainerRef.value)
    scrollContainerRef.value.scrollTo({ top: 0, behavior: 'smooth' })
  nextTick(() => {
    searchBoxRef.value?.focusInput?.()
  })
}

function handleSelectFilter(target: 'all' | number) {
  selectedFilter.value = target
  moreMenuShow.value = false
  if (typeof target === 'number')
    collapsedGroupIds.value[target] = false
  if (scrollContainerRef.value)
    scrollContainerRef.value.scrollTo({ top: 0, behavior: 'smooth' })
}

function closeAllPopovers() {
  brandMenuShow.value = false
  moreMenuShow.value = false
  skinPanelShow.value = false
}

function handleGlobalClick(e: MouseEvent) {
  const el = e.target as HTMLElement | null
  if (!el)
    return
  if (brandMenuShow.value && !el.closest('[data-popover="brand"]'))
    brandMenuShow.value = false
  if (moreMenuShow.value && !el.closest('[data-popover="more"]'))
    moreMenuShow.value = false
  if (skinPanelShow.value && !el.closest('[data-popover="skin"]'))
    skinPanelShow.value = false
}

function handleGlobalKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape')
    closeAllPopovers()
}

function openPage(openMethod: number, url: string, title?: string) {
  switch (openMethod) {
    case 1:
      window.location.href = url
      break
    case 2:
      window.open(url)
      break
    case 3:
      windowShow.value = true
      windowSrc.value = url
      windowTitle.value = title || url
      windowIframeIsLoad.value = true
      break
    default:
      window.open(url)
      break
  }
}

function handleItemClick(itemGroup: ItemGroup, item: Panel.ItemInfo) {
  if (itemGroup.sortStatus) {
    handleEditItem(item)
    return
  }

  let jumpUrl = ''
  if (item)
    jumpUrl = (panelState.networkMode === PanelStateNetworkModeEnum.lan ? item.lanUrl : item.url) as string
  if (!item.lanUrl)
    jumpUrl = item.url

  openPage(item.openMethod, jumpUrl, item.title)
}

function handWindowIframeIdLoad() {
  windowIframeIsLoad.value = false
}

function getList() {
  const targetType = currentGroupType.value
  getGroupList<Common.ListResponse<ItemGroup[]>>(targetType).then(({ code, data }) => {
    if (code === 0) {
      const list = (data.list || []).map(g => ({ ...g, groupType: g.groupType || targetType }))
      groupsCache.value[targetType] = list
      if (currentGroupType.value !== targetType)
        return
      items.value = list
      if (typeof selectedFilter.value === 'number' && !list.some(g => g.id === selectedFilter.value))
        selectedFilter.value = 'all'

      for (let i = 0; i < list.length; i++) {
        const element = list[i]
        if (element.id)
          updateItemIconGroupByNet(i, element.id, targetType)
      }
    }
    refreshFilteredView()
  })
}

function updateItemIconGroupByNet(itemIconGroupIndex: number, itemIconGroupId: number, groupType: Panel.GroupType = currentGroupType.value) {
  getListByGroupId<Common.ListResponse<Panel.ItemInfo[]>>(itemIconGroupId).then((res) => {
    if (res.code === 0) {
      const cached = groupsCache.value[groupType]
      if (cached && cached[itemIconGroupIndex])
        cached[itemIconGroupIndex].items = res.data.list
      if (currentGroupType.value === groupType && items.value[itemIconGroupIndex])
        items.value[itemIconGroupIndex].items = res.data.list
      if (currentSearchKeyword.value)
        itemFrontEndSearch(currentSearchKeyword.value)
    }
  })
}

async function preloadOtherGroupTypes() {
  if (crossSearchPreloading)
    return
  const missing = GROUP_TYPE_ORDER.filter(gt => gt !== currentGroupType.value && !groupsCache.value[gt])
  if (missing.length === 0)
    return
  crossSearchPreloading = true
  try {
    await Promise.all(missing.map(async (gt) => {
      const res = await getGroupList<Common.ListResponse<ItemGroup[]>>(gt)
      if (res.code !== 0)
        return
      const list = (res.data.list || []).map(g => ({ ...g, groupType: g.groupType || gt }))
      groupsCache.value[gt] = list
      await Promise.all(list.map(async (g) => {
        if (!g.id)
          return
        const itemRes = await getListByGroupId<Common.ListResponse<Panel.ItemInfo[]>>(g.id)
        if (itemRes.code === 0)
          g.items = itemRes.data.list
      }))
    }))
    if (currentSearchKeyword.value)
      itemFrontEndSearch(currentSearchKeyword.value)
  }
  finally {
    crossSearchPreloading = false
  }
}

function handleRightMenuSelect(key: string | number) {
  dropdownShow.value = false
  let jumpUrl = panelState.networkMode === PanelStateNetworkModeEnum.lan
    ? currentRightSelectItem.value?.lanUrl
    : currentRightSelectItem.value?.url
  if (!currentRightSelectItem.value?.lanUrl)
    jumpUrl = currentRightSelectItem.value?.url

  switch (key) {
    case 'newWindows':
      if (jumpUrl)
        window.open(jumpUrl)
      break
    case 'copyUrl':
      if (currentRightSelectItem.value?.url)
        copyUrlToClipboard(currentRightSelectItem.value.url)
      break
    case 'copyLanUrl':
    case 'copyWanUrl':
      if (currentRightSelectItem.value?.lanUrl)
        copyUrlToClipboard(currentRightSelectItem.value.lanUrl)
      break
    case 'openWanUrl':
      if (currentRightSelectItem.value)
        openPage(currentRightSelectItem.value.openMethod, currentRightSelectItem.value.url, currentRightSelectItem.value.title)
      break
    case 'openLanUrl':
      if (currentRightSelectItem.value?.lanUrl)
        openPage(currentRightSelectItem.value.openMethod, currentRightSelectItem.value.lanUrl, currentRightSelectItem.value.title)
      break
    case 'edit':
      handleEditItem({ ...currentRightSelectItem.value } as Panel.ItemInfo)
      break
    case 'delete':
      dialog.warning({
        title: t('common.warning'),
        content: t('common.deleteConfirmByName', { name: currentRightSelectItem.value?.title }),
        positiveText: t('common.confirm'),
        negativeText: t('common.cancel'),
        onPositiveClick: () => {
          const itemId = currentRightSelectItem.value?.id as number
          const groupId = currentRightSelectItem.value?.itemIconGroupId as number
          deletes([itemId]).then(({ code, msg }) => {
            if (code === 0) {
              ms.success(t('common.deleteSuccess'))
              removeItemLocal(itemId, groupId)
              refreshFilteredView()
            }
            else {
              ms.error(`${t('common.deleteFail')}:${msg}`)
            }
          })
        },
      })
      break
    default:
      break
  }
}

function sortWebpageItemsInGroup(group: ItemGroup) {
  if (!group.items)
    return
  group.items.sort((a: any, b: any) => {
    const ap = a?.pinned ? 1 : 0
    const bp = b?.pinned ? 1 : 0
    if (bp !== ap)
      return bp - ap
    const at = a?.createdAt ? new Date(a.createdAt).getTime() : 0
    const bt = b?.createdAt ? new Date(b.createdAt).getTime() : 0
    if (bt !== at)
      return bt - at
    return (b?.id ?? 0) - (a?.id ?? 0)
  })
}

function findGroupInAnyTier(groupId: number): { group: ItemGroup; groupType: Panel.GroupType } | null {
  const cur = items.value.find(g => (g.id as number) === groupId)
  if (cur)
    return { group: cur, groupType: cur.groupType || currentGroupType.value }
  for (const gt of GROUP_TYPE_ORDER) {
    const list = groupsCache.value[gt]
    const hit = list?.find(g => (g.id as number) === groupId)
    if (hit)
      return { group: hit, groupType: hit.groupType || gt }
  }
  return null
}

function updatePinnedLocal(itemId: number, groupId: number, pinned: boolean) {
  const found = findGroupInAnyTier(groupId)
  if (!found?.group.items)
    return
  const target = found.group.items.find(it => (it.id as number) === itemId)
  if (!target)
    return
  ;(target as any).pinned = pinned
  sortWebpageItemsInGroup(found.group)
}

function quickTogglePinWebpage(item: Panel.ItemInfo) {
  const itemId = item.id as number
  const groupId = item.itemIconGroupId as number
  const nextPinned = !item.pinned

  updatePinnedLocal(itemId, groupId, nextPinned)

  const newItem = { ...item, pinned: nextPinned }
  edit(newItem).then(({ code, msg }) => {
    if (code === 0) {
      ms.success(nextPinned ? '置顶成功' : '已取消置顶')
      return
    }
    updatePinnedLocal(itemId, groupId, !nextPinned)
    ms.error(`操作失败：${msg}`)
  }).catch((e) => {
    updatePinnedLocal(itemId, groupId, !nextPinned)
    ms.error(`操作失败：${e?.message ?? e}`)
  })
}

function quickEditWebpage(item: Panel.ItemInfo) {
  handleEditItem({ ...item } as Panel.ItemInfo)
}

function quickDeleteWebpage(item: Panel.ItemInfo) {
  const itemId = item.id as number
  const groupId = item.itemIconGroupId as number

  dialog.warning({
    title: t('common.warning'),
    content: t('common.deleteConfirmByName', { name: item.title }),
    positiveText: t('common.confirm'),
    negativeText: t('common.cancel'),
    onPositiveClick: () => {
      deletes([itemId]).then(({ code, msg }) => {
        if (code === 0) {
          ms.success(t('common.deleteSuccess'))
          removeItemLocal(itemId, groupId)
          refreshFilteredView()
        }
        else {
          ms.error(`${t('common.deleteFail')}:${msg}`)
        }
      })
    },
  })
}

function copyUrlToClipboard(url: string) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => {
      ms.success('链接已复制')
    }).catch(() => {
      fallbackCopy(url)
    })
  }
  else {
    fallbackCopy(url)
  }
}

function fallbackCopy(text: string) {
  const textArea = document.createElement('textarea')
  textArea.value = text
  textArea.style.position = 'fixed'
  textArea.style.top = '-9999px'
  document.body.appendChild(textArea)
  textArea.focus()
  textArea.select()
  try {
    document.execCommand('copy')
    ms.success('链接已复制')
  }
  catch {
    ms.error('复制失败，请手动复制')
  }
  document.body.removeChild(textArea)
}

function handleContextMenu(e: MouseEvent, itemGroup: ItemGroup, item: Panel.ItemInfo) {
  if (itemGroup.sortStatus)
    return
  e.preventDefault()
  currentRightSelectItem.value = item
  dropdownShow.value = false
  nextTick().then(() => {
    dropdownShow.value = true
    dropdownMenuX.value = e.clientX
    dropdownMenuY.value = e.clientY
  })
}

function onClickoutside() {
  dropdownShow.value = false
}

function upsertItemLocal(saved: any) {
  const groupId = saved?.itemIconGroupId as number
  if (!groupId)
    return
  const found = findGroupInAnyTier(groupId)
  if (!found)
    return
  const { group, groupType } = found
  if (!group.items)
    group.items = []

  // 若跨分组迁移了条目，先从原所在分组移除
  for (const gt of GROUP_TYPE_ORDER) {
    const list = gt === currentGroupType.value ? items.value : (groupsCache.value[gt] || [])
    for (const g of list) {
      if ((g.id as number) === groupId || !g.items)
        continue
      const oldIdx = g.items.findIndex(it => (it.id as number) === (saved.id as number))
      if (oldIdx >= 0)
        g.items.splice(oldIdx, 1)
    }
  }

  const idx = group.items.findIndex(it => (it.id as number) === (saved.id as number))
  if (idx >= 0)
    group.items.splice(idx, 1, { ...group.items[idx], ...saved })
  else
    group.items.unshift(saved)

  if (groupType === 'webpage')
    sortWebpageItemsInGroup(group)
}

function removeItemLocal(itemId: number, groupId: number) {
  const found = findGroupInAnyTier(groupId)
  if (!found?.group.items)
    return
  const idx = found.group.items.findIndex(it => (it.id as number) === itemId)
  if (idx >= 0)
    found.group.items.splice(idx, 1)
}

function refreshFilteredView() {
  if (currentSearchKeyword.value)
    itemFrontEndSearch(currentSearchKeyword.value)
  else
    filterItems.value = items.value
}

function handleEditSuccess(item: Panel.ItemInfo) {
  upsertItemLocal(item as any)
  refreshFilteredView()
  if (shouldPollLocalOps.value)
    fetchLocalOpsMetrics(true)
}

function handleChangeNetwork(mode: PanelStateNetworkModeEnum) {
  panelState.setNetworkMode(mode)
  if (mode === PanelStateNetworkModeEnum.lan)
    ms.success(t('panelHome.changeToLanModelSuccess'))
  else
    ms.success(t('panelHome.changeToWanModelSuccess'))
}

function handleSaveSort(itemGroup: ItemGroup | null) {
  const saveItems: Common.SortItemRequest[] = []
  if (!itemGroup?.items)
    return

  for (let i = 0; i < itemGroup.items.length; i++) {
    const element = itemGroup.items[i]
    saveItems.push({
      id: element.id as number,
      sort: i + 1,
    })
  }

  saveSort({ itemIconGroupId: itemGroup.id as number, sortItems: saveItems }).then(({ code, msg }) => {
    if (code === 0) {
      for (let i = 0; i < itemGroup.items!.length; i++)
        (itemGroup.items![i] as any).sort = i + 1
      ms.success(t('common.saveSuccess'))
      itemGroup.sortStatus = false
    }
    else {
      ms.error(`${t('common.saveFail')}:${msg}`)
    }
  })
}

function getDropdownMenuOptions() {
  const dropdownMenuOptions: any[] = []
  const renderIconLabel = (label: string, iconName: string) => {
    return h(
      'div',
      { class: 'flex items-center gap-2' },
      [
        h(SvgIcon, { icon: iconName, style: 'font-size: 15px; opacity: 0.85;' }),
        h('span', null, label),
      ],
    )
  }

  dropdownMenuOptions.push({
    label: () => renderIconLabel('打开链接', 'mdi:wan'),
    key: 'newWindows',
  })

  dropdownMenuOptions.push({
    label: () => renderIconLabel('复制链接', 'ion-copy'),
    key: 'copyUrl',
  })

  if (currentRightSelectItem.value?.lanUrl && panelState.networkMode === PanelStateNetworkModeEnum.wan) {
    dropdownMenuOptions.push(
      { label: () => renderIconLabel('打开内网链接', 'material-symbols:lan-outline-rounded'), key: 'openLanUrl' },
      { label: () => renderIconLabel('复制内网链接', 'ion-copy'), key: 'copyLanUrl' },
    )
  }

  if (currentRightSelectItem.value?.lanUrl && panelState.networkMode === PanelStateNetworkModeEnum.lan) {
    dropdownMenuOptions.push(
      { label: () => renderIconLabel('打开外网链接', 'mdi:wan'), key: 'openWanUrl' },
      { label: () => renderIconLabel('复制外网链接', 'ion-copy'), key: 'copyWanUrl' },
    )
  }

  if (authStore.visitMode === VisitMode.VISIT_MODE_LOGIN) {
    dropdownMenuOptions.push(
      { label: () => renderIconLabel(t('common.edit'), 'basil:edit-solid'), key: 'edit' },
      { label: () => renderIconLabel(t('common.delete'), 'material-symbols:delete'), key: 'delete' },
    )
  }

  return dropdownMenuOptions
}

function itemFrontEndSearch(keyword?: string) {
  currentSearchKeyword.value = keyword ?? ''
  const q = currentSearchKeyword.value.trim().toLowerCase()
  if (q !== '' && panelState.panelConfig.searchBoxSearchIcon !== false) {
    preloadOtherGroupTypes()
    const orderedTypes: Panel.GroupType[] = [
      currentGroupType.value,
      ...GROUP_TYPE_ORDER.filter(gt => gt !== currentGroupType.value),
    ]
    const filtered: ItemGroup[] = []
    for (const gt of orderedTypes) {
      const sourceGroups = gt === currentGroupType.value
        ? items.value
        : (groupsCache.value[gt] || [])
      for (let i = 0; i < sourceGroups.length; i++) {
        const group = sourceGroups[i]
        const matched = group.items?.filter((item: Panel.ItemInfo) => {
          return (
            item.title.toLowerCase().includes(q)
            || item.url.toLowerCase().includes(q)
            || (item.lanUrl?.toLowerCase().includes(q) ?? false)
            || (item.description?.toLowerCase().includes(q) ?? false)
          )
        })
        if (matched && matched.length > 0)
          filtered.push({ ...group, groupType: group.groupType || gt, items: matched, hoverStatus: false })
      }
    }
    filterItems.value = filtered
  }
  else {
    filterItems.value = items.value
  }
}

function handleSetSortStatus(itemGroup: ItemGroup | null, sortStatus: boolean) {
  if (!itemGroup)
    return
  if (sortStatus && itemGroup.id !== undefined) {
    collapsedGroupIds.value[itemGroup.id] = false
    expandedGroupIds.value[itemGroup.id] = true
  }
  itemGroup.sortStatus = sortStatus
  if (!sortStatus && itemGroup.id) {
    const idx = items.value.findIndex(g => g.id === itemGroup.id)
    if (idx >= 0)
      updateItemIconGroupByNet(idx, itemGroup.id)
  }
}

function handleEditItem(item: Panel.ItemInfo) {
  editItemInfoData.value = item
  const found = item.itemIconGroupId ? findGroupInAnyTier(item.itemIconGroupId) : null
  editItemGroupType.value = found?.groupType || currentGroupType.value
  editItemInfoShow.value = true
  currentAddItenIconGroupId.value = undefined
}

function handleAddItem(itemIconGroupId?: number) {
  editItemInfoData.value = null
  const found = itemIconGroupId ? findGroupInAnyTier(itemIconGroupId) : null
  editItemGroupType.value = found?.groupType || currentGroupType.value
  editItemInfoShow.value = true
  if (itemIconGroupId)
    currentAddItenIconGroupId.value = itemIconGroupId
}

watch(settingModalShow, (open) => {
  if (!open) {
    groupsCache.value = {}
    wallpaperLoaded.value = false
    getList()
  }
})

function handleSwitchGroupType(groupType: Panel.GroupType) {
  closeAllPopovers()
  if (currentGroupType.value === groupType) {
    selectedFilter.value = 'all'
    if (scrollContainerRef.value)
      scrollContainerRef.value.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  currentGroupType.value = groupType
  if (groupsCache.value[groupType])
    items.value = groupsCache.value[groupType] || []
  getList()
  if (scrollContainerRef.value)
    scrollContainerRef.value.scrollTo({ top: 0, behavior: 'smooth' })
}

function handleOpenSettings() {
  closeAllPopovers()
  if (authStore.visitMode === VisitMode.VISIT_MODE_LOGIN)
    settingModalShow.value = true
  else
    router.push('/login')
}

onMounted(() => {
  updateViewportWidth()
  window.addEventListener('resize', updateViewportWidth)
  document.addEventListener('click', handleGlobalClick)
  document.addEventListener('keydown', handleGlobalKeydown)
  document.addEventListener('visibilitychange', handleVisibilityChange)

  updateLocalUserInfo()
  getList()
  panelState.updatePanelConfigByCloud()

  if (panelState.panelConfig.logoText)
    setTitle(panelState.panelConfig.logoText)
})

onUnmounted(() => {
  stopLocalOpsPolling()
  window.removeEventListener('resize', updateViewportWidth)
  document.removeEventListener('click', handleGlobalClick)
  document.removeEventListener('keydown', handleGlobalKeydown)
  document.removeEventListener('visibilitychange', handleVisibilityChange)
})
</script>

<template>
  <div class="w-full h-full sun-main">
    <!-- 壁纸层（保留 .wallpaper 类与内联 background 规则兼容竖屏自适应 CSS 与 4K 皮肤） -->
    <div
      class="cover wallpaper"
      :style="{
        filter: `blur(${panelState.panelConfig.backgroundBlur || 0}px)`,
        background: `url(${panelState.panelConfig.backgroundImageSrc}) no-repeat`,
        backgroundSize: 'cover',
        backgroundPosition: 'center 22%',
      }"
    />

    <!-- 遮罩与轻氛围渐晕 -->
    <div
      class="mask"
      :style="{ backgroundColor: `rgba(0,0,0,${panelState.panelConfig.backgroundMaskNumber || 0})` }"
    />
    <div class="atmosphere-vignette" />

    <!-- ================================================================ -->
    <!-- 顶角悬浮微胶囊（左上品牌快切 / 右上轻工具，最大化露出 4K 壁纸） -->
    <!-- ================================================================ -->
    <header class="navio-corner-chrome">
      <!-- 左上品牌微胶囊（仅展示新图标 + 应用名） -->
      <div class="navio-corner-anchor" data-popover="brand">
        <button
          type="button"
          class="navio-brand-pill lg-bar"
          @click.stop="brandMenuShow = !brandMenuShow; moreMenuShow = false; skinPanelShow = false"
        >
          <img :src="navioLogoSvg" class="navio-brand-logo" alt="">
          <span class="navio-brand-name">{{ panelState.panelConfig.logoText || 'Navio' }}</span>
          <SvgIconOnline class="text-[13px] opacity-75" icon="solar:alt-arrow-down-linear" />
        </button>

        <transition name="navio-pop">
          <div v-if="brandMenuShow" class="navio-float-menu is-left lg-popover">
            <button
              type="button"
              class="navio-menu-item"
              :class="{ 'is-active': currentGroupType === 'local' }"
              @click="handleSwitchGroupType('local')"
            >
              <SvgIconOnline class="text-[16px]" icon="solar:server-minimalistic-bold-duotone" />
              <span>本地服务</span>
            </button>
            <button
              type="button"
              class="navio-menu-item"
              :class="{ 'is-active': currentGroupType === 'website' }"
              @click="handleSwitchGroupType('website')"
            >
              <SvgIconOnline class="text-[16px]" icon="solar:compass-bold-duotone" />
              <span>常用导航</span>
            </button>
            <button
              type="button"
              class="navio-menu-item"
              :class="{ 'is-active': currentGroupType === 'webpage' }"
              @click="handleSwitchGroupType('webpage')"
            >
              <SvgIconOnline class="text-[16px]" icon="solar:bookmark-square-bold-duotone" />
              <span>网页收藏</span>
            </button>

            <div class="navio-menu-divider" />

            <button
              type="button"
              class="navio-menu-item"
              @click="handleToggleCollapseSecondary"
            >
              <SvgIconOnline class="text-[16px]" icon="solar:folder-with-files-linear" />
              <span class="flex-1 text-left">收纳非主力分组</span>
              <span class="navio-menu-pill">{{ panelState.panelConfig.collapseSecondaryGroups !== false ? '开' : '关' }}</span>
            </button>

            <button
              type="button"
              class="navio-menu-item"
              @click="handleToggleSkinPanel"
            >
              <SvgIconOnline class="text-[16px]" icon="solar:pallete-2-linear" />
              <span>皮肤与外观面板</span>
            </button>

            <button
              v-if="authStore.visitMode === VisitMode.VISIT_MODE_LOGIN"
              type="button"
              class="navio-menu-item"
              @click="handleOpenSettings"
            >
              <SvgIcon class="text-[15px]" icon="majesticons-applications" />
              <span>{{ t('appLauncher.title') }}</span>
            </button>
          </div>
        </transition>
      </div>

      <!-- 右上角极简工具圆钮 -->
      <div class="navio-corner-tools" data-popover="skin">
        <button
          v-if="panelState.panelConfig.netModeChangeButtonShow !== false"
          type="button"
          class="navio-net-pill lg-bar"
          :class="{ 'is-lan': panelState.networkMode === PanelStateNetworkModeEnum.lan }"
          :title="panelState.networkMode === PanelStateNetworkModeEnum.lan ? t('panelHome.changeToWanModel') : t('panelHome.changeToLanModel')"
          @click="handleChangeNetwork(panelState.networkMode === PanelStateNetworkModeEnum.lan ? PanelStateNetworkModeEnum.wan : PanelStateNetworkModeEnum.lan)"
        >
          <span class="navio-net-dot" />
          <span>{{ panelState.networkMode === PanelStateNetworkModeEnum.lan ? '内网' : '公网' }}</span>
        </button>

        <button
          type="button"
          class="navio-circle-btn lg-bar"
          :class="{ 'is-active': skinPanelShow }"
          title="快速换肤与图标外观"
          @click.stop="handleToggleSkinPanel"
        >
          <SvgIconOnline class="text-[17px]" icon="solar:pallete-2-linear" />
        </button>

        <button
          type="button"
          class="navio-circle-btn lg-bar"
          :title="authStore.visitMode === VisitMode.VISIT_MODE_LOGIN ? t('appLauncher.title') : $t('panelHome.goToLogin')"
          @click="handleOpenSettings"
        >
          <SvgIcon
            v-if="authStore.visitMode === VisitMode.VISIT_MODE_LOGIN"
            class="text-[17px]"
            icon="majesticons-applications"
          />
          <SvgIcon
            v-else
            class="text-[18px]"
            icon="material-symbols:account-circle"
          />
        </button>

        <!-- 一键皮肤 / 图标 / 玻璃快速切换浮层 -->
        <transition name="navio-pop">
          <div v-if="skinPanelShow" class="navio-skin-popover lg-popover">
            <div class="skin-pop-header">
              <span class="skin-pop-title">皮肤与外观快切</span>
              <button
                v-if="authStore.visitMode === VisitMode.VISIT_MODE_LOGIN"
                type="button"
                class="skin-pop-link"
                @click="handleOpenSettings"
              >
                全部设置 →
              </button>
            </div>

            <div class="skin-pop-block">
              <div class="skin-pop-label">
                图标形态
              </div>
              <div class="skin-pop-segmented">
                <button
                  v-for="opt in iconShapeOptions"
                  :key="opt.key"
                  type="button"
                  class="skin-seg-btn"
                  :class="{ 'is-active': currentIconShape === opt.key }"
                  @click="handleSetIconShape(opt.key)"
                >
                  {{ opt.label }}
                </button>
              </div>
            </div>

            <div class="skin-pop-block">
              <div class="skin-pop-label">
                液态玻璃材质
              </div>
              <div class="skin-pop-segmented">
                <button
                  v-for="opt in glassPresetOptions"
                  :key="opt.key"
                  type="button"
                  class="skin-seg-btn"
                  :class="{ 'is-active': (panelState.panelConfig.glassPreset || 'crystal') === opt.key }"
                  @click="handleApplyGlassPreset(opt.key)"
                >
                  {{ opt.label }}
                </button>
              </div>
            </div>

            <div class="skin-pop-toggles">
              <button type="button" class="skin-toggle-chip" :class="{ 'is-active': showGroupTray }" @click="handleToggleGroupTray">
                <span>分组玻璃托盘</span>
                <span>{{ showGroupTray ? '开' : '关' }}</span>
              </button>
              <button
                type="button"
                class="skin-toggle-chip"
                :class="{ 'is-active': panelState.panelConfig.collapseSecondaryGroups !== false }"
                @click="handleToggleCollapseSecondary"
              >
                <span>收纳旧分组</span>
                <span>{{ panelState.panelConfig.collapseSecondaryGroups !== false ? '开' : '关' }}</span>
              </button>
              <button
                type="button"
                class="skin-toggle-chip is-full-span"
                :class="{ 'is-active': showLocalOps }"
                @click="handleToggleLocalOpsMonitor"
              >
                <span>本地服务运维微槽</span>
                <span>{{ showLocalOps ? '开' : '关' }}</span>
              </button>
            </div>

            <div v-if="authStore.visitMode === VisitMode.VISIT_MODE_LOGIN" class="skin-pop-block">
              <div class="skin-pop-label-row">
                <span class="skin-pop-label">壁纸皮肤（{{ wallpaperList.length }}）</span>
                <button type="button" class="skin-pop-refresh" @click="loadWallpapers(true)">
                  刷新
                </button>
              </div>

              <div v-if="wallpaperLoading" class="py-4 flex justify-center">
                <NSpin size="small" />
              </div>

              <div v-else-if="wallpaperList.length === 0" class="text-xs text-white/65 py-2">
                暂无已上传壁纸，可在“风格设置”上传
              </div>

              <div v-else class="skin-wall-grid show-native-scrollbar">
                <button
                  v-for="(wall, idx) in wallpaperList"
                  :key="`quick-wall-${idx}`"
                  type="button"
                  class="skin-wall-thumb"
                  :class="{ 'is-active': panelState.panelConfig.backgroundImageSrc === wall.src }"
                  :title="wall.fileName"
                  @click="handlePickWallpaper(wall.src)"
                >
                  <div class="skin-wall-img" :style="{ backgroundImage: `url(${wall.src})` }" />
                  <span class="skin-wall-name">{{ formatWallpaperName(wall.fileName) }}</span>
                </button>
              </div>
            </div>
          </div>
        </transition>
      </div>
    </header>

    <!-- ================================================================ -->
    <!-- 主滚动视口：居中通透流式画布（全平台统一自适应） -->
    <!-- ================================================================ -->
    <div
      ref="scrollContainerRef"
      class="navio-scroll-container"
      :class="panelState.panelConfig.rightScrollBarShow === false ? 'hide-native-scrollbar' : 'show-native-scrollbar'"
    >
      <div class="navio-canvas">
        <!-- 中央首屏焦点：时钟 + 搜索胶囊 + 分类快选胶囊条 -->
        <section class="navio-hero">
          <div v-if="panelState.panelConfig.topHeaderShow !== false" class="navio-hero-clock">
            <Clock :hide-second="!panelState.panelConfig.clockShowSecond" hero />
          </div>

          <div v-if="showSearchBox" class="navio-hero-search">
            <SearchBox ref="searchBoxRef" :match-count="totalMatchedCount" @itemSearch="itemFrontEndSearch" />
          </div>

          <!-- 搜索框下方紧凑分类快选胶囊条 -->
          <nav
            v-if="panelState.panelConfig.leftCatalogShow !== false && items.length > 0 && !isSearching"
            class="navio-filter-strip"
            aria-label="分类快速筛选"
          >
            <!-- 本地服务模式：全部 + 各本地子分组直接展示 -->
            <template v-if="currentGroupType === 'local'">
              <button
                type="button"
                class="navio-filter-pill lg-bar"
                :class="{ 'is-active': selectedFilter === 'all' }"
                @click="handleSelectFilter('all')"
              >
                <span>全部</span>
              </button>

              <button
                v-for="group in items"
                :key="`local-pill-${group.id}`"
                type="button"
                class="navio-filter-pill lg-bar"
                :class="{ 'is-active': selectedFilter === group.id }"
                @click="handleSelectFilter(group.id as number)"
              >
                <span>{{ group.title }}</span>
                <span v-if="group.items" class="navio-filter-count">{{ group.items.length }}</span>
              </button>
            </template>

            <!-- 常用导航模式：全部 + 主力分组 + 更多折叠菜单 -->
            <template v-else-if="currentGroupType === 'website'">
              <button
                type="button"
                class="navio-filter-pill lg-bar"
                :class="{ 'is-active': selectedFilter === 'all' }"
                @click="handleSelectFilter('all')"
              >
                <span>全部</span>
              </button>

              <button
                v-for="group in primaryGroups"
                :key="`pill-${group.id}`"
                type="button"
                class="navio-filter-pill lg-bar"
                :class="{ 'is-active': selectedFilter === group.id }"
                @click="handleSelectFilter(group.id as number)"
              >
                <span>{{ group.title }}</span>
                <span v-if="group.items" class="navio-filter-count">{{ group.items.length }}</span>
              </button>

              <!-- 其余非主力分组无损收纳进「更多」 -->
              <div v-if="secondaryGroups.length > 0" class="navio-more-anchor" data-popover="more">
                <button
                  type="button"
                  class="navio-filter-pill lg-bar"
                  :class="{ 'is-active': Boolean(selectedSecondaryGroup) || moreMenuShow }"
                  @click.stop="moreMenuShow = !moreMenuShow; brandMenuShow = false; skinPanelShow = false"
                >
                  <span>{{ selectedSecondaryGroup ? `更多 · ${selectedSecondaryGroup.title}` : `更多 (${secondaryGroups.length})` }}</span>
                  <SvgIconOnline class="text-[13px] opacity-85" icon="solar:alt-arrow-down-linear" />
                </button>

                <transition name="navio-pop">
                  <div v-if="moreMenuShow" class="navio-float-menu is-more lg-popover">
                    <div class="navio-menu-caption">
                      已收纳的其他分组（无损保留）
                    </div>
                    <button
                      v-for="group in secondaryGroups"
                      :key="`sec-${group.id}`"
                      type="button"
                      class="navio-menu-item"
                      :class="{ 'is-active': selectedFilter === group.id }"
                      @click="handleSelectFilter(group.id as number)"
                    >
                      <span class="truncate flex-1 text-left">{{ group.title }}</span>
                      <span v-if="group.items" class="navio-menu-pill">{{ group.items.length }}</span>
                    </button>
                    <div class="navio-menu-divider" />
                    <button type="button" class="navio-menu-item" @click="handleToggleCollapseSecondary">
                      <SvgIconOnline class="text-[15px]" icon="solar:eye-linear" />
                      <span>全部展示到顶栏</span>
                    </button>
                  </div>
                </transition>
              </div>
            </template>

            <!-- 网页收藏模式：全部收藏 + 各网页分组 + 单双列切换 -->
            <template v-else>
              <button
                type="button"
                class="navio-filter-pill lg-bar"
                :class="{ 'is-active': selectedFilter === 'all' }"
                @click="handleSelectFilter('all')"
              >
                <span>全部收藏</span>
              </button>

              <button
                v-for="group in items"
                :key="`wp-pill-${group.id}`"
                type="button"
                class="navio-filter-pill lg-bar"
                :class="{ 'is-active': selectedFilter === group.id }"
                @click="handleSelectFilter(group.id as number)"
              >
                <span>{{ group.title }}</span>
                <span v-if="group.items" class="navio-filter-count">{{ group.items.length }}</span>
              </button>

              <button
                v-if="isDesktopWide"
                type="button"
                class="navio-filter-pill lg-bar is-utility"
                :title="panelState.panelConfig.webpageLayout === 'double' ? '切换为单列列表' : '切换为多列网格'"
                @click="handleToggleWebpageLayout"
              >
                <SvgIconOnline
                  class="text-[14px]"
                  :icon="panelState.panelConfig.webpageLayout === 'double' ? 'solar:widget-5-linear' : 'solar:list-bold'"
                />
                <span>{{ panelState.panelConfig.webpageLayout === 'double' ? '多列' : '单列' }}</span>
              </button>
            </template>
          </nav>
        </section>

        <!-- ================================================================ -->
        <!-- 主内容区：桌面端智能 24 列 Bento 一屏拼盘 / 移动端自然流式 -->
        <!-- ================================================================ -->
        <main class="navio-sections" :class="{ 'is-bento-grid': isBentoCapable }">
          <!-- 搜索无结果态 -->
          <div v-if="isSearching && visibleGroups.length === 0" class="navio-empty-state lg-tray">
            <SvgIconOnline class="text-4xl opacity-80" icon="solar:magnifer-zoom-out-linear" />
            <div class="text-sm font-semibold mt-3">
              没有找到与 “{{ currentSearchKeyword }}” 匹配的条目
            </div>
          </div>

          <section
            v-for="(itemGroup, idx) in visibleGroups"
            :key="itemGroup.id ?? idx"
            class="navio-group-section item-list"
            :class="[
              showGroupTray ? 'lg-tray navio-section-tray' : 'navio-section-open',
              itemGroup.sortStatus ? 'is-sorting' : '',
              bentoPlacementList[idx]?.pairedRight && !showGroupTray ? 'is-bento-paired-right' : '',
            ]"
            :style="getBentoSectionStyle(idx)"
          >
            <!-- 分组头部：折叠箭头 + 组名 + 数量 | 右侧：图标/长条切换 + 展开更多 + 添加/排序 -->
            <div class="navio-group-header">
              <div class="navio-group-title-wrap">
                <button
                  type="button"
                  class="navio-group-toggle-btn"
                  :class="{ 'is-clickable': selectedFilter === 'all' && !isSearching }"
                  @click="toggleGroupCollapsed(itemGroup)"
                >
                  <SvgIconOnline
                    v-if="selectedFilter === 'all' && !isSearching"
                    class="text-[14px] opacity-85 transition-transform duration-200"
                    :class="{ '-rotate-90': isGroupCollapsed(itemGroup.id) }"
                    icon="solar:alt-arrow-down-linear"
                  />
                  <h2 class="navio-group-title">
                    {{ itemGroup.title }}
                  </h2>
                </button>
                <span v-if="itemGroup.items" class="navio-group-count">
                  {{ itemGroup.items.length }}
                </span>
                <span v-if="getGroupTypeBadge(itemGroup)" class="navio-group-type-tag">
                  {{ getGroupTypeBadge(itemGroup) }}
                </span>
                <button
                  v-if="selectedFilter !== 'all' && !isSearching"
                  type="button"
                  class="navio-back-all-btn"
                  @click="handleSelectFilter('all')"
                >
                  ← 返回全览
                </button>
              </div>

              <div class="navio-group-controls">
                <!-- 本地服务 / 常用导航分组：每组独立的 图标 | 长条 切换 -->
                <div
                  v-if="!isWebpageGroup(itemGroup) && !itemGroup.sortStatus"
                  class="navio-view-switch lg-bar"
                >
                  <button
                    type="button"
                    class="navio-view-btn"
                    :class="{ 'is-active': getGroupViewStyle(itemGroup.id) === 'icon' }"
                    @click="handleSetGroupViewStyle(itemGroup.id, 'icon')"
                  >
                    <SvgIconOnline class="text-[13px]" icon="solar:widget-4-linear" />
                    <span>图标</span>
                  </button>
                  <button
                    type="button"
                    class="navio-view-btn"
                    :class="{ 'is-active': getGroupViewStyle(itemGroup.id) === 'capsule' }"
                    @click="handleSetGroupViewStyle(itemGroup.id, 'capsule')"
                  >
                    <SvgIconOnline class="text-[13px]" icon="solar:hamburger-menu-linear" />
                    <span>长条</span>
                  </button>
                </div>

                <!-- 全览限行时的一键展开/收起 -->
                <button
                  v-if="isGroupExpandable(itemGroup) && !isGroupCollapsed(itemGroup.id)"
                  type="button"
                  class="navio-expand-btn lg-bar"
                  @click="toggleGroupExpanded(itemGroup)"
                >
                  <span>{{ isGroupExpanded(itemGroup) ? '收起' : `展开 +${getHiddenCount(itemGroup)}` }}</span>
                </button>

                <!-- 排序保存操作 -->
                <template v-if="itemGroup.sortStatus">
                  <button type="button" class="navio-mini-btn is-primary" @click="handleSaveSort(itemGroup)">
                    <SvgIcon class="text-sm" icon="material-symbols:save" />
                    <span>{{ $t('common.saveSort') }}</span>
                  </button>
                  <button type="button" class="navio-mini-btn" @click="handleSetSortStatus(itemGroup, false)">
                    <span>{{ $t('common.cancel') }}</span>
                  </button>
                </template>

                <!-- 管理员快速新增与排序 -->
                <template v-else-if="authStore.visitMode === VisitMode.VISIT_MODE_LOGIN">
                  <button
                    type="button"
                    class="navio-icon-action"
                    :title="t('common.add')"
                    @click="handleAddItem(itemGroup.id)"
                  >
                    <SvgIcon class="text-[15px]" icon="typcn:plus" />
                  </button>
                  <button
                    type="button"
                    class="navio-icon-action"
                    :title="t('common.sort')"
                    @click="handleSetSortStatus(itemGroup, true)"
                  >
                    <SvgIcon class="text-[14px]" icon="ri:drag-drop-line" />
                  </button>
                </template>
              </div>
            </div>

            <!-- 分组主体内容 -->
            <div v-if="!isGroupCollapsed(itemGroup.id)">
              <!-- 网页收藏分组 -->
              <div v-if="isWebpageGroup(itemGroup)">
                <div v-if="itemGroup.items">
                  <VueDraggable
                    v-model="itemGroup.items"
                    item-key="id"
                    :animation="260"
                    class="webpage-list-container"
                    :class="getWebpageGridClass(idx)"
                    :style="{ gap: `${isDesktopWide ? Math.min(panelState.panelConfig.webpageListGapPx ?? 7, 7) : (panelState.panelConfig.webpageListGapPx ?? 8)}px` }"
                    filter=".not-drag"
                    :disabled="!itemGroup.sortStatus"
                  >
                    <div
                      v-for="(item, index) in itemGroup.items"
                      :key="item.id ?? index"
                      class="webpage-row lg-card group"
                      :class="[
                        itemGroup.sortStatus ? 'cursor-move' : 'cursor-pointer',
                        item.pinned ? 'is-pinned' : '',
                      ]"
                      :title="item.description || item.title"
                      @click="handleItemClick(itemGroup, item)"
                      @contextmenu="(e) => handleContextMenu(e, itemGroup, item)"
                    >
                      <div class="webpage-row-leading">
                        <img
                          v-if="getWebpageFavicon(item) && !brokenFavicons[item.id || 0]"
                          :src="getWebpageFavicon(item)"
                          class="webpage-favicon"
                          alt=""
                          loading="lazy"
                          @error="markFaviconBroken(item.id)"
                        >
                        <span v-else class="webpage-fallback-dot" :class="{ 'is-pinned': item.pinned }" />
                      </div>

                      <div class="webpage-row-main">
                        <NEllipsis
                          class="webpage-title"
                          :tooltip="{
                            content: item.title,
                            placement: 'bottom',
                            style: { maxWidth: 'min(90vw, 680px)', whiteSpace: 'normal', wordBreak: 'break-all' },
                          }"
                          :line-clamp="1"
                        >
                          {{ item.title }}
                        </NEllipsis>

                        <div class="webpage-meta-pills">
                          <span v-if="item.pinned" class="webpage-pin-badge">
                            <SvgIconOnline class="text-[11px]" icon="mdi:pin" />
                            <span>置顶</span>
                          </span>
                          <span v-if="!isMobile && extractDomain(item.url)" class="webpage-domain-chip">
                            {{ extractDomain(item.url) }}
                          </span>
                        </div>
                      </div>

                      <div
                        v-if="!itemGroup.sortStatus && authStore.visitMode === VisitMode.VISIT_MODE_LOGIN"
                        class="webpage-row-actions"
                        :class="{ 'is-mobile-visible': isMobile }"
                      >
                        <button
                          type="button"
                          class="webpage-action-btn"
                          :class="{ 'is-active': item.pinned }"
                          :title="item.pinned ? '取消置顶' : '置顶'"
                          @click.stop="quickTogglePinWebpage(item)"
                        >
                          <SvgIconOnline class="text-[14px]" :icon="item.pinned ? 'mdi:pin-off' : 'mdi:pin'" />
                        </button>
                        <button
                          type="button"
                          class="webpage-action-btn"
                          :title="t('common.edit')"
                          @click.stop="quickEditWebpage(item)"
                        >
                          <SvgIcon class="text-[13px]" icon="basil:edit-solid" />
                        </button>
                        <button
                          type="button"
                          class="webpage-action-btn is-danger"
                          :title="t('common.delete')"
                          @click.stop="quickDeleteWebpage(item)"
                        >
                          <SvgIcon class="text-[14px]" icon="material-symbols:delete" />
                        </button>
                      </div>
                    </div>

                    <div
                      v-if="itemGroup.items.length === 0"
                      class="not-drag webpage-empty-add"
                      @click="handleAddItem(itemGroup.id)"
                    >
                      <SvgIcon class="text-base" icon="typcn:plus" />
                      <span>{{ $t('common.add') }}</span>
                    </div>
                  </VueDraggable>
                </div>
              </div>

              <!-- 网站导航分组：按组支持 长条胶囊 / 暗玻方砖图标 两种高颜值形态 -->
              <div v-else-if="itemGroup.items">
                <!-- 排序态：始终完整渲染并绑定 VueDraggable，防止局部切片造成丢失 -->
                <VueDraggable
                  v-if="itemGroup.sortStatus"
                  v-model="itemGroup.items"
                  item-key="id"
                  :animation="260"
                  :class="getGroupViewStyle(itemGroup.id) === 'capsule' ? 'navio-capsule-grid' : 'navio-icon-grid'"
                  filter=".not-drag"
                >
                  <div
                    v-for="(item, index) in itemGroup.items"
                    :key="item.id ?? index"
                    :title="item.description"
                  >
                    <AppIcon
                      class="cursor-move"
                      :item-info="item"
                      :size="responsiveIconSize"
                      :icon-text-color="panelState.panelConfig.iconTextColor"
                      :icon-text-info-hide-description="panelState.panelConfig.iconTextInfoHideDescription || false"
                      :icon-text-icon-hide-title="panelState.panelConfig.iconTextIconHideTitle || false"
                      :display-style="getGroupViewStyle(itemGroup.id) === 'capsule' ? PanelPanelConfigStyleEnum.info : PanelPanelConfigStyleEnum.icon"
                      :is-mobile="isMobile"
                      @click="handleItemClick(itemGroup, item)"
                    />
                  </div>
                </VueDraggable>

                <!-- 常规浏览态 -->
                <div
                  v-else
                  :class="[
                    getGroupViewStyle(itemGroup.id) === 'capsule' ? 'navio-capsule-grid' : 'navio-icon-grid',
                    isGroupShowingOps(itemGroup) ? 'is-ops-capsule-grid' : '',
                  ]"
                >
                  <div
                    v-for="(item, index) in getDisplayItems(itemGroup)"
                    :key="item.id ?? index"
                    :title="isGroupShowingOps(itemGroup) && item.id && localOpsMetrics[String(item.id)] ? undefined : (item.description || item.title)"
                    @contextmenu="(e) => handleContextMenu(e, itemGroup, item)"
                  >
                    <AppIcon
                      class="cursor-pointer"
                      :item-info="item"
                      :size="responsiveIconSize"
                      :icon-text-color="panelState.panelConfig.iconTextColor"
                      :icon-text-info-hide-description="panelState.panelConfig.iconTextInfoHideDescription || false"
                      :icon-text-icon-hide-title="panelState.panelConfig.iconTextIconHideTitle || false"
                      :display-style="getGroupViewStyle(itemGroup.id) === 'capsule' ? PanelPanelConfigStyleEnum.info : PanelPanelConfigStyleEnum.icon"
                      :is-mobile="isMobile"
                      :show-ops="isGroupShowingOps(itemGroup)"
                      :ops-metric="item.id ? localOpsMetrics[String(item.id)] : undefined"
                      @click="handleItemClick(itemGroup, item)"
                    />
                  </div>

                  <div v-if="itemGroup.items.length === 0" class="not-drag">
                    <AppIcon
                      class="cursor-pointer"
                      :item-info="{ icon: { itemType: 3, text: 'subway:add' }, title: t('common.add'), url: '', openMethod: 0 }"
                      :size="responsiveIconSize"
                      :icon-text-color="panelState.panelConfig.iconTextColor"
                      :icon-text-info-hide-description="panelState.panelConfig.iconTextInfoHideDescription || false"
                      :icon-text-icon-hide-title="panelState.panelConfig.iconTextIconHideTitle || false"
                      :display-style="getGroupViewStyle(itemGroup.id) === 'capsule' ? PanelPanelConfigStyleEnum.info : PanelPanelConfigStyleEnum.icon"
                      :is-mobile="isMobile"
                      @click="handleAddItem(itemGroup.id)"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <div v-if="panelState.panelConfig.footerHtml" class="mt-8 footer text-center text-white/80 text-xs" v-html="panelState.panelConfig.footerHtml" />
      </div>
    </div>

    <!-- ================================================================ -->
    <!-- 底部居中悬浮玻璃 Dock（本地服务 / 常用导航 / 网页收藏 + 快捷工具） -->
    <!-- ================================================================ -->
    <div class="navio-dock-wrap">
      <nav class="navio-dock lg-bar" aria-label="快捷导航坞">
        <button
          type="button"
          class="dock-mode-btn"
          :class="{ 'is-active': currentGroupType === 'local' }"
          @click="handleSwitchGroupType('local')"
        >
          <SvgIconOnline class="text-[17px]" icon="solar:server-minimalistic-bold-duotone" />
          <span class="dock-btn-label">本地服务</span>
        </button>

        <button
          type="button"
          class="dock-mode-btn"
          :class="{ 'is-active': currentGroupType === 'website' }"
          @click="handleSwitchGroupType('website')"
        >
          <SvgIconOnline class="text-[17px]" icon="solar:compass-bold-duotone" />
          <span class="dock-btn-label">常用导航</span>
        </button>

        <button
          type="button"
          class="dock-mode-btn"
          :class="{ 'is-active': currentGroupType === 'webpage' }"
          @click="handleSwitchGroupType('webpage')"
        >
          <SvgIconOnline class="text-[17px]" icon="solar:bookmark-square-bold-duotone" />
          <span class="dock-btn-label">网页收藏</span>
        </button>

        <span class="dock-divider" aria-hidden="true" />

        <button
          type="button"
          class="dock-icon-btn"
          title="聚焦搜索 (/)"
          @click="handleDockSearchClick"
        >
          <SvgIconOnline class="text-[17px]" icon="solar:magnifer-linear" />
        </button>

        <button
          type="button"
          class="dock-icon-btn is-mobile-hide"
          :class="{ 'is-active': skinPanelShow }"
          data-popover="skin"
          title="壁纸皮肤与图标形态"
          @click.stop="handleToggleSkinPanel"
        >
          <SvgIconOnline class="text-[17px]" icon="solar:pallete-2-linear" />
        </button>

        <button
          type="button"
          class="dock-icon-btn"
          :title="`${t('apps.baseSettings.glassPreset')}：${currentGlassPresetLabel}（点击切换）`"
          @click="handleCycleGlassPreset"
        >
          <SvgIconOnline class="text-[17px]" icon="solar:layers-minimalistic-linear" />
          <span class="dock-glass-badge">{{ currentGlassShortLabel }}</span>
        </button>

        <button
          type="button"
          class="dock-icon-btn is-mobile-hide"
          :title="authStore.visitMode === VisitMode.VISIT_MODE_LOGIN ? t('appLauncher.title') : $t('panelHome.goToLogin')"
          @click="handleOpenSettings"
        >
          <SvgIcon
            v-if="authStore.visitMode === VisitMode.VISIT_MODE_LOGIN"
            class="text-[16px]"
            icon="majesticons-applications"
          />
          <SvgIcon
            v-else
            class="text-[17px]"
            icon="material-symbols:account-circle"
          />
        </button>
      </nav>
    </div>

    <!-- 右键菜单 -->
    <NDropdown
      placement="bottom-start"
      trigger="manual"
      :x="dropdownMenuX"
      :y="dropdownMenuY"
      :options="getDropdownMenuOptions()"
      :show="dropdownShow"
      :on-clickoutside="onClickoutside"
      @select="handleRightMenuSelect"
    />

    <!-- 返回顶部液态玻璃圆钮 -->
    <NBackTop
      :listen-to="() => scrollContainerRef"
      :right="20"
      :bottom="24"
      style="background-color: transparent; border: none; box-shadow: none;"
    >
      <div class="navio-backtop lg-bar" title="返回顶部">
        <SvgIcon class="text-white text-lg" icon="icon-park-outline:to-top" />
      </div>
    </NBackTop>

    <!-- 系统应用与条目编辑弹窗 -->
    <AppStarter v-model:visible="settingModalShow" />

    <EditItem
      v-model:visible="editItemInfoShow"
      :item-info="editItemInfoData"
      :item-group-id="currentAddItenIconGroupId"
      :group-type="editItemGroupType || currentGroupType"
      @done="handleEditSuccess"
    />

    <!-- 内嵌预览窗口 -->
    <NModal
      v-model:show="windowShow"
      :mask-closable="false"
      preset="card"
      style="max-width: 1040px; height: 640px; border-radius: 20px;"
      :bordered="true"
      size="small"
      role="dialog"
      aria-modal="true"
    >
      <template #header>
        <div class="flex items-center gap-3">
          <span class="font-semibold">{{ windowTitle }}</span>
          <NSpin v-if="windowIframeIsLoad" size="small" />
        </div>
      </template>
      <div class="w-full h-full rounded-2xl overflow-hidden border border-white/15">
        <div v-if="windowIframeIsLoad" class="flex flex-col p-5 gap-4">
          <NSkeleton height="44px" width="100%" class="rounded-lg" />
          <NSkeleton height="180px" width="100%" class="rounded-lg" />
          <NSkeleton height="180px" width="100%" class="rounded-lg" />
        </div>
        <iframe
          v-show="!windowIframeIsLoad"
          id="windowIframeId"
          ref="windowIframeRef"
          :src="windowSrc"
          class="w-full h-full"
          frameborder="0"
          @load="handWindowIframeIdLoad"
        />
      </div>
    </NModal>
  </div>
</template>

<style>
body,
html {
  overflow: hidden;
  background-color: #121118;
}
</style>

<style scoped>
.sun-main {
  position: relative;
  user-select: none;
  overflow: hidden;
}

.cover {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: scale(1.03);
  will-change: transform;
}

.mask {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.atmosphere-vignette {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    rgba(10, 12, 20, 0.28) 0%,
    transparent 24%,
    transparent 76%,
    rgba(10, 12, 20, 0.34) 100%
  );
}

/* =========================================================================
 * Floating Top Corners (Nexus Minimal Chrome)
 * ========================================================================= */
.navio-corner-chrome {
  position: fixed;
  top: 16px;
  left: 20px;
  right: 20px;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;
}

.navio-corner-anchor,
.navio-corner-tools {
  position: relative;
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 8px;
}

.navio-brand-pill {
  height: 36px;
  padding: 0 12px 0 10px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--lg-ink-1);
  font-size: 13.5px;
  font-weight: 700;
  text-shadow: var(--lg-text-shadow);
  cursor: pointer;
  transition: transform 0.18s ease, border-color 0.18s ease, background-color 0.18s ease;
}

.navio-brand-pill:hover {
  border-color: var(--lg-border-hover);
}

.navio-brand-logo {
  width: 20px;
  height: 20px;
  display: block;
  flex-shrink: 0;
  filter: drop-shadow(0 2px 6px rgba(56, 189, 248, 0.34));
}

.navio-brand-name {
  letter-spacing: 0.03em;
}

.navio-net-pill {
  height: 36px;
  padding: 0 12px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow);
  cursor: pointer;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

.navio-net-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #38bdf8;
  box-shadow: 0 0 8px rgba(56, 189, 248, 0.75);
}

.navio-net-pill.is-lan {
  color: #a7f3d0;
  border-color: rgba(167, 243, 208, 0.36);
}

.navio-net-pill.is-lan .navio-net-dot {
  background: #34d399;
  box-shadow: 0 0 8px rgba(52, 211, 153, 0.85);
}

.navio-circle-btn {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--lg-ink-1);
  cursor: pointer;
  transition: transform 0.18s ease, border-color 0.18s ease, background-color 0.18s ease;
}

.navio-circle-btn:hover,
.navio-circle-btn.is-active {
  border-color: var(--lg-border-hover);
  background: rgba(255, 255, 255, 0.22);
}

/* Floating Popovers */
.navio-float-menu {
  position: absolute;
  top: calc(100% + 8px);
  min-width: 210px;
  padding: 6px;
  border-radius: 16px;
  z-index: 60;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.navio-float-menu.is-left {
  left: 0;
}

.navio-float-menu.is-more {
  right: 0;
  min-width: 220px;
  max-height: 320px;
  overflow-y: auto;
}

.navio-menu-caption {
  padding: 5px 10px 4px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.62);
}

.navio-menu-item {
  width: 100%;
  min-height: 34px;
  padding: 6px 10px;
  border-radius: 10px;
  border: 0;
  background: transparent;
  color: #f4f1fa;
  font-size: 13px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.navio-menu-item:hover {
  background: rgba(255, 255, 255, 0.12);
}

.navio-menu-item.is-active {
  background: rgba(255, 255, 255, 0.20);
  color: #ffffff;
  font-weight: 600;
}

.navio-menu-pill {
  font-size: 11px;
  padding: 1px 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  font-variant-numeric: tabular-nums;
}

.navio-menu-divider {
  height: 1px;
  margin: 4px 6px;
  background: rgba(255, 255, 255, 0.12);
}

/* Quick Skin & Appearance Popover */
.navio-skin-popover {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: min(92vw, 336px);
  padding: 14px;
  border-radius: 20px;
  z-index: 70;
  display: flex;
  flex-direction: column;
  gap: 12px;
  color: #f5f3fa;
}

.skin-pop-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.skin-pop-title {
  font-size: 13.5px;
  font-weight: 700;
}

.skin-pop-link {
  border: 0;
  background: transparent;
  color: #a5b4fc;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.skin-pop-link:hover {
  text-decoration: underline;
}

.skin-pop-block {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.skin-pop-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.skin-pop-label {
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.68);
  font-weight: 600;
}

.skin-pop-refresh {
  border: 0;
  background: transparent;
  color: rgba(255, 255, 255, 0.72);
  font-size: 11.5px;
  cursor: pointer;
}

.skin-pop-refresh:hover {
  color: #ffffff;
}

.skin-pop-segmented {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
  padding: 3px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.skin-seg-btn {
  height: 30px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: rgba(255, 255, 255, 0.8);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.skin-seg-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.skin-seg-btn.is-active {
  background: rgba(255, 255, 255, 0.24);
  color: #ffffff;
  font-weight: 700;
}

.skin-pop-toggles {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}

.skin-toggle-chip {
  height: 32px;
  padding: 0 10px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.85);
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: all 0.15s ease;
}

.skin-toggle-chip.is-active {
  background: rgba(143, 168, 255, 0.22);
  border-color: rgba(143, 168, 255, 0.55);
  color: #ffffff;
}

.skin-toggle-chip.is-full-span {
  grid-column: 1 / -1;
}

.skin-wall-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  max-height: 196px;
  overflow-y: auto;
  padding-right: 2px;
}

.skin-wall-thumb {
  border-radius: 11px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  padding: 0;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.16s ease, transform 0.16s ease;
}

.skin-wall-thumb:hover {
  transform: translateY(-1px);
  border-color: rgba(255, 255, 255, 0.42);
}

.skin-wall-thumb.is-active {
  border-color: #93c5fd;
  box-shadow: 0 0 0 1px rgba(147, 197, 253, 0.6);
}

.skin-wall-img {
  height: 62px;
  width: 100%;
  background-size: cover;
  background-position: center;
}

.skin-wall-name {
  display: block;
  padding: 4px 7px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.86);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* =========================================================================
 * Main Scrollable Flowing Canvas
 * ========================================================================= */
.navio-scroll-container {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
}

@media (min-width: 769px) {
  .navio-scroll-container {
    scrollbar-width: none;
  }

  .navio-scroll-container::-webkit-scrollbar {
    width: 0;
    height: 0;
  }
}

.navio-canvas {
  width: 100%;
  max-width: min(95vw, 1380px);
  margin: 0 auto;
  padding: 20px 22px 66px;
  box-sizing: border-box;
}

/* Centered Hero */
.navio-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 9px;
  margin-bottom: 14px;
}

.navio-hero-clock {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.navio-hero-search {
  width: 100%;
  max-width: 540px;
}

.navio-filter-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 7px;
  max-width: 1060px;
}

.navio-more-anchor {
  position: relative;
}

.navio-filter-pill {
  height: 28px;
  padding: 0 11px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--lg-ink-2);
  font-size: 12px;
  font-weight: 600;
  text-shadow: var(--lg-text-shadow);
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease, transform 0.16s ease;
}

.navio-filter-pill:hover {
  color: #ffffff;
  border-color: var(--lg-border-hover);
  transform: translateY(-1px);
}

.navio-filter-pill.is-active {
  color: #ffffff;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.48);
  box-shadow: 0 6px 18px -10px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.42);
}

.navio-filter-count {
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
}

/* =========================================================================
 * Group Sections & Smart 24-Col Bento Grids
 * ========================================================================= */
.navio-sections {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.navio-sections.is-bento-grid {
  display: grid;
  grid-template-columns: repeat(24, minmax(0, 1fr));
  gap: 14px 22px;
  align-items: start;
}

.navio-group-section {
  min-width: 0;
  position: relative;
}

.navio-section-open {
  padding: 1px 0;
}

.navio-section-open.is-bento-paired-right {
  padding-left: 16px;
}

.navio-section-open.is-bento-paired-right::before {
  content: '';
  position: absolute;
  left: -4px;
  top: 4px;
  bottom: 4px;
  width: 1px;
  background: linear-gradient(180deg, transparent 0%, rgba(255, 255, 255, 0.22) 25%, rgba(255, 255, 255, 0.18) 75%, transparent 100%);
  pointer-events: none;
}

.navio-section-tray {
  border-radius: 20px;
  padding: 12px 14px 14px;
}

.navio-group-section.is-sorting {
  border-radius: 20px;
  padding: 12px 14px 16px;
  border: 1px solid rgba(240, 216, 208, 0.58) !important;
  background: rgba(18, 22, 32, 0.22);
}

.navio-group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 8px;
  padding: 0 3px;
}

.navio-group-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.navio-group-toggle-btn {
  border: 0;
  background: transparent;
  padding: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--lg-ink-1);
  cursor: default;
}

.navio-group-toggle-btn.is-clickable {
  cursor: pointer;
}

.navio-group-toggle-btn.is-clickable:hover {
  opacity: 0.9;
}

.navio-group-title {
  margin: 0;
  font-size: 14.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow-strong);
}

.navio-group-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 20px;
  padding: 0 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: var(--lg-ink-2);
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  text-shadow: var(--lg-text-shadow);
}

.navio-group-type-tag {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 8px;
  border-radius: 999px;
  background: rgba(125, 211, 252, 0.18);
  border: 1px solid rgba(186, 230, 253, 0.34);
  color: #e0f2fe;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.navio-back-all-btn {
  height: 24px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.navio-back-all-btn:hover {
  background: rgba(255, 255, 255, 0.22);
}

.navio-group-controls {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: opacity 0.18s ease;
}

@media (hover: hover) and (min-width: 900px) {
  .navio-group-section:not(.is-sorting) .navio-group-controls {
    opacity: 0.56;
  }

  .navio-group-section:hover .navio-group-controls,
  .navio-group-section:focus-within .navio-group-controls {
    opacity: 1;
  }
}

.navio-view-switch {
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: 999px;
  gap: 2px;
}

.navio-view-btn {
  height: 24px;
  padding: 0 9px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--lg-ink-2);
  font-size: 11.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.navio-view-btn:hover {
  color: #ffffff;
}

.navio-view-btn.is-active {
  background: rgba(255, 255, 255, 0.24);
  color: #ffffff;
}

.navio-expand-btn {
  height: 28px;
  padding: 0 11px;
  border-radius: 999px;
  color: var(--lg-ink-1);
  font-size: 11.5px;
  font-weight: 600;
  text-shadow: var(--lg-text-shadow);
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.navio-expand-btn:hover {
  background: rgba(255, 255, 255, 0.22);
  border-color: var(--lg-border-hover);
}

.navio-icon-action {
  width: 28px;
  height: 28px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.10);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0.78;
  transition: opacity 0.15s ease, background-color 0.15s ease;
}

.navio-icon-action:hover {
  opacity: 1;
  background: rgba(255, 255, 255, 0.22);
}

.navio-mini-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.navio-mini-btn.is-primary {
  background: rgba(16, 185, 129, 0.36);
  border-color: rgba(167, 243, 208, 0.52);
}

/* Grids */
.navio-icon-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(74px, 1fr));
  gap: 8px 6px;
}

.navio-capsule-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 7px 8px;
}

.navio-capsule-grid.is-ops-capsule-grid {
  grid-template-columns: repeat(auto-fill, minmax(162px, 1fr));
  gap: 8px 9px;
}

.navio-empty-state {
  grid-column: 1 / -1;
  padding: 48px 20px;
  border-radius: 22px;
  color: var(--lg-ink-2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-shadow: var(--lg-text-shadow);
}

/* =========================================================================
 * Bottom Floating Glass Dock (Nexus signature dock)
 * ========================================================================= */
.navio-dock-wrap {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 12px;
  z-index: 45;
  display: flex;
  justify-content: center;
  padding: 0 14px;
  pointer-events: none;
}

.navio-dock {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 6px;
  border-radius: 999px;
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
}

.navio-dock::-webkit-scrollbar {
  display: none;
}

.dock-mode-btn {
  height: 34px;
  padding: 0 13px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--lg-ink-2);
  font-size: 13px;
  font-weight: 600;
  text-shadow: var(--lg-text-shadow);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease, transform 0.16s ease;
}

.dock-mode-btn:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.12);
}

.dock-mode-btn.is-active {
  color: #ffffff;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.24);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.36);
}

.dock-divider {
  width: 1px;
  height: 18px;
  margin: 0 3px;
  background: rgba(255, 255, 255, 0.22);
  flex-shrink: 0;
}

.dock-icon-btn {
  position: relative;
  min-width: 36px;
  height: 36px;
  padding: 0 9px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--lg-ink-1);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.16s ease, transform 0.16s ease;
}

.dock-icon-btn:hover,
.dock-icon-btn.is-active {
  background: rgba(255, 255, 255, 0.18);
  transform: translateY(-1px);
}

.dock-glass-badge {
  font-size: 11px;
  font-weight: 600;
  text-shadow: var(--lg-text-shadow);
}

/* =========================================================================
 * Webpage Bookmark List
 * ========================================================================= */
.webpage-list-container {
  display: grid;
  grid-template-columns: 1fr;
  overflow-x: hidden;
}

.webpage-list-container.is-double-col {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.webpage-list-container.is-triple-col {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.webpage-list-container.is-quad-col {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.webpage-row {
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 38px;
  padding: 7px 11px;
  border-radius: 12px;
  color: var(--lg-ink-1);
}

.webpage-row:hover {
  transform: translateY(-1px);
}

.webpage-row.is-pinned {
  border-color: var(--lg-pin-border);
}

.webpage-row-leading {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.10);
  border: 1px solid rgba(255, 255, 255, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
}

.webpage-favicon {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  object-fit: contain;
  display: block;
}

.webpage-fallback-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.58);
}

.webpage-fallback-dot.is-pinned {
  background: var(--lg-pin-ink);
  box-shadow: 0 0 8px rgba(125, 211, 252, 0.7);
}

.webpage-row-main {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.webpage-title {
  font-size: 13.5px;
  font-weight: var(--lg-font-weight-body);
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow);
}

.webpage-meta-pills {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.webpage-pin-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--lg-pin-bg);
  border: 1px solid var(--lg-pin-border);
  color: var(--lg-pin-ink);
  font-size: 11px;
  font-weight: 600;
}

.webpage-domain-chip {
  max-width: 128px;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.10);
  color: var(--lg-ink-3);
  font-size: 11px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.webpage-row-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  opacity: 0;
  transition: opacity 0.16s ease;
}

.webpage-row:hover .webpage-row-actions,
.webpage-row-actions.is-mobile-visible {
  opacity: 1;
}

.webpage-action-btn {
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.10);
  color: var(--lg-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.webpage-action-btn:hover {
  background: rgba(255, 255, 255, 0.22);
  color: #ffffff;
}

.webpage-action-btn.is-active {
  color: var(--lg-pin-ink);
  background: var(--lg-pin-bg);
}

.webpage-action-btn.is-danger:hover {
  background: rgba(244, 63, 94, 0.34);
  color: #fecdd3;
}

.webpage-empty-add {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 46px;
  border-radius: 13px;
  border: 1px dashed rgba(255, 255, 255, 0.28);
  color: var(--lg-ink-2);
  font-size: 13px;
  cursor: pointer;
}

.navio-backtop {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.navio-pop-enter-active,
.navio-pop-leave-active {
  transition: opacity 0.16s ease, transform 0.16s ease;
}

.navio-pop-enter-from,
.navio-pop-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

/* =========================================================================
 * Responsive Scaling (Short Desktop / 1680p / 2K / 4K / Mobile)
 * ========================================================================= */
@media (min-width: 900px) and (max-height: 820px) {
  .navio-canvas {
    padding: 14px 20px 58px;
  }

  .navio-hero {
    gap: 6px;
    margin-bottom: 10px;
  }

  .navio-sections.is-bento-grid {
    gap: 10px 18px;
  }

  .navio-group-header {
    margin-bottom: 5px;
  }

  .navio-icon-grid {
    grid-template-columns: repeat(auto-fill, minmax(68px, 1fr));
    gap: 6px 5px;
  }

  .navio-capsule-grid {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 6px 7px;
  }

  .navio-capsule-grid.is-ops-capsule-grid {
    grid-template-columns: repeat(auto-fill, minmax(154px, 1fr));
    gap: 7px 8px;
  }

  .webpage-row {
    min-height: 34px;
    padding: 5px 10px;
  }
}

@media (min-width: 1680px) {
  .navio-canvas {
    max-width: min(94vw, 1560px);
    padding: 24px 28px 72px;
  }

  .navio-sections.is-bento-grid {
    gap: 16px 26px;
  }

  .navio-icon-grid {
    grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
    gap: 10px 8px;
  }

  .navio-capsule-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 8px 9px;
  }

  .navio-capsule-grid.is-ops-capsule-grid {
    grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
    gap: 8px 10px;
  }
}

@media (min-width: 2400px) {
  .navio-canvas {
    max-width: min(92vw, 1820px);
    padding: 30px 34px 80px;
  }

  .navio-icon-grid {
    grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
    gap: 12px 10px;
  }

  .navio-capsule-grid {
    grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
    gap: 9px 10px;
  }

  .navio-capsule-grid.is-ops-capsule-grid {
    grid-template-columns: repeat(auto-fill, minmax(182px, 1fr));
    gap: 9px 11px;
  }
}

@media (max-width: 640px) {
  .navio-corner-chrome {
    top: 10px;
    left: 12px;
    right: 12px;
  }

  .navio-canvas {
    padding: 58px 12px 96px;
  }

  .navio-hero {
    gap: 11px;
    margin-bottom: 18px;
  }

  .navio-filter-strip {
    justify-content: center;
    flex-wrap: wrap;
    width: 100%;
    gap: 6px;
  }

  .navio-float-menu.is-more {
    right: auto;
    left: 50%;
    transform: translateX(-50%);
    max-width: calc(100vw - 24px);
  }

  .navio-icon-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px 6px;
  }

  .navio-capsule-grid {
    grid-template-columns: 1fr;
    gap: 9px;
  }

  .dock-glass-badge {
    display: none;
  }

  .dock-icon-btn.is-mobile-hide {
    display: none;
  }

  .navio-dock {
    gap: 2px;
    padding: 4px 5px;
  }

  .dock-divider {
    margin: 0 1px;
  }

  .dock-mode-btn {
    padding: 0 8px;
    gap: 4px;
    font-size: 12px;
  }

  .dock-icon-btn {
    min-width: 30px;
    height: 34px;
    padding: 0 6px;
  }
}
</style>
