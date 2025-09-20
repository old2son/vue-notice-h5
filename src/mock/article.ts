export interface Article {
	id: string;
	author: string;
	title: number;
	paragraph: string;
	read: number;
	noticeType: string;
	noticeTypeColor: string;
	sendStatus: string;
	sendStatusColor: string;
	createTime: Date;
	showDelete?: boolean;
}
