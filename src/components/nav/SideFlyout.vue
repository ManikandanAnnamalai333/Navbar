<template>
.  <Transition name="flyout">
    <div v-if="activeFlyout" class="flyout-wrapper">
      <!-- Click-away overlay -->
      <div class="overlay" @click="ui.closeAll()"></div>

      <!-- Flyout panel -->
      <div class="flyout" :class="{ collapsed: ui.isCollapsed }" ref="flyoutEl">
        <div class="fly-head">
          <div class="fly-ico">{{ activeFlyout.icon }}</div>
          <div>
            <div class="fly-title">{{ activeFlyout.label }}</div>
            <div class="fly-sub">{{ activeFlyout.desc }}</div>
          </div>
          <button class="fly-close" @click="ui.closeAll()">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div class="fly-body">
          <div v-for="sec in activeFlyout.sections" :key="sec.title">
            <div class="fly-sec-title">{{ sec.title }}</div>
            <router-link v-for="lnk in sec.links" :key="lnk.t" :to="{ name: 'dpreports' }" class="fly-lnk" @click="ui.closeAll()">
              <div class="fly-lnk-ico">{{ lnk.i }}</div>
              <span class="fly-lnk-txt">{{ lnk.t }}</span>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import { useUIStore } from '@/stores/ui'
import { useNavData } from '@/composables/useNavData'

const ui = useUIStore()
const { findById } = useNavData()
const flyoutEl = ref(null)

const activeFlyout = computed(() =>
  ui.flyoutId ? findById(ui.flyoutId) : null
)
 
function handleClickOutside(event) {
  if (event.target.closest('.s-scroll')) return
  if (flyoutEl.value && !flyoutEl.value.contains(event.target)) {
    ui.closeAll()
  }
}

onMounted(() => {
  document.addEventListener('mousedown', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', handleClickOutside)
})
</script>

<style scoped>
  .flyout {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 68px;
    width: 480px;
    background: var(--surface);
    border-right: 1px solid var(--border);
    z-index: 290;
    display: flex;
    flex-direction: column;
    box-shadow: var(--sh-xl);
    transition: left var(--tr);
  }

  .flyout.collapsed {
    left: var(--sidebar-collapsed);
  }

  .fly-head {
    padding: 18px 24px;
    border-bottom: 1px solid var(--border);
    background: linear-gradient(135deg, var(--surface) 0%, var(--surface2) 100%);
    display: flex;
    align-items: center;
    gap: 14px;
    flex-shrink: 0;
  }

  .fly-ico {
    width: 44px;
    height: 44px;
    border-radius: 11px;
    background: var(--accent-soft);
    border: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
  }

  .fly-title {
    font-size: 17px;
    font-weight: 800;
  }

  .fly-sub {
    font-size: 11.5px;
    color: var(--text-muted);
    margin-top: 2px;
  }

  .fly-close {
    width: 30px;
    height: 30px;
    border-radius: 7px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--text-muted);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: auto;
    transition: all .2s;
  }

  .fly-close:hover {
    background: var(--hover);
    color: var(--text);
  }

  .fly-body {
    flex: 1;
    overflow-y: auto;
    padding: 20px 24px;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 22px;
    align-content: start;
  }

  .fly-sec-title {
    font-size: 9.5px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 1.2px;
    color: var(--text-muted);
    margin-bottom: 10px;
    padding-bottom: 7px;
    border-bottom: 1px solid var(--border);
  }

  .fly-lnk {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 7px 9px;
    border-radius: 7px;
    margin-bottom: 2px;
    text-decoration: none;
    transition: background .15s;
    color: var(--text);
  }

  .fly-lnk:hover {
    background: var(--hover);
  }

  .fly-lnk-ico {
    width: 28px;
    height: 28px;
    border-radius: 6px;
    background: var(--accent-soft);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    flex-shrink: 0;
    transition: background .2s;
  }

  .fly-lnk:hover .fly-lnk-ico {
    background: var(--accent);
  }

  .fly-lnk-txt {
    font-size: 13px;
    font-weight: 500;
  }

  /* Vue transition */
  .flyout-enter-active,
  .flyout-leave-active {
    transition: opacity .2s, transform .2s;
  }

  .flyout-enter-from,
  .flyout-leave-to {
    opacity: 0;
    transform: translateX(-12px);
  }
 /* Target devices with a width of 768px or less */
@media screen and (max-width: 768px) {
  .flyout {     
    width: 100%;
    max-width: 100%; /* Changed from 480px to 100% for true edge-to-edge mobile feel */
    left: 0;
    border-radius: 0; /* Optional: removes rounded corners on full-screen mobile flyouts */
  }

  .fly-body {
    grid-template-columns: 1fr; /* Single column layout */
    padding: 16px;
  }

  .fly-head {
    padding: 16px;
    height: auto; /* Ensures header expands if text wraps */
  }

  .fly-lnk {
    padding: 12px 10px; /* Increased padding for better "tap" targets on touchscreens */
    font-size: 14px;    /* Optimizing readability for small screens */
  }
}
</style>