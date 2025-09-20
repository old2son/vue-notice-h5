<script setup lang="ts">
import axios from 'axios';
import { onMounted } from 'vue';

onMounted(async () => {
	const { data } = await axios.get('/api/peopleList');
});

</script>

<template>
	<div class="test">测试</div>
</template>
