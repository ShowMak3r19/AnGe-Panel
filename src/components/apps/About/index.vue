<script setup lang="ts">
import { NDivider } from 'naive-ui'
import srcSvglogo from '@/assets/logo.svg'

const versionName = '2.06'
</script>

<template>
  <div class="about-wrap">
    <div class="about-hero">
      <div class="about-logo-ring">
        <img :src="srcSvglogo" width="68" height="68" alt="Navio">
      </div>
      <div class="about-name">
        Navio
      </div>
      <div class="about-version">
        v{{ versionName }}
      </div>
      <p class="about-tagline">
        简洁、通透的自托管本地服务、常用导航与网页收藏面板
      </p>
    </div>

    <NDivider style="margin: 18px 0;" />

    <div class="about-credits">
      <div>基于 <a href="https://github.com/hslr-s/sun-panel" target="_blank" rel="noopener noreferrer" class="about-link">Sun-Panel v1.3.0</a> 开源项目二次开发与视觉重构</div>
    </div>
  </div>
</template>

<style scoped>
.about-wrap {
  padding: 28px 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.about-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.about-logo-ring {
  width: 92px;
  height: 92px;
  border-radius: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--lg-modal-panel-bg);
  border: 1px solid var(--lg-modal-border);
  margin-bottom: 14px;
}

.about-name {
  font-size: 26px;
  font-weight: 800;
  letter-spacing: 0.03em;
}

.about-version {
  margin-top: 6px;
  padding: 2px 12px;
  border-radius: 999px;
  font-size: 12.5px;
  font-weight: 600;
  background: rgba(143, 168, 255, 0.16);
  border: 1px solid rgba(143, 168, 255, 0.34);
}

.about-tagline {
  margin: 12px 0 0;
  font-size: 13.5px;
  opacity: 0.76;
}

.about-credits {
  font-size: 13px;
  opacity: 0.72;
  text-align: center;
}

.about-link {
  color: #8fa8ff;
  text-decoration: none;
  font-weight: 600;
}

.about-link:hover {
  text-decoration: underline;
}
</style>
