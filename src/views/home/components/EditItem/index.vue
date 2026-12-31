<script setup lang="ts">
import { computed, defineEmits, defineProps, ref, watch } from 'vue'
import type { FormInst, FormRules } from 'naive-ui'
import { NButton, NForm, NFormItem, NInput, NInputGroup, NModal, NSelect, useMessage } from 'naive-ui'
import IconEditor from './IconEditor.vue'
import { edit, getSiteFavicon } from '@/api/panel/itemIcon'
import { getList as getGroupList } from '@/api/panel/itemIconGroup'
import { getDockerContainers } from '@/api/panel/localOps'
import { t } from '@/locales'

interface Props {
  visible: boolean
  itemInfo: Panel.Info | null
  itemGroupId?: number
  groupType?: Panel.GroupType
}

const props = defineProps<Props>()
const emit = defineEmits<Emit>()
const ms = useMessage()
const submitLoading = ref(false)
const getIconLoading = ref([false, false])
const itemIconGroupOptions = ref<{
  label: string
  value: number
}[]>([])
const dockerContainerOptions = ref<Panel.DockerContainerOption[]>([])
const dockerContainersLoading = ref(false)
const dockerAvailable = ref(false)

const restoreDefault: Panel.Info = {
  icon: null,
  title: '',
  url: '',
  lanUrl: '',
  description: '',
  monitorTarget: '',
  openMethod: 2,
}

interface Emit {
  (e: 'update:visible', visible: boolean): void
  (e: 'done', item: Panel.Info): void// 创建完成
}

const model = ref<Panel.Info>(props.itemInfo ? { ...props.itemInfo } : { ...restoreDefault })
const formRef = ref<FormInst | null>(null)

const rules: FormRules = {
  title: {
    required: true,
    trigger: 'blur',
    message: t('form.required'),
  },
  url: {
    required: true,
    trigger: 'blur',
    type: 'string',
    message: t('form.required'),
  },
  // itemIconGroupId: {
  //   required: true,
  //   trigger: ['blur', 'change'],
  //   message: t('form.required'),
  // },
}

const options = [
  {
    default: true,
    label: t('iconItem.currentPageOpen'),
    value: 1,
  },
  {
    label: t('iconItem.newWindowOpen'),
    value: 2,
  },
  {
    label: t('iconItem.currentPageLayerOpen'),
    value: 3,
  },
]

// 更新值父组件传来的值
const show = computed({
  get: () => props.visible,
  set: (visible: boolean) => {
    emit('update:visible', visible)
  },
})

const currentGroupType = computed<Panel.GroupType>(() => props.groupType || 'local')

const titleMaxLength = computed(() => (currentGroupType.value === 'webpage' ? 100 : 20))

const modalTitle = computed(() => (props.itemInfo ? t('iconItem.edit') : t('iconItem.add')))

const currentGroupTypeText = computed(() => {
  if (currentGroupType.value === 'local')
    return '本地服务'
  if (currentGroupType.value === 'webpage')
    return '网页收藏'
  return '常用导航'
})

const monitorTargetOptions = computed(() => {
  const base: Array<{ label: string; value: string }> = [
    { label: '自动匹配（端口/容器名，未命中走 TCP 探活）', value: '' },
    { label: '仅 TCP 在线探活（不绑定容器）', value: 'tcp' },
    { label: '关闭该条目运维展示', value: 'none' },
  ]
  for (const ct of dockerContainerOptions.value) {
    const stateTag = ct.state === 'running' ? '运行中' : '已停止'
    const portTag = (ct.ports && ct.ports.length > 0) ? ` · :${ct.ports[0]}` : ''
    base.push({
      label: `容器 · ${ct.name}（${stateTag}${portTag}）`,
      value: `docker:${ct.name}`,
    })
  }
  const currentVal = (model.value.monitorTarget || '').trim()
  if (currentVal && !base.some(opt => opt.value === currentVal)) {
    base.push({
      label: `当前绑定 · ${currentVal}`,
      value: currentVal,
    })
  }
  return base
})

async function loadDockerContainers() {
  if (currentGroupType.value !== 'local')
    return
  dockerContainersLoading.value = true
  try {
    const res = await getDockerContainers<Panel.DockerContainersResponse>()
    if (res.code === 0 && res.data) {
      dockerAvailable.value = Boolean(res.data.dockerAvailable)
      dockerContainerOptions.value = res.data.list || []
    }
  }
  catch {
    dockerAvailable.value = false
    dockerContainerOptions.value = []
  }
  finally {
    dockerContainersLoading.value = false
  }
}

async function editApi() {
  submitLoading.value = true
  try {
    const { code, data, msg } = await edit<Panel.ItemInfo>(model.value)
    if (code === 0) {
      show.value = false
      model.value = { ...restoreDefault }

      emit('done', data)
    }
    else {
      ms.error(`${t('common.saveFail')}:${msg}`)
    }
  }
  catch (error) {
    ms.error(t('common.saveFail'))
  }
  submitLoading.value = false
}

const handleValidateButtonClick = (e: MouseEvent) => {
  e.preventDefault()
  formRef.value?.validate((errors) => {
    if (!errors)
      editApi()
  })
}

async function getIconByUrl(url: string, loadingIndex: number) {
  getIconLoading.value[loadingIndex] = true
  try {
    const { code, data } = await getSiteFavicon<{ iconUrl: string; pageTitle?: string }>(url)
    if (code === 0) {
      model.value.icon = {
        itemType: 2,
        src: data.iconUrl,
      }
      // 标题为空时，顺带自动填充
      if (!model.value.title && data.pageTitle)
        model.value.title = data.pageTitle
    }
    else {
      ms.error(t('iconItem.geticonFail'))
    }
  }
  catch (error) {
    ms.error(t('iconItem.geticonFail'))
  }
  getIconLoading.value[loadingIndex] = false
}

async function getTitleByUrl(url: string) {
  if (!url)
    return
  getIconLoading.value[0] = true
  try {
    const { code, data } = await getSiteFavicon<{ iconUrl?: string; pageTitle?: string }>(url)
    if (code === 0) {
      if (data.pageTitle) {
        model.value.title = data.pageTitle
      }
      else {
        ms.warning('目标站点可能开启反爬，暂时无法自动获取标题，已自动回填地址')
        model.value.title = url
      }
    }
    else {
      ms.error('获取标题失败，已自动回填地址')
      model.value.title = url
    }
  }
  catch (error) {
    ms.error('获取标题失败，已自动回填地址')
    model.value.title = url
  }
  getIconLoading.value[0] = false
}

watch(() => props.visible, (newValue) => {
  if (newValue === true) {
    model.value = props.itemInfo ? { ...restoreDefault, ...props.itemInfo } : { ...restoreDefault }
    if (props.itemGroupId)
      model.value.itemIconGroupId = props.itemGroupId
    if (currentGroupType.value === 'local')
      loadDockerContainers()
  }

  getGroupListOptions()
})

function getGroupListOptions() {
  getGroupList<Common.ListResponse<Panel.ItemIconGroup[]>>(currentGroupType.value).then(({ data, code, msg }) => {
    if (code === 0) {
      itemIconGroupOptions.value = []

      for (let i = 0; i < data.list.length; i++) {
        const element = data.list[i]
        if (i === 0 && !model.value.itemIconGroupId) {
          model.value.itemIconGroupId = element.id
          restoreDefault.itemIconGroupId = element.id
        }

        itemIconGroupOptions.value.push({
          value: element.id as number,
          label: element.title as string,
        })
      }
    }
    else {
      ms.error(`${t('iconItem.getGroupFail')}:${msg}`)
    }
  })
}
</script>

<template>
  <NModal v-model:show="show" preset="card" size="small" style="max-width: 600px; width: 92vw; border-radius: 20px;" :title="modalTitle">
    <div class="max-h-[72vh] overflow-auto p-[6px]">
      <NForm ref="formRef" :model="model" :rules="rules">
        <div class="mb-3">
          <div class="flex items-center justify-between gap-4">
            <div class="flex items-center min-w-0">
              <span class="w-[52px] text-right mr-2 text-slate-600 dark:text-slate-300">分类：</span>
              <span>{{ currentGroupTypeText }}</span>
            </div>

            <div class="flex items-center min-w-[280px]">
              <span class="w-[52px] text-right mr-2 text-slate-600 dark:text-slate-300">分组：</span>
              <NSelect v-model:value="model.itemIconGroupId" :options="itemIconGroupOptions" class="flex-1" />
            </div>
          </div>
        </div>

        <NFormItem path="url" :label="$t('iconItem.url')">
          <!-- <NSelect :style="{ width: '100px' }" :options="urlProtocolOptions" /> -->
          <NInputGroup>
            <NInput v-model:value="model.url" type="text" clearable :maxlength="1000" placeholder="http(s)://" @blur="() => { if (!model.title && model.url) getTitleByUrl(model.url) }" />
            <NButton :disabled="!model.url" :loading="getIconLoading[0]" @click="getIconByUrl(model.url, 0)">
              {{ $t('iconItem.getIcon') }}
            </NButton>
          </NInputGroup>
        </NFormItem>

        <NFormItem path="title" :label="$t('common.title')">
          <NInputGroup>
            <NInput v-model:value="model.title" type="text" show-count clearable :maxlength="titleMaxLength" />
            <NButton :disabled="!model.url" :loading="getIconLoading[0]" @click="getTitleByUrl(model.url)">
              获取标题
            </NButton>
          </NInputGroup>
        </NFormItem>

        <NFormItem path="icon" :label="$t('common.icon')">
          <IconEditor v-model:item-icon="model.icon" />
        </NFormItem>
        <NFormItem path="lanUrl" :label="$t('iconItem.lanUrl')">
          <NInputGroup>
            <NInput v-model:value="model.lanUrl" type="text" :maxlength="1000" :placeholder="$t('iconItem.lanUrlInputPlaceholder')" />
            <NButton :disabled="!model.lanUrl" :loading="getIconLoading[1]" @click="getIconByUrl(model.lanUrl || '', 1)">
              {{ $t('iconItem.getIcon') }}
            </NButton>
          </NInputGroup>
        </NFormItem>
        <NFormItem path="description" :label="$t('common.description')">
          <NInput v-model:value="model.description" type="text" show-count :maxlength="100" />
        </NFormItem>
        <NFormItem v-if="currentGroupType === 'local'" path="monitorTarget" label="运维监控">
          <NSelect
            v-model:value="model.monitorTarget"
            :options="monitorTargetOptions"
            :loading="dockerContainersLoading"
            filterable
            tag
            placeholder="默认自动匹配容器或 TCP 探活"
          />
        </NFormItem>
        <NFormItem path="openMethod" :label="$t('iconItem.openMethod')">
          <NSelect v-model:value="model.openMethod" :options="options" />
        </NFormItem>
      </NForm>
    </div>

    <template #footer>
      <NButton type="success" :loading="submitLoading" style="float: right;" @click="handleValidateButtonClick">
        {{ $t('common.save') }}
      </NButton>
    </template>
  </NModal>
</template>
