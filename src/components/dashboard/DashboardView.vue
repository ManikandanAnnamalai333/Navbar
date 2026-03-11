<template>
  <div class="m-body">     
    <router-view></router-view>
    <!-- ── Hero Banner ── -->
    <!-- <div class="hero-banner">
      <div class="hero-inner">
        <div class="hero-left">
          <h2>Good Morning, Mani 👋<br>Here's your enterprise overview</h2>
          <p>Friday, March 6, 2026 · All 3 pipelines running healthy</p>
          <div class="hero-actions">
            <button class="hero-btn primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              New Report
            </button>
            <button class="hero-btn ghost">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              Explore Data
            </button>
            <button class="hero-btn ghost">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 20V10M12 20V4M6 20v-6"/>
              </svg>
              Analytics
            </button>
          </div>
        </div>
        <div class="hero-stat">
          <div class="val">$2.4M</div>
          <div class="lbl">Revenue This Month</div>
        </div>
      </div>
    </div> -->

    <!-- ── Quick Actions ── -->
    <!-- <div class="quick-section">
      <div class="sec-hd">
        <span class="sec-title">Quick Actions</span>
        <span class="sec-link">View All →</span>
      </div>
      <div class="quick-grid">
        <div v-for="qa in quickActions" :key="qa.label" class="q-tile">
          <div class="q-tile-ico">{{ qa.icon }}</div>
          <div class="q-tile-lbl">{{ qa.label }}</div>
          <div class="q-tile-sub">{{ qa.sub }}</div>
        </div>
      </div>
    </div> -->

    <!-- ── Stats ── -->
    <!-- <div class="stats-grid">
      <div v-for="stat in stats" :key="stat.label" class="stat-card" :class="stat.cls">
        <div class="s-lbl">{{ stat.label }}</div>
        <div class="s-val" :style="{ color: stat.color }">{{ stat.value }}</div>
        <div class="s-change" :class="stat.up ? 's-up' : 's-dn'">{{ stat.change }}</div>
        <span class="s-badge" :class="stat.badgeCls">{{ stat.badge }}</span>
      </div>
    </div> -->

    <!-- ── Lower Grid ── -->
    <div class="lower-grid">
      <!-- Activity Feed -->
      <!-- <div class="card">
        <div class="card-head">
          <span class="card-title">Recent Activity</span>
          <span class="card-badge">12 new</span>
        </div>
        <div class="card-body">
          <div v-for="item in activityFeed" :key="item.name" class="act-item">
            <div class="act-avatar" :style="item.avatarStyle">{{ item.icon }}</div>
            <div class="act-info">
              <div class="act-name">{{ item.name }}</div>
              <div class="act-desc">{{ item.desc }}</div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px">
              <div class="act-time">{{ item.time }}</div>
              <div class="act-dot" :style="{ background: item.dotColor }" />
            </div>
          </div>
        </div>
      </div> -->

      <!-- System Alerts -->
      <!-- <div class="card">
        <div class="card-head">
          <span class="card-title">System Alerts</span>
          <span class="card-badge" style="background:var(--red-soft);color:var(--red)">3 critical</span>
        </div>
        <div class="card-body">
          <div v-for="alert in alerts" :key="alert.title" class="alert-item">
            <div class="alert-ico" :class="alert.cls">{{ alert.ico }}</div>
            <div class="alert-txt">
              <div class="alert-title">{{ alert.title }}</div>
              <div class="alert-desc">{{ alert.desc }}</div>
              <div class="alert-time">{{ alert.time }}</div>
            </div>
          </div>
        </div>
      </div> -->
    </div>

    <!-- ── Pipeline Status ── -->
    <!-- <div class="quick-section">
      <div class="sec-hd">
        <span class="sec-title">Pipeline Status</span>
        <span class="sec-link">Manage →</span>
      </div>
      <div class="pipe-grid">
        <div v-for="pipe in pipelines" :key="pipe.name" class="pipe-card">
          <div class="pipe-top">
            <span class="pipe-ico">{{ pipe.icon }}</span>
            <span class="pipe-name">{{ pipe.name }}</span>
            <span class="pipe-status" :class="pipe.statusCls">{{ pipe.status }}</span>
          </div>
          <div class="pipe-pct" :style="{ color: pipe.color }">{{ pipe.pct }}%</div>
          <div class="pipe-bar-wrap">
            <div class="pipe-bar" :style="{ width: pipe.pct + '%', background: pipe.barGrad }" />
          </div>
          <div class="pipe-meta">
            <span>{{ pipe.meta1 }}</span>
            <span>{{ pipe.meta2 }}</span>
          </div>
        </div>
      </div>
    </div> -->

    <!-- ── Transactions Table ── -->
    <!-- <div class="card" style="margin-bottom:24px;">
      <div class="card-head">
        <span class="card-title">Recent Transactions</span>
        <div style="display:flex;gap:8px;align-items:center">
          <span class="card-badge">Last 24 hrs</span>
          <button class="pill-btn">Export</button>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Transaction</th><th>Module</th><th>Amount</th><th>Status</th><th>Time</th></tr>
          </thead>
          <tbody>
            <tr v-for="tx in transactions" :key="tx.id">
              <td>
                <div class="td-name">{{ tx.name }}</div>
                <div class="td-muted">{{ tx.sub }}</div>
              </td>
              <td><span style="font-size:12px">{{ tx.module }}</span></td>
              <td><span class="td-amount" :style="{ color: tx.amtColor }">{{ tx.amount }}</span></td>
              <td><span class="td-status" :class="tx.statusCls">{{ tx.status }}</span></td>
              <td class="td-muted">{{ tx.time }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div> --> 
  </div>
</template>

<script setup>   
const quickActions = [
  { icon: '📊', label: 'Analytics', sub: '7 new' },
  { icon: '📋', label: 'Reports',   sub: 'Generate' },
  { icon: '🔁', label: 'Pipelines', sub: '3 active' },
  { icon: '👥', label: 'Teams',     sub: 'Manage' },
  { icon: '🔐', label: 'Access',    sub: 'IAM' },
  { icon: '📡', label: 'Monitor',   sub: 'Live' },
]

const stats = [
  { label: 'Total Revenue',  value: '$2.41M', color: 'var(--accent)',  change: '↑ 12.3% vs last month', up: true,  cls: 'sc-blue',   badge: '● On Track', badgeCls: 'g' },
  { label: 'Active Users',   value: '8,421',  color: 'var(--green)',   change: '↑ 4.7% this week',      up: true,  cls: 'sc-green',  badge: '● Growing',  badgeCls: 'g' },
  { label: 'Open Tickets',   value: '143',    color: 'var(--amber)',   change: '↓ 18 unresolved',        up: false, cls: 'sc-amber',  badge: '⚠ Review',  badgeCls: 'a' },
  { label: 'Data Processed', value: '3.8TB',  color: 'var(--purple)',  change: '↑ 0.4TB today',          up: true,  cls: 'sc-purple', badge: '● Normal',   badgeCls: 'g' },
]

const activityFeed = [
  { icon: '🎣', name: 'Data Ingestion completed',   desc: 'Pipeline DP-7 processed 824K records',  time: '2m ago',   dotColor: 'var(--green)',  avatarStyle: 'background:var(--accent-soft);color:var(--accent)' },
  { icon: '⚠️', name: 'Latency spike detected',     desc: 'Connector Studio — 340ms avg',           time: '8m ago',   dotColor: 'var(--amber)',  avatarStyle: 'background:var(--amber-soft);color:var(--amber)' },
  { icon: '🎯', name: 'Sprint PMI-42 started',       desc: 'Team Alpha · 12 tasks in backlog',      time: '25m ago',  dotColor: 'var(--purple)', avatarStyle: 'background:var(--purple-soft);color:var(--purple)' },
  { icon: '💼', name: 'Deal closed — Apex Corp',     desc: 'SMD · ₹48L enterprise contract',        time: '1h ago',   dotColor: 'var(--green)',  avatarStyle: 'background:var(--green-soft);color:var(--green)' },
  { icon: '🛡️', name: 'Security scan completed',    desc: '2 medium severity findings',            time: '2h ago',   dotColor: 'var(--red)',    avatarStyle: 'background:var(--red-soft);color:var(--red)' },
]

const alerts = [
  { ico: '🔴', cls: 'danger', title: 'Pipeline timeout — DP-3',         desc: 'Connector timed out after 30s. Auto-retry failed 2x.',      time: '5 minutes ago' },
  { ico: '🟡', cls: 'warn',   title: 'High memory usage on Node-7',     desc: 'Currently at 87% · Threshold is 85%',                      time: '12 minutes ago' },
  { ico: '🔵', cls: 'info',   title: 'Scheduled maintenance tonight',   desc: '02:00–04:00 IST · Services may be slower',                  time: '1 hour ago' },
  { ico: '🟢', cls: 'ok',     title: 'Backup completed successfully',   desc: 'Full snapshot — 2.1TB stored to S3',                        time: '3 hours ago' },
]

const pipelines = [
  { icon: '📂', name: 'DP — Data Platform',  status: '● Live',     statusCls: 'ps-live', pct: 94, color: 'var(--accent)', barGrad: 'linear-gradient(90deg,var(--accent-dark),var(--accent-light))', meta1: '824K records/hr', meta2: 'Last: 2m ago' },
  { icon: '🎯', name: 'PMI — Project Intel', status: '⚠ Warning', statusCls: 'ps-warn', pct: 67, color: 'var(--amber)',  barGrad: 'linear-gradient(90deg,#b45309,var(--amber))',                   meta1: 'Sprint 42 active',  meta2: 'Delay: 3d' },
  { icon: '📈', name: 'SMD — Sales Data',    status: '● Live',     statusCls: 'ps-live', pct: 88, color: 'var(--green)',  barGrad: 'linear-gradient(90deg,#047857,var(--green))',                   meta1: '42 deals in pipe',  meta2: 'Last: 8m ago' },
]

const transactions = [
  { id: 1, name: 'Deal #D-2841',          sub: 'Apex Corp · Enterprise',    module: '📈 SMD', amount: '+₹48,00,000', amtColor: 'var(--green)',      status: '✓ Completed',  statusCls: 'ts-done', time: '09:42 AM' },
  { id: 2, name: 'Bulk Upload #U-991',    sub: 'DP Entry · 12K rows',       module: '📂 DP',  amount: '3.2 GB',       amtColor: 'var(--accent)',     status: '⟳ Processing', statusCls: 'ts-proc', time: '10:15 AM' },
  { id: 3, name: 'Sprint PMI-42 Cost',    sub: 'Agile Planning · 4 devs',   module: '🎯 PMI', amount: '-₹2,40,000',   amtColor: 'var(--red)',        status: '◷ Pending',    statusCls: 'ts-pend', time: '10:50 AM' },
  { id: 4, name: 'Email Campaign #C-34',  sub: 'SMD · 5,400 recipients',    module: '📧 SMD', amount: '₹18,000',      amtColor: 'var(--amber)',      status: '✓ Sent',       statusCls: 'ts-done', time: '11:20 AM' },
  { id: 5, name: 'IAM Audit #A-77',       sub: 'Security · 3 findings',     module: '🔐 IAM', amount: '—',            amtColor: 'var(--text-muted)', status: '✕ Failed',     statusCls: 'ts-fail', time: '11:58 AM' },
]
</script>

<style scoped>
/* ── Body Scroll ── */
.m-body { flex: 1; overflow-y: auto; padding: 24px; }
.m-body > * { animation: fadeUp .4s ease both; }
.m-body > *:nth-child(2) { animation-delay: .05s; }
.m-body > *:nth-child(3) { animation-delay: .10s; }
.m-body > *:nth-child(4) { animation-delay: .15s; }
.m-body > *:nth-child(5) { animation-delay: .20s; }
.m-body > *:nth-child(6) { animation-delay: .25s; }

/* Hero */
.hero-banner {
  border-radius: 18px; overflow: hidden; position: relative;
  background: linear-gradient(135deg, var(--accent-dark) 0%, var(--accent) 50%, var(--accent-light) 100%);
  margin-bottom: 20px;
}
.hero-banner::before {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(ellipse at 80% 50%, rgba(255,255,255,.08) 0%, transparent 60%);
}
.hero-banner::after {
  content: ''; position: absolute; top: -40px; right: -40px;
  width: 220px; height: 220px; border-radius: 50%;
  background: rgba(255,255,255,.05); pointer-events: none;
}
.hero-inner {
  position: relative; z-index: 1;
  display: flex; align-items: center; justify-content: space-between;
  padding: 28px 32px; gap: 24px;
}
.hero-left { flex: 1; }
.hero-left h2 { font-family: 'Sora', sans-serif; font-size: 20px; font-weight: 800; color: #fff; line-height: 1.4; margin-bottom: 6px; }
.hero-left p  { font-size: 12.5px; color: rgba(255,255,255,.7); margin-bottom: 18px; }
.hero-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.hero-btn {
  display: flex; align-items: center; gap: 6px;
  padding: 8px 18px; border-radius: 20px; border: none;
  font-size: 12.5px; font-weight: 700; font-family: inherit; transition: all .2s;
}
.hero-btn.primary { background: #fff; color: var(--accent-dark); }
.hero-btn.primary:hover { transform: translateY(-1px); box-shadow: 0 4px 14px rgba(0,0,0,.2); }
.hero-btn.ghost { background: rgba(255,255,255,.15); color: #fff; border: 1px solid rgba(255,255,255,.25); }
.hero-btn.ghost:hover { background: rgba(255,255,255,.25); }
.hero-stat {
  text-align: right; flex-shrink: 0;
  background: rgba(255,255,255,.12); border-radius: 14px;
  padding: 16px 22px; backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,.2);
}
.hero-stat .val { font-family: 'Sora', sans-serif; font-size: 28px; font-weight: 800; color: #fff; }
.hero-stat .lbl { font-size: 11px; color: rgba(255,255,255,.7); margin-top: 2px; }

/* Section head */
.quick-section { margin-bottom: 20px; }
.sec-hd { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
.sec-title { font-size: 14px; font-weight: 800; }
.sec-link { font-size: 12px; color: var(--accent); font-weight: 700; cursor: pointer; }
.sec-link:hover { text-decoration: underline; }

/* Quick tiles */
.quick-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; }
.q-tile {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 12px; padding: 14px 10px;
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  cursor: pointer; transition: all .2s; text-align: center;
}
.q-tile:hover { border-color: var(--accent); background: var(--accent-soft); transform: translateY(-2px); box-shadow: var(--sh-md); }
.q-tile-ico { font-size: 22px; }
.q-tile-lbl { font-size: 11.5px; font-weight: 700; }
.q-tile-sub { font-size: 10px; color: var(--text-muted); }

/* Stats */
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px; }
.stat-card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 14px; padding: 18px 20px; position: relative; overflow: hidden;
}
.stat-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0;
  height: 3px;
}
.sc-blue::before   { background: linear-gradient(90deg, var(--accent-dark), var(--accent-light)); }
.sc-green::before  { background: linear-gradient(90deg, #047857, var(--green)); }
.sc-amber::before  { background: linear-gradient(90deg, #b45309, var(--amber)); }
.sc-purple::before { background: linear-gradient(90deg, #6d28d9, var(--purple)); }
.s-lbl { font-size: 11px; color: var(--text-muted); font-weight: 600; margin-bottom: 6px; text-transform: uppercase; letter-spacing: .5px; }
.s-val { font-family: 'Sora', sans-serif; font-size: 26px; font-weight: 800; margin-bottom: 4px; }
.s-change { font-size: 11.5px; font-weight: 600; margin-bottom: 10px; }
.s-up { color: var(--green); } .s-dn { color: var(--red); }
.s-badge { font-size: 10.5px; font-weight: 700; padding: 3px 9px; border-radius: 10px; }
.s-badge.g { background: var(--green-soft); color: var(--green); }
.s-badge.a { background: var(--amber-soft); color: var(--amber); }

/* Lower grid */
.lower-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; }
.card-head {
  padding: 14px 18px; border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
}
.card-title { font-size: 13.5px; font-weight: 800; }
.card-badge {
  font-size: 10.5px; font-weight: 700; padding: 3px 9px; border-radius: 10px;
  background: var(--accent-badge); color: var(--accent);
}
.card-body { padding: 8px 0; }

/* Activity */
.act-item {
  display: flex; align-items: center; gap: 12px;
  padding: 10px 18px; border-bottom: 1px solid var(--border); transition: background .15s;
}
.act-item:last-child { border-bottom: none; }
.act-item:hover { background: var(--hover); }
.act-avatar {
  width: 34px; height: 34px; border-radius: 9px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center; font-size: 14px;
}
.act-info { flex: 1; min-width: 0; }
.act-name { font-size: 12.5px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.act-desc { font-size: 11px; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.act-time { font-size: 10.5px; color: var(--text-muted); white-space: nowrap; }
.act-dot { width: 6px; height: 6px; border-radius: 50%; }

/* Alerts */
.alert-item {
  display: flex; align-items: flex-start; gap: 12px;
  padding: 12px 18px; border-bottom: 1px solid var(--border);
}
.alert-item:last-child { border-bottom: none; }
.alert-ico { width: 28px; height: 28px; border-radius: 7px; display: flex; align-items: center; justify-content: center; font-size: 13px; flex-shrink: 0; }
.alert-ico.danger { background: var(--red-soft); }
.alert-ico.warn   { background: var(--amber-soft); }
.alert-ico.info   { background: var(--accent-badge); }
.alert-ico.ok     { background: var(--green-soft); }
.alert-txt { flex: 1; }
.alert-title { font-size: 12.5px; font-weight: 700; margin-bottom: 2px; }
.alert-desc  { font-size: 11px; color: var(--text-muted); margin-bottom: 4px; }
.alert-time  { font-size: 10px; color: var(--text-muted); }

/* Pipeline */
.pipe-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.pipe-card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 16px 18px; }
.pipe-top { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
.pipe-ico { font-size: 16px; }
.pipe-name { font-size: 12.5px; font-weight: 700; flex: 1; }
.pipe-status { font-size: 10.5px; font-weight: 700; padding: 3px 8px; border-radius: 8px; }
.ps-live { background: var(--green-soft); color: var(--green); }
.ps-warn { background: var(--amber-soft); color: var(--amber); }
.pipe-pct { font-family: 'Sora', sans-serif; font-size: 22px; font-weight: 800; margin-bottom: 8px; }
.pipe-bar-wrap { height: 6px; background: var(--border); border-radius: 3px; margin-bottom: 8px; overflow: hidden; }
.pipe-bar { height: 100%; border-radius: 3px; transition: width .6s ease; }
.pipe-meta { display: flex; justify-content: space-between; font-size: 11px; color: var(--text-muted); }

/* Table */
.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; }
th {
  padding: 10px 16px; text-align: left;
  font-size: 10.5px; font-weight: 800;
  text-transform: uppercase; letter-spacing: .8px;
  color: var(--text-muted); background: var(--surface2);
}
tbody tr { border-bottom: 1px solid var(--border); transition: background .15s; cursor: pointer; }
tbody tr:hover { background: var(--hover); }
tbody tr:last-child { border-bottom: none; }
td { padding: 11px 16px; font-size: 13px; }
.td-name  { font-weight: 700; }
.td-muted { color: var(--text-muted); font-size: 12px; }
.td-status {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 11.5px; font-weight: 700; padding: 3px 9px; border-radius: 12px;
}
.ts-done { background: var(--green-soft); color: var(--green); }
.ts-pend { background: var(--amber-soft); color: var(--amber); }
.ts-fail { background: var(--red-soft); color: var(--red); }
.ts-proc { background: var(--accent-badge); color: var(--accent); }
.td-amount { font-weight: 800; font-family: 'Sora', sans-serif; font-size: 14px; }

/* Pill button */
.pill-btn {
  display: flex; align-items: center; gap: 5px;
  padding: 5px 13px; border-radius: 20px;
  border: 1px solid var(--border); background: var(--surface);
  font-size: 11.5px; font-weight: 600; font-family: inherit;
  color: var(--text-muted); transition: all .2s;
}
.pill-btn:hover { border-color: var(--accent); color: var(--accent); }
</style>
