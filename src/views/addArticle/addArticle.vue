<script setup lang="ts">
import { ref, reactive, onMounted, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import axios from 'axios';
import { storeToRefs } from 'pinia';
import { useSendOptionStore } from '@/stores/sendOption';

const route = useRoute();
const router = useRouter();

const sendOptionStore = useSendOptionStore();
const { getPeople, getTag } = storeToRefs(sendOptionStore);

const userName = ref('');
const title = ref('');
const content = ref('');
const file = ref([{ url: 'https://fastly.jsdelivr.net/npm/@vant/assets/leaf.jpeg' }]);
const checkedNotice = ref(false);

const resultPeople = ref('');
const resultTag = ref('');

const onSubmit = () => {};
const saveDraft = () => {};

sendOptionStore.setReceviePeople();
sendOptionStore.setRecevieTag();
</script>
<template>
	<div class="page-add-article">
		<van-form @submit="onSubmit">
			<van-cell-group inset>
				<van-cell class="title-row" :border="false">
					<div class="title-row-msg">
						<h2 class="form-title"><i class="dot">*</i> 通知标题</h2>
						<span>{{ title.length }}/10</span>
					</div>
					<van-field
						v-model="title"
						name="title"
						type="text"
						placeholder="请输入通知标题..."
						:rules="[{ required: true, message: '请填通知标题' }]"
					/>
				</van-cell>
			</van-cell-group>

			<van-cell-group inset>
				<van-cell class="title-row" :border="false">
					<div class="title-row-msg">
						<h2 class="form-title"><i class="dot">*</i> 通知正文</h2>
						<span>{{ content.length }}/50</span>
					</div>
					<van-field
						v-model="content"
						name="content"
						type="textarea"
						placeholder="请输入正文内容..."
						:rules="[{ required: true, message: '请填正文内容' }]"
					/>
				</van-cell>
			</van-cell-group>

			<van-cell-group inset>
				<van-cell class="title-row" :border="false">
					<div class="title-row-msg">
						<h2 class="form-title">文件上传</h2>
						<span>{{ file.length }}/9</span>
					</div>

					<van-field name="uploader">
						<template #input>
							<van-uploader v-model="file" />
						</template>
					</van-field>
				</van-cell>
			</van-cell-group>

			<van-cell-group inset>
				<van-field
					v-model="userName"
					name="userName"
					label="通知人"
					type="text"
					placeholder="请输入"
					:rules="[{ required: true, message: '请填写通知人' }]"
				/>

				<FormPicker label="接收人" :columns="getPeople" @confirm="(val: { text: string; value: string }) => { (resultPeople = val.text)}" />
				<FormPicker label="标签" :columns="getTag" @confirm="(val: { text: string; value: string }) => (resultTag = val.text)" />

				<van-cell center title="超时未阅消息提醒">
					<template #right-icon>
						<van-switch v-model="checkedNotice" />
					</template>
				</van-cell>
			</van-cell-group>

			<div class="btn-row">
				<van-button round block type="default" @click="saveDraft"> 暂存草稿 </van-button>
				<van-button round block type="primary" native-type="submit"> 发送 </van-button>
			</div>
		</van-form>
	</div>
</template>

<style lang="scss" scoped>
.page-add-article {
	min-height: 100vh;
	overflow: hidden;
	background-color: #f7f7f7;

	.van-cell-group {
		margin-top: 20px;
	}
}

:deep(.van-cell-group .van-cell) {
	padding-top: 0;
}

:deep(.van-cell) {
	text-align: left;
}

:deep(.title-row .van-field) {
	padding: 0;
}

:deep(.van-field input[name='title']) {
	padding: 8px;
	border-radius: 5px;
	background-color: #f5f5f5;
}

:deep(.van-field textarea[name='content']) {
	padding: 8px;
	border-radius: 5px;
	background-color: #f5f5f5;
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
	background-color: #fff;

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
</style>
