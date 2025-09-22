<script setup lang="ts">
import { ref, reactive, onMounted, computed, watch, useTemplateRef, shallowRef, markRaw } from 'vue';
import list from '@/views/list/list.vue';
import manage from '@/views/manage/manage.vue';
import type { TabsInstance } from 'vant'; 

// const tabbar = useTemplateRef('tabbar');
const tabbar = ref<TabsInstance | null>(null);

// tab 配置表
const active = ref(1);
// const currentComponent = computed(() => {
// 	return active.value === 0 ? MyList : MyManage;
// });
const tabs = ref([
	{
		component: markRaw(list),
		props: { title: '人民列表'}
	},
	{
		component: markRaw(manage),
		props: { title: '管理页面', tabbarHeight: 0  }
	}
]);

onMounted(() => {
	if (tabbar.value) {
		tabs.value[active.value].props.tabbarHeight = tabbar.value.$el.clientHeight;
	}
});
</script>

<template>
	<!-- test20250922 -->
	<!--	<van-tabbar v-model="activeRoute">
  <van-tabbar-item to="/list" icon="home-o">我的列表</van-tabbar-item>
  <van-tabbar-item to="/manage" icon="setting-o">我的管理</van-tabbar-item>
</van-tabbar>

<router-view v-slot="{ Component }">
  <keep-alive>
    <component :is="Component" />
  </keep-alive>
</router-view>
-->
	<van-tabbar ref="tabbar" v-model="active">
		<van-tabbar-item icon="home-o">我的列表</van-tabbar-item>
		<van-tabbar-item icon="setting-o">我的管理</van-tabbar-item>
	</van-tabbar>

	<keep-alive>
		<component :is="tabs[active].component" v-bind="tabs[active].props" />
	</keep-alive>
</template>

<style lang="scss" scoped>
.van-tabbar {
	position: fixed;
	max-width: 750px;
	bottom: 0;
	left: 50%;
	transform: translateX(-50%);
}
</style>
