// 临时mock

import { reactive } from 'vue';
// import { formatDate } from '@/utils/app';

export interface People {
	name: string;
	age: number;
	gender: string;
	birth: string;
	createTime: Date;
}

function getRandomDateInLastThreeMonth() {
	const now = Date.now(); // 当前时间戳
	const twoMonthsAgo = now - 3 * 30 * 24 * 60 * 60 * 1000; // 3个月前
	const randomTime = Math.floor(Math.random() * (now - twoMonthsAgo)) + twoMonthsAgo;
	return new Date(randomTime);
}

function getRandomDateInLastThreeWeeks() {
	const now = Date.now(); // 当前时间戳
	const twoWeeksAgo = now - 21 * 24 * 60 * 60 * 1000; // 21天前
	const randomTime = Math.floor(Math.random() * (now - twoWeeksAgo)) + twoWeeksAgo;
	return new Date(randomTime);
}

function getLastWeek() {
	const now = new Date();
	const lastWeek = new Date();
	lastWeek.setDate(now.getDate() - 7);
	return lastWeek;
}

function getYesterday(): Date {
	const now = new Date();
	const yesterday = new Date(now);
	yesterday.setDate(now.getDate() - 1);
	return yesterday;
}

const people = reactive<People[]>([
	{
		name: '矮克力',
		age: 18,
		gender: '男',
		birth: '2005-05-05',
		createTime: new Date()
	},
	{
		name: '小明',
		age: 18,
		gender: '男',
		birth: '1999-01-01',
		createTime: getYesterday()
	},
	{
		name: '小红',
		age: 19,
		gender: '女',
		birth: '1998-02-02',
		createTime: getLastWeek()
	},
	{
		name: '小刚',
		age: 20,
		gender: '男',
		birth: '1997-03-03',
		createTime: getRandomDateInLastThreeWeeks()
	},
	{
		name: '小丽',
		age: 21,
		gender: '女',
		birth: '1996-04-04',
		createTime: getRandomDateInLastThreeWeeks()
	},
	{
		name: '大飞',
		age: 66,
		gender: '男',
		birth: '1995-05-05',
		createTime: getRandomDateInLastThreeWeeks()
	},
	{
		name: '小美',
		age: 39,
		gender: '女',
		birth: '1994-06-06',
		createTime: getRandomDateInLastThreeWeeks()
	},
	{
		name: '小丑',
		age: 99,
		gender: '女',
		birth: '1944-08-06',
		createTime: getRandomDateInLastThreeMonth()
	},
	{
		name: '大白',
		age: 39,
		gender: '女',
		birth: '1994-06-06',
		createTime: getRandomDateInLastThreeMonth()
	},
	{
		name: '中尘',
		age: 44,
		gender: '未知',
		birth: '1988-08-08',
		createTime: getRandomDateInLastThreeMonth()
	},
	{
		name: '高杯',
		age: 67,
		gender: '未知',
		birth: '1976-11-12',
		createTime: getRandomDateInLastThreeMonth()
	},
	{
		name: '中杯',
		age: 88,
		gender: '女',
		birth: '1900-11-12',
		createTime: getRandomDateInLastThreeMonth()
	},
	{
		name: '中大道',
		age: 81,
		gender: '女',
		birth: '1906-06-12',
		createTime: getRandomDateInLastThreeMonth()
	}
]);

export { people };
