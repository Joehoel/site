<script setup lang="ts">
defineProps<{ date: string }>();

const formatDay = useDayFormat();
</script>

<template>
  <time :datetime="date" :title="date">{{ formatDay(date) }}</time>
</template>
