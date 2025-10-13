<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { showFailToast, showSuccessToast } from 'vant';

const router = useRouter();

// 表单数据
const username = ref('');
const password = ref('');

// 登录处理函数
const handleLogin = () => {
	if (!username.value || !password.value) {
		showFailToast('请输入用户名和密码');
		return;
	}

	// 这里可以添加实际的登录逻辑，比如调用后端API
	// 模拟登录成功
	showSuccessToast('登录成功');

	// 登录成功后跳转到首页
	router.push('/home');
};
</script>

<template>
	<div class="login-container">
		<h2 class="login-title">用户登录</h2>
		<van-cell-group inset>
			<van-field
				v-model="username"
				name="username"
				label="用户名"
				placeholder="请输入用户名"
				:rules="[{ required: true, message: '请填写用户名' }]"
			/>
			<van-field
				v-model="password"
				type="password"
				name="password"
				label="密码"
				placeholder="请输入密码"
				:rules="[{ required: true, message: '请填写密码' }]"
			/>
		</van-cell-group>
		<div class="login-button-container">
			<van-button round block type="primary" native-type="submit" @click="handleLogin"> 登录 </van-button>
		</div>
	</div>
</template>

<style scoped>
.login-container {
	padding: 20px;
}

.login-title {
	text-align: center;
	margin-bottom: 30px;
}

.login-button-container {
	margin-top: 30px;
}
</style>
