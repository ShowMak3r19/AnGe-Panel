<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { NAvatar, NCheckbox } from 'naive-ui'
import { SvgIcon } from '@/components/common'
import { useModuleConfig } from '@/store/modules'
import { useAuthStore } from '@/store'
import { VisitMode } from '@/enums/auth'

import SvgSrcBaidu from '@/assets/search_engine_svg/baidu.svg'
import SvgSrcBing from '@/assets/search_engine_svg/bing.svg'
import SvgSrcGoogle from '@/assets/search_engine_svg/google.svg'

withDefaults(defineProps<{
  background?: string
  textColor?: string
  matchCount?: number | null
}>(), {
  background: '',
  textColor: '#ffffff',
  matchCount: null,
})

const emits = defineEmits(['itemSearch'])

interface State {
  currentSearchEngine: DeskModule.SearchBox.SearchEngine
  searchEngineList: DeskModule.SearchBox.SearchEngine[]
  newWindowOpen: boolean
}

const moduleConfigName = 'deskModuleSearchBox'
const moduleConfig = useModuleConfig()
const authStore = useAuthStore()
const searchTerm = ref('')
const isFocused = ref(false)
const searchSelectListShow = ref(false)
const rootRef = ref<HTMLElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)

const defaultSearchEngineList = ref<DeskModule.SearchBox.SearchEngine[]>([
  {
    iconSrc: SvgSrcGoogle,
    title: 'Google',
    url: 'https://www.google.com/search?q=%s',
  },
  {
    iconSrc: SvgSrcBaidu,
    title: 'Baidu',
    url: 'https://www.baidu.com/s?wd=%s',
  },
  {
    iconSrc: SvgSrcBing,
    title: 'Bing',
    url: 'https://www.bing.com/search?q=%s',
  },
])

const defaultState: State = {
  currentSearchEngine: defaultSearchEngineList.value[0],
  searchEngineList: defaultSearchEngineList.value,
  newWindowOpen: false,
}

const state = ref<State>({ ...defaultState })

function onFocus() {
  isFocused.value = true
}

function onBlur() {
  isFocused.value = false
}

function handleEngineClick() {
  if (authStore.visitMode === VisitMode.VISIT_MODE_PUBLIC)
    return
  searchSelectListShow.value = !searchSelectListShow.value
}

function handleEngineUpdate(engine: DeskModule.SearchBox.SearchEngine) {
  state.value.currentSearchEngine = engine
  moduleConfig.saveToCloud(moduleConfigName, state.value)
  searchSelectListShow.value = false
}

function replaceOrAppendKeywordToUrl(url: string, keyword: string) {
  if (url.includes('%s'))
    return url.replace('%s', encodeURIComponent(keyword))
  return url + (keyword ? `${encodeURIComponent(keyword)}` : '')
}

function handleSearchClick() {
  const keyword = searchTerm.value.trim()
  if (!keyword)
    return
  const url = state.value.currentSearchEngine.url
  const fullUrl = replaceOrAppendKeywordToUrl(url, keyword)
  handleClearSearchTerm()
  if (state.value.newWindowOpen)
    window.open(fullUrl)
  else
    window.location.href = fullUrl
}

function handleItemSearch() {
  emits('itemSearch', searchTerm.value)
}

function handleClearSearchTerm() {
  searchTerm.value = ''
  emits('itemSearch', '')
}

function handleDocumentClick(e: MouseEvent) {
  if (!searchSelectListShow.value)
    return
  if (rootRef.value && !rootRef.value.contains(e.target as Node))
    searchSelectListShow.value = false
}

function handleGlobalKeydown(e: KeyboardEvent) {
  if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey)
    return
  const target = e.target as HTMLElement | null
  if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable))
    return
  e.preventDefault()
  inputRef.value?.focus()
}

function focusInput() {
  inputRef.value?.focus()
}

defineExpose({ focusInput })

onMounted(() => {
  moduleConfig.getValueByNameFromCloud<State>(moduleConfigName).then(({ code, data }) => {
    if (code === 0 && data?.currentSearchEngine)
      state.value = { ...defaultState, ...data }
    else
      state.value = { ...defaultState }
  })
  document.addEventListener('click', handleDocumentClick)
  document.addEventListener('keydown', handleGlobalKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleDocumentClick)
  document.removeEventListener('keydown', handleGlobalKeydown)
})
</script>

<template>
  <div ref="rootRef" class="navio-search-box" @keydown.enter="handleSearchClick" @keydown.esc="handleClearSearchTerm">
    <div class="navio-search-shell lg-bar" :class="{ 'is-focused': isFocused }">
      <button
        type="button"
        class="navio-engine-trigger"
        :title="state.currentSearchEngine.title"
        @click.stop="handleEngineClick"
      >
        <NAvatar :src="state.currentSearchEngine.iconSrc" style="background-color: transparent;" :size="19" />
      </button>

      <input
        ref="inputRef"
        v-model="searchTerm"
        class="navio-search-input"
        :placeholder="$t('deskModule.searchBox.inputPlaceholder')"
        @focus="onFocus"
        @blur="onBlur"
        @input="handleItemSearch"
      >

      <span v-if="searchTerm && matchCount !== null" class="navio-match-chip">
        {{ matchCount }}
      </span>

      <span v-else-if="!isFocused && !searchTerm" class="navio-kbd-hint">/</span>

      <button
        v-if="searchTerm !== ''"
        type="button"
        class="navio-search-icon-btn"
        :title="$t('common.cancel')"
        @click="handleClearSearchTerm"
      >
        <SvgIcon style="width: 18px; height: 18px;" icon="line-md:close-small" />
      </button>

      <button
        type="button"
        class="navio-search-submit-btn"
        :title="state.currentSearchEngine.title"
        @click="handleSearchClick"
      >
        <SvgIcon style="width: 17px; height: 17px;" icon="iconamoon:search-fill" />
      </button>
    </div>

    <transition name="navio-pop">
      <div v-if="searchSelectListShow" class="navio-engine-popover lg-popover">
        <div class="navio-engine-grid">
          <button
            v-for="(item, index) in defaultSearchEngineList"
            :key="index"
            type="button"
            class="navio-engine-pill"
            :class="{ 'is-active': state.currentSearchEngine.title === item.title }"
            @click="handleEngineUpdate(item)"
          >
            <NAvatar :src="item.iconSrc" style="background-color: transparent;" :size="18" />
            <span>{{ item.title }}</span>
          </button>
        </div>

        <div class="navio-engine-footer">
          <NCheckbox
            v-model:checked="state.newWindowOpen"
            @update:checked="moduleConfig.saveToCloud(moduleConfigName, state)"
          >
            <span class="text-xs text-white/90">
              {{ $t('deskModule.searchBox.openWithNewOpen') }}
            </span>
          </NCheckbox>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.navio-search-box {
  position: relative;
  width: 100%;
}

.navio-search-shell {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 46px;
  padding: 4px 7px 4px 8px;
  border-radius: 999px;
  color: var(--lg-ink-1);
  transition: border-color 0.22s ease, box-shadow 0.22s ease, background-color 0.22s ease;
}

.navio-search-shell:hover,
.navio-search-shell.is-focused {
  border-color: var(--lg-border-hover);
  box-shadow: 0 14px 36px -14px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.34);
}

.navio-engine-trigger {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border: 0;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.18s ease, transform 0.18s ease;
}

.navio-engine-trigger:hover {
  background: rgba(255, 255, 255, 0.16);
}

.navio-search-input {
  flex: 1;
  min-width: 0;
  height: 36px;
  background: transparent;
  border: 0;
  outline: none;
  color: var(--lg-ink-1);
  font-size: 14.5px;
  font-weight: var(--lg-font-weight-body);
  padding: 0 6px;
  text-shadow: var(--lg-text-shadow);
}

.navio-search-input::placeholder {
  color: var(--lg-ink-3);
  opacity: 0.82;
}

.navio-match-chip {
  font-size: 11.5px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  color: var(--lg-ink-1);
  flex-shrink: 0;
}

.navio-kbd-hint {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.07);
  color: var(--lg-ink-3);
  font-size: 11px;
  font-weight: 600;
  flex-shrink: 0;
  margin-right: 2px;
}

.navio-search-icon-btn,
.navio-search-submit-btn {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border: 0;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--lg-ink-1);
  transition: background-color 0.18s ease, transform 0.18s ease;
}

.navio-search-icon-btn {
  background: transparent;
}

.navio-search-icon-btn:hover {
  background: rgba(255, 255, 255, 0.14);
}

.navio-search-submit-btn {
  background: rgba(255, 255, 255, 0.14);
}

.navio-search-submit-btn:hover {
  background: rgba(255, 255, 255, 0.24);
}

.navio-engine-popover {
  position: absolute;
  top: calc(100% + 10px);
  left: 0;
  right: 0;
  z-index: 40;
  border-radius: 16px;
  padding: 12px;
}

.navio-engine-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.navio-engine-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 12px;
  border-radius: 11px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.07);
  color: #f4f1f8;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;
}

.navio-engine-pill:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.28);
}

.navio-engine-pill.is-active {
  background: rgba(255, 255, 255, 0.22);
  border-color: rgba(255, 255, 255, 0.42);
  color: #ffffff;
}

.navio-engine-footer {
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.navio-pop-enter-active,
.navio-pop-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.navio-pop-enter-from,
.navio-pop-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 640px) {
  .navio-kbd-hint {
    display: none;
  }

  .navio-search-shell {
    height: 42px;
    border-radius: 999px;
  }

  .navio-search-input {
    font-size: 14px;
  }
}
</style>
