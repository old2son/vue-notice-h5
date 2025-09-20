<script setup lang="ts">
import { ref, reactive, onMounted, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useButtonStore } from '@/stores/btns';
import { genRandomNumbers } from '@/utils/app';

interface Btn {
	name: string;
	color: string;
	bgColor: string;
	[key: string]: string; // 索引签名
}

const route = useRoute();
const router = useRouter();
const store = useButtonStore();
// const btn = ref<Btn>({
// 	name: '',
// 	color: '#ccc',
// 	bgColor: '#f5f5f5'
// });

const checked = ref(''); // 选中的按钮
const isAdd = computed(() => route.params.id === '0'); // id 为 0 是添加,否则是编辑
const styleConfig = ref({
	color: '#c3e31a',
	bgColor: '#d50f0fb0'
});

const fixedBtns = [
	{ name: '紧要', color: '#f56c6c', bgColor: '#f56c6c36' },
	{ name: '普通', color: '#67c23a', bgColor: '#67c23a3B' },
	{ name: '草稿', color: '#faad14', bgColor: '#faad1429' },
	{ name: '次要', color: '#c1b5a2', bgColor: '#c1b5a236' },
	{ name: '其它', color: '#681ec7', bgColor: '#681ec740' }
];

// 可绑定自定义颜色
const btn = computed<Btn>(() => {
	if (checked.value === '自定义颜色') {
		return {
			name: '自定义颜色',
			color: styleConfig.value.color,
			bgColor: styleConfig.value.bgColor
		};
	} else {
		const found = fixedBtns.find((item) => item.name === checked.value);
		return found || { name: '', color: '#ccc', bgColor: '#f5f5f5' };
	}
});

const btns = computed(() => [
	...fixedBtns,
	{
		name: '自定义颜色',
		color: styleConfig.value.color,
		bgColor: styleConfig.value.bgColor
	}
]);

const onNameInput = (val: string) => {
	// if (val.length > 10) {}
};

const validatorMessage = (val: string) => {
	if (val.length === 0) {
		return '请重新输入标签名';
	}

	if (val.length > 10) {
		return `标签名最多10个字符`;
	}

	return true;
};

const onChange = (data: any) => {
	for (const item in data) {
		if (item !== 'name') {
			btn.value[item] = data[item];
		}
	}
};

// const onSubmit = () => {
// 	btn.value.id = crypto.randomUUID  ? crypto.randomUUID() : genRandomNumbers().toString();
// 	if (route.params.id === '0') {
// 		store.addButtons(btn.value);
// 		// @ts-ignore
// 		showToast('新增成功');
// 	}
// 	else {
// 		store.setButtons(btn.value);
// 		showToast('编辑成功');
// 	}
// };

const generateId = () => {
	return crypto.randomUUID?.() ?? genRandomNumbers().toString();
};

const actions = {
	add: {
		handler: async (data: typeof btn.value) => store.addButtons(data),
		message: '新增成功'
	},
	edit: {
		handler: async (data: typeof btn.value) => store.setButtons(data),
		message: '编辑成功'
	}
};

const onSubmit = async () => {
	try {
		btn.value.id = isAdd.value ? generateId() : (Array.isArray(route.params.id) ? route.params.id[0] : route.params.id);

		const { handler, message } = isAdd.value ? actions.add : actions.edit;

		await handler(btn.value); // 支持异步

		// @ts-ignore
		showToast(message);

		// 模拟请求等待一段时间后成功，返回上一页
		const timer = new Promise((resolve) => setTimeout(resolve, 1500));
		timer.then(() => {
			router.back();
		});
	} catch (err) {
		// @ts-ignore
		showToast('操作失败，请稍后重试');
		console.error(err);
	}
};
</script>

<template>
	<div class="page-addbtn">
		<van-form @submit="onSubmit">
			<van-cell-group :border="false">
				<van-cell class="title-row" :border="false">
					<div class="title-row-msg">
						<h2 class="form-title"><i class="dot">*</i> 标签名称</h2>
						<span>{{ btn.name.length }}/10</span>
					</div>
					<!-- <van-field
						required
						v-model="btn.name"
						maxlength="10"
						id="btnName"
						name="btnName"
						placeholder="标签名"
						:rules="[{ required: true, message: '请填写标签名' }]"
					/> -->

					<van-field
						required
						v-model="btn.name"
						@update:model-value="onNameInput"
						id="btnName"
						name="btnName"
						placeholder="请输入标签名"
						:rules="[{ validator: validatorMessage }]"
					/>
				</van-cell>

				<van-cell class="title-row" :border="false">
					<div class="title-row-msg">
						<h2 class="form-title"><i class="dot gray">*</i> 预览</h2>
						<span class="btn-preview" :style="{ color: btn.color, background: btn.bgColor }">{{
							btn.name || '默认通知'
						}}</span>
					</div>
				</van-cell>

				<van-cell class="title-row" :border="false">
					<div class="title-row-msg">
						<h2 class="form-title">
							<i class="dot">*</i> 标签颜色 <span class="tip">(选择标签颜色)</span>
						</h2>
					</div>

					<van-field name="colors" class="btns-rows">
						<template #input>
							<van-radio-group v-model="checked" direction="horizontal">
								<van-radio
									v-for="item in btns"
									label-position="left"
									:key="item.name"
									:name="item.name"
									:style="{ background: item.bgColor }"
									@click="onChange(item)"
								>
									<span :style="{ color: item.color }">{{ item.name }}</span>
								</van-radio>
							</van-radio-group>
						</template>
					</van-field>
				</van-cell>

				<van-cell class="title-row" :border="false">
					<div class="title-row-msg">
						<h2 class="form-title"><i class="dot grey">*</i> 自定义标签颜色 <span class="tip"></span></h2>
					</div>

					<pick-color v-model="styleConfig" />
					<!-- <div :style="{ color: styleConfig.color, backgroundColor: styleConfig.bgColor }">示例文字</div> -->
				</van-cell>

				<div class="btn-row">
					<van-button round block type="default" @click="router.back()"> 取消 </van-button>
					<van-button round block type="primary" native-type="submit"> 确定 </van-button>
				</div>
			</van-cell-group>
		</van-form>
	</div>
</template>

<style lang="scss" scoped>
.page-addbtn {
	min-height: 100vh;

	.van-form {
		height: 100vh;
	}

	.van-cell-group {
		position: relative;
		height: 100%;
	}
}

.title-row-msg {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.form-title {
	text-align: left;
	color: #333;
	font-size: 16px;

	.dot {
		color: red;
		font-size: 12px;

		&.gray {
			color: #999;
		}
	}

	.tip {
		color: #999;
		font-size: 12px;
		font-weight: 400;
	}
}

.btn-row {
	display: flex;
	justify-content: space-between;
	align-items: center;
	gap: 20px;
	position: absolute;
	bottom: 0;
	width: 100%;
	padding: 20px;
	box-sizing: border-box;

	button {
		font-size: 16px;

		&:nth-of-type(1) {
			flex-basis: 30%;
		}

		&:nth-of-type(2) {
			flex-basis: 70%;
		}
	}
}

.btn-preview {
	max-width: 50vw;
	padding: 4px 8px;
	white-space: nowrap;
	text-overflow: ellipsis;
	overflow: hidden;
	border: 1px solid #ddd;
	border-radius: 4px;
	box-sizing: border-box;
	text-align: left;
	font-size: 14px;
	font-weight: 700;
	background-color: #ddd;
}

:deep(.van-cell) {
	text-align: left;
}

:deep(.title-row .van-field) {
	padding: 0;
}

:deep(.title-row .van-field #btnName) {
	padding: 8px;
	background-color: #f5f5f5;
}

:deep(.btns-rows .van-icon) {
	background-color: #fff;
}

:deep(.van-radio__icon--checked .van-icon) {
	background-color: var(--van-radio-checked-icon-color) !important;
}

:deep(.van-radio-group) {
	display: flex;
	align-items: center;
	justify-content: space-between;
	flex: 1;
	gap: 15px;
}

:deep(.van-radio-group .van-radio) {
	display: flex;
	align-items: center;
	justify-content: space-between;
	flex: 0 0 calc(50% - 8px); /* 两列布局，减去间距的一半 */
	padding: 15px 12px;
	margin: 0;
	border: 1px solid #ddd;
	border-radius: 4px;
	box-sizing: border-box;
	font-size: 14px;
	font-weight: 700;
}
</style>
