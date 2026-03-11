<script setup>
import { ref } from 'vue'
import DataTable from '../components/tables/DataTable.vue'

const tableData = ref([
  { id: 1, name: 'John Doe', date: '2026-03-09', status: 'Pending', amount: 120, email: 'john@example.com', city: 'New York', phone: '555-1234', category: 'Retail', notes: 'Follow up next week' },
  { id: 2, name: 'Jane Smith', date: '2026-03-08', status: 'Completed', amount: 250, email: 'jane@example.com', city: 'Los Angeles', phone: '555-5678', category: 'Wholesale', notes: 'VIP client' },
  { id: 3, name: 'Mike Johnson', date: '2026-03-07', status: 'Cancelled', amount: 0, email: 'mike@example.com', city: 'Chicago', phone: '555-8765', category: 'Retail', notes: '' },
  { id: 4, name: 'Alice Brown', date: '2026-03-06', status: 'Pending', amount: 75, email: 'alice@example.com', city: 'Houston', phone: '555-4321', category: 'Online', notes: 'Awaiting payment' },
  { id: 5, name: 'Bob Martin', date: '2026-03-05', status: 'Completed', amount: 180, email: 'bob@example.com', city: 'Phoenix', phone: '555-6789', category: 'Wholesale', notes: 'Repeat order' },
  { id: 6, name: 'Charlie Green', date: '2026-03-04', status: 'Pending', amount: 50, email: 'charlie@example.com', city: 'Philadelphia', phone: '555-3456', category: 'Retail', notes: '' },
  { id: 7, name: 'Diana White', date: '2026-03-03', status: 'Completed', amount: 300, email: 'diana@example.com', city: 'San Antonio', phone: '555-9876', category: 'Online', notes: 'High priority' },
  { id: 8, name: 'Evan Black', date: '2026-03-02', status: 'Pending', amount: 60, email: 'evan@example.com', city: 'San Diego', phone: '555-2468', category: 'Retail', notes: '' },
  { id: 9, name: 'Fiona Gray', date: '2026-03-01', status: 'Completed', amount: 400, email: 'fiona@example.com', city: 'Dallas', phone: '555-1357', category: 'Wholesale', notes: 'Urgent delivery' },
  { id: 10, name: 'George King', date: '2026-02-28', status: 'Cancelled', amount: 0, email: 'george@example.com', city: 'San Jose', phone: '555-9753', category: 'Online', notes: '' },
  { id: 11, name: 'Hannah Lee', date: '2026-02-27', status: 'Pending', amount: 90, email: 'hannah@example.com', city: 'Austin', phone: '555-8642', category: 'Retail', notes: 'Check stock' },
  { id: 12, name: 'Ian Scott', date: '2026-02-26', status: 'Completed', amount: 220, email: 'ian@example.com', city: 'Jacksonville', phone: '555-7531', category: 'Wholesale', notes: '' },
  { id: 13, name: 'Julia Adams', date: '2026-02-25', status: 'Pending', amount: 110, email: 'julia@example.com', city: 'Fort Worth', phone: '555-6420', category: 'Online', notes: 'Follow up email sent' },
  { id: 14, name: 'Kevin Hall', date: '2026-02-24', status: 'Completed', amount: 350, email: 'kevin@example.com', city: 'Columbus', phone: '555-5319', category: 'Retail', notes: 'VIP client' },
  { id: 15, name: 'Laura Young', date: '2026-02-23', status: 'Cancelled', amount: 0, email: 'laura@example.com', city: 'Charlotte', phone: '555-4208', category: 'Wholesale', notes: '' },
  { id: 16, name: 'Matt Allen', date: '2026-02-22', status: 'Pending', amount: 80, email: 'matt@example.com', city: 'San Francisco', phone: '555-3197', category: 'Online', notes: '' },
  { id: 17, name: 'Nina Perez', date: '2026-02-21', status: 'Completed', amount: 275, email: 'nina@example.com', city: 'Indianapolis', phone: '555-2086', category: 'Retail', notes: 'Repeat customer' },
  { id: 18, name: 'Oscar Rivera', date: '2026-02-20', status: 'Pending', amount: 95, email: 'oscar@example.com', city: 'Seattle', phone: '555-1975', category: 'Wholesale', notes: '' },
  { id: 19, name: 'Paula Baker', date: '2026-02-19', status: 'Completed', amount: 420, email: 'paula@example.com', city: 'Denver', phone: '555-0864', category: 'Online', notes: 'Urgent' },
  { id: 20, name: 'Quentin Fox', date: '2026-02-18', status: 'Cancelled', amount: 0, email: 'quentin@example.com', city: 'Washington', phone: '555-9753', category: 'Retail', notes: '' },
  { id: 21, name: 'Rachel Moore', date: '2026-02-17', status: 'Pending', amount: 130, email: 'rachel@example.com', city: 'Boston', phone: '555-8642', category: 'Wholesale', notes: '' },
  { id: 22, name: 'Sam Wilson', date: '2026-02-16', status: 'Completed', amount: 290, email: 'sam@example.com', city: 'El Paso', phone: '555-7531', category: 'Online', notes: 'Follow up call' }
])

const tableColumns = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Name' },
  { key: 'date', label: 'Date' },
  { key: 'status', label: 'Status' },
  { key: 'amount', label: 'Amount' },
  { key: 'email', label: 'Email' },
  { key: 'city', label: 'City' },
  { key: 'phone', label: 'Phone' },
  { key: 'category', label: 'Category' },
  { key: 'notes', label: 'Notes' }
]
</script>

<template>
  <header class="dp-header">DP Reports</header>

  <main class="intg-flex intg-flex-col intg-gap-6">     
    <!-- Filters -->
    <div class="dp-filters intg-flex flex-wrap intg-gap-4">
      <div class="dp-filter-item intg-flex intg-items-center intg-gap-2">
        <label for="selectopt" class="dp-label">Select Option:</label>
        <select id="selectopt" class="intg-select">
          <option value="0">Select</option>
          <option value="1">Date Wise</option>
        </select>
      </div>

      <div class="dp-filter-item intg-flex intg-items-center intg-gap-2">
        <label for="fromdate" class="dp-label">From Date:</label>
        <input type="date" id="fromdate" class="intg-input" />
      </div>

      <div class="dp-filter-item intg-flex intg-items-center intg-gap-2">
        <label for="todate" class="dp-label">To Date:</label>
        <input type="date" id="todate" class="intg-input" />
      </div>

      <div class="dp-form-actions intg-flex intg-gap-2 intg-items-center">
        <button class="intg-btn intg-btn-primary">Submit</button>
        <button class="intg-btn intg-btn-danger">Reset</button>
      </div>
    </div>
    <br>
    <!-- Table -->
    <div class="dp-table-container">
      <DataTable 
      title="Users"
      :data="tableData"        
      :columns="tableColumns">
      </DataTable>      
    </div>
  </main>
</template>

<style scoped>
/* Header */
.dp-header {
  color: var(--intg-accent);
  text-align: center;
  font-weight: 700;
  font-size: 14px;
  margin-bottom: 20px;
}

/* Label and filter layout */
.dp-filters {
  flex-wrap: wrap;
  border: 1px solid var(--intg-border);
  background-color: white;
  padding: 8px;
}

.dp-filter-item {
  min-width: 200px;
}

.dp-label {
  color: var(--intg-accent);
  font-size: 12px;
  /* font-weight: 600; */
  width: 100px;  /* fixed width for alignment */
  flex-shrink: 0;
}

/* Table container */
.dp-table-container {
  width: 100%;
  overflow-x: auto;
  border-radius: var(--intg-radius);
  box-shadow: var(--intg-sh-sm);
}
.dp-table th{
    background-color: var(--intg-accent);
    color: white;
}
/* Table */
.dp-table {
  width: 100%;
  border-collapse: collapse;
  background: var(--intg-surface);
  color: var(--intg-text2);
}

.dp-table th,
.dp-table td {
  border: 1px solid var(--intg-border);
  padding: 8px 12px;
  text-align: left;
}

.dp-table thead {
  background: var(--intg-surface2);
  color: var(--intg-text);
  font-weight: 600;
}

.dp-table tbody tr:nth-child(even) {
  background: var(--intg-hover);
}

.dp-table tbody tr:hover {
  background: var(--intg-accent-soft);
}

/* Form actions */
.dp-form-actions button {
  min-width: 90px;
}

/* Dark mode tweaks */
[data-theme="dark"] .dp-header {
  color: var(--intg-accent-light);
}

[data-theme="dark"] .dp-table {
  background: var(--intg-surface);
  color: var(--intg-text2);
}

[data-theme="dark"] .dp-table thead {
  background: var(--intg-surface2);
  color: var(--intg-text2);
}

[data-theme="dark"] .dp-table tbody tr:nth-child(even) {
  background: var(--intg-surface2);
}

[data-theme="dark"] .dp-table tbody tr:hover {
  background: var(--intg-accent-soft);
}
</style>