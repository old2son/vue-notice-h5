<script setup lang="ts">
import { ref } from 'vue';

/* const resultPeople = ref('');
const resultTag = ref('');
const pickPeople = ref<string[]>([]);
const pickTag = ref<string[]>([]);
const showPickerPeople = ref(false);
const showPickerTag = ref(false);
const onConfirmPeople = ({
	selectedValues,
	selectedOptions
}: {
	selectedValues: string[];
	selectedOptions: [{ text: string; value: string }];
}) => {
	console.log(selectedValues, selectedOptions);
	resultPeople.value = selectedOptions[0]?.text;
	pickPeople.value = selectedValues;
	showPickerPeople.value = false;
};
const onConfirmTag = ({
	selectedValues,
	selectedOptions
}: {
	selectedValues: string[];
	selectedOptions: [{ text: string; value: string }];
}) => {
	console.log(selectedValues, selectedOptions);
	resultTag.value = selectedOptions[0]?.text;
	pickTag.value = selectedValues;
	showPickerTag.value = false;
}; */

interface Option {
	text: string;
	value: string;
}

const props = defineProps<{
	label: string;
	placeholder?: string;
	columns: Option[];
}>();

const emit = defineEmits<{
	(e: 'confirm', value: { text: string; value: string }): void;
}>();

const show = ref(false);
const result = ref('');
const pickValue = ref<string[]>([]);

const onConfirm = ({ selectedValues, selectedOptions }: { selectedValues: string[]; selectedOptions: Option[] }) => {
	result.value = selectedOptions[0]?.text ?? '';
	pickValue.value = selectedValues;
	show.value = false;
	emit('confirm', selectedOptions[0]);
};
</script>

<template>
	<van-field
		v-model="result"
		is-link
		readonly
		:label="props.label"
		:placeholder="props.placeholder || '请选择'"
		@click="show = true"
	/>
	<van-popup v-model:show="show" destroy-on-close position="bottom">
		<van-picker :columns="props.columns" :model-value="pickValue" @confirm="onConfirm" @cancel="show = false" />
	</van-popup>

	<!-- <van-field
		v-model="resultPeople"
		is-link
		readonly
		name="pickerPeople"
		label="接收人"
		placeholder="请选择"
		@click="showPickerPeople = true"
	/>
	<van-popup v-model:show="showPickerPeople" destroy-on-close position="bottom">
		<van-picker
			:columns="getPeople"
			:model-value="pickPeople"
			@confirm="onConfirmPeople"
			@cancel="showPickerPeople = false"
		/>
	</van-popup>

	<van-field
		v-model="resultTag"
		is-link
		readonly
		name="pickerTag"
		label="标签"
		placeholder="请选择"
		@click="showPickerTag = true"
	/>
	<van-popup v-model:show="showPickerTag" destroy-on-close position="bottom">
		<van-picker :columns="getTag" :model-value="pickTag" @confirm="onConfirmTag" @cancel="showPickerTag = false" />
	</van-popup> -->
</template>

<style lang="scss" scoped></style>
