<script setup lang="ts"></script>
<template>
	<div class="page-404">
		<van-empty image="network" description="404" />
	</div>
</template>

<style lang="scss" scoped>
:deep(.van-empty__description) {
    font-size: 20px;
}

:deep(.van-empty__image) {
    width: 200px;
    height: 200px;
}
</style>
