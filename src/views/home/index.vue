<script setup lang="ts">
import { VueDraggable } from 'vue-draggable-plus'
import { NBackTop, NDropdown, NEllipsis, NModal, NSkeleton, NSpin, useDialog, useMessage } from 'naive-ui'
import { computed, h, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { AppIcon, AppStarter, EditItem } from './components'
import { Clock, SearchBox } from '@/components/deskModule'
import { SvgIcon, SvgIconOnline } from '@/components/common'
import { deletes, edit, getListByGroupId, saveSort } from '@/api/panel/itemIcon'
import { getList as getGroupList } from '@/api/panel/itemIconGroup'
import { set as setUserConfig } from '@/api/panel/userConfig'

import { setTitle, updateLocalUserInfo } from '@/utils/cmn'
import { resolveIconProxyUrl } from '@/utils/iconProxy'
import { useAuthStore, usePanelState } from '@/store'
import { GLASS_PRESETS } from '@/store/modules/panel/helper'
import { PanelPanelConfigStyleEnum, PanelStateNetworkModeEnum } from '@/enums'
import { VisitMode } from '@/enums/auth'
import { router } from '@/router'
import { t } from '@/locales'

interface ItemGroup extends Panel.ItemIconGroup {
  sortStatus?: boolean
  hoverStatus: boolean
  items?: Panel.ItemInfo[]
}

const ms = useMessage()
const dialog = useDialog()
const panelState = usePanelState()
const authStore = useAuthStore()

const scrollContainerRef = ref<HTMLElement | undefined>(undefined)
const stageScrollRef = ref<HTMLElement | undefined>(undefined)
const viewportWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1440)
const brokenFavicons = ref<Record<number, boolean>>({})

const isMobile = computed(() => viewportWidth.value <= 640)
const isDesktopWorkbench = computed(() => viewportWidth.value >= 1024)
const isDesktopWide = computed(() => viewportWidth.value >= 900)

const responsiveIconSize = computed(() => {
  if (viewportWidth.value <= 640)
    return 54
  if (viewportWidth.value >= 2800)
    return 64
  if (viewportWidth.value >= 2200)
    return 60
  if (viewportWidth.value >= 1680)
    return 56
  return 52
})

function updateViewportWidth() {
  viewportWidth.value = window.innerWidth
}

const editItemInfoShow = ref<boolean>(false)
const editItemInfoData = ref<Panel.ItemInfo | null>(null)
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

const items = ref<ItemGroup[]>([])
const filterItems = ref<ItemGroup[]>([])
const currentGroupType = ref<'website' | 'webpage'>('website')
const currentSearchKeyword = ref('')
const selectedGroupIdByType = ref<Record<'website' | 'webpage', number | null>>({
  website: null,
  webpage: null,
})

const selectedGroupId = computed({
  get: () => selectedGroupIdByType.value[currentGroupType.value],
  set: (val: number | null) => {
    selectedGroupIdByType.value[currentGroupType.value] = val
  },
})

const isSearching = computed(() => {
  return Boolean(currentSearchKeyword.value.trim() && panelState.panelConfig.searchBoxSearchIcon)
})

const visibleGroups = computed<ItemGroup[]>(() => {
  if (isSearching.value)
    return filterItems.value
  if (items.value.length === 0)
    return []
  const target = items.value.find(g => g.id === selectedGroupId.value)
  return target ? [target] : [items.value[0]]
})

const activeSingleGroup = computed<ItemGroup | null>(() => {
  if (isSearching.value)
    return null
  return visibleGroups.value[0] ?? null
})

const totalMatchedCount = computed<number | null>(() => {
  if (!isSearching.value)
    return null
  return filterItems.value.reduce((acc, g) => acc + (g.items?.length ?? 0), 0)
})

const totalItemsInCurrentMode = computed(() => {
  return items.value.reduce((acc, g) => acc + (g.items?.length ?? 0), 0)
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

const isWebpageDoubleCol = computed(() => {
  return currentGroupType.value === 'webpage' && panelState.panelConfig.webpageLayout === 'double' && isDesktopWide.value
})

const showGroupTray = computed(() => panelState.panelConfig.groupTrayShow !== false)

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

function handleCycleGlassPreset() {
  const order: Panel.GlassPreset[] = ['crystal', 'frosted', 'obsidian']
  const cur = panelState.panelConfig.glassPreset || 'crystal'
  const nextKey = order[(order.indexOf(cur) + 1) % order.length]
  const nextPreset = GLASS_PRESETS[nextKey]
  panelState.panelConfig.glassPreset = nextPreset.key
  panelState.panelConfig.glassOpacity = nextPreset.opacity
  panelState.panelConfig.glassBlur = nextPreset.blur
  persistQuickPanelSetting()
  ms.info(`${t('apps.baseSettings.glassPreset')}：${currentGlassPresetLabel.value}`)
}

function handleToggleWebpageLayout() {
  panelState.panelConfig.webpageLayout = panelState.panelConfig.webpageLayout === 'double' ? 'single' : 'double'
  persistQuickPanelSetting()
}

function handleSelectGroup(groupId?: number) {
  if (!groupId)
    return
  selectedGroupId.value = groupId
  if (stageScrollRef.value)
    stageScrollRef.value.scrollTo({ top: 0, behavior: 'smooth' })
  if (scrollContainerRef.value)
    scrollContainerRef.value.scrollTo({ top: 0, behavior: 'smooth' })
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
  getGroupList<Common.ListResponse<ItemGroup[]>>(currentGroupType.value).then(({ code, data }) => {
    if (code === 0) {
      const list = data.list || []
      items.value = list
      const currentSelected = selectedGroupId.value
      const stillExists = list.some(g => g.id === currentSelected)
      if (!stillExists)
        selectedGroupId.value = list[0]?.id ?? null

      const activeIdx = list.findIndex(g => g.id === selectedGroupId.value)
      if (activeIdx >= 0 && list[activeIdx].id)
        updateItemIconGroupByNet(activeIdx, list[activeIdx].id as number)
      for (let i = 0; i < list.length; i++) {
        if (i === activeIdx)
          continue
        const element = list[i]
        if (element.id)
          updateItemIconGroupByNet(i, element.id)
      }
    }
    refreshFilteredView()
  })
}

function updateItemIconGroupByNet(itemIconGroupIndex: number, itemIconGroupId: number) {
  getListByGroupId<Common.ListResponse<Panel.ItemInfo[]>>(itemIconGroupId).then((res) => {
    if (res.code === 0 && items.value[itemIconGroupIndex]) {
      items.value[itemIconGroupIndex].items = res.data.list
      if (currentSearchKeyword.value)
        itemFrontEndSearch(currentSearchKeyword.value)
    }
  })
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

function updatePinnedLocal(itemId: number, groupId: number, pinned: boolean) {
  const group = items.value.find(g => (g.id as number) === groupId)
  if (!group?.items)
    return
  const target = group.items.find(it => (it.id as number) === itemId)
  if (!target)
    return
  ;(target as any).pinned = pinned
  sortWebpageItemsInGroup(group)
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
  const group = items.value.find(g => (g.id as number) === groupId)
  if (!group)
    return
  if (!group.items)
    group.items = []

  const idx = group.items.findIndex(it => (it.id as number) === (saved.id as number))
  if (idx >= 0)
    group.items.splice(idx, 1, { ...group.items[idx], ...saved })
  else
    group.items.unshift(saved)

  if (currentGroupType.value === 'webpage')
    sortWebpageItemsInGroup(group)
}

function removeItemLocal(itemId: number, groupId: number) {
  const group = items.value.find(g => (g.id as number) === groupId)
  if (!group?.items)
    return
  const idx = group.items.findIndex(it => (it.id as number) === itemId)
  if (idx >= 0)
    group.items.splice(idx, 1)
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
  if (q !== '' && panelState.panelConfig.searchBoxSearchIcon) {
    const filtered: ItemGroup[] = []
    for (let i = 0; i < items.value.length; i++) {
      const matched = items.value[i].items?.filter((item: Panel.ItemInfo) => {
        return (
          item.title.toLowerCase().includes(q)
          || item.url.toLowerCase().includes(q)
          || (item.description?.toLowerCase().includes(q) ?? false)
        )
      })
      if (matched && matched.length > 0)
        filtered.push({ ...items.value[i], items: matched, hoverStatus: false })
    }
    filterItems.value = filtered
  }
  else {
    filterItems.value = items.value
  }
}

function handleSetHoverStatus(itemGroup: ItemGroup, hoverStatus: boolean) {
  itemGroup.hoverStatus = hoverStatus
}

function handleSetSortStatus(itemGroup: ItemGroup | null, sortStatus: boolean) {
  if (!itemGroup)
    return
  itemGroup.sortStatus = sortStatus
  if (!sortStatus && itemGroup.id) {
    const idx = items.value.findIndex(g => g.id === itemGroup.id)
    if (idx >= 0)
      updateItemIconGroupByNet(idx, itemGroup.id)
  }
}

function handleEditItem(item: Panel.ItemInfo) {
  editItemInfoData.value = item
  editItemInfoShow.value = true
  currentAddItenIconGroupId.value = undefined
}

function handleAddItem(itemIconGroupId?: number) {
  editItemInfoData.value = null
  editItemInfoShow.value = true
  if (itemIconGroupId)
    currentAddItenIconGroupId.value = itemIconGroupId
}

function handleSwitchGroupType(groupType: 'website' | 'webpage') {
  if (currentGroupType.value === groupType)
    return
  currentGroupType.value = groupType
  getList()
}

onMounted(() => {
  updateViewportWidth()
  window.addEventListener('resize', updateViewportWidth)

  updateLocalUserInfo()
  getList()
  panelState.updatePanelConfigByCloud()

  if (panelState.panelConfig.logoText)
    setTitle(panelState.panelConfig.logoText)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateViewportWidth)
})
</script>

<template>
  <div class="w-full h-full sun-main">
    <!-- 壁纸层（保留 .wallpaper 类与内联 background 规则兼容竖屏自适应 CSS） -->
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
    <!-- PC 宽屏 / 大屏：全视口液态玻璃侧边工作台（>= 1024px） -->
    <!-- ================================================================ -->
    <div v-if="isDesktopWorkbench" class="navio-workbench">
      <!-- 左侧常驻液态玻璃侧边栏 -->
      <aside class="navio-sidebar lg-tray" aria-label="主导航侧栏">
        <!-- 品牌 + 时钟日期 -->
        <div class="sidebar-header">
          <div class="sidebar-brand-row">
            <span class="navio-brand-dot" />
            <span class="sidebar-brand-title">{{ panelState.panelConfig.logoText || 'Navio' }}</span>
            <span class="sidebar-total-chip">{{ totalItemsInCurrentMode }}</span>
          </div>
          <div v-if="panelState.panelConfig.topHeaderShow !== false" class="sidebar-clock-row">
            <Clock :hide-second="!panelState.panelConfig.clockShowSecond" sidebar />
          </div>
        </div>

        <!-- 模式切换：网站导航 / 网页收藏 -->
        <div class="sidebar-mode-switch">
          <button
            type="button"
            class="sidebar-mode-btn"
            :class="{ 'is-active': currentGroupType === 'website' }"
            @click="handleSwitchGroupType('website')"
          >
            <SvgIconOnline class="text-[15px]" icon="solar:widget-2-bold-duotone" />
            <span>网站导航</span>
          </button>
          <button
            type="button"
            class="sidebar-mode-btn"
            :class="{ 'is-active': currentGroupType === 'webpage' }"
            @click="handleSwitchGroupType('webpage')"
          >
            <SvgIconOnline class="text-[15px]" icon="solar:bookmark-square-bold-duotone" />
            <span>网页收藏</span>
          </button>
        </div>

        <!-- 纵向分组导航列表 -->
        <div class="sidebar-section-label">
          <span>分组目录</span>
          <span>{{ items.length }}</span>
        </div>

        <nav class="sidebar-group-list show-native-scrollbar" aria-label="分组切换">
          <button
            v-for="group in items"
            :key="`side-tab-${group.id}`"
            type="button"
            class="sidebar-group-item"
            :class="{ 'is-active': !isSearching && selectedGroupId === group.id }"
            @click="handleSelectGroup(group.id)"
          >
            <span class="sidebar-group-name">{{ group.title }}</span>
            <span v-if="group.items" class="sidebar-group-badge">{{ group.items.length }}</span>
          </button>
        </nav>

        <!-- 侧栏底部快捷工具条 -->
        <div class="sidebar-footer">
          <button
            v-if="panelState.panelConfig.netModeChangeButtonShow !== false"
            type="button"
            class="sidebar-util-btn"
            :class="{ 'is-lan': panelState.networkMode === PanelStateNetworkModeEnum.lan }"
            :title="panelState.networkMode === PanelStateNetworkModeEnum.lan ? t('panelHome.changeToWanModel') : t('panelHome.changeToLanModel')"
            @click="handleChangeNetwork(panelState.networkMode === PanelStateNetworkModeEnum.lan ? PanelStateNetworkModeEnum.wan : PanelStateNetworkModeEnum.lan)"
          >
            <SvgIcon
              class="text-[16px]"
              :icon="panelState.networkMode === PanelStateNetworkModeEnum.lan ? 'material-symbols:lan-outline-rounded' : 'mdi:wan'"
            />
            <span>{{ panelState.networkMode === PanelStateNetworkModeEnum.lan ? '内网' : '公网' }}</span>
          </button>

          <button
            type="button"
            class="sidebar-util-btn"
            :title="`${t('apps.baseSettings.glassPreset')}：${currentGlassPresetLabel}`"
            @click="handleCycleGlassPreset"
          >
            <SvgIconOnline class="text-[16px]" icon="solar:layers-minimalistic-linear" />
            <span>{{ currentGlassShortLabel }}</span>
          </button>

          <button
            v-if="authStore.visitMode === VisitMode.VISIT_MODE_LOGIN"
            type="button"
            class="sidebar-util-btn"
            :title="t('appLauncher.title')"
            @click="settingModalShow = !settingModalShow"
          >
            <SvgIcon class="text-[16px]" icon="majesticons-applications" />
            <span>设置</span>
          </button>

          <button
            v-else
            type="button"
            class="sidebar-util-btn"
            :title="$t('panelHome.goToLogin')"
            @click="router.push('/login')"
          >
            <SvgIcon class="text-[17px]" icon="material-symbols:account-circle" />
            <span>登录</span>
          </button>
        </div>
      </aside>

      <!-- 右侧宽幅主舞台 -->
      <section class="navio-stage">
        <!-- 主舞台顶部控制条 -->
        <header class="navio-stage-header lg-bar">
          <div class="stage-title-area">
            <h1 class="stage-heading">
              {{ isSearching ? `搜索 “${currentSearchKeyword}”` : (activeSingleGroup?.title || (currentGroupType === 'website' ? '网站导航' : '网页收藏')) }}
            </h1>
            <span class="navio-group-count">
              {{ isSearching ? (totalMatchedCount ?? 0) : (activeSingleGroup?.items?.length ?? 0) }}
            </span>
          </div>

          <div v-if="panelState.panelConfig.searchBoxShow" class="stage-search-slot">
            <SearchBox :match-count="totalMatchedCount" @itemSearch="itemFrontEndSearch" />
          </div>

          <div class="stage-actions-area">
            <button
              v-if="currentGroupType === 'webpage'"
              type="button"
              class="stage-pill-btn"
              :class="{ 'is-active': panelState.panelConfig.webpageLayout === 'double' }"
              :title="panelState.panelConfig.webpageLayout === 'double' ? '切换为单列列表' : '切换为双列列表'"
              @click="handleToggleWebpageLayout"
            >
              <SvgIconOnline
                class="text-[15px]"
                :icon="panelState.panelConfig.webpageLayout === 'double' ? 'solar:list-bold' : 'solar:widget-5-linear'"
              />
              <span>{{ panelState.panelConfig.webpageLayout === 'double' ? '双列' : '单列' }}</span>
            </button>

            <template v-if="activeSingleGroup && activeSingleGroup.sortStatus">
              <button type="button" class="navio-mini-btn is-primary" @click="handleSaveSort(activeSingleGroup)">
                <SvgIcon class="text-sm" icon="material-symbols:save" />
                <span>{{ $t('common.saveSort') }}</span>
              </button>
              <button type="button" class="navio-mini-btn" @click="handleSetSortStatus(activeSingleGroup, false)">
                <span>{{ $t('common.cancel') }}</span>
              </button>
            </template>

            <template v-else-if="activeSingleGroup && authStore.visitMode === VisitMode.VISIT_MODE_LOGIN">
              <button
                type="button"
                class="stage-pill-btn"
                :title="t('common.add')"
                @click="handleAddItem(activeSingleGroup?.id)"
              >
                <SvgIcon class="text-[15px]" icon="typcn:plus" />
                <span>{{ $t('common.add') }}</span>
              </button>
              <button
                type="button"
                class="stage-pill-btn"
                :title="t('common.sort')"
                @click="handleSetSortStatus(activeSingleGroup, true)"
              >
                <SvgIcon class="text-[14px]" icon="ri:drag-drop-line" />
                <span>{{ $t('common.sort') }}</span>
              </button>
            </template>
          </div>
        </header>

        <!-- 主舞台内容区 -->
        <main
          ref="stageScrollRef"
          class="navio-stage-body"
          :class="[
            showGroupTray ? 'lg-tray is-tray' : 'is-borderless',
            panelState.panelConfig.rightScrollBarShow === false ? 'hide-native-scrollbar' : 'show-native-scrollbar',
            activeSingleGroup?.sortStatus ? 'is-sorting' : '',
          ]"
        >
          <!-- 搜索无结果态 -->
          <div v-if="isSearching && visibleGroups.length === 0" class="navio-empty-state">
            <SvgIconOnline class="text-4xl opacity-80" icon="solar:magnifer-zoom-out-linear" />
            <div class="text-sm font-semibold mt-3">
              没有找到与 “{{ currentSearchKeyword }}” 匹配的条目
            </div>
          </div>

          <!-- 分组内容渲染（常规仅 1 组；搜索时分节展示命中组） -->
          <div
            v-for="(itemGroup, idx) in visibleGroups"
            :key="itemGroup.id ?? idx"
            class="stage-group-block"
            :class="{ 'mt-7': idx > 0 }"
          >
            <!-- 搜索模式下显示小节标题 -->
            <div v-if="isSearching" class="navio-group-header">
              <div class="navio-group-title-wrap">
                <h2 class="navio-group-title">
                  {{ itemGroup.title }}
                </h2>
                <span v-if="itemGroup.items" class="navio-group-count">
                  {{ itemGroup.items.length }}
                </span>
              </div>
            </div>

            <!-- 网页收藏分组 -->
            <div v-if="currentGroupType === 'webpage'">
              <div v-if="itemGroup.items">
                <VueDraggable
                  v-model="itemGroup.items"
                  item-key="id"
                  :animation="260"
                  :class="[
                    'webpage-list-container',
                    isWebpageDoubleCol ? 'is-double-col' : '',
                  ]"
                  :style="{ gap: `${panelState.panelConfig.webpageListGapPx ?? 10}px` }"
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
                        <span v-if="extractDomain(item.url)" class="webpage-domain-chip">
                          {{ extractDomain(item.url) }}
                        </span>
                      </div>
                    </div>

                    <div
                      v-if="!itemGroup.sortStatus && authStore.visitMode === VisitMode.VISIT_MODE_LOGIN"
                      class="webpage-row-actions"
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

            <!-- 网站导航分组：宽屏自适应网格 -->
            <div v-else>
              <div v-if="panelState.panelConfig.iconStyle === PanelPanelConfigStyleEnum.info">
                <div v-if="itemGroup.items">
                  <VueDraggable
                    v-model="itemGroup.items"
                    item-key="id"
                    :animation="260"
                    class="icon-info-box workbench-info-grid"
                    filter=".not-drag"
                    :disabled="!itemGroup.sortStatus"
                  >
                    <div
                      v-for="(item, index) in itemGroup.items"
                      :key="item.id ?? index"
                      :title="item.description"
                      @contextmenu="(e) => handleContextMenu(e, itemGroup, item)"
                    >
                      <AppIcon
                        :class="itemGroup.sortStatus ? 'cursor-move' : 'cursor-pointer'"
                        :item-info="item"
                        :size="responsiveIconSize"
                        :icon-text-color="panelState.panelConfig.iconTextColor"
                        :icon-text-info-hide-description="panelState.panelConfig.iconTextInfoHideDescription || false"
                        :icon-text-icon-hide-title="panelState.panelConfig.iconTextIconHideTitle || false"
                        :style="0"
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
                        :style="0"
                        @click="handleAddItem(itemGroup.id)"
                      />
                    </div>
                  </VueDraggable>
                </div>
              </div>

              <div v-if="panelState.panelConfig.iconStyle === PanelPanelConfigStyleEnum.icon">
                <div v-if="itemGroup.items">
                  <VueDraggable
                    v-model="itemGroup.items"
                    item-key="id"
                    :animation="260"
                    class="icon-small-box workbench-icon-grid"
                    filter=".not-drag"
                    :disabled="!itemGroup.sortStatus"
                  >
                    <div
                      v-for="(item, index) in itemGroup.items"
                      :key="item.id ?? index"
                      :title="item.description"
                      @contextmenu="(e) => handleContextMenu(e, itemGroup, item)"
                    >
                      <AppIcon
                        :class="itemGroup.sortStatus ? 'cursor-move' : 'cursor-pointer'"
                        :item-info="item"
                        :size="responsiveIconSize"
                        :icon-text-color="panelState.panelConfig.iconTextColor"
                        :icon-text-info-hide-description="panelState.panelConfig.iconTextInfoHideDescription || false"
                        :icon-text-icon-hide-title="panelState.panelConfig.iconTextIconHideTitle || false"
                        :style="1"
                        @click="handleItemClick(itemGroup, item)"
                      />
                    </div>

                    <div v-if="itemGroup.items.length === 0" class="not-drag">
                      <AppIcon
                        class="cursor-pointer"
                        :item-info="{ icon: { itemType: 3, text: 'subway:add' }, title: $t('common.add'), url: '', openMethod: 0 }"
                        :size="responsiveIconSize"
                        :icon-text-color="panelState.panelConfig.iconTextColor"
                        :icon-text-info-hide-description="panelState.panelConfig.iconTextInfoHideDescription || false"
                        :icon-text-icon-hide-title="panelState.panelConfig.iconTextIconHideTitle || false"
                        :style="1"
                        @click="handleAddItem(itemGroup.id)"
                      />
                    </div>
                  </VueDraggable>
                </div>
              </div>
            </div>
          </div>

          <div v-if="panelState.panelConfig.footerHtml" class="mt-8 footer text-center text-white/80 text-xs" v-html="panelState.panelConfig.footerHtml" />
        </main>
      </section>
    </div>

    <!-- ================================================================ -->
    <!-- 移动端 / 平板窄屏：顶部单行胶囊 + 横向分组标签（< 1024px） -->
    <!-- ================================================================ -->
    <div
      v-else
      ref="scrollContainerRef"
      class="navio-scroll-container"
      :class="panelState.panelConfig.rightScrollBarShow === false ? 'hide-native-scrollbar' : 'show-native-scrollbar'"
    >
      <div class="navio-mobile-canvas mx-auto">
        <header class="navio-topbar">
          <div class="navio-topbar-side navio-topbar-left">
            <div class="navio-brand-clock-pill lg-bar">
              <span class="navio-brand-dot" />
              <span class="navio-brand-text">{{ panelState.panelConfig.logoText || 'Navio' }}</span>
              <template v-if="panelState.panelConfig.topHeaderShow !== false">
                <span class="navio-brand-divider" />
                <Clock :hide-second="!panelState.panelConfig.clockShowSecond" compact />
              </template>
            </div>
          </div>

          <nav class="navio-mode-capsule lg-bar" aria-label="视图切换">
            <button
              type="button"
              class="navio-mode-btn"
              :class="{ 'is-active': currentGroupType === 'website' }"
              @click="handleSwitchGroupType('website')"
            >
              <SvgIconOnline class="text-[15px]" icon="solar:widget-2-bold-duotone" />
              <span>网站导航</span>
            </button>
            <button
              type="button"
              class="navio-mode-btn"
              :class="{ 'is-active': currentGroupType === 'webpage' }"
              @click="handleSwitchGroupType('webpage')"
            >
              <SvgIconOnline class="text-[15px]" icon="solar:bookmark-square-bold-duotone" />
              <span>网页收藏</span>
            </button>
          </nav>

          <div class="navio-topbar-side navio-topbar-right">
            <div class="navio-tools-capsule lg-bar">
              <button
                v-if="panelState.panelConfig.netModeChangeButtonShow !== false"
                type="button"
                class="navio-tool-btn"
                :class="{ 'is-lan': panelState.networkMode === PanelStateNetworkModeEnum.lan }"
                :title="panelState.networkMode === PanelStateNetworkModeEnum.lan ? t('panelHome.changeToWanModel') : t('panelHome.changeToLanModel')"
                @click="handleChangeNetwork(panelState.networkMode === PanelStateNetworkModeEnum.lan ? PanelStateNetworkModeEnum.wan : PanelStateNetworkModeEnum.lan)"
              >
                <SvgIcon
                  class="text-[17px]"
                  :icon="panelState.networkMode === PanelStateNetworkModeEnum.lan ? 'material-symbols:lan-outline-rounded' : 'mdi:wan'"
                />
              </button>

              <button
                type="button"
                class="navio-tool-btn"
                :title="`${t('apps.baseSettings.glassPreset')}：${currentGlassPresetLabel}`"
                @click="handleCycleGlassPreset"
              >
                <SvgIconOnline class="text-[17px]" icon="solar:layers-minimalistic-linear" />
              </button>

              <button
                v-if="authStore.visitMode === VisitMode.VISIT_MODE_LOGIN"
                type="button"
                class="navio-tool-btn"
                :title="t('appLauncher.title')"
                @click="settingModalShow = !settingModalShow"
              >
                <SvgIcon class="text-[17px]" icon="majesticons-applications" />
              </button>

              <button
                v-else
                type="button"
                class="navio-tool-btn"
                :title="$t('panelHome.goToLogin')"
                @click="router.push('/login')"
              >
                <SvgIcon class="text-[18px]" icon="material-symbols:account-circle" />
              </button>
            </div>
          </div>
        </header>

        <section v-if="panelState.panelConfig.searchBoxShow" class="navio-search-band">
          <div class="navio-hero-search">
            <SearchBox :match-count="totalMatchedCount" @itemSearch="itemFrontEndSearch" />
          </div>
        </section>

        <nav
          v-if="panelState.panelConfig.leftCatalogShow !== false && items.length > 0 && !isSearching"
          class="navio-group-tabs"
          aria-label="分组切换"
        >
          <button
            v-for="group in items"
            :key="`m-tab-${group.id}`"
            type="button"
            class="navio-group-tab lg-bar"
            :class="{ 'is-active': selectedGroupId === group.id }"
            @click="handleSelectGroup(group.id)"
          >
            <span class="navio-group-tab-title">{{ group.title }}</span>
            <span v-if="group.items" class="navio-group-tab-count">{{ group.items.length }}</span>
          </button>
        </nav>

        <main class="navio-groups-wrap">
          <div v-if="isSearching && visibleGroups.length === 0" class="navio-empty-state lg-tray">
            <SvgIconOnline class="text-3xl opacity-80" icon="solar:magnifer-zoom-out-linear" />
            <div class="text-sm font-semibold mt-2">
              没有找到与 “{{ currentSearchKeyword }}” 匹配的条目
            </div>
          </div>

          <section
            v-for="(itemGroup, idx) in visibleGroups"
            :key="itemGroup.id ?? idx"
            class="navio-group-section item-list"
            :class="[
              showGroupTray ? 'lg-tray navio-group-tray' : 'navio-group-borderless',
              itemGroup.sortStatus ? 'is-sorting' : '',
            ]"
            :style="{ marginTop: idx === 0 ? '12px' : '20px' }"
            @mouseenter="handleSetHoverStatus(itemGroup, true)"
            @mouseleave="handleSetHoverStatus(itemGroup, false)"
          >
            <div class="navio-group-header">
              <div class="navio-group-title-wrap">
                <h2 class="navio-group-title">
                  {{ itemGroup.title }}
                </h2>
                <span v-if="itemGroup.items" class="navio-group-count">
                  {{ itemGroup.items.length }}
                </span>
              </div>

              <div v-if="itemGroup.sortStatus" class="navio-sort-actions">
                <button type="button" class="navio-mini-btn is-primary" @click="handleSaveSort(itemGroup)">
                  <SvgIcon class="text-sm" icon="material-symbols:save" />
                  <span>{{ $t('common.saveSort') }}</span>
                </button>
                <button type="button" class="navio-mini-btn" @click="handleSetSortStatus(itemGroup, false)">
                  <span>{{ $t('common.cancel') }}</span>
                </button>
              </div>

              <div
                v-else-if="authStore.visitMode === VisitMode.VISIT_MODE_LOGIN"
                class="navio-group-actions is-visible"
              >
                <button
                  type="button"
                  class="navio-icon-action"
                  :title="t('common.add')"
                  @click="handleAddItem(itemGroup.id)"
                >
                  <SvgIcon class="text-[16px]" icon="typcn:plus" />
                </button>
                <button
                  type="button"
                  class="navio-icon-action"
                  :title="t('common.sort')"
                  @click="handleSetSortStatus(itemGroup, true)"
                >
                  <SvgIcon class="text-[15px]" icon="ri:drag-drop-line" />
                </button>
              </div>
            </div>

            <div v-if="currentGroupType === 'webpage'">
              <div v-if="itemGroup.items">
                <VueDraggable
                  v-model="itemGroup.items"
                  item-key="id"
                  :animation="260"
                  class="webpage-list-container"
                  :style="{ gap: `${panelState.panelConfig.webpageListGapPx ?? 8}px` }"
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
                      <NEllipsis class="webpage-title" :line-clamp="1">
                        {{ item.title }}
                      </NEllipsis>

                      <div class="webpage-meta-pills">
                        <span v-if="item.pinned" class="webpage-pin-badge">
                          <SvgIconOnline class="text-[11px]" icon="mdi:pin" />
                          <span>置顶</span>
                        </span>
                      </div>
                    </div>

                    <div
                      v-if="!itemGroup.sortStatus && authStore.visitMode === VisitMode.VISIT_MODE_LOGIN"
                      class="webpage-row-actions is-mobile-visible"
                    >
                      <button
                        type="button"
                        class="webpage-action-btn"
                        :class="{ 'is-active': item.pinned }"
                        @click.stop="quickTogglePinWebpage(item)"
                      >
                        <SvgIconOnline class="text-[14px]" :icon="item.pinned ? 'mdi:pin-off' : 'mdi:pin'" />
                      </button>
                      <button type="button" class="webpage-action-btn" @click.stop="quickEditWebpage(item)">
                        <SvgIcon class="text-[13px]" icon="basil:edit-solid" />
                      </button>
                      <button type="button" class="webpage-action-btn is-danger" @click.stop="quickDeleteWebpage(item)">
                        <SvgIcon class="text-[14px]" icon="material-symbols:delete" />
                      </button>
                    </div>
                  </div>
                </VueDraggable>
              </div>
            </div>

            <div v-else>
              <div v-if="panelState.panelConfig.iconStyle === PanelPanelConfigStyleEnum.info">
                <div v-if="itemGroup.items">
                  <VueDraggable
                    v-model="itemGroup.items"
                    item-key="id"
                    :animation="260"
                    class="icon-info-box"
                    filter=".not-drag"
                    :disabled="!itemGroup.sortStatus"
                  >
                    <div
                      v-for="(item, index) in itemGroup.items"
                      :key="item.id ?? index"
                      :title="item.description"
                      @contextmenu="(e) => handleContextMenu(e, itemGroup, item)"
                    >
                      <AppIcon
                        :class="itemGroup.sortStatus ? 'cursor-move' : 'cursor-pointer'"
                        :item-info="item"
                        :size="responsiveIconSize"
                        :icon-text-color="panelState.panelConfig.iconTextColor"
                        :icon-text-info-hide-description="panelState.panelConfig.iconTextInfoHideDescription || false"
                        :icon-text-icon-hide-title="panelState.panelConfig.iconTextIconHideTitle || false"
                        :style="0"
                        :is-mobile="isMobile"
                        @click="handleItemClick(itemGroup, item)"
                      />
                    </div>
                  </VueDraggable>
                </div>
              </div>

              <div v-if="panelState.panelConfig.iconStyle === PanelPanelConfigStyleEnum.icon">
                <div v-if="itemGroup.items">
                  <VueDraggable
                    v-model="itemGroup.items"
                    item-key="id"
                    :animation="260"
                    class="icon-small-box"
                    filter=".not-drag"
                    :disabled="!itemGroup.sortStatus"
                  >
                    <div
                      v-for="(item, index) in itemGroup.items"
                      :key="item.id ?? index"
                      :title="item.description"
                      @contextmenu="(e) => handleContextMenu(e, itemGroup, item)"
                    >
                      <AppIcon
                        :class="itemGroup.sortStatus ? 'cursor-move' : 'cursor-pointer'"
                        :item-info="item"
                        :size="responsiveIconSize"
                        :icon-text-color="panelState.panelConfig.iconTextColor"
                        :icon-text-info-hide-description="panelState.panelConfig.iconTextInfoHideDescription || false"
                        :icon-text-icon-hide-title="panelState.panelConfig.iconTextIconHideTitle || false"
                        :style="1"
                        :is-mobile="isMobile"
                        @click="handleItemClick(itemGroup, item)"
                      />
                    </div>
                  </VueDraggable>
                </div>
              </div>
            </div>
          </section>
        </main>

        <div v-if="panelState.panelConfig.footerHtml" class="mt-8 footer text-center text-white/80 text-xs" v-html="panelState.panelConfig.footerHtml" />
      </div>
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

    <!-- 返回顶部液态玻璃圆钮（移动端） -->
    <NBackTop
      v-if="!isDesktopWorkbench"
      :listen-to="() => scrollContainerRef"
      :right="16"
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
      :group-type="currentGroupType"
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
  background: linear-gradient(180deg, rgba(12, 10, 18, 0.2) 0%, transparent 24%, transparent 78%, rgba(12, 10, 18, 0.22) 100%);
}

/* =========================================================================
 * PC Wide / 2K / Ultrawide Liquid Glass Sidebar Workbench (>= 1024px)
 * ========================================================================= */
.navio-workbench {
  position: relative;
  z-index: 2;
  display: flex;
  width: 100%;
  height: 100vh;
  padding: 18px 22px;
  gap: 18px;
  box-sizing: border-box;
}

.navio-sidebar {
  width: 252px;
  height: 100%;
  flex-shrink: 0;
  border-radius: 24px;
  padding: 20px 15px 15px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-sizing: border-box;
}

.sidebar-header {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 2px 4px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.sidebar-brand-row {
  display: flex;
  align-items: center;
  gap: 9px;
}

.sidebar-brand-title {
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 0.03em;
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow-strong);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sidebar-total-chip {
  margin-left: auto;
  font-size: 11px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: var(--lg-ink-2);
  text-shadow: var(--lg-text-shadow);
}

.sidebar-clock-row {
  display: flex;
  align-items: center;
}

.sidebar-mode-switch {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  padding: 4px;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.sidebar-mode-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 34px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--lg-ink-2);
  font-size: 13px;
  font-weight: 600;
  text-shadow: var(--lg-text-shadow);
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease, box-shadow 0.18s ease;
}

.sidebar-mode-btn:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
}

.sidebar-mode-btn.is-active {
  color: #ffffff;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.24);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.36);
}

.sidebar-section-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 6px;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--lg-ink-2);
  opacity: 0.85;
  text-shadow: var(--lg-text-shadow);
}

.sidebar-group-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding-right: 2px;
}

.sidebar-group-item {
  width: 100%;
  min-height: 38px;
  padding: 0 12px;
  border-radius: 12px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--lg-ink-2);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 13.5px;
  font-weight: var(--lg-font-weight-body);
  text-shadow: var(--lg-text-shadow);
  cursor: pointer;
  transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease, transform 0.16s ease;
}

.sidebar-group-item:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.18);
}

.sidebar-group-item.is-active {
  color: #ffffff;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.22);
  border-color: rgba(255, 255, 255, 0.42);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.36);
}

.sidebar-group-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sidebar-group-badge {
  flex-shrink: 0;
  min-width: 22px;
  padding: 1px 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  text-align: center;
}

.sidebar-group-item.is-active .sidebar-group-badge {
  background: rgba(255, 255, 255, 0.26);
  color: #ffffff;
}

.sidebar-footer {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
}

.sidebar-util-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  height: 46px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.08);
  color: var(--lg-ink-1);
  font-size: 11px;
  font-weight: 600;
  text-shadow: var(--lg-text-shadow);
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease;
}

.sidebar-util-btn:hover {
  background: rgba(255, 255, 255, 0.18);
  border-color: rgba(255, 255, 255, 0.32);
}

.sidebar-util-btn.is-lan {
  color: #a7f3d0;
  background: rgba(16, 185, 129, 0.22);
  border-color: rgba(167, 243, 208, 0.38);
}

/* Right Main Stage */
.navio-stage {
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.navio-stage-header {
  min-height: 54px;
  padding: 8px 18px;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-shrink: 0;
}

.stage-title-area {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.stage-heading {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow-strong);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.stage-search-slot {
  flex: 1;
  max-width: 480px;
}

.stage-actions-area {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.stage-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 32px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.10);
  color: var(--lg-ink-1);
  font-size: 12.5px;
  font-weight: 600;
  text-shadow: var(--lg-text-shadow);
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease;
}

.stage-pill-btn:hover,
.stage-pill-btn.is-active {
  background: rgba(255, 255, 255, 0.22);
  border-color: rgba(255, 255, 255, 0.38);
}

.navio-stage-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  border-radius: 24px;
  box-sizing: border-box;
}

.navio-stage-body.is-tray {
  padding: 24px 26px;
}

.navio-stage-body.is-borderless {
  padding: 12px 6px;
}

.navio-stage-body.is-sorting {
  border-color: rgba(240, 216, 208, 0.6) !important;
  box-shadow: 0 0 0 1px rgba(240, 216, 208, 0.28), 0 18px 42px -14px rgba(0, 0, 0, 0.48) !important;
}

.workbench-icon-grid {
  grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)) !important;
  gap: 16px 12px !important;
}

.workbench-info-grid {
  grid-template-columns: repeat(auto-fill, minmax(256px, 1fr)) !important;
  gap: 16px !important;
}

@media (min-width: 1680px) {
  .navio-workbench {
    padding: 24px 30px;
    gap: 22px;
  }

  .navio-sidebar {
    width: 274px;
    padding: 22px 17px 17px;
  }

  .navio-stage-body.is-tray {
    padding: 28px 32px;
  }

  .workbench-icon-grid {
    grid-template-columns: repeat(auto-fill, minmax(108px, 1fr)) !important;
    gap: 18px 14px !important;
  }

  .workbench-info-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)) !important;
    gap: 18px !important;
  }
}

@media (min-width: 2200px) {
  .navio-workbench {
    padding: 28px 40px;
    gap: 26px;
  }

  .navio-sidebar {
    width: 304px;
    padding: 24px 18px 18px;
  }

  .sidebar-brand-title {
    font-size: 22px;
  }

  .sidebar-group-item {
    min-height: 42px;
    font-size: 14.5px;
  }

  .navio-stage-header {
    min-height: 58px;
    padding: 10px 24px;
  }

  .stage-heading {
    font-size: 20px;
  }

  .navio-stage-body.is-tray {
    padding: 32px 38px;
  }

  .workbench-icon-grid {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)) !important;
    gap: 22px 16px !important;
  }

  .workbench-info-grid {
    grid-template-columns: repeat(auto-fill, minmax(316px, 1fr)) !important;
    gap: 20px !important;
  }
}

@media (min-width: 2800px) {
  .navio-workbench {
    padding: 36px 56px;
    gap: 32px;
  }

  .navio-sidebar {
    width: 344px;
    padding: 28px 22px 22px;
    gap: 18px;
  }

  .sidebar-brand-title {
    font-size: 25px;
  }

  .sidebar-mode-btn {
    height: 40px;
    font-size: 14.5px;
  }

  .sidebar-group-item {
    min-height: 46px;
    padding: 0 14px;
    font-size: 15.5px;
  }

  .sidebar-util-btn {
    height: 54px;
    font-size: 12.5px;
  }

  .navio-stage-header {
    min-height: 66px;
    padding: 12px 28px;
  }

  .stage-heading {
    font-size: 22px;
  }

  .stage-pill-btn {
    height: 38px;
    padding: 0 16px;
    font-size: 14px;
  }

  .navio-stage-body.is-tray {
    padding: 38px 46px;
  }

  .workbench-icon-grid {
    grid-template-columns: repeat(auto-fill, minmax(134px, 1fr)) !important;
    gap: 24px 20px !important;
  }

  .workbench-info-grid {
    grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)) !important;
    gap: 24px !important;
  }
}

/* =========================================================================
 * Mobile & Narrow Tablet Layout (< 1024px)
 * ========================================================================= */
.navio-scroll-container {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
}

.navio-mobile-canvas {
  width: 100%;
  max-width: 960px;
  padding: 12px 14px 44px;
  box-sizing: border-box;
}

.navio-topbar {
  position: sticky;
  top: 10px;
  z-index: 30;
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-rows: auto auto;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.navio-topbar-side {
  display: flex;
  align-items: center;
  min-width: 0;
}

.navio-topbar-left {
  grid-column: 1;
  grid-row: 1;
  justify-content: flex-start;
}

.navio-topbar-right {
  grid-column: 2;
  grid-row: 1;
  justify-content: flex-end;
}

.navio-brand-clock-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 14px;
  border-radius: 999px;
  max-width: 100%;
  overflow: hidden;
}

.navio-brand-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: linear-gradient(135deg, #f0d8d0, #d5b49e);
  box-shadow: 0 0 10px rgba(240, 216, 208, 0.75);
  flex-shrink: 0;
}

.navio-brand-text {
  font-size: 14.5px;
  font-weight: 800;
  letter-spacing: 0.03em;
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow-strong);
  white-space: nowrap;
}

.navio-brand-divider {
  width: 1px;
  height: 14px;
  background: rgba(255, 255, 255, 0.34);
  flex-shrink: 0;
}

.navio-mode-capsule {
  grid-column: 1 / -1;
  grid-row: 2;
  justify-self: center;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
}

.navio-mode-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 15px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--lg-ink-2);
  font-size: 13px;
  font-weight: var(--lg-font-weight-title);
  text-shadow: var(--lg-text-shadow);
  cursor: pointer;
  white-space: nowrap;
}

.navio-mode-btn.is-active {
  color: #ffffff;
  background: var(--lg-surface-pill-active);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.36);
}

.navio-tools-capsule {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: 999px;
}

.navio-tool-btn {
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--lg-ink-1);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.navio-tool-btn.is-lan {
  color: #a7f3d0;
  background: rgba(16, 185, 129, 0.22);
}

.navio-search-band {
  display: flex;
  justify-content: center;
  margin-bottom: 12px;
}

.navio-hero-search {
  width: 100%;
  max-width: 560px;
}

.navio-group-tabs {
  display: flex;
  flex-wrap: nowrap;
  justify-content: flex-start;
  align-items: center;
  gap: 8px;
  overflow-x: auto;
  padding: 2px 0 6px;
  scrollbar-width: none;
}

.navio-group-tabs::-webkit-scrollbar {
  display: none;
}

.navio-group-tab {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  color: var(--lg-ink-2);
  font-size: 12.5px;
  font-weight: var(--lg-font-weight-body);
  text-shadow: var(--lg-text-shadow);
  cursor: pointer;
  white-space: nowrap;
}

.navio-group-tab.is-active {
  color: #ffffff;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.24);
  border-color: rgba(255, 255, 255, 0.44);
}

.navio-group-tab-count {
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
}

/* ===== Shared Group & Item Styles ===== */
.navio-empty-state {
  padding: 48px 20px;
  border-radius: 22px;
  color: var(--lg-ink-2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-shadow: var(--lg-text-shadow);
}

.navio-group-tray {
  border-radius: 20px;
  padding: 14px 14px 18px;
}

.navio-group-borderless {
  padding: 4px 2px;
}

.navio-group-section.is-sorting {
  border-color: rgba(240, 216, 208, 0.58) !important;
}

.navio-group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
  padding: 0 4px;
}

.navio-group-title-wrap {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
}

.navio-group-title {
  margin: 0;
  font-size: 15.5px;
  font-weight: var(--lg-font-weight-heading);
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow);
}

.navio-group-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 21px;
  padding: 0 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: var(--lg-ink-2);
  font-size: 11.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  text-shadow: var(--lg-text-shadow);
}

.navio-group-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.navio-icon-action {
  width: 28px;
  height: 28px;
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.10);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.navio-sort-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.navio-mini-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.navio-mini-btn.is-primary {
  background: rgba(151, 99, 93, 0.45);
  border-color: rgba(240, 216, 208, 0.52);
}

.icon-info-box {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
}

.icon-small-box {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
  gap: 14px 10px;
}

@media (max-width: 520px) {
  .navio-mobile-canvas {
    padding: 10px 10px 40px;
  }

  .icon-small-box {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px 6px;
  }

  .icon-info-box {
    grid-template-columns: 1fr;
    gap: 10px;
  }
}

/* ===== Webpage Bookmark List ===== */
.webpage-list-container {
  display: grid;
  grid-template-columns: 1fr;
  overflow-x: hidden;
}

.webpage-list-container.is-double-col {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.webpage-row {
  display: flex;
  align-items: center;
  gap: 11px;
  min-height: 48px;
  padding: 10px 14px;
  border-radius: 13px;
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
  gap: 10px;
}

.webpage-title {
  flex: 1;
  min-width: 0;
  text-align: left;
  font-size: 14px;
  line-height: 1.45;
  font-weight: var(--lg-font-weight-body);
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow);
}

.webpage-row.is-pinned .webpage-title {
  color: #e0f2fe;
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
  line-height: 1.2;
}

.webpage-domain-chip {
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.10);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: var(--lg-ink-2);
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1.3;
  text-shadow: var(--lg-text-shadow);
}

.webpage-row-actions {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
  opacity: 0;
  transition: opacity 0.18s ease;
}

.webpage-row:hover .webpage-row-actions,
.webpage-row-actions.is-mobile-visible {
  opacity: 1;
}

.webpage-action-btn {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.08);
  color: #f4f1f8;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.webpage-action-btn:hover {
  background: rgba(255, 255, 255, 0.22);
}

.webpage-action-btn.is-active {
  color: var(--lg-pin-ink);
  border-color: var(--lg-pin-border);
  background: var(--lg-pin-bg);
}

.webpage-action-btn.is-danger:hover {
  color: #fecdd3;
  background: rgba(244, 63, 94, 0.28);
}

.webpage-empty-add {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px dashed rgba(255, 255, 255, 0.24);
  color: var(--lg-ink-2);
  font-size: 13px;
  cursor: pointer;
}

.navio-backtop {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* ===== Scrollbar Styling ===== */
:global(.show-native-scrollbar) {
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.28) transparent;
}

:global(.show-native-scrollbar::-webkit-scrollbar) {
  width: var(--sp-scrollbar-width);
}

:global(.show-native-scrollbar::-webkit-scrollbar-track) {
  background: transparent;
  margin: 14px 0;
}

:global(.show-native-scrollbar::-webkit-scrollbar-thumb) {
  background: rgba(255, 255, 255, 0.24);
  border-radius: 999px;
  border: 2px solid transparent;
  background-clip: content-box;
}

:global(.show-native-scrollbar::-webkit-scrollbar-thumb:hover) {
  background: rgba(255, 255, 255, 0.44);
  background-clip: content-box;
}

:global(.hide-native-scrollbar) {
  scrollbar-width: none;
}

:global(.hide-native-scrollbar::-webkit-scrollbar) {
  width: 0;
  height: 0;
}
</style>
