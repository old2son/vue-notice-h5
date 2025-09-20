/* 
* 文档
* https://juejin.cn/post/7137895036540157982
* https://github.com/nuysoft/Mock/wiki
*/
import Mock from 'mockjs';
const Random = Mock.Random;

function getRandomDateInLastThreeMonth() {
	const now = Date.now(); // 当前时间戳
	const twoMonthsAgo = now - 3 * 30 * 24 * 60 * 60 * 1000; // 3个月前
	const randomTime = Math.floor(Math.random() * (now - twoMonthsAgo)) + twoMonthsAgo;
	return new Date(randomTime);
}

Mock.mock(/\/peopleList/, 'get', {
	'list|10-100': [
		{
			name: '@cname',
			age: '@integer(1, 100)',
			gender: '@pick(["男", "女", "未知"])',
			birth: '@datetime("yyyy-MM-dd")',
			createTime: function () {
				return getRandomDateInLastThreeMonth();
			}
		}
	],
	code: 200,
	messsage: 'success'
});

Mock.mock(/\/articleList/, 'get', {
	'list|10-20': [
		{
			id: '@id',
			author: '@cname',
			title: '@ctitle',
			paragraph: '@cparagraph(20, 40)',
			read: '@integer(0, 100)',
			noticeType() {
				return Mock.Random.pick(['普通通知', '紧急通知']);
			},
			noticeTypeColor() {
				return this.noticeType === '紧急通知' ? '#ff4d4f' : '#1890ff';
			},
			sendStatus() {
				return Mock.Random.pick(['已发送', '草稿']);
			},
			sendStatusColor() {
				return this.sendStatus === '已发送' ? '#52c41a' : this.sendStatus === '草稿' ? '#faad14' : '#d9d9d9';
			},
			createTime() {
				return getRandomDateInLastThreeMonth();
			}
		}
	],
	code: 200,
	message: 'success'
});

Mock.mock(/\/receivePeople/, 'get', {
	'list|10-20': [
		{
			text: '@cname',
			value: '@id'
		}
	],
	code: 200,
	message: 'success'
});
Mock.mock(/\/receiveTag/, 'get', {
	list: [
		{
			text: '普通通知',
			value: 'normal'
		},
		{
			text: '紧急通知',
			value: 'urgent'
		}
	],
	code: 200,
	message: 'success'
});
