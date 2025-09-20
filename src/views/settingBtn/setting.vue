<script setup lang="ts">
import { ref, reactive, onMounted, computed, watch } from 'vue';
import { useButtonStore } from '@/stores/btns';
import { genRandomNumbers } from '@/utils/app';

interface Buttons {
	id: string;
	name: string;
	color: string;
	bgColor: string;
}

interface FixedBtns {
	id?: string;
	name: string;
	color: string;
	bgColor: string;
}

const store = useButtonStore();
const buttons = ref<Buttons[]>([]);

const fixedBtns: FixedBtns[] = [
	{
		name: '紧要通知',
		color: '#fff',
		bgColor: '#f56c6c'
	},
	{
		name: '普通通知',
		color: '#fff',
		bgColor: '#67c23a'
	},
	{
		name: '草稿',
		color: '#fff',
		bgColor: '#faad14'
	}
];

fixedBtns.forEach((item) => {
	item.id = crypto.randomUUID ? crypto.randomUUID() : genRandomNumbers().toString();
});

onMounted(() => {
	if (store.buttons.length === 0) {
		store.initButtons(fixedBtns);
	}

	buttons.value = store.buttons;
});

const handleDelete = (id: string) => {
	// @ts-ignore
	showConfirmDialog({
		title: '警告',
		message: '是否删除该通知？'
	})
		.then(() => {
			const index = buttons.value.findIndex((item) => item.id === id);
			if (index !== -1) {
				buttons.value.splice(index, 1);
			}

			// @ts-ignore
			showToast('删除成功');
		})
		.catch(() => {
			// on cancel
		});
};

</script>

<template>
	<div class="page-setting">
		<van-nav-bar title="标题" left-arrow @click-left="$router.back()" />

		<van-cell-group inset>
			<van-cell class="tag-add-row" title="通知标签设置" label="能对通知进行分类、优先级排序和管理">
				<van-tag type="primary" @click="$router.push({ name: 'addbtn', params: { id: '0' } })">
					<van-icon name="plus" /> 添加
				</van-tag>
			</van-cell>
			<template v-for="item in buttons" :key="item.id">
				<van-cell class="button-row">
					<div class="tag">
						<van-tag :text-color="item.color" :color="item.bgColor">{{ item.name }}</van-tag>
					</div>
					<div class="action">
						<van-tag @click="$router.push({ name: 'addbtn', params: { id: item.id } })">编辑</van-tag>
						<van-tag @click="handleDelete(item.id)">删除</van-tag>
					</div>
				</van-cell>
			</template>
		</van-cell-group>
	</div>
</template>

<style lang="scss" scoped>
.page-setting {
	min-height: 100vh;
	background-color: #f7f7f7;
}

:deep(.tag-add-row) {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

:deep(.tag-add-row .van-cell__title span) {
	font-size: 20px;
}

:deep(.tag-add-row .van-cell__title .van-cell__label) {
	font-size: 14px;
}

:deep(.tag-add-row .van-cell__value) {
	justify-content: flex-end;
	flex: 0 0 60px;
}

:deep(.tag-add-row .van-cell__value .van-tag) {
	justify-content: center;
	padding: 3px 8px;
	color: #0e3c5d;
	font-size: 14px;
	background-color: #e8f3ff;
}

:deep(.button-row) {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

:deep(.button-row .tag .van-tag) {
	display: block;
	width: 100px;
	height: 32px;
	line-height: 32px;
	white-space: nowrap;
	text-overflow: ellipsis;
	overflow: hidden;
	text-align: center;
	font-size: 16px;
}

:deep(.button-row .action .van-tag) {
	justify-content: center;
	padding: 3px 8px;
	margin-left: 8px;
	color: #000;
	font-size: 14px;
	background-color: #f5f5f5;
}

:deep(.van-cell-group) {
	margin: 15px 8px 0;
	background-color: transparent;
}

:deep(.van-cell__value) {
	display: flex;
	justify-content: space-between;
	align-items: center;
	text-align: left;
}
</style>
