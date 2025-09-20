<script setup lang="ts">
import { ref, reactive, onMounted, computed, watch, defineProps } from 'vue';
import axios from 'axios';
// import Regist from '@/components/regist/regist.vue';
// import Tab from '@/components/tab/tab.vue';
// import SearchBar from '@/components/searchBar/searchBar.vue';
// import List from '@/components/list/list.vue';
import type { People } from '@/mock/people';
import { formatDate } from '@/utils/app';

function getMonth(monthText: string): string {
	const map = {
		jan: '01',
		feb: '02',
		mar: '03',
		apr: '04',
		may: '05',
		jun: '06',
		jul: '07',
		aug: '08',
		sep: '09',
		oct: '10',
		nov: '11',
		dec: '12'
	};
	return map[monthText as keyof typeof map] || '01';
}

// const keyword = ref(''); // 搜索值
const currentPage = ref(1); // 当前页
const pageSize = 15; // 每页显示条数

// 筛选选择
const filters = ref({
	name: 'all',
	age: 'all',
	gender: 'all',
	birthday: 'all',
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
		key: 'name',
		options: [
			{ text: '名字', value: 'all' },
			{ text: '黄', value: '黄' },
			{ text: '陈', value: '陈' },
			{ text: '李', value: '李' }
		]
	},
	{
		key: 'age',
		options: [
			{ text: '年龄', value: 'all' },
			{ text: '20岁以下', value: 'under20' },
			{ text: '20-30岁', value: '20to30' },
			{ text: '30岁以上', value: 'over30' }
		]
	},
	{
		key: 'gender',
		options: [
			{ text: '性别', value: 'all' },
			{ text: '男', value: 'male' },
			{ text: '女', value: 'female' },
			{ text: '未知', value: 'unknown' }
		]
	},
	{
		key: 'birthday',
		options: [
			{ text: '生日月份', value: 'all' },
			{ text: '1月', value: 'jan' },
			{ text: '2月', value: 'feb' },
			{ text: '3月', value: 'mar' },
			{ text: '4月', value: 'apr' },
			{ text: '5月', value: 'may' },
			{ text: '6月', value: 'jun' },
			{ text: '7月', value: 'jul' },
			{ text: '8月', value: 'aug' },
			{ text: '9月', value: 'sep' },
			{ text: '10月', value: 'oct' },
			{ text: '11月', value: 'nov' },
			{ text: '12月', value: 'dec' }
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

const newPeople = ref<People[]>([]); // 存放所有数据
const originalPeople = ref<People[]>([]); // 原数据

// 筛选后的数据
const filtersPeople = computed(() => {
	return newPeople.value.filter((person: any) => {
		// 直接输入文字后搜索
		// const matchSearch = !keyword.value || person.name.includes(keyword.value);

		// 名字
		const nameFilter = filters.value.name === 'all' || person.name.includes(filters.value.name);

		// 年龄
		const ageFilter =
			filters.value.age === 'all' ||
			(filters.value.age === 'under20' && person.age < 20) ||
			(filters.value.age === '20to30' && person.age >= 20 && person.age <= 30) ||
			(filters.value.age === 'over30' && person.age > 30);

		// 性别
		const genderFilter =
			filters.value.gender === 'all' ||
			(filters.value.gender === 'male' && person.gender === '男') ||
			(filters.value.gender === 'female' && person.gender === '女') ||
			(filters.value.gender === 'unknown' && person.gender === '未知');

		// 生日月份
		const birthdayFilter =
			filters.value.birthday === 'all' || person.birth.includes(getMonth(filters.value.birthday));

		// 创建时间
		const timeFilter = (() => {
			if (filters.value.time === 'all') return true;

			const today = new Date();
			const timeDate = new Date(person.createTime);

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
				const time = new Date(person.createTime).getTime();
				return time >= start && time <= end;
			}

			return true;
		})();

		return nameFilter && ageFilter && genderFilter && birthdayFilter && timeFilter;
	});
});

// 分页后的数据
const paginatedList = computed(() => {
	const start = (currentPage.value - 1) * pageSize;
	const end = start + pageSize;
	return filtersPeople.value.slice(start, end);
});

// 获取自定义时间
const getCustomTime = (customTimeArr: string[]) => {
	customTime.start = customTimeArr[0];
	customTime.end = customTimeArr[1];
};

const handleFilteredList = (list: People[]) => {
	newPeople.value = list;
};

const handleCancel = () => {};

onMounted(async () => {
	const { data } = await axios.get('/api/peopleList');
	const temp = data.list.map((person: any) => {
		return {
			...person,
			createTime: formatDate(person.createTime) // 格式化时间
		};
	});
	newPeople.value.push(...temp);
	originalPeople.value.push(...temp);
});

// 筛选自动跳转第一页
watch(
	filters,
	() => {
		currentPage.value = 1;
	},
	{
		deep: true
	}
);
</script>

<template>
	<div class="people-home">
		<search-bar :original-list="originalPeople" @update:filteredList="handleFilteredList" @cancel="handleCancel" />

		<tab
			class="tab"
			v-bind="$attrs"
			v-model="filters"
			:options="filterOptions"
			@updateTimeCustom="getCustomTime"
		>
			<!-- <template #time>
				<van-cell center title="自定义时间" @click="showPicker = true" class="custom-time"></van-cell>
			</template> -->
		</tab>

		<!-- 日历 -->
		<!-- <van-calendar v-model:show="showPicker" type="range" @confirm="onConfirmCalendar" switch-mode="year-month" /> -->

		<div v-show="filtersPeople.length !== 0">
			<ul class="list">
				<li class="title row">
					<span>姓名</span>
					<span>年龄</span>
					<span>性别</span>
					<span>生日</span>
					<span>创建时间</span>
				</li>
				<template v-for="(item, index) in paginatedList" :key="item.name">
					<li class="content row">
						<span>{{ item.name }}</span>
						<span>{{ item.age }}</span>
						<span>{{ item.gender }}</span>
						<span>{{ item.birth }}</span>
						<span>{{ item.createTime }}</span>
					</li>
				</template>
			</ul>

			<van-pagination
				v-model="currentPage"
				:total-items="filtersPeople.length"
				:show-page-size="3"
				force-ellipses
			/>
		</div>
		<van-empty v-show="filtersPeople.length === 0" image="search" description="抱歉，没有数据" />
	</div>
</template>

<style lang="scss" scoped>
.list {
	padding: 10px;

	.row {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr 1.5fr 2fr; // 可以按实际内容占比调整
		gap: 8px;
		padding: 8px 0;
	}

	.title {
		margin-bottom: 8px;
		border-bottom: 1px solid #eee;
		font-weight: 400;
		font-size: 14px;
	}

	.content {
		font-size: 14px;
	}
}

:deep(.van-dropdown-menu__bar) {
	display: grid;
	grid-template-columns: 1fr 1fr 1fr 1.5fr 2fr; // 可以按实际内容占比调整
}
</style>
