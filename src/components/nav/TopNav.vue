<template>
  <nav class="topnav" :class="{ 'is-scrolled': scrolled }">
    <!-- Logo -->
    <div class="t-logo" style="display: flex;flex-wrap: wrap;align-items: center;">
      <div class="logo-gem">IE</div>
      <span class="logo-name">Integrated</span>
    </div>

    <!-- Desktop Nav Items -->
    <div class="t-items desktop-only">
      <button
        v-for="link in allLinks"
        :key="link.id"
        class="t-btn"
        :class="{ act: ui.dropId === link.id }"
        @click="handleDrop(link.id)"
      >
        {{ link.label }}
        <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
    </div>

    <!-- Right Side Tools -->
    <div class="t-right">
      <div class="t-search desktop-only">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input type="text" placeholder="Search…">
      </div>
      
      <button class="notif">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
          <path d="M13.73 21a2 2 0 01-3.46 0"/>
        </svg>
        <span class="notif-dot" />
      </button>

      <button class="icon-btn desktop-only" @click="ui.openSettings()">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M19.07 19.07l-1.41-1.41M4.93 19.07l1.41-1.41M22 12h-2M4 12H2M12 22v-2M12 4V2"/>
        </svg>
      </button>

      <!-- User Profile Trigger -->
      <div class="user-container desktop-only">
        <div class="t-user" :class="{ 'is-active': userMenuOpen }" @click.stop="toggleUserMenu">
          <div class="t-avatar">MK</div>
          <div>
            <div class="t-uname">Manikandan</div>
            <div class="t-urole">Developer</div>
          </div>
          <svg class="u-chev" :class="{ rotate: userMenuOpen }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>

        <!-- User Profile Popup -->
        <Transition name="pop">
          <div v-if="userMenuOpen" class="user-popup">
            <div class="u-pop-header">
              <div class="t-avatar large">MK</div>
              <div class="u-pop-info">
                <div class="u-pop-name">Manikandan</div>
                <div class="u-pop-email">mani.dev@example.com</div>
              </div>
            </div>
            
            <div class="u-pop-body">
              <a href="#" class="u-pop-lnk" @click="closeUserMenu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                <span>My Profile</span>
              </a>
              <!-- <a href="#" class="u-pop-lnk" @click.prevent="closeUserMenu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                <span>Account Settings</span>
              </a> -->
            </div>

            <div class="u-pop-footer">
              <button class="u-logout-btn" @click="handleLogout">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </Transition>
      </div>

      <!-- Mobile Menu Toggle -->
      <button class="mobile-toggle" @click="mobileMenuOpen = !mobileMenuOpen">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
    </div>

    <!-- Desktop Mega Dropdown -->
    <Transition name="drop">
      <div v-if="activeDrop && !isMobile" class="t-drop" ref="flyoutEl">
        <div class="drop-grid">
          <div v-for="sec in activeDrop.sections" :key="sec.title" class="drop-col">
            <div class="drop-col-title">{{ sec.title }}</div>
            <a
              v-for="lnk in sec.links"
              :key="lnk.t"
              href="#"
              class="drop-lnk"
              @click.prevent="ui.closeAll()"
            >
              <div class="drop-lnk-ico">{{ lnk.i }}</div>
              <div class="drop-lnk-content">
                <span class="drop-lnk-txt">{{ lnk.t }}</span>
                <span v-if="lnk.d" class="drop-lnk-desc">{{ lnk.d }}</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Mobile Drawer -->
    <Transition name="fade">
      <div v-if="mobileMenuOpen" class="mobile-overlay" @click="mobileMenuOpen = false" />
    </Transition>

    <Transition name="slide">
      <div v-if="mobileMenuOpen" class="mobile-drawer">
        <div class="mobile-drawer-header">
           <div class="t-logo">
            <div class="logo-gem">IE</div>
            <span class="logo-name">Menu</span>
          </div>
          <div class="header-actions">
            <button class="icon-btn-light" @click="ui.openSettings()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="3"/>
                <path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M19.07 19.07l-1.41-1.41M4.93 19.07l1.41-1.41M22 12h-2M4 12H2M12 22v-2M12 4V2"/>
              </svg>
            </button>
            <button class="icon-btn-light close-btn" @click="mobileMenuOpen = false">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </div>
        
        <div class="mobile-drawer-content">
          <div v-for="link in allLinks" :key="link.id" class="mobile-sec">
            <button 
              class="mobile-sec-toggle" 
              :class="{ 'is-active': mobileActiveId === link.id }"
              @click="toggleMobileSec(link.id)"
            >
              <span class="m-label">{{ link.label }}</span>
              <svg class="m-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            
            <Transition name="expand">
              <div v-if="mobileActiveId === link.id" class="mobile-links">
                <template v-for="sec in link.sections" :key="sec.title">
                  <div class="m-group-title">{{ sec.title }}</div>
                  <a v-for="lnk in sec.links" :key="lnk.t" href="#" class="m-lnk" @click="mobileMenuOpen = false">
                    <span class="m-lnk-ico">{{ lnk.i }}</span>
                    <div class="m-lnk-info">
                      <span class="m-lnk-txt">{{ lnk.t }}</span>
                      <span v-if="lnk.d" class="m-lnk-desc">{{ lnk.d }}</span>
                    </div>
                  </a>
                </template>
              </div>
            </Transition>
          </div>
        </div>

        <div class="mobile-drawer-footer">
          <div class="t-user light">
            <div class="t-avatar">MK</div>
            <div>
              <div class="t-uname">Manikandan</div>
              <div class="t-urole">Developer</div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useUIStore } from '@/stores/ui'
import { useNavData } from '@/composables/useNavData'
import {useRouter} from 'vue-router'
const route=useRouter()

const ui = useUIStore()
const { allLinks, findById } = useNavData()

const flyoutEl = ref(null)
const mobileMenuOpen = ref(false)
const userMenuOpen = ref(false)
const mobileActiveId = ref(null)
const scrolled = ref(false)
const isMobile = ref(false)

const activeDrop = computed(() => ui.dropId ? findById(ui.dropId) : null)

function handleDrop(id) {
  userMenuOpen.value = false // Close user menu if nav dropdown opens
  if (ui.dropId === id) { ui.closeAll() } 
  else { ui.openDrop(id) }
} 

function toggleUserMenu() {
  ui.closeAll() // Close mega menu if user menu opens
  userMenuOpen.value = !userMenuOpen.value
}

function closeUserMenu() {   
  userMenuOpen.value = false
  ui.closeSettings();
  route.push({name:"profile"})
}

function handleLogout() {
  console.log('Logging out...')
  userMenuOpen.value = false
}

function toggleMobileSec(id) {
  mobileActiveId.value = mobileActiveId.value === id ? null : id
}

function handleResize() {
  isMobile.value = window.innerWidth < 1024
  if (!isMobile.value) mobileMenuOpen.value = false
}

function handleScroll() {
  scrolled.value = window.scrollY > 10
}

function handleClickOutside(event) {   
  // Close everything if clicking outside the whole nav area
  if (!event.target.closest('.topnav') && !event.target.closest('.user-container')) {
    ui.closeAll()
    userMenuOpen.value = false
  }
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
  window.addEventListener('scroll', handleScroll)
  document.addEventListener('mousedown', handleClickOutside)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('mousedown', handleClickOutside)
})
</script>

<style scoped>
 /* CSS Variables */
:host, .topnav {
  --accent: #6366f1;
  --accent-light: #a855f7;
  --accent-glow: rgba(99, 102, 241, 0.2);
  --purple: #8b5cf6;
  --emerald: #10b981;
  --nav-bg: #111827;
  --nav-text: #f8fafc;
  --nav-muted: #94a3b8;
  --nav-border: rgba(255, 255, 255, 0.1);
  --float-bg: #ffffff;
  --float-text: #1e293b;
  --float-muted: #64748b;
  --float-border: rgba(0, 0, 0, 0.06);
}

/* Mobile Visibility Utilities */
@media (max-width: 1023px) {
  .desktop-only { display: none !important; }
}
@media (min-width: 1024px) {
  .mobile-toggle { display: none !important; }
}

.topnav {
  height: 64px;
  background: var(--nav-bg);
  border-bottom: 1px solid var(--nav-border);
  display: flex; align-items: center;
  padding: 0 20px;
  position: sticky; top: 0; 
  /* z-index: 1000; */
  transition: all 0.3s ease;
}

.topnav.is-scrolled {
  background: rgba(17, 24, 39, 0.95);
  backdrop-filter: blur(12px);
  box-shadow: 0 4px 20px -5px rgba(0, 0, 0, 0.3);
  border-bottom-color: rgba(99, 102, 241, 0.3);
}

/* Logo & Palette */
.logo-gem {
  width: 32px; height: 32px; border-radius: 9px;
  background: linear-gradient(135deg, var(--accent), var(--accent-light));
  display: flex; align-items: center; justify-content: center;
  font-weight: 800; font-size: 11px; color: #fff;
  box-shadow: 0 2px 10px var(--accent-glow);
}
.logo-name { font-size: 15px; font-weight: 700; color: var(--nav-text); letter-spacing: -0.01em; margin-left: 10px; }

/* Desktop Menu Items */
.t-items { display: flex; align-items: center; gap: 4px; margin-left: 20px; }
.t-btn {
  display: flex; align-items: center; gap: 6px; padding: 8px 14px;
  border-radius: 8px; border: none; background: transparent;
  color: var(--nav-muted); font-size: 13.5px; font-weight: 600; cursor: pointer; transition: all .2s;
}
.t-btn:hover { background: rgba(255, 255, 255, 0.05); color: var(--nav-text); }
.t-btn.act { background: rgba(99, 102, 241, 0.15); color: #a5b4fc; }
.t-btn .chev { width: 11px; height: 11px; opacity: .4; transition: transform 0.2s; }
.t-btn.act .chev { transform: rotate(180deg); opacity: 0.9; }

/* Right Side Tools */
.t-right { display: flex; align-items: center; gap: 10px; margin-left: auto; }
.t-search {
  display: flex; align-items: center; gap: 8px;
  background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px; padding: 6px 14px;
}
.t-search input { background: none; border: none; outline: none; color: var(--nav-text); font-size: 12px; width: 140px; }
.t-search input::placeholder { color: var(--nav-muted); }

.icon-btn, .notif, .mobile-toggle {
  width: 36px; height: 36px; border-radius: 10px;
  border: 1px solid var(--nav-border); background: rgba(255, 255, 255, 0.05);
  color: var(--nav-muted); display: flex; align-items: center; justify-content: center;
  cursor: pointer; transition: 0.2s;
}
.icon-btn:hover, .notif:hover, .mobile-toggle:hover { background: rgba(255, 255, 255, 0.1); color: var(--nav-text); }

.icon-btn-light {
  width: 36px; height: 36px; border-radius: 10px;
  border: 1px solid var(--float-border); background: rgba(0, 0, 0, 0.03);
  color: var(--float-muted); display: flex; align-items: center; justify-content: center;
  cursor: pointer; transition: 0.2s;
}
.icon-btn-light:hover { background: rgba(0, 0, 0, 0.06); color: var(--float-text); }

.notif { position: relative; }
.notif-dot {
  position: absolute; top: 8px; right: 8px; width: 6px; height: 6px; 
  border-radius: 50%; background: #f43f5e; border: 2px solid var(--nav-bg);
}

.t-user {
  display: flex; align-items: center; gap: 10px; padding: 4px 12px 4px 4px; 
  border-radius: 12px; border: 1px solid var(--nav-border);
  background: rgba(255, 255, 255, 0.03); cursor: pointer;
}
.t-user.light {
  border-color: var(--float-border);
  background: rgba(0, 0, 0, 0.02);
}
.t-user.light .t-uname { color: var(--float-text); }
.t-user.light .t-urole { color: var(--float-muted); }

.t-avatar {
  width: 28px; height: 28px; border-radius: 7px;
  background: linear-gradient(135deg, var(--accent), var(--purple));
  display: flex; align-items: center; justify-content: center;
  font-size: 10px; font-weight: 800; color: #fff;
}
.t-uname { font-size: 12px; color: var(--nav-text); font-weight: 700; }
.t-urole { font-size: 10px; color: var(--nav-muted); }

/* Mega Dropdown (Floating) */
.t-drop {
  position: absolute; top: 100%; left: 0; right: 0;
  background: var(--float-bg); border-bottom: 1px solid var(--float-border);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1); padding: 32px 0;
}
.drop-grid {
  max-width: 1200px; margin: 0 auto; padding: 0 40px;
  display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 40px;
}
.drop-col-title {
  font-size: 10px; font-weight: 800; color: var(--accent);
  text-transform: uppercase; letter-spacing: 0.15em;
  margin-bottom: 16px; border-bottom: 1px solid var(--float-border); padding-bottom: 8px;
}
.drop-lnk {
  display: flex; align-items: center; gap: 12px; padding: 10px; 
  border-radius: 12px; text-decoration: none; transition: 0.2s;
}
.drop-lnk:hover { background: rgba(0, 0, 0, 0.03); }
.drop-lnk-ico {
  width: 32px; height: 32px; border-radius: 8px; background: rgba(99, 102, 241, 0.08);
  display: flex; align-items: center; justify-content: center; color: var(--accent); font-size: 16px;
}
.drop-lnk:hover .drop-lnk-ico { background: var(--accent); color: #fff; }
.drop-lnk-txt { display: block; font-size: 14px; font-weight: 600; color: var(--float-text); }
.drop-lnk-desc { display: block; font-size: 11px; color: var(--float-muted); margin-top: 2px; }

/* Mobile Drawer (Floating) */
.mobile-overlay { position: fixed; inset: 0; background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(4px); z-index: 1100; }
.mobile-drawer {
  position: fixed; top: 0; right: 0; bottom: 0; width: 320px;
  background: var(--float-bg); z-index: 1200; display: flex; flex-direction: column;
  box-shadow: -15px 0 50px rgba(0,0,0,0.15);
}
.mobile-drawer-header { 
  display: flex; align-items: center; justify-content: space-between;
  padding: 16px 20px; border-bottom: 1px solid var(--float-border); 
}
.mobile-drawer-header .logo-name { color: var(--float-text); }

.header-actions { display: flex; align-items: center; gap: 8px; }
.close-btn { color: var(--accent); border-color: rgba(99, 102, 241, 0.2); background: rgba(99, 102, 241, 0.05); }

.mobile-drawer-content { flex: 1; overflow-y: auto; padding: 10px 0; }
.mobile-drawer-footer { padding: 20px; border-top: 1px solid var(--float-border); background: #f8fafc; }

.mobile-sec { border-bottom: 1px solid rgba(0,0,0,0.03); }
.mobile-sec-toggle {
  width: 100%; display: flex; align-items: center; justify-content: space-between;
  padding: 18px 20px; background: transparent; border: none; color: var(--float-text);
  font-size: 15px; font-weight: 700; cursor: pointer;
}
.mobile-sec-toggle.is-active { color: var(--accent); background: rgba(99, 102, 241, 0.04); }
.m-chev { width: 14px; height: 14px; transition: 0.3s ease; opacity: 0.5; color: var(--float-muted); }
.is-active .m-chev { transform: rotate(180deg); opacity: 1; color: var(--accent); }

.mobile-links { padding: 10px 20px 20px 20px; background: #f9fafb; }
.m-group-title {
  font-size: 9px; font-weight: 800; color: var(--float-muted);
  text-transform: uppercase; letter-spacing: 0.15em; margin: 15px 0 10px 5px;
}
.m-lnk {
  display: flex; gap: 14px; padding: 12px;
  border-radius: 12px; text-decoration: none; color: var(--float-muted); transition: 0.2s;
}
.m-lnk:active { background: rgba(0,0,0,0.05); }
.m-lnk-ico { font-size: 20px; margin-top: 2px; }
.m-lnk-txt { display: block; font-size: 14px; font-weight: 600; color: var(--float-text); }
.m-lnk-desc { display: block; font-size: 11px; color: var(--float-muted); margin-top: 2px; line-height: 1.4; }

/* Transitions */
.drop-enter-active, .drop-leave-active { transition: opacity .2s, transform .2s; }
.drop-enter-from, .drop-leave-to { opacity: 0; transform: translateY(-10px); }

.slide-enter-active, .slide-leave-active { transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.slide-enter-from, .slide-leave-to { transform: translateX(100%); }

.fade-enter-active, .fade-leave-active { transition: opacity 0.4s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.expand-enter-active, .expand-leave-active { transition: all 0.3s ease; max-height: 500px; overflow: hidden; }
.expand-enter-from, .expand-leave-to { max-height: 0; opacity: 0; }
/* User Popup Styles */
.user-popup {
  position: absolute; top: calc(100% + 12px); right: 0;
  width: 240px; background: var(--float-bg); border-radius: 16px;
  box-shadow: 0 15px 40px -10px rgba(0, 0, 0, 0.15), 0 0 0 1px var(--float-border);
  padding: 8px; z-index: 1010;
}

.u-pop-header { 
  display: flex; align-items: center; gap: 12px; 
  padding: 12px; border-bottom: 1px solid var(--float-border);
  margin-bottom: 8px;
}
.u-pop-name { font-size: 14px; font-weight: 700; color: var(--float-text); }
.u-pop-email { font-size: 11px; color: var(--float-muted); }

.u-pop-body { display: flex; flex-direction: column; gap: 2px; }
.u-pop-lnk {
  display: flex; align-items: center; gap: 10px; padding: 10px 12px;
  border-radius: 10px; text-decoration: none; color: var(--float-text);
  font-size: 13.5px; font-weight: 600; transition: 0.2s;
}
.u-pop-lnk svg { width: 16px; height: 16px; opacity: 0.5; }
.u-pop-lnk:hover { background: #f1f5f9; color: var(--accent); }
.u-pop-lnk:hover svg { opacity: 1; }

.u-pop-footer { margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--float-border); }
.u-logout-btn {
  width: 100%; display: flex; align-items: center; gap: 10px; padding: 10px 12px;
  border-radius: 10px; border: none; background: transparent;
  color: #ef4444; font-size: 13.5px; font-weight: 700; cursor: pointer; transition: 0.2s;
}
.u-logout-btn:hover { background: #fef2f2; }
.u-logout-btn svg { width: 16px; height: 16px; }

/* Transitions */
.pop-enter-active, .pop-leave-active { transition: opacity .2s, transform .2s cubic-bezier(0.16, 1, 0.3, 1); }
.pop-enter-from, .pop-leave-to { opacity: 0; transform: translateY(10px) scale(0.95); }
 
 
</style>