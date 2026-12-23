<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { NLayout, NLayoutContent, NLayoutSider } from 'naive-ui'
import { useAuthStore } from '@/store'
import { AppLoader, RoundCardModal, SvgIcon } from '@/components/common'
import { t } from '@/locales'

interface App {
  name: string
  componentName: string
  icon: string
  auth?: number
}

const props = defineProps<{
  visible: boolean
}>()

const emit = defineEmits<{
  (e: 'update:visible', visible: boolean): void
}>()

const componentName = ref('Style')
const collapsed = ref(false)
const screenWidth = ref(0)
const isSmallScreen = ref(false)
const defaultTitle = t('appLauncher.title')
const height = ref('min(70vh, 580px)')

const authStore = useAuthStore()

const apps = computed<App[]>(() => {
  const list: App[] = [
    {
      name: t('apps.baseSettings.appName'),
      componentName: 'Style',
      icon: 'ion-color-palette-outline',
    },
    {
      name: t('apps.itemGroupManage.appName'),
      componentName: 'ItemGroupManage',
      icon: 'material-symbols-ad-group-outline-rounded',
    },
    {
      name: t('apps.uploadsFileManager.appName'),
      componentName: 'UploadFileManager',
      icon: 'tabler:file-upload',
    },
    {
      name: t('apps.exportImport.appName'),
      componentName: 'ImportExport',
      icon: 'icon-park-outline-import-and-export',
    },
    {
      name: t('apps.userInfo.appName'),
      componentName: 'UserInfo',
      icon: 'material-symbols-person-edit-outline-rounded',
    },
  ]

  if (authStore.userInfo?.role === 1) {
    list.push({
      name: t('adminSettingUsers.appName'),
      componentName: 'Users',
      icon: 'lucide-users',
      auth: 1,
    })
  }

  list.push({
    name: t('apps.about.appName'),
    componentName: 'About',
    icon: 'lucide-info',
  })

  return list
})

const show = computed({
  get: () => props.visible,
  set: (visible: boolean) => {
    emit('update:visible', visible)
  },
})

const currentAppTitle = computed(() => {
  const active = apps.value.find(a => a.componentName === componentName.value)
  return active ? active.name : defaultTitle
})

function handleClickApp(item: App) {
  componentName.value = item.componentName
  if (isSmallScreen.value)
    collapsed.value = true
}

function handleResize() {
  screenWidth.value = window.innerWidth
  if (screenWidth.value < 680) {
    collapsed.value = true
    isSmallScreen.value = true
  }
  else {
    collapsed.value = false
    isSmallScreen.value = false
  }
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
  handleResize()
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <div>
    <RoundCardModal
      v-model:show="show"
      style="max-width: 960px; width: 94vw;"
      size="small"
    >
      <template #header>
        <div class="flex items-center gap-2.5 select-none cursor-pointer" @click="collapsed = !collapsed">
          <div class="starter-toggle-btn">
            <SvgIcon
              class="text-xl transition-all duration-300"
              :icon="collapsed ? 'tabler-layout-sidebar-right-collapse-filled' : 'tabler-layout-sidebar-left-collapse-filled'"
            />
          </div>
          <div class="font-semibold text-[15px]">
            {{ defaultTitle }}
          </div>
          <span class="opacity-40 text-xs">/</span>
          <div class="text-sm opacity-80">
            {{ currentAppTitle }}
          </div>
        </div>
      </template>

      <div class="w-full h-full app-starter-modal-content">
        <NLayout has-sider style="border-radius: 14px;">
          <NLayoutSider
            v-model:collapsed="collapsed"
            collapse-mode="width"
            :collapsed-width="0"
            :width="isSmallScreen ? '100%' : 216"
            style="height: 100%;"
            content-style="overflow: hidden;"
          >
            <div class="starter-sider-list" :style="{ height }">
              <button
                v-for="(item, index) in apps"
                :key="index"
                type="button"
                class="starter-nav-item"
                :class="{ 'is-active': componentName === item.componentName }"
                @click="handleClickApp(item)"
              >
                <SvgIcon class="text-[18px] shrink-0" :icon="item.icon" />
                <span class="truncate">{{ item.name }}</span>
              </button>
            </div>
          </NLayoutSider>

          <NLayoutContent :content-style="{ height }">
            <div
              class="starter-pane h-full overflow-auto transition-opacity duration-300"
              :class="(isSmallScreen && !collapsed) ? 'opacity-0 pointer-events-none' : 'opacity-100'"
            >
              <AppLoader :component-name="componentName" class="h-full" />
            </div>
          </NLayoutContent>
        </NLayout>
      </div>
    </RoundCardModal>
  </div>
</template>

<style scoped>
.starter-toggle-btn {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--lg-modal-panel-bg);
  border: 1px solid var(--lg-modal-border);
}

.starter-sider-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 6px 10px 6px 2px;
  overflow-y: auto;
  box-sizing: border-box;
}

.starter-nav-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 13px;
  border-radius: 12px;
  border: 1px solid transparent;
  background: transparent;
  color: inherit;
  font-size: 13.5px;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  opacity: 0.82;
  transition: all 0.18s ease;
}

.starter-nav-item:hover {
  opacity: 1;
  background: var(--lg-modal-panel-bg);
  border-color: var(--lg-modal-border);
}

.starter-nav-item.is-active {
  opacity: 1;
  font-weight: 600;
  background: rgba(143, 168, 255, 0.16);
  border-color: rgba(143, 168, 255, 0.36);
}

.starter-pane {
  padding-left: 6px;
}

@media (max-width: 680px) {
  .starter-pane {
    padding-left: 0;
  }
}
</style>
