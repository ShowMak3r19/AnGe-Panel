import type { GlobalThemeOverrides } from 'naive-ui'
import { computed, watch } from 'vue'
import { darkTheme, useOsTheme } from 'naive-ui'
import { useAppStore, usePanelState } from '@/store'

export function useTheme() {
  const appStore = useAppStore()
  const panelState = usePanelState()
  const osTheme = useOsTheme()

  const isDark = computed(() => {
    if (appStore.theme === 'auto')
      return osTheme.value === 'dark'
    return appStore.theme === 'dark'
  })

  const theme = computed(() => {
    return isDark.value ? darkTheme : undefined
  })

  const themeOverrides = computed<GlobalThemeOverrides>(() => {
    if (isDark.value) {
      return {
        common: {
          primaryColor: '#8fa8ff',
          primaryColorHover: '#a9bdff',
          primaryColorPressed: '#7591f5',
          primaryColorSuppl: '#8fa8ff',
          infoColor: '#7dd3fc',
          infoColorHover: '#bae6fd',
          infoColorPressed: '#38bdf8',
          successColor: '#6ee7b7',
          successColorHover: '#a7f3d0',
          successColorPressed: '#34d399',
          warningColor: '#fcd34d',
          warningColorHover: '#fde68a',
          warningColorPressed: '#f59e0b',
          errorColor: '#fda4af',
          errorColorHover: '#fecdd3',
          errorColorPressed: '#fb7185',
          borderRadius: '12px',
          borderRadiusSmall: '8px',
          cardColor: 'rgba(22, 21, 28, 0.84)',
          modalColor: 'rgba(22, 21, 28, 0.88)',
          popoverColor: 'rgba(26, 25, 33, 0.92)',
          inputColor: 'rgba(255, 255, 255, 0.06)',
          inputColorDisabled: 'rgba(255, 255, 255, 0.03)',
          borderColor: 'rgba(255, 255, 255, 0.12)',
          dividerColor: 'rgba(255, 255, 255, 0.10)',
          textColorBase: '#f5f3f8',
          textColor1: '#f5f3f8',
          textColor2: '#ddd8e6',
          textColor3: '#a9a2b8',
        },
        Card: {
          borderRadius: '16px',
          borderColor: 'rgba(255, 255, 255, 0.11)',
        },
        Dropdown: {
          borderRadius: '14px',
          color: 'rgba(24, 23, 30, 0.9)',
          optionColorHover: 'rgba(255, 255, 255, 0.1)',
          optionTextColor: '#f5f3f8',
          optionTextColorHover: '#ffffff',
        },
        Modal: {
          borderRadius: '20px',
        },
      }
    }

    return {
      common: {
        primaryColor: '#5b6ee1',
        primaryColorHover: '#6f81ee',
        primaryColorPressed: '#4859cc',
        primaryColorSuppl: '#5b6ee1',
        infoColor: '#0284c7',
        successColor: '#059669',
        warningColor: '#d97706',
        errorColor: '#e11d48',
        borderRadius: '12px',
        borderRadiusSmall: '8px',
        cardColor: 'rgba(252, 251, 255, 0.84)',
        modalColor: 'rgba(252, 251, 255, 0.90)',
        popoverColor: 'rgba(252, 251, 255, 0.94)',
        inputColor: 'rgba(255, 255, 255, 0.72)',
        borderColor: 'rgba(30, 27, 46, 0.12)',
        dividerColor: 'rgba(30, 27, 46, 0.08)',
        textColorBase: '#181523',
        textColor1: '#181523',
        textColor2: '#3c374c',
        textColor3: '#68627a',
      },
      Card: {
        borderRadius: '16px',
        borderColor: 'rgba(30, 27, 46, 0.10)',
      },
      Dropdown: {
        borderRadius: '14px',
        color: 'rgba(252, 251, 255, 0.92)',
        optionColorHover: 'rgba(30, 27, 46, 0.07)',
      },
      Modal: {
        borderRadius: '20px',
      },
    }
  })

  watch(
    () => isDark.value,
    (dark) => {
      const root = document.documentElement
      if (dark) {
        root.classList.add('dark')
        root.dataset.theme = 'dark'
      }
      else {
        root.classList.remove('dark')
        root.dataset.theme = 'light'
      }
    },
    { immediate: true },
  )

  watch(
    () => [
      panelState.panelConfig.glassPreset,
      panelState.panelConfig.glassOpacity,
      panelState.panelConfig.glassBlur,
      panelState.panelConfig.iconShape,
    ],
    ([preset, opacityVal, blurVal, iconShapeVal]) => {
      const root = document.documentElement
      const opacity = (typeof opacityVal === 'number' && !Number.isNaN(opacityVal))
        ? Math.max(0, Math.min(95, opacityVal))
        : 8
      const blur = (typeof blurVal === 'number' && !Number.isNaN(blurVal))
        ? Math.max(0, Math.min(32, blurVal))
        : 0
      const alpha = Number((opacity / 100).toFixed(3))

      let tier: 'crystal' | 'frosted' | 'obsidian' = 'frosted'
      if (opacity <= 30)
        tier = 'crystal'
      else if (opacity >= 56 || preset === 'obsidian')
        tier = 'obsidian'

      // 低模糊下收敛饱和度，防止卡片矩形边缘出现色彩割裂
      const sat = tier === 'crystal'
        ? (blur <= 4 ? '112%' : '136%')
        : (tier === 'frosted' ? '162%' : '148%')

      const shape = (iconShapeVal === 'squircle' || iconShapeVal === 'crystal') ? iconShapeVal : 'circle'

      root.dataset.glassTier = tier
      root.dataset.iconShape = shape
      root.style.setProperty('--lg-alpha', String(alpha))
      root.style.setProperty('--lg-blur', `${blur}px`)
      root.style.setProperty('--lg-sat', sat)
    },
    { immediate: true },
  )

  return { theme, themeOverrides, isDark }
}
