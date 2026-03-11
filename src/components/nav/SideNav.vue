<template v-if="section && section.links">
  <nav class="sidenav collapsed" :class2="{ collapsed: ui.isCollapsed }">
    <!-- Gradient accent line -->
    <div class="sidenav-line" />
    <!-- ── Header ── -->
    <div class="s-header">
      <div class="logo-wrap">
        <div class="logo-gem">IE</div>
        <span class="logo-name">Integrated</span>
        <span class="logo-ver">ENTERPRISE</span>
      </div>
      <button class="collapse-btn" @click="ui.toggleCollapse()" title="Collapse sidebar (Ctrl+B)" v-if="false">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
    </div>

    <!-- ── Search ── -->
    <div class="s-search" :class="{ hidden: ui.isCollapsed }">
      <div class="s-search-inner">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input type="text" placeholder="Search modules…" v-model="searchQuery" />
      </div>
    </div>

    <!-- ── Nav Items ── -->
    <div class="s-scroll">
      <div v-for="group in filteredNav" :key="group.group" class="nav-group">
        <div class="group-label">{{ group.group }}</div>
        <div v-for="link in group.links" :key="link.id" class="ni" :data-lbl="link.label">
          <button class="nb" :class="{ act: ui.flyoutId === link.id }" @click="ui.openFlyout(link.id)">
            <div class="n-ico1">{{ link.id.toUpperCase() }}</div>
            <router-link v-for="lnk in section?.links" :key="lnk.t" :to="'/view/' + lnk.path" class="drop-lnk">
              {{ lnk.t }}
            </router-link>
            <span class="n-lbl">{{ link.label }}</span>
            <svg class="n-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- ── Footer ── -->     
    <div class="s-foot">
      <!-- User row -->
      <div class="u-row">
        <div class="avatar" @click.stop="profileclick">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2">
            <path d="M20 21a8 8 0 10-16 0"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
      </div>

      <!-- Profile Popup -->
      <div v-if="showProfile" ref="profilePopup" class="profile-popup">
        <div class="profile-head">
          <div class="avatar big">MK</div>
          <div>
            <div class="p-name">Manikandan</div>
            <div class="p-role">Developer</div>
          </div>
        </div>

        <div class="profile-menu">
          <button @click="goProfile">View Profile</button>
          <button @click="settingclick">Account Settings</button>
          <button class="danger">Logout</button>
        </div>
      </div>
    </div>
    

    <!-- ── Flyout ── -->
    <SideFlyout />
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useUIStore } from '@/stores/ui'
import { useNavData } from '@/composables/useNavData'
import SideFlyout from './SideFlyout.vue'

const router = useRouter()
const showProfile = ref(false)
const profileMenuRef = ref(null) 
const profilePopup = ref(null)

const profileclick = () => {
  showProfile.value = !showProfile.value
}
const handleClickOutside = (event) => {
  if (profilePopup.value &&!profilePopup.value.contains(event.target)) 
  {
    showProfile.value = false
  }
}
const settingclick=()=>{
  ui.openSettings();
  showProfile.value = false
}
onMounted(() => {
  document.addEventListener("click", handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside)
});
const ui = useUIStore()
const { NAV } = useNavData()
const searchQuery = ref('')

const filteredNav = computed(() => {
  const term = searchQuery.value.toLowerCase()
  if (!term) return NAV
  return NAV.map(g => ({
    ...g,
    links: g.links.filter(l =>
      l.label.toLowerCase().includes(term) ||
      l.desc.toLowerCase().includes(term)
    ),
  })).filter(g => g.links.length)
})

function goProfile() {
  ui.closeAll()
  router.push('/profile')
  showProfile.value = false
}

 
</script>

<style scoped>
  a {
    color: white;
    text-decoration: none;
  }

  /* ── Sidenav Shell ── */
.sidenav {
  width: var(--sidebar-width);
  background: var(--nav-bg);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  height: 100vh;
  position: relative;
  z-index: 300;
  transition: width var(--tr), transform var(--tr), opacity var(--tr);
  overflow: visible;
}
  .sidenav-line {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 1px;
    background: linear-gradient(180deg, transparent, var(--accent), transparent);
    opacity: .25;
    pointer-events: none;
  }

  .sidenav.collapsed {
    width: var(--sidebar-collapsed);
  }

  /* Header */
  .s-header {
    padding: 0 14px;
    height: 62px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--nav-border);
    flex-shrink: 0;
  }

  .logo-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
    overflow: hidden;
  }

  .logo-gem {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    flex-shrink: 0;
    background: linear-gradient(135deg, var(--accent), var(--accent-light));
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 13px;
    color: #fff;
    box-shadow: 0 2px 10px var(--accent-glow);
  }

  .logo-name {
    font-family: 'Sora', sans-serif;
    font-size: 15px;
    font-weight: 700;
    color: #fff;
    white-space: nowrap;
  }

  .logo-ver {
    font-size: 9px;
    background: var(--accent-badge);
    color: var(--accent-light);
    padding: 2px 6px;
    border-radius: 4px;
    font-weight: 700;
    letter-spacing: .5px;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .collapsed .logo-name,
  .collapsed .logo-ver {
    display: none;
  }

  .collapse-btn {
    width: 28px;
    height: 28px;
    border-radius: 7px;
    border: none;
    background: rgba(255, 255, 255, 0.06);
    color: var(--nav-muted);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all .2s;
  }

  .collapse-btn:hover {
    background: var(--accent);
    color: #fff;
  }

  .collapse-btn svg {
    transition: transform var(--tr);
  }

  .collapsed .collapse-btn svg {
    transform: rotate(180deg);
  }

  /* Search */
  .s-search {
    padding: 10px 12px;
    border-bottom: 1px solid var(--nav-border);
    flex-shrink: 0;
    transition: all .2s;
  }

  .s-search.hidden {
    height: 0;
    padding: 0;
    overflow: hidden;
    opacity: 0;
  }

  .s-search-inner {
    display: flex;
    align-items: center;
    gap: 7px;
    background: rgba(255, 255, 255, 0.07);
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 8px;
    padding: 7px 10px;
    transition: all .2s;
  }

  .s-search-inner:focus-within {
    background: rgba(255, 255, 255, 0.10);
    border-color: var(--accent);
    box-shadow: 0 0 0 2px var(--accent-glow);
  }

  .s-search-inner input {
    background: none;
    border: none;
    outline: none;
    color: var(--nav-text);
    font-size: 12px;
    font-family: inherit;
    width: 100%;
  }

  .s-search-inner input::placeholder {
    color: var(--nav-muted);
  }

  .s-search-inner svg {
    color: var(--nav-muted);
    flex-shrink: 0;
  }

  /* Nav Scroll */
  .s-scroll {
    flex: 1;
    /* overflow-y: auto; */
    padding: 8px 0;
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 255, 255, 0.06) transparent;
  }

  /* .nav-group {
    margin-bottom: 18px;
  } */

  .group-label {
    padding: 0 18px;
    margin-bottom: 4px;
    font-size: 9px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: var(--nav-muted);
    opacity: .5;
    white-space: nowrap;
    transition: all .2s;
  }

  .collapsed .group-label {
    opacity: 0;
    height: 0;
    margin: 0;
    padding: 0;
    pointer-events: none;
  }

  .ni {
    margin: 1px 8px;
    position: relative;
  }

  .nb {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 8px 10px;
    border-radius: 8px;
    border: none;
    background: transparent;
    color: var(--nav-muted);
    font-size: 13px;
    font-weight: 500;
    font-family: inherit;
    text-align: left;
    transition: all .2s;
  }

  .nb:hover {
    background: var(--nav-hover);
    color: var(--nav-text);
  }

  .nb.act {
    background: var(--nav-active);
    color: var(--accent-light);
    font-weight: 600;
  }

  .nb.act::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 60%;
    background: var(--accent);
    border-radius: 0 3px 3px 0;
  }

  .n-ico {
    width: 30px;
    height: 30px;
    border-radius: 7px;
    background: rgba(255, 255, 255, 0.06);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    flex-shrink: 0;
    transition: all .2s;
  }

  .nb:hover .n-ico,
  .nb.act .n-ico {
    background: var(--accent-soft);
  }

  .n-lbl {
    flex: 1;
    white-space: nowrap;
    transition: opacity .2s;
  }

  .collapsed .n-lbl {
    opacity: 0;
    width: 0;
    overflow: hidden;
  }

  .n-chev {
    width: 13px;
    height: 13px;
    opacity: .35;
    transform: rotate(-90deg);
    transition: all .2s;
    flex-shrink: 0;
  }

  .nb.act .n-chev {
    transform: rotate(0deg);
    opacity: .8;
  }

  .collapsed .n-chev {
    display: none;
  }

  /* Tooltip in collapsed mode */
  .collapsed .ni:hover::after {
    content: attr(data-lbl);
    position: absolute;
    left: calc(var(--sidebar-collapsed) - 4px);
    top: 50%;
    transform: translateY(-50%);
    background: var(--nav-bg);
    color: var(--nav-text);
    font-size: 12px;
    font-weight: 600;
    padding: 5px 10px;
    border-radius: 6px;
    white-space: nowrap;
    box-shadow: var(--sh-lg);
    border: 1px solid var(--nav-border);
    z-index: 999;
  }

  /* Footer */
  .s-foot {
    border-top: 1px solid var(--nav-border);
    padding: 10px;
    flex-shrink: 0;
    position: relative;
  }

  .u-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 7px;
    border-radius: 9px;
    cursor: pointer;
    transition: background .2s;
    /* overflow: hidden; */
  }

  .u-row:hover {
    background: var(--nav-hover);
  }

  .avatar {
    width: 34px;
    height: 34px;
    border-radius: 8px;
    flex-shrink: 0;
    background: linear-gradient(135deg, var(--accent), var(--purple));
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 800;
    color: #fff;
  }

  .u-info {
    flex: 1;
    overflow: hidden;
  }

  .u-name {
    font-size: 12.5px;
    font-weight: 700;
    color: #fff;
    white-space: nowrap;
  }

  .u-role {
    font-size: 10.5px;
    color: var(--nav-muted);
    white-space: nowrap;
  }

  .collapsed .u-info {
    display: none;
  }

  .foot-btns {
    /* display: flex; */
    align-items: center;
    justify-content: space-between;
    margin-top: 7px;
    padding-top: 7px;
    border-top: 1px solid var(--nav-border);
  }

  .fb {
    /* width: 30px;
    height: 30px; */
    border-radius: 7px;
    border: none;
    background: none;
    color: var(--nav-muted);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all .2s;
  }

  .fb:hover {
    background: var(--nav-hover);
    color: #fff;
  }

  .fb.danger:hover {
    background: rgba(239, 68, 68, .15);
    color: #ef4444;
  }

  .notif-pip {
    position: absolute;
    top: 5px;
    right: 5px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #ef4444;
    border: 1.5px solid var(--nav-bg);
  }
  .profile-popup{
      position: absolute;
    bottom: -1px;
    z-index: 9999;
    left: 61px;
    width: 220px;
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 12px;
    box-shadow: 0 8px 25px rgba(0, 0, 0, .15);
    animation: fadeIn-4b029040 .15s ease;
}

.profile-head{
  display:flex;
  gap:10px;
  align-items:center;
  padding-bottom:10px;
  border-bottom:1px solid var(--border);
}

.avatar.big{
  width:36px;
  height:36px;
  font-size:14px;
}

.p-name{
  font-weight:600;
  color: var(--accent);
}

.p-role{
  font-size:12px;
  opacity:.6;
  color: white;
}

.profile-menu{
  margin-top:10px;
  display:flex;
  flex-direction:column;
  gap:6px;
}

.profile-menu button{
  background:none;
  border:none;
  text-align:left;
  padding:6px 8px;
  border-radius:6px;
  cursor:pointer;
}

.profile-menu button:hover{
  background:var(--hover);
}

.profile-menu .danger{
  color:#ff4d4d;
}

@keyframes fadeIn{
  from{opacity:0; transform:translateY(5px)}
  to{opacity:1; transform:translateY(0)}
}
@media (max-width: 1024px){

  .sidenav{
    width: 220px;
  }

  .logo-name{
    font-size:14px;
  }

  .n-lbl{
    font-size:12px;
  }

}
@media (max-width: 480px){

  .avatar{
    width:30px;
    height:30px;
    font-size:10px;
  }

  .profile-popup{
    width:200px;
    left:5px;
    bottom:65px;
  }

  .u-name{
    font-size:11px;
  }

  .u-role{
    font-size:9px;
  }
}
/* Footer */
.s-foot{
  position:relative;
  padding:12px;
}
   
.profile-popup{
  position:absolute;
  bottom:60px;
  left:10px;
  width:240px;
  background:#ffffff;
  border-radius:14px;
  box-shadow:0 10px 35px rgba(0,0,0,0.15);
  padding:16px;
  animation:popupFade 0.2s ease;
  border:1px solid #f1f1f1;
  z-index:100;
}

/* Arrow */
.profile-popup::after{
  content:"";
  position:absolute;
  bottom:-8px;
  left:20px;
  width:16px;
  height:16px;
  background:white;
  transform:rotate(45deg);
  border-right:1px solid #f1f1f1;
  border-bottom:1px solid #f1f1f1;
}

/* Header */
.profile-head{
  display:flex;
  align-items:center;
  gap:12px;
  padding-bottom:12px;
  border-bottom:1px solid #f1f1f1;
}

/* Big Avatar */
.avatar.big{
  width:46px;
  height:46px;
  font-weight:600;
  background:#6366f1;
  color:white;
}

/* Name */
.p-name{
  font-weight:600;
  font-size:15px;
}

/* Role */
.p-role{
  font-size:12px;
  color:#64748b;
}

/* Menu */
.profile-menu{
  margin-top:10px;
  display:flex;
  flex-direction:column;
}

.profile-menu button{
  padding:9px 10px;
  border:none;
  background:none;
  text-align:left;
  border-radius:8px;
  font-size:14px;
  cursor:pointer;
  transition:0.2s;
}

.profile-menu button:hover{
  background:#f3f4f6;
}

/* Logout */
.profile-menu .danger{
  color:#ef4444;
}

.profile-menu .danger:hover{
  background:#fee2e2;
}

/* Animation */
@keyframes popupFade{
  from{
    opacity:0;
    transform:translateY(8px) scale(0.98);
  }
  to{
    opacity:1;
    transform:translateY(0) scale(1);
  }
}
/* ── Large Devices (Desktops) ── */
@media (min-width: 1200px) {
  .sidenav {
    width: var(--sidebar-width);
  }
  .s-search input {
    font-size: 13px;
  }
  .n-lbl {
    font-size: 14px;
  }
  .profile-popup {
    width: 240px;
    left: 10px;
    bottom: 60px;
  }
}

/* ── Medium Devices (Tablets / iPads) ── */
@media (max-width: 1024px) {
  .sidenav {
    width: 220px;
  }
  .logo-name {
    font-size: 14px;
  }
  .n-lbl {
    font-size: 12px;
  }
  .profile-popup {
    width: 220px;
    left: 10px;
    bottom: 55px;
  }
  .avatar.big {
    width: 40px;
    height: 40px;
    font-size: 13px;
  }
}

/* ── Small Devices (Large Phones / Small Tablets) ── */
@media (max-width: 768px) {
  .sidenav {
    width: 200px;
  }
  .logo-name {
    font-size: 13px;
  }
  .n-lbl {
    font-size: 11px;
  }
  .profile-popup {
    width: 200px;
    left: 5px;
    bottom: 50px;
  }
  .avatar.big {
    width: 36px;
    height: 36px;
    font-size: 12px;
  }
}

/* ── Extra Small Devices (Phones) ── */
@media (max-width: 480px) {
  .sidenav {
    width: 180px;
  }
  .logo-name {
    font-size: 12px;
  }
  .n-lbl {
    font-size: 10px;
  }
  .avatar {
    width: 30px;
    height: 30px;
    font-size: 10px;
  }
  .profile-popup {
    width: 180px;
    left: 5px;
    bottom: 45px;
  }
  .avatar.big {
    width: 32px;
    height: 32px;
    font-size: 11px;
  }
  .p-name {
    font-size: 13px;
  }
  .p-role {
    font-size: 10px;
  }
}

/* ── Extra Large Devices (Wide Monitors) ── */
@media (min-width: 1600px) {
  .sidenav {
    width: 280px;
  }
  .n-lbl {
    font-size: 15px;
  }
  .profile-popup {
    width: 260px;
    left: 15px;
  }
}
</style>