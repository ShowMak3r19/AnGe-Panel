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
const groupRefs = ref<Record<number, HTMLElement | null>>({})
const activeGroupId = ref<number | null>(null)
const isMobile = ref(false)
const isDesktopWide = ref(true)
const brokenFavicons = ref<Record<number, boolean>>({})

function updateViewportFlags() {
  isMobile.value = window.innerWidth <= 640
  isDesktopWide.value = window.innerWidth >= 900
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

const contentContainerStyle = computed(() => {
  const maxWidth = panelState.panelConfig.maxWidth ?? 1200
  const maxWidthUnit = panelState.panelConfig.maxWidthUnit || 'px'
  const marginTop = Number(panelState.panelConfig.marginTop ?? 0)
  const marginBottom = Number(panelState.panelConfig.marginBottom ?? 10)
  const paddingTop = Number(panelState.panelConfig.paddingTop ?? 0)
  const paddingBottom = Number(panelState.panelConfig.paddingBottom ?? 0)
  return {
    maxWidth: `${maxWidth}${maxWidthUnit}`,
    paddingTop: `${Math.max(12, paddingTop + Math.round(marginTop * 2))}px`,
    paddingBottom: `${Math.max(36, paddingBottom + Math.round(marginBottom * 3))}px`,
  }
})

const totalMatchedCount = computed<number | null>(() => {
  if (!currentSearchKeyword.value.trim() || !panelState.panelConfig.searchBoxSearchIcon)
    return null
  return filterItems.value.reduce((acc, g) => acc + (g.items?.length ?? 0), 0)
})

const currentGlassPresetLabel = computed(() => {
  const preset = panelState.panelConfig.glassPreset || 'crystal'
  if (preset === 'crystal')
    return t('apps.baseSettings.glassPresetCrystal')
  if (preset === 'frosted')
    return t('apps.baseSettings.glassPresetFrosted')
  return t('apps.baseSettings.glassPresetObsidian')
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
    return item.icon.src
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

function handleItemClick(itemGroupIndex: number, item: Panel.ItemInfo) {
  if (items.value[itemGroupIndex]?.sortStatus) {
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
      items.value = data.list || []
      if (items.value.length > 0 && items.value[0].id)
        activeGroupId.value = items.value[0].id
    }
    for (let i = 0; i < (data?.list?.length || 0); i++) {
      const element = data.list[i]
      if (element.id)
        updateItemIconGroupByNet(i, element.id)
    }
    refreshFilteredView()
    nextTick(() => updateActiveGroupOnScroll())
  })
}

function updateItemIconGroupByNet(itemIconGroupIndex: number, itemIconGroupId: number) {
  getListByGroupId<Common.ListResponse<Panel.ItemInfo[]>>(itemIconGroupId).then((res) => {
    if (res.code === 0 && items.value[itemIconGroupIndex]) {
      items.value[itemIconGroupIndex].items = res.data.list
      if (currentSearchKeyword.value)
        itemFrontEndSearch(currentSearchKeyword.value)
    }
    nextTick(() => updateActiveGroupOnScroll())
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

function handleContextMenu(e: MouseEvent, itemGroupIndex: number, item: Panel.ItemInfo) {
  if (items.value[itemGroupIndex]?.sortStatus)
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

function handleSaveSort(itemGroup: ItemGroup) {
  const saveItems: Common.SortItemRequest[] = []
  if (!itemGroup.items)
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

function handleSetHoverStatus(groupIndex: number, hoverStatus: boolean) {
  if (items.value[groupIndex])
    items.value[groupIndex].hoverStatus = hoverStatus
}

function handleSetSortStatus(groupIndex: number, sortStatus: boolean) {
  if (items.value[groupIndex])
    items.value[groupIndex].sortStatus = sortStatus
  if (!sortStatus && items.value[groupIndex]?.id)
    updateItemIconGroupByNet(groupIndex, items.value[groupIndex].id as number)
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
  groupRefs.value = {}
  getList()
}

function setGroupRef(el: any, groupId?: number) {
  if (!groupId)
    return
  groupRefs.value[groupId] = el as HTMLElement | null
}

function scrollToGroup(groupId?: number) {
  if (!groupId || !scrollContainerRef.value)
    return
  const target = groupRefs.value[groupId]
  if (!target)
    return
  activeGroupId.value = groupId
  const container = scrollContainerRef.value
  const top = Math.max(0, target.offsetTop - 84)
  container.scrollTo({ top, behavior: 'smooth' })
}

function updateActiveGroupOnScroll() {
  const container = scrollContainerRef.value
  if (!container || filterItems.value.length === 0)
    return

  const scrollTop = container.scrollTop + 140
  let currentId: number | null = filterItems.value[0]?.id ?? null

  for (const group of filterItems.value) {
    if (!group.id)
      continue
    const el = groupRefs.value[group.id]
    if (el && el.offsetTop <= scrollTop)
      currentId = group.id
  }

  activeGroupId.value = currentId
}

onMounted(() => {
  updateViewportFlags()
  window.addEventListener('resize', updateViewportFlags)

  updateLocalUserInfo()
  getList()
  panelState.updatePanelConfigByCloud()

  if (panelState.panelConfig.logoText)
    setTitle(panelState.panelConfig.logoText)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateViewportFlags)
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
        backgroundPosition: 'center',
      }"
    />

    <!-- 遮罩与轻氛围渐晕 -->
    <div
      class="mask"
      :style="{ backgroundColor: `rgba(0,0,0,${panelState.panelConfig.backgroundMaskNumber || 0})` }"
    />
    <div class="atmosphere-vignette" />

    <!-- 主滚动视图 -->
    <div
      ref="scrollContainerRef"
      class="navio-scroll-container"
      :class="panelState.panelConfig.rightScrollBarShow === false ? 'hide-native-scrollbar' : 'show-native-scrollbar'"
      @scroll.passive="updateActiveGroupOnScroll"
    >
      <div class="navio-canvas mx-auto" :style="contentContainerStyle">
        <!-- 顶部悬浮精简玻璃控制带 -->
        <header class="navio-topbar">
          <!-- 左侧轻品牌标识（桌面端且未开启大头图时展示） -->
          <div class="navio-topbar-side navio-topbar-left">
            <div v-if="!panelState.panelConfig.topHeaderShow && !isMobile" class="navio-brand-pill lg-bar">
              <span class="navio-brand-dot" />
              <span class="navio-brand-text">{{ panelState.panelConfig.logoText || 'Navio' }}</span>
            </div>
          </div>

          <!-- 中央模式切换胶囊 -->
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

          <!-- 右侧整合工具岛 -->
          <div class="navio-topbar-side navio-topbar-right">
            <div class="navio-tools-capsule lg-bar">
              <!-- 网页模式单/双列切换（桌面端） -->
              <button
                v-if="currentGroupType === 'webpage' && isDesktopWide"
                type="button"
                class="navio-tool-btn"
                :class="{ 'is-highlight': panelState.panelConfig.webpageLayout === 'double' }"
                :title="panelState.panelConfig.webpageLayout === 'double' ? '切换为单列列表' : '切换为双列列表'"
                @click="handleToggleWebpageLayout"
              >
                <SvgIconOnline
                  class="text-[17px]"
                  :icon="panelState.panelConfig.webpageLayout === 'double' ? 'solar:list-bold' : 'solar:widget-5-linear'"
                />
              </button>

              <!-- 内/外网切换 -->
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

              <!-- 快捷玻璃材质预设切换 -->
              <button
                type="button"
                class="navio-tool-btn"
                :title="`${t('apps.baseSettings.glassPreset')}：${currentGlassPresetLabel}`"
                @click="handleCycleGlassPreset"
              >
                <SvgIconOnline class="text-[17px]" icon="solar:layers-minimalistic-linear" />
              </button>

              <!-- 系统设置 / 登录入口 -->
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

        <!-- 移动端水平分组速览条 -->
        <div
          v-if="isMobile && panelState.panelConfig.leftCatalogShow !== false && filterItems.length > 1"
          class="navio-mobile-catalog"
        >
          <button
            v-for="group in filterItems"
            :key="`m-cat-${group.id}`"
            type="button"
            class="navio-mobile-chip lg-bar"
            :class="{ 'is-active': activeGroupId === group.id }"
            @click="scrollToGroup(group.id)"
          >
            {{ group.title }}
          </button>
        </div>

        <!-- 头部标题 / 时钟与搜索区 -->
        <section
          v-if="panelState.panelConfig.topHeaderShow || panelState.panelConfig.searchBoxShow"
          class="navio-hero"
          :style="{ marginBottom: panelState.panelConfig.searchBoxShow ? `${Math.min(28, panelState.panelConfig.searchToBelowGapPx ?? 24)}px` : '4px' }"
        >
          <div v-if="panelState.panelConfig.topHeaderShow" class="navio-hero-header">
            <span v-if="panelState.panelConfig.logoText" class="navio-hero-logo">
              {{ panelState.panelConfig.logoText }}
            </span>
            <span v-if="panelState.panelConfig.logoText" class="navio-hero-sep" />
            <Clock :hide-second="!panelState.panelConfig.clockShowSecond" />
          </div>

          <div v-if="panelState.panelConfig.searchBoxShow" class="navio-hero-search">
            <SearchBox :match-count="totalMatchedCount" @itemSearch="itemFrontEndSearch" />
          </div>
        </section>

        <!-- 内容分组区 -->
        <main
          class="navio-groups-wrap"
          :style="{
            marginLeft: `${panelState.panelConfig.marginX ?? 0}px`,
            marginRight: `${panelState.panelConfig.marginX ?? 0}px`,
          }"
        >
          <!-- 搜索无结果态 -->
          <div v-if="currentSearchKeyword.trim() && filterItems.length === 0" class="navio-empty-state lg-tray">
            <SvgIconOnline class="text-3xl opacity-80" icon="solar:magnifer-zoom-out-linear" />
            <div class="text-sm font-semibold mt-2">
              没有找到与 “{{ currentSearchKeyword }}” 匹配的条目
            </div>
          </div>

          <!-- 分组循环 -->
          <section
            v-for="(itemGroup, itemGroupIndex) in filterItems"
            :key="itemGroup.id ?? itemGroupIndex"
            :ref="(el) => setGroupRef(el, itemGroup.id)"
            class="navio-group-section item-list"
            :class="[
              showGroupTray ? 'lg-tray navio-group-tray' : 'navio-group-borderless',
              itemGroup.sortStatus ? 'is-sorting' : '',
            ]"
            :style="{
              marginTop: `${itemGroupIndex === 0 ? (panelState.panelConfig.tabsToFirstGroupGapPx ?? 28) : (panelState.panelConfig.groupToGroupGapPx ?? 24)}px`,
            }"
            @mouseenter="handleSetHoverStatus(itemGroupIndex, true)"
            @mouseleave="handleSetHoverStatus(itemGroupIndex, false)"
          >
            <!-- 分组头部 -->
            <div class="navio-group-header">
              <div class="navio-group-title-wrap">
                <h2 class="navio-group-title">
                  {{ itemGroup.title }}
                </h2>
                <span v-if="itemGroup.items" class="navio-group-count">
                  {{ itemGroup.items.length }}
                </span>
              </div>

              <!-- 排序模式操作条 -->
              <div v-if="itemGroup.sortStatus" class="navio-sort-actions">
                <button type="button" class="navio-mini-btn is-primary" @click="handleSaveSort(itemGroup)">
                  <SvgIcon class="text-sm" icon="material-symbols:save" />
                  <span>{{ $t('common.saveSort') }}</span>
                </button>
                <button type="button" class="navio-mini-btn" @click="handleSetSortStatus(itemGroupIndex, false)">
                  <span>{{ $t('common.cancel') }}</span>
                </button>
              </div>

              <!-- 常规管理按钮（桌面悬停浮现，移动端轻量常驻） -->
              <div
                v-else-if="authStore.visitMode === VisitMode.VISIT_MODE_LOGIN"
                class="navio-group-actions"
                :class="{ 'is-visible': itemGroup.hoverStatus || isMobile }"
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
                  @click="handleSetSortStatus(itemGroupIndex, true)"
                >
                  <SvgIcon class="text-[15px]" icon="ri:drag-drop-line" />
                </button>
              </div>
            </div>

            <!-- 网页收藏分组：精致玻璃列表（支持单/双列） -->
            <div v-if="currentGroupType === 'webpage'">
              <div v-if="itemGroup.items">
                <VueDraggable
                  v-model="itemGroup.items"
                  item-key="id"
                  :animation="260"
                  :class="[
                    'webpage-list-container show-native-scrollbar',
                    isWebpageDoubleCol ? 'is-double-col' : '',
                    itemGroup.items.length > 12 ? 'webpage-list-fixed' : '',
                  ]"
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
                    @click="handleItemClick(itemGroupIndex, item)"
                    @contextmenu="(e) => handleContextMenu(e, itemGroupIndex, item)"
                  >
                    <!-- 左侧 Favicon / 状态点 -->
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

                    <!-- 中部标题与域名徽标 -->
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

                    <!-- 右侧快捷操作按钮（桌面悬停显示，移动端轻量常驻） -->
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

            <!-- 网站导航分组：双模式（详情玻璃卡 / 圆形图标矩阵） -->
            <div v-else>
              <!-- 详情卡片模式 -->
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
                      @contextmenu="(e) => handleContextMenu(e, itemGroupIndex, item)"
                    >
                      <AppIcon
                        :class="itemGroup.sortStatus ? 'cursor-move' : 'cursor-pointer'"
                        :item-info="item"
                        :icon-text-color="panelState.panelConfig.iconTextColor"
                        :icon-text-info-hide-description="panelState.panelConfig.iconTextInfoHideDescription || false"
                        :icon-text-icon-hide-title="panelState.panelConfig.iconTextIconHideTitle || false"
                        :style="0"
                        :is-mobile="isMobile"
                        @click="handleItemClick(itemGroupIndex, item)"
                      />
                    </div>

                    <div v-if="itemGroup.items.length === 0" class="not-drag">
                      <AppIcon
                        class="cursor-pointer"
                        :item-info="{ icon: { itemType: 3, text: 'subway:add' }, title: t('common.add'), url: '', openMethod: 0 }"
                        :icon-text-color="panelState.panelConfig.iconTextColor"
                        :icon-text-info-hide-description="panelState.panelConfig.iconTextInfoHideDescription || false"
                        :icon-text-icon-hide-title="panelState.panelConfig.iconTextIconHideTitle || false"
                        :style="0"
                        :is-mobile="isMobile"
                        @click="handleAddItem(itemGroup.id)"
                      />
                    </div>
                  </VueDraggable>
                </div>
              </div>

              <!-- 小图标网格模式（默认，适配圆形玻璃图标） -->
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
                      @contextmenu="(e) => handleContextMenu(e, itemGroupIndex, item)"
                    >
                      <AppIcon
                        :class="itemGroup.sortStatus ? 'cursor-move' : 'cursor-pointer'"
                        :item-info="item"
                        :icon-text-color="panelState.panelConfig.iconTextColor"
                        :icon-text-info-hide-description="panelState.panelConfig.iconTextInfoHideDescription || false"
                        :icon-text-icon-hide-title="panelState.panelConfig.iconTextIconHideTitle || false"
                        :style="1"
                        :is-mobile="isMobile"
                        @click="handleItemClick(itemGroupIndex, item)"
                      />
                    </div>

                    <div v-if="itemGroup.items.length === 0" class="not-drag">
                      <AppIcon
                        class="cursor-pointer"
                        :item-info="{ icon: { itemType: 3, text: 'subway:add' }, title: $t('common.add'), url: '', openMethod: 0 }"
                        :icon-text-color="panelState.panelConfig.iconTextColor"
                        :icon-text-info-hide-description="panelState.panelConfig.iconTextInfoHideDescription || false"
                        :icon-text-icon-hide-title="panelState.panelConfig.iconTextIconHideTitle || false"
                        :style="1"
                        :is-mobile="isMobile"
                        @click="handleAddItem(itemGroup.id)"
                      />
                    </div>
                  </VueDraggable>
                </div>
              </div>
            </div>
          </section>
        </main>

        <!-- 自定义页脚 -->
        <div v-if="panelState.panelConfig.footerHtml" class="mt-8 footer text-center text-white/80 text-xs" v-html="panelState.panelConfig.footerHtml" />
      </div>
    </div>

    <!-- 左侧悬浮液态玻璃分组锚点目录（桌面端） -->
    <aside
      v-if="panelState.panelConfig.leftCatalogShow !== false && !isMobile && filterItems.length > 1"
      class="navio-catalog lg-bar"
      aria-label="分组目录"
    >
      <button
        v-for="group in filterItems"
        :key="`catalog-${group.id}`"
        type="button"
        class="navio-catalog-item"
        :class="{ 'is-active': activeGroupId === group.id }"
        @click="scrollToGroup(group.id)"
      >
        <span class="navio-catalog-dot" />
        <span class="navio-catalog-label lg-popover">
          <span>{{ group.title }}</span>
          <span v-if="group.items" class="navio-catalog-num">{{ group.items.length }}</span>
        </span>
      </button>
    </aside>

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
      :right="isMobile ? 16 : 24"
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
  transform: scale(1.04);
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
  background:
    radial-gradient(ellipse 90% 60% at 50% 0%, rgba(16, 14, 24, 0.24) 0%, transparent 65%),
    radial-gradient(ellipse 100% 70% at 50% 100%, rgba(12, 10, 18, 0.22) 0%, transparent 70%);
}

.navio-scroll-container {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
}

.navio-canvas {
  width: 100%;
  padding-left: 56px;
  padding-right: 56px;
  box-sizing: border-box;
}

/* ===== Top Floating Liquid Glass Control Bar ===== */
.navio-topbar {
  position: sticky;
  top: 14px;
  z-index: 30;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}

.navio-topbar-side {
  display: flex;
  align-items: center;
  min-width: 0;
}

.navio-topbar-left {
  justify-content: flex-start;
}

.navio-topbar-right {
  justify-content: flex-end;
}

.navio-brand-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 15px;
  border-radius: 999px;
  max-width: 220px;
}

.navio-brand-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: linear-gradient(135deg, #c7d2fe, #a5f3fc);
  box-shadow: 0 0 10px rgba(165, 243, 252, 0.7);
  flex-shrink: 0;
}

.navio-brand-text {
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.03em;
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.navio-mode-capsule {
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
  padding: 0 16px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--lg-ink-2);
  font-size: 13.5px;
  font-weight: var(--lg-font-weight-title);
  letter-spacing: 0.02em;
  text-shadow: var(--lg-text-shadow);
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
  white-space: nowrap;
}

.navio-mode-btn:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
}

.navio-mode-btn.is-active {
  color: #ffffff;
  background: var(--lg-surface-pill-active);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.34), 0 4px 12px -6px rgba(0, 0, 0, 0.35);
}

.navio-tools-capsule {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: 999px;
}

.navio-tool-btn {
  position: relative;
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
  transition: background-color 0.18s ease, transform 0.18s ease, color 0.18s ease;
}

.navio-tool-btn:hover {
  background: rgba(255, 255, 255, 0.16);
}

.navio-tool-btn.is-highlight {
  background: rgba(255, 255, 255, 0.22);
}

.navio-tool-btn.is-lan {
  color: #a7f3d0;
  background: rgba(16, 185, 129, 0.2);
}

/* ===== Mobile Group Quick Bar ===== */
.navio-mobile-catalog {
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: auto;
  padding: 2px 0 10px;
  margin-bottom: 6px;
  scrollbar-width: none;
}

.navio-mobile-catalog::-webkit-scrollbar {
  display: none;
}

.navio-mobile-chip {
  flex-shrink: 0;
  padding: 6px 13px;
  border-radius: 999px;
  color: var(--lg-ink-2);
  font-size: 12.5px;
  font-weight: 600;
  text-shadow: var(--lg-text-shadow);
  cursor: pointer;
}

.navio-mobile-chip.is-active {
  background: var(--lg-surface-pill-active);
  border-color: var(--lg-border-hover);
  color: #ffffff;
}

/* ===== Hero Header & Search ===== */
.navio-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  padding-top: 8px;
}

.navio-hero-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.navio-hero-logo {
  font-size: clamp(1.75rem, 3.8vw, 2.75rem);
  font-weight: 800;
  letter-spacing: 0.02em;
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow-strong);
}

.navio-hero-sep {
  width: 1px;
  height: 36px;
  background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.45), transparent);
}

.navio-hero-search {
  width: 100%;
  max-width: 620px;
}

/* ===== Group Trays ===== */
.navio-groups-wrap {
  transition: margin 0.2s ease;
}

.navio-empty-state {
  margin-top: 32px;
  padding: 40px 20px;
  border-radius: 22px;
  color: var(--lg-ink-2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-shadow: var(--lg-text-shadow);
}

.navio-group-tray {
  border-radius: var(--lg-radius-lg);
  padding: 18px 20px 20px;
}

.navio-group-borderless {
  padding: 4px 2px;
}

.navio-group-section.is-sorting {
  border-color: rgba(165, 180, 252, 0.55) !important;
  box-shadow: 0 0 0 1px rgba(165, 180, 252, 0.25), 0 18px 42px -14px rgba(0, 0, 0, 0.48) !important;
}

.navio-group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  padding: 0 4px;
}

.navio-group-title-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.navio-group-title {
  margin: 0;
  font-size: 16.5px;
  font-weight: var(--lg-font-weight-heading);
  letter-spacing: 0.02em;
  color: var(--lg-ink-1);
  text-shadow: var(--lg-text-shadow);
}

.navio-group-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 21px;
  padding: 0 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.16);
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
  opacity: 0;
  transition: opacity 0.2s ease;
}

.navio-group-actions.is-visible {
  opacity: 1;
}

.navio-icon-action {
  width: 28px;
  height: 28px;
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.09);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease;
}

.navio-icon-action:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.34);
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
  height: 29px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease;
}

.navio-mini-btn:hover {
  background: rgba(255, 255, 255, 0.22);
}

.navio-mini-btn.is-primary {
  background: rgba(129, 140, 248, 0.34);
  border-color: rgba(199, 210, 254, 0.45);
}

.navio-mini-btn.is-primary:hover {
  background: rgba(129, 140, 248, 0.48);
}

/* ===== Website Grids ===== */
.icon-info-box {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(236px, 1fr));
  gap: 14px;
}

.icon-small-box {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
  gap: 16px 12px;
}

/* ===== Webpage Bookmark List ===== */
.webpage-list-container {
  display: grid;
  grid-template-columns: 1fr;
  overflow-x: hidden;
  padding-right: 4px;
}

.webpage-list-container.is-double-col {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.webpage-list-fixed {
  max-height: 540px;
  overflow-y: auto;
}

.webpage-row {
  display: flex;
  align-items: center;
  gap: 11px;
  min-height: 48px;
  padding: 9px 14px;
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
  background: rgba(255, 255, 255, 0.55);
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
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.09);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: var(--lg-ink-3);
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1.3;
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
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.08);
  color: #f4f1f8;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease;
}

.webpage-action-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.3);
}

.webpage-action-btn.is-active {
  color: var(--lg-pin-ink);
  border-color: var(--lg-pin-border);
  background: var(--lg-pin-bg);
}

.webpage-action-btn.is-danger:hover {
  color: #fecdd3;
  background: rgba(244, 63, 94, 0.26);
  border-color: rgba(253, 164, 175, 0.42);
}

.webpage-empty-add {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px dashed rgba(255, 255, 255, 0.22);
  color: var(--lg-ink-3);
  font-size: 13px;
  cursor: pointer;
  transition: border-color 0.18s ease, color 0.18s ease;
}

.webpage-empty-add:hover {
  border-color: rgba(255, 255, 255, 0.42);
  color: #ffffff;
}

/* ===== Left Floating Glass Anchor Catalog ===== */
.navio-catalog {
  position: fixed;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 25;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 12px 7px;
  border-radius: 999px;
}

.navio-catalog-item {
  position: relative;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 0;
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.navio-catalog-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.48);
  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.navio-catalog-item:hover .navio-catalog-dot {
  background: rgba(255, 255, 255, 0.92);
  transform: scale(1.25);
}

.navio-catalog-item.is-active .navio-catalog-dot {
  height: 18px;
  width: 7px;
  background: #ffffff;
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.55);
}

.navio-catalog-label {
  position: absolute;
  left: 26px;
  top: 50%;
  transform: translateY(-50%) translateX(-4px);
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 12px;
  border-radius: 12px;
  color: #ffffff;
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.navio-catalog-num {
  font-size: 11px;
  opacity: 0.72;
  font-variant-numeric: tabular-nums;
}

.navio-catalog-item:hover .navio-catalog-label {
  opacity: 1;
  transform: translateY(-50%) translateX(0);
}

/* ===== Back Top Orb ===== */
.navio-backtop {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.navio-backtop:hover {
  transform: translateY(-2px);
}

/* ===== Responsive ===== */
@media (max-width: 820px) {
  .navio-canvas {
    padding-left: 14px;
    padding-right: 14px;
  }

  .navio-topbar {
    grid-template-columns: auto 1fr;
    top: 10px;
  }

  .navio-topbar-left {
    display: none;
  }

  .navio-mode-btn {
    padding: 0 12px;
    font-size: 13px;
  }
}

@media (max-width: 520px) {
  .navio-canvas {
    padding-left: 10px;
    padding-right: 10px;
  }

  .navio-group-tray {
    padding: 14px 12px 16px;
    border-radius: 18px;
  }

  .navio-group-header {
    margin-bottom: 12px;
  }

  .navio-group-title {
    font-size: 15px;
  }

  .icon-small-box {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px 6px;
  }

  .icon-info-box {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .webpage-domain-chip {
    display: none;
  }

  .webpage-row {
    padding: 8px 11px;
    gap: 9px;
  }
}

/* ===== Scrollbar Styling ===== */
:global(.show-native-scrollbar) {
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.28) transparent;
}

.sun-main > :global(.show-native-scrollbar) {
  scrollbar-gutter: stable both-edges;
}

:global(.show-native-scrollbar::-webkit-scrollbar) {
  width: var(--sp-scrollbar-width);
}

:global(.show-native-scrollbar::-webkit-scrollbar-track) {
  background: transparent;
  margin: 24px 0;
}

:global(.show-native-scrollbar::-webkit-scrollbar-thumb) {
  background: rgba(255, 255, 255, 0.26);
  border-radius: 999px;
  border: 2px solid transparent;
  background-clip: content-box;
}

:global(.show-native-scrollbar::-webkit-scrollbar-thumb:hover) {
  background: rgba(255, 255, 255, 0.45);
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
