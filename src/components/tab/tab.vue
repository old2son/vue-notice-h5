<script setup lang="ts">
import { ref, computed } from 'vue';
import { showToast } from 'vant';

// 单个根元素是否自动继承属性，如类名
defineOptions({
	inheritAttrs: false
});

interface FilterItem {
	key: string;
	options: { text: string; value: string }[];
}

const props = defineProps<{
	modelValue: Record<string, string>;
	options: FilterItem[];
}>();

const emit = defineEmits(['updateTimeCustom']);

const localValue = props.modelValue;
const showPicker = ref(false);

const now = new Date();
const nowYear = now.getFullYear();
const nowMonth = now.getMonth() + 1;
const nowDay = now.getDate();
const starDate = new Date(2020, 0, 1);
const starYear = starDate.getFullYear();
const starMonth = starDate.getMonth();
const starDay = starDate.getDate();
const startDate = ref([`${starYear}`, `${starMonth + 1}`, `${starDay}`]);
const endDate = ref([`${nowYear}`, `${nowMonth + 1}`, `${nowDay}`]);
const endMinDate = computed(
	() => new Date(Number(startDate.value[0]), Number(startDate.value[1]) - 1, Number(startDate.value[2]))
);

const minDate = new Date(starYear, starMonth, starDay);
const maxDate = new Date(nowYear, nowMonth, nowDay);

const onConfirmDate = () => {
	showPicker.value = false;

	console.log('触发emit', startDate.value, endDate.value);
	emit('updateTimeCustom', [startDate.value.join('-'), endDate.value.join('-')]);
};

const onCancelDate = () => {
	// showToast('已取消');
	showPicker.value = false;
};
</script>

<template>
	<van-dropdown-menu :class="$attrs.class">
		<van-dropdown-item
			v-for="item in options"
			:key="item.key"
			:data-id="item.key"
			v-model="localValue[item.key]"
			:options="item.options"
			@change="
				(value) => {
					// value === 'timeCustom' && (showPicker = true);
				}
			"
			@click="
				($event) => {
					if ($event.target.role === 'button') return;
					localValue[item.key] === 'timeCustom' && (showPicker = true);
				}
			"
		>
			<slot :name="item.key"></slot>
		</van-dropdown-item>
	</van-dropdown-menu>

	<!-- 时间 picker -->
	<van-popup v-model:show="showPicker" position="bottom" :style="{ height: '50%' }">
		<van-picker-group
			title="预约日期"
			:tabs="['开始日期', '结束日期']"
			@confirm="onConfirmDate"
			@cancel="onCancelDate"
		>
			<van-date-picker v-model="startDate" :min-date="minDate" :max-date="maxDate" />
			<van-date-picker v-model="endDate" :min-date="endMinDate" :max-date="maxDate" />
		</van-picker-group>
	</van-popup>
</template>

<style lang="scss" scoped>

</style>
