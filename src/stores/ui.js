import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useUIStore = defineStore('ui', () => {
  const navMode      = ref('side')
  const navHidden    = ref(false)
  const isCollapsed  = ref(false)
  const isDark       = ref(false)
  const accentColor  = ref('blue')
  const sidebarWidth = ref(256)
  const fontSize     = ref(14)
  const fabOpen      = ref(false)
  const flyoutId     = ref(null)
  const dropId       = ref(null)
  const settingsOpen = ref(false)
  const isFullScreen = ref(false)

  const defaultSettings = {
    navMode: 'side',
    navHidden: false,
    isCollapsed: false,
    isDark: false,
    accentColor: 'blue',
    sidebarWidth: 69,
    fontSize: 14,
    isFullScreen: false
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
    document.documentElement.setAttribute('data-color', accentColor.value)
    document.documentElement.style.setProperty('--sidebar-width', sidebarWidth.value + 'px')
    document.documentElement.style.setProperty('--font-size-base', fontSize.value + 'px')
  }

  watch([isDark, accentColor, sidebarWidth, fontSize], applyTheme, { immediate: true })

  // ── Actions ──
  function setNavMode(mode) { navMode.value = mode; if (mode === 'top') isCollapsed.value = false; closeAll() }
  function toggleCollapse() { if (navMode.value !== 'top') { isCollapsed.value = !isCollapsed.value; closeAll() } }
  function toggleNavHide() { navHidden.value = !navHidden.value; closeAll() }
  function setTheme(t) { isDark.value = (t === 'dark') }
  function cycleTheme() { isDark.value = !isDark.value }
  function setColor(c) { accentColor.value = c }
  function setSidebarWidth(v) { sidebarWidth.value = Number(v) }
  function setFontSize(v) { fontSize.value = Number(v) }
  function toggleFab() { fabOpen.value = !fabOpen.value }
  function closeFab() { fabOpen.value = false }
  function openFlyout(id) { flyoutId.value = id; dropId.value = null }
  function openDrop(id) { dropId.value = id; flyoutId.value = null }
  function closeAll() { flyoutId.value = null; dropId.value = null }
  function openSettings() { settingsOpen.value = true}
  function closeSettings() { settingsOpen.value = false }

  // ── Fullscreen Toggle ──
  function toggleFullScreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => console.error("Failed to enter fullscreen:", err))
    } else {
      document.exitFullscreen().catch(err => console.error("Failed to exit fullscreen:", err))
    }
  }

  // Update isFullScreen reactively
  document.addEventListener('fullscreenchange', () => {
    isFullScreen.value = !!document.fullscreenElement
  })

  // ── Reset to Defaults ──
  function resetSettings() {
    navMode.value      = defaultSettings.navMode
    navHidden.value    = defaultSettings.navHidden
    isCollapsed.value  = defaultSettings.isCollapsed
    isDark.value       = defaultSettings.isDark
    accentColor.value  = defaultSettings.accentColor
    sidebarWidth.value = defaultSettings.sidebarWidth
    fontSize.value     = defaultSettings.fontSize

    // Exit fullscreen if active
    if (document.fullscreenElement) document.exitFullscreen()
    isFullScreen.value = false

    applyTheme()
  }

  return {
    navMode, navHidden, isCollapsed, isDark, accentColor,
    sidebarWidth, fontSize, fabOpen, flyoutId, dropId, settingsOpen,
    isFullScreen,
    setNavMode, toggleCollapse, toggleNavHide,
    setTheme, cycleTheme, setColor,
    setSidebarWidth, setFontSize,
    toggleFab, closeFab,
    openFlyout, openDrop, closeAll,
    openSettings, closeSettings,
    toggleFullScreen, defaultSettings, resetSettings
  }
})