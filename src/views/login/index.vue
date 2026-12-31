<script setup lang="ts">
import { NButton, NForm, NFormItem, NInput, NSelect, useMessage } from 'naive-ui'
import { computed, ref } from 'vue'
import { login } from '@/api'
import { useAppStore, useAuthStore, usePanelState } from '@/store'
import { SvgIcon } from '@/components/common'
import navioLogoSvg from '@/assets/logo.svg'
import { router } from '@/router'
import { t } from '@/locales'
import { languageOptions } from '@/utils/defaultData'
import type { Language } from '@/store/modules/app/helper'

const authStore = useAuthStore()
const appStore = useAppStore()
const panelState = usePanelState()
const ms = useMessage()
const loading = ref(false)
const languageValue = ref<Language>(appStore.language)

const form = ref<Login.LoginReqest>({
  username: '',
  password: '',
})

const bgStyle = computed(() => {
  const src = panelState.panelConfig.backgroundImageSrc
  if (!src)
    return undefined
  return {
    backgroundImage: `url(${src})`,
  }
})

const loginPost = async () => {
  loading.value = true
  try {
    const res = await login<Login.LoginResponse>(form.value)
    if (res.code === 0) {
      authStore.setToken(res.data.token)
      authStore.setUserInfo(res.data)

      setTimeout(() => {
        ms.success(`Hi ${res.data.name}, ${t('login.welcomeMessage')}`)
        loading.value = false
        router.push({ path: '/' })
      }, 360)
    }
    else {
      loading.value = false
    }
  }
  catch (error) {
    loading.value = false
    console.log(error)
  }
}

function handleSubmit() {
  loginPost()
}

function handleChangeLanuage(value: Language) {
  languageValue.value = value
  appStore.setLanguage(value)
}
</script>

<template>
  <div class="navio-login-page">
    <div class="navio-login-wallpaper wallpaper" :style="bgStyle" />
    <div class="navio-login-scrim" />

    <div class="navio-login-card lg-popover">
      <div class="navio-login-top">
        <div class="navio-login-badge">
          <img :src="navioLogoSvg" class="navio-login-logo" alt="">
          <span>Navio</span>
        </div>
        <div class="navio-login-lang">
          <SvgIcon icon="ion-language" style="width: 16px; height: 16px; opacity: 0.8;" />
          <div class="w-[104px]">
            <NSelect
              v-model:value="languageValue"
              class="navio-login-select"
              size="small"
              :options="languageOptions"
              @update-value="handleChangeLanuage"
            />
          </div>
        </div>
      </div>

      <div class="navio-login-heading">
        <h1>{{ panelState.panelConfig.logoText || $t('common.appName') }}</h1>
        <p>{{ $t('login.welcomeMessage') }}</p>
      </div>

      <NForm :model="form" :show-label="false" @keydown.enter="handleSubmit">
        <NFormItem>
          <NInput
            v-model:value="form.username"
            size="large"
            class="navio-login-input"
            :placeholder="$t('login.usernamePlaceholder')"
          >
            <template #prefix>
              <SvgIcon icon="ph:user-bold" />
            </template>
          </NInput>
        </NFormItem>

        <NFormItem>
          <NInput
            v-model:value="form.password"
            size="large"
            class="navio-login-input"
            type="password"
            show-password-on="click"
            :placeholder="$t('login.passwordPlaceholder')"
          >
            <template #prefix>
              <SvgIcon icon="mdi:password-outline" />
            </template>
          </NInput>
        </NFormItem>

        <div class="mt-2">
          <NButton
            class="navio-login-submit"
            type="primary"
            size="large"
            block
            :loading="loading"
            @click="handleSubmit"
          >
            {{ $t('login.loginButton') }}
          </NButton>
        </div>
      </NForm>
    </div>
  </div>
</template>

<style scoped>
.navio-login-page {
  position: relative;
  width: 100%;
  height: 100vh;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: radial-gradient(circle at 20% 20%, #2a2438 0%, #14121b 60%, #0e0d14 100%);
}

.navio-login-wallpaper {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  filter: blur(18px);
  transform: scale(1.08);
}

.navio-login-scrim {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 35%, rgba(16, 14, 24, 0.25), rgba(10, 9, 16, 0.56));
}

.navio-login-card {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 400px;
  padding: 28px 28px 30px;
  border-radius: 24px;
  color: #f6f4fb;
}

.navio-login-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.navio-login-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.16);
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #ffffff;
}

.navio-login-logo {
  width: 17px;
  height: 17px;
  display: block;
  flex-shrink: 0;
  filter: drop-shadow(0 2px 6px rgba(56, 189, 248, 0.35));
}

.navio-login-lang {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #e4dff0;
}

.navio-login-heading {
  text-align: center;
  margin-bottom: 24px;
}

.navio-login-heading h1 {
  margin: 0;
  font-size: 28px;
  font-weight: 800;
  letter-spacing: 0.02em;
  color: #ffffff;
}

.navio-login-heading p {
  margin: 6px 0 0;
  font-size: 13.5px;
  color: #cbc4da;
}

.navio-login-select :deep(.n-base-selection) {
  --n-border-radius: 999px !important;
  --n-color: rgba(255, 255, 255, 0.10) !important;
  --n-color-active: rgba(255, 255, 255, 0.16) !important;
  --n-border: 1px solid rgba(255, 255, 255, 0.18) !important;
  --n-border-hover: 1px solid rgba(255, 255, 255, 0.32) !important;
  --n-border-active: 1px solid rgba(165, 180, 252, 0.6) !important;
  --n-border-focus: 1px solid rgba(165, 180, 252, 0.6) !important;
  --n-text-color: #f6f4fb !important;
  --n-arrow-color: rgba(246, 244, 251, 0.78) !important;
}

.navio-login-input {
  --n-border-radius: 12px !important;
  --n-color: rgba(255, 255, 255, 0.08) !important;
  --n-color-focus: rgba(255, 255, 255, 0.13) !important;
  --n-border: 1px solid rgba(255, 255, 255, 0.18) !important;
  --n-border-hover: 1px solid rgba(255, 255, 255, 0.32) !important;
  --n-border-focus: 1px solid rgba(165, 180, 252, 0.65) !important;
  --n-text-color: #ffffff !important;
  --n-placeholder-color: rgba(235, 230, 245, 0.62) !important;
  --n-icon-color: rgba(240, 236, 250, 0.84) !important;
  --n-caret-color: #c7d2fe !important;
}

.navio-login-input :deep(.n-input__prefix) {
  color: rgba(240, 236, 250, 0.84);
  margin-right: 8px;
}

.navio-login-submit {
  height: 44px;
  border-radius: 12px !important;
  font-weight: 600;
  letter-spacing: 0.04em;
}
</style>
