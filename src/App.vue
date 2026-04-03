<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { ConfigProvider, Layout, Switch, theme as antdTheme, Divider, Drawer, Button } from 'ant-design-vue'
import { TeamOutlined, MenuOutlined } from '@ant-design/icons-vue'
import { RouterLink, RouterView } from 'vue-router'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()
const { isDark } = storeToRefs(themeStore)

const mobileNavOpen = ref(false)
</script>

<template>
  <ConfigProvider
    :theme="{
      algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    }"
  >
    <Layout class="app-layout">
      <Layout.Header class="header">
        <div class="left desktop-only">
          <RouterLink to="/" class="logo">
            <TeamOutlined />
            <span>HR Portal</span>
          </RouterLink>

          <Divider type="vertical" />

          <nav class="nav">
            <RouterLink to="/" class="nav-link">Home</RouterLink>
            <RouterLink to="/employees" class="nav-link">Employees</RouterLink>
          </nav>
        </div>

        <!-- Mobile: menu + theme switch -->
        <div class="mobile-only mobile-top">
          <Button class="mobile-menu-btn" type="text" size="large" @click="mobileNavOpen = true">
            <template #icon><MenuOutlined /></template>
            Меню
          </Button>
          <Switch
            :checked="isDark"
            checked-children="🌙"
            un-checked-children="☀️"
            @change="themeStore.toggleTheme"
          />
        </div>

        <div class="desktop-only">
          <Switch
            :checked="isDark"
            checked-children="🌙"
            un-checked-children="☀️"
            @change="themeStore.toggleTheme"
          />
        </div>
      </Layout.Header>

      <Drawer
        v-model:open="mobileNavOpen"
        placement="top"
        height="auto"
        title="HR Portal"
        class="mobile-drawer"
      >
        <nav class="drawer-nav">
          <RouterLink to="/" class="drawer-link" @click="mobileNavOpen = false">Home</RouterLink>
          <RouterLink to="/employees" class="drawer-link" @click="mobileNavOpen = false"
            >Employees</RouterLink
          >
        </nav>

        <Divider />

        <div class="drawer-actions">
          <span class="drawer-label">Тема</span>
          <Switch
            :checked="isDark"
            checked-children="🌙"
            un-checked-children="☀️"
            @change="themeStore.toggleTheme"
          />
        </div>
      </Drawer>

      <Layout.Content class="content">
        <RouterView />
      </Layout.Content>
    </Layout>
  </ConfigProvider>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  width: 100%;
  background: var(--color-background);
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background: var(--color-background-soft);
  border-bottom: 1px solid var(--color-border);
}

.desktop-only {
  display: flex !important;
  align-items: center;
}
.mobile-only {
  display: none !important;
}

.left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--color-heading);
  text-decoration: none;
  font-size: 18px;
  font-weight: 600;
}

.logo-icon {
  font-size: 22px;
}

.divider {
  height: 28px;
  border-color: var(--color-border);
}

.nav {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav-link {
  color: var(--color-text);
  text-decoration: none;
  padding: 8px 12px;
  border-radius: 8px;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.nav-link:hover {
  background: var(--color-background-mute);
}

.nav-link.router-link-exact-active {
  color: #1677ff;
  background: var(--color-background-mute);
}

.right {
  display: flex;
  align-items: center;
}

.content {
  padding: 24px;
  background: var(--color-background);
}

.mobile-top {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.mobile-menu-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  font-weight: 600;
  min-width: 0;
}

.drawer-nav {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.drawer-link {
  display: block;
  padding: 12px 10px;
  border-radius: 10px;
  background: var(--color-background-mute);
  color: var(--color-text);
  font-weight: 600;
  text-decoration: none;
}
.drawer-link.router-link-exact-active {
  background: rgba(22, 119, 255, 0.12);
  color: var(--color-primary);
}
.drawer-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.drawer-label {
  color: var(--color-text-secondary);
  font-size: 13px;
  font-weight: 600;
}

@media (max-width: 640px) {
  .header {
    padding: 0 12px;
  }
  .desktop-only {
    display: none !important;
  }
  .mobile-only {
    display: flex !important;
    align-items: center;
  }
}
</style>
