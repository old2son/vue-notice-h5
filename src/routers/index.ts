import path from 'path';
import { title } from 'process';
import { createRouter, createWebHashHistory } from 'vue-router';

const modules = import.meta.glob('@/views/**/*.vue');
const addbtn = () => import('@/views/settingBtn/addbtn.vue');

// 路由
const routes = [
	{
		path: '/',
		redirect: '/home'
	}
];

// 路由配置
export const titleMap: Record<string, { title: string }> = {
	'404': { title: '我们不见了' },
	addArticle: { title: '添加发布' },
	home: { title: '首页' },
	list: { title: '我的列表' },
	manage: { title: '我的管理' },
	addbtn: { title: '自定义按钮' },
	setting: { title: '按钮设置' },
	login: { title: '登录' }
};

// 动态生成路由
const modulesRoute = Object.keys(modules).map((key) => {
	const name = key.replace(/.*\/(.*).vue$/, '$1');
	const path = `/${name.toLowerCase()}`;

	if (name === 'addbtn') {
		return {
			path: '/settingBtn/addbtn/:id',
			name: 'addbtn',
			component: addbtn
		};
	}

	return {
		path,
		name,
		component: modules[key],
		meta: titleMap[name] || {}
	};
});

console.log(modulesRoute);

const router = createRouter({
	history: createWebHashHistory(),
	routes: [...routes, ...modulesRoute],
	strict: false,
	sensitive: false,
	scrollBehavior(to, from, savedPosition) {
		if (savedPosition) {
			return savedPosition;
		} else {
			let position: any = {};

			if (to.hash) {
				position.selector = to.hash;
			}

			if (to.matched.some((m) => m.meta.scrollToTop)) {
				position.x = 0;
				position.y = 0;
			}

			return position;
		}
	}
});

router.beforeEach((to, from, next) => {
	if (to.matched.length === 0) {
		next({ name: '404' });
	} else {
		next();
	}
});

export default router;
