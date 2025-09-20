<!-- vant4生成表单 -->
<template>
	<div>
		<!-- <van-form @submit="onSubmit">
			<van-field
				v-model="username"
				name="用户名"
				label="用户名"
				placeholder="用户名"
				:rules="[{ required: true, message: '请填写用户名' }]"
			/>
			<van-field
				v-model="password"
				type="password"
				name="密码"
				label="密码"
				placeholder="密码"
				:rules="[{ required: true, message: '请填写密码' }]"
			/>
			<div style="margin: 16px">
				<van-button round block type="primary" native-type="submit"> 注册 </van-button>
			</div>
		</van-form> -->
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
const username = ref('');
const password = ref('');
const router = useRouter();
const onSubmit = () => {
	console.log('submit', username.value, password.value);
	router.push({ name: 'home' });
};

console.log(123);
</script>

<style scoped></style>
