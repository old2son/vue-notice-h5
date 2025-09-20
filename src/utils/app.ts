function formatDate(dateParam: Date | string) {
	if (typeof dateParam === 'string') dateParam = new Date(dateParam);
	const y = dateParam.getFullYear();
	const m = String(dateParam.getMonth() + 1).padStart(2, '0');
	const day = String(dateParam.getDate()).padStart(2, '0');
	return `${y}-${m}-${day}`;
}

// ip地址无法用 crypto.randomUUID 时可以用 getRandomValues
const genRandomNumbers = () => {
	const array = new Uint32Array(1);
	crypto.getRandomValues(array);

	return Array.from(array)[0];
};

export { formatDate, genRandomNumbers };
