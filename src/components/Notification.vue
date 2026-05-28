<template>
  <div class="fixed top-20 right-4 z-50 flex flex-col gap-2 w-80">
    <transition-group name="notification">
      <div v-for="notification in notifications" :key="notification.id" :class="[
        'p-4 rounded-xl shadow-lg border text-sm font-medium transform transition-all',
        notification.type === 'success' 
          ? 'bg-green-50 border-green-200 text-green-800' 
          : 'bg-blue-50 border-blue-200 text-blue-800'
      ]">
        {{ notification.message }}
      </div>
    </transition-group>
  </div>
</template>

<script setup>
import { useNotification } from '../composables/useNotification'
const { notifications } = useNotification()
</script>

<style scoped>
.notification-enter-active,
.notification-leave-active {
  transition: all 0.3s ease;
}

.notification-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.notification-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>