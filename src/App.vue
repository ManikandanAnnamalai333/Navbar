<template>
  <!-- data-theme and data-color are applied directly to <html> by the store -->
  <div
    id="app-root"
    class="app"
    :class="{
      'top-mode':   ui.navMode === 'top',
      'nav-hidden': ui.navHidden,
      'collapsed':  ui.isCollapsed,
    }"
    @click.self="handleOutsideClick"
  >
    <!-- ── Global Backdrop (flyout / dropdown) ── -->
    <!-- <Transition name="fade">
      <div
        v-if="ui.flyoutId || ui.dropId"
        class="backdrop"
        @click="ui.closeAll()"
      />
    </Transition> -->

    <!-- ══ SIDE NAVIGATION ══ -->
    <SideNav v-if="ui.navMode === 'side' && !ui.navHidden" />

    <!-- ══ TOP NAVIGATION ══ -->
    <TopNav v-if="ui.navMode === 'top' && !ui.navHidden" />

    <!-- ══ MAIN CONTENT ══ -->     
    <MainArea />    
    <!-- ══ SETTINGS PANEL ══ -->
    <SettingsPanel />

    <!-- ══ FLOATING ACTION BUTTON ══ -->
    <FloatingFAB />
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useUIStore } from '@/stores/ui'
import SideNav     from '@/components/nav/SideNav.vue'
import TopNav      from '@/components/nav/TopNav.vue'
import FloatingFAB from '@/components/nav/FloatingFAB.vue'
import MainArea    from '@/components/dashboard/MainArea.vue'
import SettingsPanel from '@/components/settings/SettingsPanel.vue'

const ui = useUIStore()

/* ── Keyboard Shortcuts ── */
function handleKey(e) {
  if (e.key === 'Escape') {
    ui.closeAll()
    ui.closeSettings()
    if (ui.fabOpen) ui.closeFab()
  }
  if (e.ctrlKey && e.key === 'b') {
    e.preventDefault()
    if (ui.navMode === 'side') ui.toggleCollapse()
  }
  if (e.ctrlKey && e.key === ',') {
    e.preventDefault()
    ui.openSettings()
  }
  if (e.ctrlKey && e.key === 'm') {
    e.preventDefault()
    ui.setNavMode(ui.navMode === 'side' ? 'top' : 'side')
  }
}

/* ── Close FAB on outside click ── */
function handleOutsideClick() {
  if (ui.fabOpen) ui.closeFab()
}

onMounted(()  => document.addEventListener('keydown', handleKey))
onUnmounted(() => document.removeEventListener('keydown', handleKey))
</script>

<style scoped>
.app { display: flex; height: 100vh; width: 100vw; overflow: hidden; }
.app.top-mode { flex-direction: column; }

.backdrop {
  position: fixed; inset: 0;
  background: rgba(0,0,0,.3);
  backdrop-filter: blur(2px);
  z-index: 280;
}

/* Fade transition for backdrop */
.fade-enter-active, .fade-leave-active { transition: opacity .25s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
