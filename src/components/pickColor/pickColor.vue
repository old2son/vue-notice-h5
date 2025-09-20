<template>
	<div class="pick-color">
		<van-field label="文字颜色" readonly clickable @click="pickColor" :border="false">
			<template #input>
				<div class="color-preview" :style="{ backgroundColor: proxyValue.color }"></div>
				<input ref="colorInput" type="color" v-model="proxyValue.color" style="visibility: hidden;" />
			</template>
		</van-field>

		<van-field label="背景颜色" readonly clickable @click="pickBgColor" :border="false">
			<template #input>
				<div class="color-preview" :style="{ backgroundColor: proxyValue.bgColor }"></div>
				<input ref="bgColorInput" type="color" v-model="proxyValue.bgColor" style="visibility: hidden;" />
			</template>
		</van-field>
	</div>
</template>

<script setup>
import { ref, watch, computed } from 'vue';

const props = defineProps({
	modelValue: {
		type: Object,
		default: () => ({
			color: '#1c1c1c',
			bgColor: '#ff0000'
		})
	}
});

const colorInput = ref(null);
const bgColorInput = ref(null);

// const emit = defineEmits(['update:modelValue']);

const pickColor = () => {
	colorInput.value.click();
};
const pickBgColor = () => {
	bgColorInput.value.click();
};

const proxyValue = computed(() => props.modelValue);

// const innerValue = reactive({
// 	color: props.modelValue.color,
// 	bgColor: props.modelValue.bgColor
// });

// watch(
// 	innerValue,
// 	(val) => {
// 		emit('update:modelValue', { ...val });
// 	},
// 	{ deep: true }
// );
</script>

<style lang="scss" scoped>
.title-row {
	.pick-color {
		position: relative;

		input {
			position: absolute;
			right: 50%;
			top: -50%;
		}

		.van-cell {
			padding: 10px 0;

			&:first-of-type {
				padding-top: 0;
			}

			&:last-of-type {
				padding-bottom: 0;
			}
		}
	}
}

.color-preview {
	width: 24px;
	height: 24px;
	border-radius: 4px;
	border: 1px solid #ccc;
}
</style>
