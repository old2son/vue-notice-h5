<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps({
	originalList: {
		type: Array,
		required: true
	}
});

const emits = defineEmits(['update:filteredList', 'cancel']);

const keyword = ref('');

// 点击搜索
const onSearch = () => {
	if (keyword.value.trim() === '') {
		emits('update:filteredList', props.originalList); // 还原数据
		return;
	}
	const filtered = props.originalList.filter((item: any) => {
		if (item?.name) {
			return item.name.includes(keyword.value);
		} else if (item?.title) {
			return item.title.includes(keyword.value);
		}
	});
	emits('update:filteredList', filtered);
};

// 点击取消
const onCancel = () => {
	keyword.value = '';
	emits('update:filteredList', props.originalList); // 还原数据
	emits('cancel');
};

// 监听输入触发搜索
// watch(keyword, (val) => {
//     emits('update:filteredList', props.originalList);
// });
</script>

<template>
	<!-- form 兼容 ios -->
	<form action="/" class="form">
		<van-search v-model="keyword" show-action placeholder="请输入搜索关键词" @search="onSearch">
			<template #action>
				<div class="search" @click="onSearch">搜索</div>
				<div @click="onCancel">取消</div>
			</template>
		</van-search>
	</form>
</template>
<style lang="scss" scoped>
:deep(.van-search__action) {
	display: flex;
	gap: 8px;
}

:deep(.van-search__action .search) {
	padding: 0 0.2rem;
	color: #fff;
	border-radius: 0.2rem;
	background-color: var(--van-primary-color);
}
</style>
