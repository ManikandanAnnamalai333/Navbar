<template>
  <div class="main">
    <!-- Inner Header (hidden in top-nav mode) -->
    <div v-if="ui.navMode === 'side'" class="m-header">
      <button class="show-nav-btn" @click="ui.toggleNavHide()" title="Toggle sidebar">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
      <div class="breadcrumb">
        <span>Integrated</span>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
        <b>Dashboard Overview</b>
      </div>
      <div class="m-header-right">
        
        <button class="pill-btn" @click="ui.openSettings()">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M19.07 19.07l-1.41-1.41M4.93 19.07l1.41-1.41M22 12h-2M4 12H2M12 22v-2M12 4V2"/>
          </svg>
          Settings
        </button>
      </div>
    </div>

    <!-- Dashboard Content -->
    <DashboardView />
  </div>
</template>

<script setup>
import { useUIStore } from '@/stores/ui'
import DashboardView from '@/components/dashboard/DashboardView.vue'

const ui = useUIStore()
</script>

<style scoped>
.main { flex: 1; display: flex; flex-direction: column; overflow: hidden; transition: all var(--tr); }

.m-header {
  height: 56px; background: var(--intg-surface); border-bottom: 1px solid var(--border);
  display: flex; align-items: center; padding: 0 24px; gap: 12px;
  flex-shrink: 0; box-shadow: var(--sh-sm);
}
.show-nav-btn {
  width: 32px; height: 32px; border-radius: 8px;
  border: 1px solid var(--border); background: var(--surface);
  color: var(--text-muted);
  display: flex; align-items: center; justify-content: center; transition: all .2s;
}
.show-nav-btn:hover { border-color: var(--accent); color: var(--accent); }
.breadcrumb { display: flex; align-items: center; gap: 6px; font-size: 12.5px; color: var(--text-muted); }
.breadcrumb b { color: var(--text); font-weight: 700; }
.m-header-right { margin-left: auto; display: flex; align-items: center; gap: 8px; }

.pill-btn {
  display: flex; align-items: center; gap: 5px; padding: 5px 13px;
  border-radius: 20px; border: 1px solid var(--border); background: var(--surface);
  font-size: 11.5px; font-weight: 600; font-family: inherit;
  color: var(--text-muted); transition: all .2s;
}
.pill-btn:hover { border-color: var(--accent); color: var(--accent); }
.dot { width: 6px; height: 6px; border-radius: 50%; }
.dot-g { background: var(--green); }
/* Responsive Mobile Adjustments */
@media (max-width: 768px) {
  .m-header {
    padding: 0 12px; /* Reduce side padding to save space */
    height: 50px;    /* Slightly shorter header for more content room */
    gap: 8px;
  }

  .breadcrumb {
    font-size: 11px; /* Smaller text for tight screens */
  }

  /* Hide the non-essential "Integrated" text to prevent overlap */
  .breadcrumb span, 
  .breadcrumb svg:first-of-type {
    display: none;
  }

  /* Hide text in buttons to show only icons, or make them smaller */
  .pill-btn {
    padding: 6px;
    border-radius: 8px; /* Square-ish buttons often feel better on mobile */
    font-size: 0;        /* Effectively hides the "Settings" text */
  }

  .pill-btn svg {
    width: 16px;
    height: 16px;
    margin: 0;
  }

  .show-nav-btn {
    width: 36px; /* Larger tap target for fingers */
    height: 36px;
  }
}
</style>
