import { defineStore } from 'pinia';

interface Buttons {
	id: string;
	name: string;
	color: string;
	bgColor: string;
}

export const useButtonStore = defineStore('button', {
	state: () => ({
        // buttons: [] as any[],
        buttons: [] as Buttons[],
		once: false
	}),
	actions: {
		initButtons(defaultData: any) {
			if (this.once) {
				return;
			}
			this.once = true;
			this.buttons = defaultData;
			this.saveBtns(defaultData);
		},
		setButtons(data: any) {
			this.buttons.find((item: any) => {
				if (item.id === data.id) {
					item.name = data.name;
					item.color = data.color;
					item.bgColor = data.bgColor;
				}
			});

			this.saveBtns(this.buttons);
		},
		addButtons(data: any) {
			this.buttons.push(data);
			this.saveBtns(this.buttons);
		},

		saveBtns(data: any) {
			localStorage.setItem('buttons', JSON.stringify(data));
		}
	}
});