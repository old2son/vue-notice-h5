<script setup lang="ts">
import { ref, reactive, onMounted, computed, watch } from 'vue';
import axios from 'axios';
import type { Article } from '@/mock/article';
import { formatDate } from '@/utils/app';

// 按需导入样式无需显示加载组件，否则与其它组件样式冲突
// import { showConfirmDialog, showToast } from 'vant';
// import 'vant/lib/toast/style';
// import 'vant/lib/dialog/style';

const props = defineProps({
	tabbarHeight: {
		type: Number,
		default: 0
	}
});

const fabottom = computed(() => props.tabbarHeight + 12 + 'px');
const setbottom = computed(() => props.tabbarHeight + 72 + 'px');

const currentPage = ref(1); // 当前页
const pageSize = 5; // 每页显示条数

// 筛选选择
const filters = ref({
	notice: 'all',
	send: 'all',
	time: 'all'
});

// 自定义时间
const customTime = reactive({
	start: '',
	end: ''
});

// 筛选栏
const filterOptions = [
	{
		key: 'notice',
		options: [
			{ text: '全部标签', value: 'all' },
			{ text: '普通通知', value: 'normal' },
			{ text: '紧急通知', value: 'important' }
		]
	},
	{
		key: 'send',
		options: [
			{ text: '发送状态', value: 'all' },
			{ text: '草稿', value: 'draft' },
			{ text: '已发送', value: 'send' }
		]
	},
	{
		key: 'time',
		options: [
			{ text: '全部时间', value: 'all' },
			{ text: '一周前', value: 'week' },
			{ text: '一月前', value: 'month' },
			{ text: '自定义时间', value: 'timeCustom' }
		]
	}
];

const newArticle = ref<Article[]>([]);
const originalArticle = ref<Article[]>([]);

// 筛选后的数据
const filtersArticle = computed(() => {
	return newArticle.value.filter((Article: any) => {
		const noticeFilter =
			filters.value.notice === 'all' ||
			(filters.value.notice === 'normal' && Article.noticeType === '普通通知') ||
			(filters.value.notice === 'important' && Article.noticeType === '紧急通知');

		const sendFilter =
			filters.value.send === 'all' ||
			(filters.value.send === 'draft' && Article.sendStatus === '草稿') ||
			(filters.value.send === 'send' && Article.sendStatus === '已发送');

		const timeFilter = (() => {
			if (filters.value.time === 'all') return true;

			const today = new Date();
			const timeDate = new Date(Article.createTime);

			// 一周内
			if (filters.value.time === 'week') {
				const weekAgo = new Date(today);
				weekAgo.setDate(today.getDate() - 7);
				return timeDate >= weekAgo;
			}

			// 一月内
			if (filters.value.time === 'month') {
				const monthAgo = new Date(today);
				monthAgo.setMonth(today.getMonth() - 1);
				return timeDate >= monthAgo;
			}

			// 自定义时间
			if (filters.value.time === 'timeCustom' && customTime.start && customTime.end) {
				const start = new Date(customTime.start).getTime();
				const end = new Date(customTime.end).getTime();
				const time = new Date(Article.createTime).getTime();
				return time >= start && time <= end;
			}

			return true;
		})();

		return noticeFilter && sendFilter && timeFilter;
	});
});

// 分页后的数据
const paginatedList = computed(() => {
	const start = (currentPage.value - 1) * pageSize;
	const end = start + pageSize;
	return filtersArticle.value.slice(start, end);
});

const getCustomTime = (customTimeArr: string[]) => {
	customTime.start = customTimeArr[0];
	customTime.end = customTimeArr[1];
};

const handleFilteredList = (list: Article[]) => {
	newArticle.value = list;
};

const toggleDelete = (id: string) => {
	console.log(filtersArticle.value);
	console.log(paginatedList.value);

	const index = newArticle.value.findIndex((item) => item.id === id);
	if (index !== -1) {
		newArticle.value[index].showDelete = !newArticle.value[index].showDelete;
	}
};

const handleDelete = (id: string) => {
	// @ts-ignore
	showConfirmDialog({
		title: '警告',
		message: '是否删除该通知？'
	})
		.then(() => {
			const index = newArticle.value.findIndex((item) => item.id === id);
			if (index !== -1) {
				newArticle.value.splice(index, 1);
				originalArticle.value.splice(index, 1);
			}

			// @ts-ignore
			showToast('删除成功');
		})
		.catch(() => {
			// on cancel
		});
};

onMounted(async () => {
	const { data } = await axios.get('/api/articleList');
	const temp = data.list.map((article: any) => {
		return {
			...article,
			createTime: formatDate(article.createTime), // 格式化时间
			showDelete: false
		};
	});
	newArticle.value.push(...temp);
	originalArticle.value.push(...temp);
});
</script>

<template>
	<div class="notice-home">
		<search-bar :original-list="originalArticle" @update:filteredList="handleFilteredList" />

		<tab
			class="tab"
			v-bind="$attrs"
			v-model="filters"
			:options="filterOptions"
			@updateTimeCustom="getCustomTime"
		></tab>

		<div v-show="filtersArticle.length !== 0">
			<van-cell-group inset>
				<template v-for="(item, index) in paginatedList" :key="item.id">
					<van-cell class="notice-row">
						<div class="status-row">
							<span
								class="status-tag-notice"
								:class="{
									important: item.noticeType === '紧急通知',
									normal: item.noticeType === '普通通知'
								}"
								>{{ item.noticeType }}</span
							>
							<span
								class="status-tag-send"
								:class="{ draft: item.sendStatus === '草稿', send: item.sendStatus === '已发送' }"
								>{{ item.sendStatus }}</span
							>
						</div>
						<div class="title-row">
							<h3 class="title">
								{{ item.title }}
							</h3>
							<div class="dot" @click="toggleDelete(item.id)">
								<i></i>
								<i></i>
								<i></i>
								<button class="delete-btn" v-show="item.showDelete" @click.stop="handleDelete(item.id)">
									删除
								</button>
							</div>
						</div>
						<div class="user-row">
							<span class="noticer">通知人：{{ item.author }}</span>
							<span class="create-time">{{ item.createTime }}</span>
						</div>
						<van-text-ellipsis rows="2" :content="item.paragraph" />
						<van-cell is-link class="progress-row">
							<!-- <van-progress
								:percentage="(item.read / 100) * 100"
								pivot-color="#3a8ee6"
								color="repeating-linear-gradient(
									130deg,
									#3a8ee6 0,
									#3a8ee6 6px,
									#e6f0ff 6px,
									#e6f0ff 12px
								)"
							/> -->

							<van-progress
								:percentage="(item.read / 100) * 100"
							/>
							<span class="read">已阅({{ item.read }}/100)</span>
						</van-cell>
					</van-cell>
				</template>
			</van-cell-group>

			<van-pagination
				v-model="currentPage"
				:total-items="filtersArticle.length"
				:items-per-page="pageSize"
				:show-page-size="5"
				force-ellipses
			/>
		</div>

		<div class="fab">
			<router-link to="/addArticle">
				<van-button round type="primary" icon="plus" />
			</router-link>
		</div>

		<div class="setb">
			<router-link to="/setting">
				<van-button round type="primary" icon="setting" />
			</router-link>
		</div>

		<van-empty v-show="filtersArticle.length === 0" image="search" description="抱歉，没有数据" />
	</div>
</template>

<style lang="scss" scoped>
.notice-home {
	min-height: 100vh;
	padding-bottom: v-bind('fabottom');
	background-color: #f7f7f7;
}

.fab {
	position: fixed;
	right: 10px;
	bottom: v-bind('fabottom');
}

.setb {
	position: fixed;
	right: 10px;
	bottom: v-bind('setbottom');
}

.status-row {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.title-row {
	display: flex;
	justify-content: space-between;
	align-items: center;
	position: relative;

	.title {
		display: -webkit-box;
		margin: 12px 12px 8px 0px;
		overflow: hidden;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		color: #333;
		font-weight: 600;
		font-size: 20px;
	}
}

.user-row {
	margin-bottom: 8px;

	.noticer,
	.create-time {
		color: #999;
		font-size: 14px;
	}

	.noticer {
		margin-right: 20px;
	}
}

.status-tag-notice,
.status-tag-send {
	padding: 2px 8px;
	border-radius: 12px;
	color: #fff;
	font-size: 12px;
	font-weight: 500;
}

.dot {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 4px;
	position: relative;
	width: 20px;
	cursor: pointer;
}

.dot i {
	width: 3px;
	height: 3px;
	border-radius: 50%;
	background-color: #666;
}

.delete-btn {
	position: absolute;
	top: 40px;
	left: -30px;
	width: 50px;
	padding: 4px 8px;
	border: none;
	border-radius: 4px;
	cursor: pointer;
	transform: translate(8px, -50%);
	color: #fff;
	font-size: 12px;
	background: rgba($color: #000000, $alpha: 0.75);
}

.status-tag-notice.important {
	color: #f56c6c;
	background-color: rgba($color: #f56c6c, $alpha: 0.3);
}
.status-tag-notice.normal {
	color: #67c23a;
	background-color: rgba($color: #67c23a, $alpha: 0.3);
}

.status-tag-send.send {
	color: #67c23a;
}
.status-tag-send.draft {
	color: #faad14;
}

:deep(.van-cell-group) {
	position: relative;
	margin: 0 8px;
	overflow: hidden;
	background-color: transparent;
}

:deep(.van-cell-group .van-cell) {
	overflow: initial;
}

:deep(.van-cell-group .van-cell__value) {
	overflow: initial;
}

:deep(.notice-row) {
	margin: 15px 0;
}

:deep(.progress-row) {
	padding: 0;
}

:deep(.progress-row .van-progress__portion) {
	$size: 200px;

	animation: moveStripe 60s linear infinite;
	background: repeating-linear-gradient(-45deg, #3a8ee6 0, #3a8ee6 5px, #e6f0ff 5px, #e6f0ff 10px);
	background-size: $size $size; // 百分比复位会出现“卡顿”

	@keyframes moveStripe {
		from {
			background-position: 0 0;
		}
		to {
			background-position: $size $size;
		}
	}
}

:deep(.progress-row .van-cell__value) {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

:deep(.progress-row .van-cell__value .van-progress) {
	flex: 1;
	position: relative;
	height: 8px;
	margin-right: 12px;
	overflow: hidden;
}

:deep(.progress-row .van-progress__pivot) {
	display: none;
}

// :deep(.progress-row .van-cell__value .van-progress::before) {
// 	content: '';
// 	position: absolute;
// 	top: 0;
// 	z-index: 1;
// 	left: -200%;
// 	width: 200%;
// 	height: 100%;
// 	opacity: 0.6;
// 	pointer-events: none;
// 	background: repeating-linear-gradient(-45deg, #3a8ee6 0, #3a8ee6 10px, #e6f0ff 10px, #e6f0ff 20px);
// }

:deep(.progress-row .van-progress-bar__inner) {
	position: relative;
	z-index: 2;
}

:deep(.progress-row .van-cell__value .read) {
	color: #666;
	font-size: 12px;
}

:deep(.fab .van-button),
:deep(.setb .van-button) {
	padding: 0.75rem;
}

:deep(.van-text-ellipsis) {
	color: #666;
	font-size: 16px;
}

:deep(.van-cell__value) {
	text-align: left;
}

</style>
