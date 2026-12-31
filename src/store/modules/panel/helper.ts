import { ss } from '@/utils/storage'
import { PanelPanelConfigStyleEnum, PanelStateNetworkModeEnum } from '@/enums'

const LOCAL_NAME = 'panelStorage'
export const DEFAULT_LOGO_TEXT = 'Navio'
export const DEFAULT_BACKGROUND_SRC = '/uploads/wallpapers/skin-xiaotian-v1.webp'
export const DEFAULT_PRIMARY_GROUP_NAMES = ['AI渠道', 'PT', '其他工具']

export interface GlassPresetOption {
  key: Panel.GlassPreset
  opacity: number
  blur: number
}

export const GLASS_PRESETS: Record<Panel.GlassPreset, GlassPresetOption> = {
  crystal: {
    key: 'crystal',
    opacity: 8,
    blur: 0,
  },
  frosted: {
    key: 'frosted',
    opacity: 40,
    blur: 20,
  },
  obsidian: {
    key: 'obsidian',
    opacity: 66,
    blur: 24,
  },
}

// Default footer is empty (no branding) unless user sets it.
const defaultFooterHtml = ''

export function defaultStatePanelConfig(): Panel.panelConfig {
  return {
    backgroundImageSrc: DEFAULT_BACKGROUND_SRC,
    backgroundBlur: 0,
    backgroundMaskNumber: 0,
    iconStyle: PanelPanelConfigStyleEnum.icon,
    iconShape: 'circle',
    iconTextColor: '#ffffff',
    iconTextInfoHideDescription: false,
    iconTextIconHideTitle: false,
    logoText: DEFAULT_LOGO_TEXT,
    logoImageSrc: '',
    topHeaderShow: true,
    clockShowSecond: false,
    searchBoxShow: true,
    searchBoxSearchIcon: true,
    marginBottom: 10,
    marginTop: 10,
    maxWidth: 1200,
    maxWidthUnit: 'px',
    marginX: 5,
    paddingTop: 0,
    paddingBottom: 0,
    footerHtml: defaultFooterHtml,
    netModeChangeButtonShow: true,
    floatingToolsPosition: 'right-top',
    leftCatalogShow: true,
    rightScrollBarShow: true,

    // Liquid glass defaults
    glassPreset: 'crystal',
    glassOpacity: GLASS_PRESETS.crystal.opacity,
    glassBlur: GLASS_PRESETS.crystal.blur,
    groupTrayShow: false,
    webpageLayout: 'double',
    localOpsMonitorShow: true,

    // Flowing overview & smart group folding
    groupViewStyles: {},
    collapseSecondaryGroups: true,
    primaryGroupNames: [...DEFAULT_PRIMARY_GROUP_NAMES],
    groupPreviewLimit: 12,

    // Spacing (px)
    searchToBelowGapPx: 26,
    tabsToFirstGroupGapPx: 32,
    groupToGroupGapPx: 28,
    webpageListGapPx: 8,
  }
}

export function normalizePanelConfig(config?: Panel.panelConfig): Panel.panelConfig {
  const defaults = defaultStatePanelConfig()
  const panelConfig = { ...defaults, ...config }

  if (!panelConfig.logoText)
    panelConfig.logoText = DEFAULT_LOGO_TEXT

  const bg = String(panelConfig.backgroundImageSrc || '').trim()
  if (!bg || bg.includes('defaultBackground') || bg.includes('glass-mist-') || bg.includes('glass-night-'))
    panelConfig.backgroundImageSrc = DEFAULT_BACKGROUND_SRC

  if (!panelConfig.glassPreset || !(panelConfig.glassPreset in GLASS_PRESETS))
    panelConfig.glassPreset = defaults.glassPreset

  if (typeof panelConfig.glassOpacity !== 'number' || Number.isNaN(panelConfig.glassOpacity))
    panelConfig.glassOpacity = GLASS_PRESETS[panelConfig.glassPreset!].opacity
  else
    panelConfig.glassOpacity = Math.max(0, Math.min(95, Math.round(panelConfig.glassOpacity)))

  if (typeof panelConfig.glassBlur !== 'number' || Number.isNaN(panelConfig.glassBlur))
    panelConfig.glassBlur = GLASS_PRESETS[panelConfig.glassPreset!].blur
  else
    panelConfig.glassBlur = Math.max(0, Math.min(32, Math.round(panelConfig.glassBlur)))

  if (typeof panelConfig.groupTrayShow !== 'boolean')
    panelConfig.groupTrayShow = false

  if (typeof panelConfig.localOpsMonitorShow !== 'boolean')
    panelConfig.localOpsMonitorShow = true

  if (panelConfig.webpageLayout !== 'single' && panelConfig.webpageLayout !== 'double')
    panelConfig.webpageLayout = 'double'

  if (panelConfig.iconShape !== 'squircle' && panelConfig.iconShape !== 'crystal' && panelConfig.iconShape !== 'circle')
    panelConfig.iconShape = 'circle'

  if (!panelConfig.groupViewStyles || typeof panelConfig.groupViewStyles !== 'object' || Array.isArray(panelConfig.groupViewStyles))
    panelConfig.groupViewStyles = {}

  if (typeof panelConfig.collapseSecondaryGroups !== 'boolean')
    panelConfig.collapseSecondaryGroups = true

  if (!Array.isArray(panelConfig.primaryGroupNames) || panelConfig.primaryGroupNames.length === 0)
    panelConfig.primaryGroupNames = [...DEFAULT_PRIMARY_GROUP_NAMES]
  else
    panelConfig.primaryGroupNames = panelConfig.primaryGroupNames.map(s => String(s || '').trim()).filter(Boolean)

  if (typeof panelConfig.groupPreviewLimit !== 'number' || Number.isNaN(panelConfig.groupPreviewLimit))
    panelConfig.groupPreviewLimit = 12
  else
    panelConfig.groupPreviewLimit = Math.max(0, Math.min(60, Math.round(panelConfig.groupPreviewLimit)))

  return panelConfig
}

export function defaultState(): Panel.State {
  return {
    rightSiderCollapsed: false,
    leftSiderCollapsed: false,
    networkMode: PanelStateNetworkModeEnum.wan,
    panelConfig: { ...defaultStatePanelConfig() },
  }
}

export function getLocalState(): Panel.State {
  const localState = ss.get(LOCAL_NAME)
  const merged = { ...defaultState(), ...localState }
  merged.panelConfig = normalizePanelConfig(merged.panelConfig)
  return merged
}

export function setLocalState(state: Panel.State) {
  ss.set(LOCAL_NAME, state)
}

export function removeLocalState() {
  ss.remove(LOCAL_NAME)
}
