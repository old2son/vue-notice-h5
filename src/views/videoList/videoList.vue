<template>
	<div class="video-list">
		<ul>
			<li
				v-for="(video, index) in videos"
				:key="video.id"
				:class="{ locked: isLocked(index) }"
				@click="selectVideo(index)"
			>
				{{ video.title }}
				<span v-if="video.completed">✅ 已完成</span>
			</li>
		</ul>

		<div v-if="currentVideo">
			<h3>{{ currentVideo.title }}</h3>
			<video
				ref="videoRef"
				:src="currentVideo.src"
				controls
				preload="auto"
				@timeupdate="onTimeUpdate"
				@ended="onVideoEnd"
				@pause="saveProgress"
				@seeking="onSeeking"
				@loadedmetadata="restoreProgress"
			></video>
		</div>
	</div>
</template>

<script setup lang="ts">
import { showToast } from 'vant';
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';

interface VideoItem {
	id: number;
	title: string;
	src: string;
	progress: number;
	completed: boolean;
}

const videos = ref<VideoItem[]>([
	{
		id: 1,
		title: '第一节：基础概念',
		src: new URL('@/assets/videos/pv/1.mp4', import.meta.url).href,
		progress: 0,
		completed: false
	},
	{
		id: 2,
		title: '第二节：实践操作',
		src: new URL('@/assets/videos/pv/2.mp4', import.meta.url).href,
		progress: 0,
		completed: false
	},
	{
		id: 3,
		title: '第三节：实战演练',
		src: new URL('@/assets/videos/pv/3.mp4', import.meta.url).href,
		progress: 0,
		completed: false
	}
]);

const videoRef = ref<HTMLVideoElement | null>(null);
const currentIndex = ref(0);
const currentVideo: any = computed(() => videos.value[currentIndex.value]);

const watchedMaxTime = ref(0);
let saveTimer: any = null;

// todo: 暂停必保存，其余时间5秒保存一次
// 2️⃣ 保存进度
const saveProgress = () => {
	const el = videoRef.value;
	if (!el) return;
	currentVideo.value.progress = el.currentTime;
	localStorage.setItem('videoProgress', JSON.stringify(videos.value));
};

// 监听播放进度
const onTimeUpdate = () => {
	const currentTime = videoRef.value!.currentTime;
	if (currentTime > watchedMaxTime.value) {
		watchedMaxTime.value = currentTime;
	}

	if (!saveTimer) {
		saveTimer = setTimeout(() => {
			saveProgress();
			saveTimer = null;
		}, 5000);
	}
};

// 防止快进
const onSeeking = () => {
	console.log('seeking');

	const video = videoRef.value!;
	const current = videoRef.value!.currentTime;

	// 如果用户拖动或点击进度条跳到未播放区域
	if (current > watchedMaxTime.value + 0.5) {
		// 立即强制回退
		video.currentTime = watchedMaxTime.value;
		showToast('请先观看完整视频，不可快进');
	}
};

// 3️⃣ 播放结束
const onVideoEnd = () => {
	currentVideo.value.completed = true;
	currentVideo.value.progress = currentVideo.value.duration || 0;
	localStorage.setItem('videoProgress', JSON.stringify(videos.value));
};

// 4️⃣ 断点续播
const restoreProgress = () => {
	const el = videoRef.value;
	if (el && currentVideo.value.progress > 0) {
		el.currentTime = currentVideo.value.progress;
	}
};

// 5️⃣ 限制点击未解锁的视频
const isLocked = (index: number) => {
	if (index === 0) return false;
	return !videos.value[index - 1].completed;
};

const selectVideo = (index: number) => {
	if (isLocked(index)) {
		alert('请先看完前一个视频！');
		return;
	}
	currentIndex.value = index;
};

// 1️⃣ 初始化，从 localStorage 读取进度
onMounted(() => {
	const saved = localStorage.getItem('videoProgress');
	if (saved) {
		videos.value = JSON.parse(saved);
	}
});

// 离开页面保存一次
onBeforeUnmount(() => {
	saveProgress();
	window.removeEventListener('beforeunload', saveProgress);
});
window.addEventListener('beforeunload', saveProgress);
</script>

<style scoped>
.locked {
	opacity: 0.5;
	pointer-events: none;
}
video {
	width: 100%;
	margin-top: 10px;
	border-radius: 8px;
}
</style>
