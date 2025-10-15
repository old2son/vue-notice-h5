<template>
	<div class="video-list">
		<ul>
			<li
				v-for="(video, index) in videos"
				:key="video.id"
				class="video-item"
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
				@timeupdate="saveProgress"
				@ended="onVideoEnd"
				@loadedmetadata="restoreProgress"
			></video>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';

interface VideoItem {
	id: number;
	title: string;
	src: string;
	progress: number;
	completed: boolean;
	duration?: number;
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
const currentVideo = computed(() => videos.value[currentIndex.value]);

// 2️⃣ 保存进度
const saveProgress = () => {
	const el = videoRef.value;
	if (!el) return;
	currentVideo.value.progress = el.currentTime;
	localStorage.setItem('videoProgress', JSON.stringify(videos.value));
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
	console.log(index);
	if (isLocked(index)) {
		showToast('请先看完前一个视频！');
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
onBeforeUnmount(saveProgress);
window.addEventListener('beforeunload', saveProgress);
</script>

<style scoped>
video {
	width: 100%;
	margin-top: 10px;
	border-radius: 8px;
}
.video-item {
	cursor: pointer;

	&.locked {
		opacity: 0.5;
		cursor: not-allowed;
	}
}
</style>
