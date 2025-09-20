module.exports = {
	plugins: {
		'postcss-pxtorem': {
			rootValue: 16, // 根元素字体大小
			unitPrecision: 2, // 允许REM单位增长到的小数点位数
			propList: ['*'], // 适用哪些属性
			selectorBlackList: [], // 忽略的选择器
			replace: true, // 替换包含REM的规则，而不是添加回落
			mediaQuery: false, // 允许在媒体查询中转换px
			minPixelValue: 0 // 设置要替换的最小像素值
		}
	}
};
