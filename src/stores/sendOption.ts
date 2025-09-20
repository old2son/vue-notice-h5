import { computed } from 'vue';
import { defineStore } from 'pinia';
import axios from 'axios';

interface option {
	text: string;
	value: string;
}

export const useSendOptionStore = defineStore('sendOption', {
	state: () => ({
		peopleList: <option[]>[],
		tagList: <option[]>[]
	}),
	getters: {
		getPeople: (state) => state.peopleList,
		getTag: (state) => state.tagList
	},
	actions: {
		async setReceviePeople() {
			const { data } = await axios.get('/api/receivePeople');
			this.peopleList = data.list;
		},
		async setRecevieTag() {
			const { data } = await axios.get('/api/receiveTag');
			this.tagList = data.list;
		}
	}
});
