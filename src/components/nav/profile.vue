<template>
  <div class="profile-app">

    <!-- Top Info Card -->
    <div class="profile-card">

      <div class="avatar-wrapper">
        <div class="avatar">
          <img v-if="user.image" :src="user.image" alt="Avatar">
          <span v-else>{{ initials }}</span>
        </div>
        <span class="status-badge"></span>
      </div>

      <div class="user-info">
        <h3 style="color: var(--intg-accent);">{{ user.name }}</h3>
        <p class="role">{{ user.role }}</p>
      </div>

      <div class="actions">
        <button class="btn primary" @click="editProfile">Edit</button>
        <button class="btn secondary" @click="openSettings">Settings</button>
      </div>

    </div>

    <!-- Compact Info Sections -->
    <div class="info-section">
      <h4 style="color: var(--intg-accent);">Personal Info</h4>
      <div class="info-row">
        <span>Email</span>
        <strong>{{ user.email }}</strong>
      </div>
      <div class="info-row">
        <span>Joined</span>
        <strong>{{ user.joined }}</strong>
      </div>
      <div class="info-row">
        <span>Department</span>
        <strong>Engineering</strong>
      </div>
      <div class="info-row">
        <span>Location</span>
        <strong>Chennai</strong>
      </div>
    </div>

    <!-- Security Section -->
    <div class="security-section">
      <h4>Security & Account</h4>
      <button class="btn" @click="changePassword">Change Password</button>
      <button class="btn danger" @click="logout">Logout</button>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const user = ref({
  name: "Manikandan",
  email: "manikandan@example.com",
  role: "Frontend Developer",
  joined: "Jan 2023",
  image: "" // Add image URL if needed
})

const initials = computed(() => {
  return user.value.name
    .split(" ")
    .map(n => n[0])
    .join("")
    .toUpperCase()
})

function editProfile() {
  alert("Edit profile clicked")
}
function openSettings() {
  alert("Settings clicked")
}
function changePassword() {
  alert("Change password clicked")
}
function logout() {
  alert("Logout clicked")
}
</script>

<style scoped>
/* ===== Container ===== */
.profile-app {
  max-width: 40.625rem;
  margin: 1.25rem auto;
  padding: 1rem;
  font-family: 'Sora', sans-serif;
  color: #1f2937;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* ===== Top Card ===== */
.profile-card {
  display: flex;
  align-items: center;
  background: #fff;
  padding: 1rem;
  border-radius: 0.875rem;
  box-shadow: 0 0.375rem 1.25rem rgba(0,0,0,0.07);
  gap: 1rem;
  flex-wrap: wrap;
}

.avatar-wrapper {
  position: relative;
}

.avatar {
  width: 4.375rem;
  height: 4.375rem;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #fff;
  font-weight: 700;
  font-size: 1.375rem;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.status-badge {
  width: 0.875rem;
  height: 0.875rem;
  border-radius: 50%;
  background: #34d399;
  border: 0.125rem solid white;
  position: absolute;
  bottom: 0.25rem;
  right: 0.25rem;
}

/* User Info */
.user-info h3 {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
}

.user-info .role {
  font-size: 0.8125rem;
  color: #6b7280;
}

/* Actions */
.actions {
  margin-left: auto;
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.btn {
  padding: 0.4375rem 0.875rem;
  font-size: 0.8125rem;
  border-radius: 0.5rem;
  cursor: pointer;
  border: none;
  transition: 0.2s;
}

.btn.primary {
  background: #6366f1;
  color: #fff;
}

.btn.primary:hover {
  background: #4f46e5;
}

.btn.secondary {
  background: #f3f4f6;
}

.btn.secondary:hover {
  background: #e5e7eb;
}

.btn.danger {
  background: #ef4444;
  color: white;
}

.btn.danger:hover {
  background: #dc2626;
}

/* ===== Info Sections ===== */
.info-section,
.security-section {
  background: #fff;
  padding: 0.875rem 1rem;
  border-radius: 0.875rem;
  box-shadow: 0 0.25rem 1.125rem rgba(0,0,0,0.05);
}

.info-section h4,
.security-section h4 {
  margin: 0 0 0.625rem 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
}

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #f3f4f6;
}

.info-row:last-child {
  border-bottom: none;
}

.info-row span {
  font-size: 0.75rem;
  color: #6b7280;
}

.info-row strong {
  font-size: 0.8125rem;
}

/* ===== Tablets ===== */
@media (max-width: 48rem) {

  .profile-app {
    padding: 0.875rem;
  }

  .profile-card {
    flex-direction: column;
    align-items: flex-start;
  }

  .actions {
    margin-left: 0;
    width: 100%;
    justify-content: flex-start;
  }

  .btn {
    font-size: 0.75rem;
    padding: 0.375rem 0.75rem;
  }

  .avatar {
    width: 3.75rem;
    height: 3.75rem;
    font-size: 1.25rem;
  }

  .user-info h3 {
    font-size: 1rem;
  }

  .user-info .role {
    font-size: 0.75rem;
  }
}

/* ===== Small phones ===== */
@media (max-width: 30rem) {

  .profile-app {
    padding: 0.75rem;
  }

  .avatar {
    width: 3.125rem;
    height: 3.125rem;
    font-size: 1.125rem;
  }

  .actions {
    flex-direction: column;
    gap: 0.375rem;
  }

  .btn {
    font-size: 0.6875rem;
    padding: 0.3125rem 0.625rem;
  }

  .info-row span {
    font-size: 0.6875rem;
  }

  .info-row strong {
    font-size: 0.75rem;
  }
}

/* ===== Extra small screens ===== */
@media (max-width: 22.5rem) {

  .profile-card {
    padding: 0.75rem;
  }

  .avatar {
    width: 2.8125rem;
    height: 2.8125rem;
    font-size: 1rem;
  }

  .user-info h3 {
    font-size: 0.875rem;
  }

  .user-info .role {
    font-size: 0.6875rem;
  }

  .btn {
    font-size: 0.625rem;
    padding: 0.25rem 0.5rem;
  }
}
</style>