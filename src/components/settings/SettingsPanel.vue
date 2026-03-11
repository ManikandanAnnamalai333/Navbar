<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <Transition name="fade">
      <div v-if="ui.settingsOpen" class="sp-backdrop" @click="ui.closeSettings()" />
    </Transition>

    <!-- Settings Panel -->
    <Transition name="settings-slide">
      <div v-if="ui.settingsOpen" class="settings-panel">
        <!-- Header -->
        <div class="sp-head">
          <span class="sp-title">⚙️ Setting</span>
          <button class="sp-close" @click="ui.closeSettings()">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <!-- Body -->
        <div class="sp-body">

          <!-- Dynamic Sections -->
          <div v-for="section in settingsConfig" :key="section.section" class="sp-section">
            <div class="sp-sec-title">{{ section.icon }} {{ section.section }}</div>

            <!-- Theme -->
            <div v-if="section.options[0].type === 'theme'" class="theme-row">
              <div
                v-for="opt in section.options"
                :key="opt.label"
                class="theme-opt"
                :class="{ active: opt.isActive() }"
                @click="opt.action()"
              >
                <span class="theme-opt-lbl">{{ opt.label }}</span>
              </div>
            </div>

            <!-- Color -->
            <div v-else-if="section.options[0].type === 'color'" class="color-row">
              <div
                v-for="opt in section.options"
                :key="opt.id"
                class="c-swatch"
                :class="{ active: opt.isActive() }"
                :style="{ background: opt.hex }"
                :title="opt.label"
                @click="opt.action()"
              />
            </div>

            <!-- Navigation -->
            <div v-else-if="section.options[0].type === 'nav'" class="nav-mode-row">
              <div
                v-for="opt in section.options"
                :key="opt.label"
                class="nm-opt"
                :class="{ active: opt.isActive() }"
                @click="opt.action()"
              >
                <span class="nm-opt-lbl">{{ opt.label }}</span>
              </div>
            </div>

            <!-- Toggle -->
            <div v-else-if="section.options[0].type === 'toggle'" class="toggle-row" v-for="opt in section.options" :key="opt.label">
              <div>
                <div class="toggle-label">{{ opt.label }}</div>
                <div class="toggle-sub" v-if="opt.sub">{{ opt.sub }}</div>
              </div>
              <button class="sw"
                :class="{ on: opt.isActive() }"
                :disabled="opt.disabled?.()"
                @click="opt.action()"
              />
            </div>

            <!-- Font Size -->
            <div v-else-if="section.options[0].type === 'font'" class="font-controls">
              <button class="font-btn" @click="ui.setFontSize(Math.max(section.options[0].min, ui.fontSize - 1))">A−</button>
              <input
                type="range" class="sp-slider"
                :min="section.options[0].min"
                :max="section.options[0].max"
                :value="ui.fontSize"
                @input="ui.setFontSize($event.target.value)"
              >
              <button class="font-btn" @click="ui.setFontSize(Math.min(section.options[0].max, ui.fontSize + 1))">A+</button>
              <div class="slider-label">{{ ui.fontSize }}px</div>
            </div>
            <div v-else-if="section.options[0].type === 'button'" style="display:flex; justify-content:center; margin-top:10px;">
              <button class="intg-btn intg-btn-primary" @click="ui.resetSettings">
                {{ section.options[0].label }}
              </button>
            </div>
          </div>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { useUIStore } from '@/stores/ui'
const ui = useUIStore()

// Color swatches
const swatches = [
  { id: 'blue',    hex: '#3b82f6', label: 'Blue' },
  { id: 'violet',  hex: '#7c3aed', label: 'Violet' },
  { id: 'emerald', hex: '#059669', label: 'Emerald' },
  { id: 'rose',    hex: '#e11d48', label: 'Rose' },
  { id: 'amber',   hex: '#d97706', label: 'Amber' },
]

// JSON-driven configuration
const settingsConfig = [
  {
    section: "Appearance",
    icon: "🌓",
    options: [
      {
        type: "theme",
        label: "Light",
        isActive: () => !ui.isDark,
        action: () => ui.setTheme("light")
      },
      {
        type: "theme",
        label: "Dark",
        isActive: () => ui.isDark,
        action: () => ui.setTheme("dark")
      }
    ]
  },
  {
    section: "Accent Color",
    icon: "🎨",
    options: swatches.map(swatch => ({
      type: "color",
      id: swatch.id,
      label: swatch.label,
      hex: swatch.hex,
      isActive: () => ui.accentColor === swatch.id,
      action: () => ui.setColor(swatch.id)
    }))
  },
  {
    section: "Navigation Layout",
    icon: "🧭",
    options: [
      {
        type: "nav",
        label: "Sidebar",
        isActive: () => ui.navMode === "side",
        action: () => ui.setNavMode("side")
      },
      {
        type: "nav",
        label: "Top Bar",
        isActive: () => ui.navMode === "top",
        action: () => ui.setNavMode("top")
      }
    ]
  },
  {
    section: "Visibility",
    icon: "👁",
    options: [
      {
        type: "toggle",
        label: "Hide Navigation",
        sub: "Focus on content only",
        isActive: () => ui.navHidden,
        action: () => ui.toggleNavHide()
      },
      // {
      //   type: "toggle",
      //   label: "Compact Sidebar",
      //   sub: "Icon-only mode",
      //   isActive: () => ui.isCollapsed,
      //   disabled: () => ui.navMode === "top",
      //   action: () => ui.toggleCollapse()
      // },
      {
        type: "toggle",
        label: "Full Screen",
        sub: "Hide header and sidebar",
        isActive: () => ui.isFullScreen,
        action: () => ui.toggleFullScreen()
      }
    ]
  },
  {
    section: "Font Size",
    icon: "🔤",
    options: [
      {
        type: "font",
        min: 11,
        max: 18
      }
    ]
  },
  {
  section: "Restore Defaults",
  icon: "♻️",
  options: [
    {
      type: "button",
      label: "Reset Settings",
      action: () => ui.resetSettings()
    }
  ]
}
]
</script>

<style scoped>
/* Backdrop */
.sp-backdrop { position: fixed; inset: 0; z-index: 498; background: transparent; }

/* Panel */
.settings-panel {
  position: fixed; top: 0; right: 0; bottom: 0; width: 300px;
  background: var(--surface); border-left: 1px solid var(--border);
  z-index: 500; box-shadow: var(--sh-xl); display: flex; flex-direction: column;
}
.sp-head { padding: 18px 20px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
.sp-title { font-size: 15px; font-weight: 800; }
.sp-close { border-radius: 7px; border: 1px solid var(--border); background: transparent; color: var(--text-muted); display: flex; align-items: center; justify-content: center; transition: all .2s; }
.sp-close:hover { background: var(--hover); }
.sp-body { flex: 1; overflow-y: auto; padding: 16px; }

/* Sections */
.sp-section { margin-bottom: 22px; }
.sp-sec-title { font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: var(--text-muted); margin-bottom: 10px; }

/* Theme */
.theme-row { display: flex; gap: 8px; }
.theme-opt { flex: 1; padding: 9px; border-radius: 9px; border: 2px solid var(--border); background: var(--surface2); display: flex; flex-direction: column; align-items: center; gap: 5px; cursor: pointer; transition: all .2s; }
.theme-opt.active { border-color: var(--accent); background: var(--accent-soft); }
.theme-opt-lbl { font-size: 10.5px; font-weight: 700; color: var(--text-muted); }
.theme-opt.active .theme-opt-lbl { color: var(--accent); }

/* Colors */
.color-row { display: flex; gap: 8px; }
.c-swatch { width: 36px; height: 36px; border-radius: 50%; cursor: pointer; border: 3px solid transparent; transition: all .2s; position: relative; }
.c-swatch.active { border-color: var(--text); transform: scale(1.1); }
.c-swatch::after { content: '✓'; position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800; color: #fff; opacity: 0; transition: opacity .2s; }
.c-swatch.active::after { opacity: 1; }

/* Nav */
.nav-mode-row { display: flex; gap: 8px; }
.nm-opt { flex: 1; padding: 10px; border-radius: 9px; border: 2px solid var(--border); background: var(--surface2); display: flex; flex-direction: column; align-items: center; gap: 6px; cursor: pointer; transition: all .2s; }
.nm-opt.active { border-color: var(--accent); background: var(--accent-soft); }
.nm-opt-lbl { font-size: 10.5px; font-weight: 700; color: var(--text-muted); }
.nm-opt.active .nm-opt-lbl { color: var(--accent); }

/* Toggle */
.toggle-row { display: flex; align-items: center; justify-content: space-between; padding: 10px 0; }
.toggle-label { font-size: 13px; font-weight: 600;color:var(--text2) }
.toggle-sub { font-size: 11px; color: var(--text-muted); }
.sw { width: 42px; height: 24px; border-radius: 12px; background: var(--border); position: relative; cursor: pointer; transition: background .2s; border: none; flex-shrink: 0; }
.sw:disabled { opacity: .4; cursor: not-allowed; }
.sw.on { background: var(--accent); }
.sw::after { content: ''; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; transition: transform .2s; box-shadow: 0 1px 4px rgba(0,0,0,.2); }
.sw.on::after { transform: translateX(18px); }

/* Font Slider */
.sp-slider { width: 100%; accent-color: var(--accent); }
.slider-label { font-size: 11px; color: var(--text-muted); margin-top: 6px; }
.font-controls { display: flex; align-items: center; gap: 8px; }
.font-btn { padding: 4px 9px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); color: var(--text-muted); font-size: 12px; font-weight: 700; transition: all .2s; flex-shrink: 0; }
.font-btn:hover { border-color: var(--accent); color: var(--accent); }

/* Transitions */
.settings-slide-enter-active, .settings-slide-leave-active { transition: transform .28s cubic-bezier(.4,0,.2,1); }
.settings-slide-enter-from, .settings-slide-leave-to { transform: translateX(100%); }
.fade-enter-active, .fade-leave-active { transition: opacity .2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>