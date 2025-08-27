<template>
  <div>
		<div class="work-pc banner-layout">
			<Swiper
					ref="swiperRef"
					:slides-per-view="1"
					loop
					@slideChange="onSlideChange"
					@swiper="onSwiper"
			>
				<SwiperSlide><WorkPage1 /></SwiperSlide>
				<SwiperSlide><WorkPage2 /></SwiperSlide>
				<SwiperSlide><WorkPage3 /></SwiperSlide>
				<SwiperSlide><WorkPage4 /></SwiperSlide>
				<SwiperSlide><WorkPage5 /></SwiperSlide>
			</Swiper>

			<div
					class="my-arrow left-arrow"
					:style="{ color: currentColor }"
					@click="goPrev"
			>
				<svg width="64" height="82" viewBox="0 0 64 82" fill="none" :stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
					<path d="M53.8095 1.219L23.3717 36.2094C23.357 36.2262 23.3485 36.2475 23.3473 36.2698L22.8409 45.9318C22.8359 46.0268 22.9538 46.0744 23.0162 46.0027L53.454 11.0123C53.4687 10.9954 53.4773 10.9742 53.4784 10.9519L53.9848 1.28986C53.9898 1.1949 53.8719 1.14725 53.8095 1.219Z"
								fill="white"/>
					<path d="M43.5943 71.4378L4.48192 36.3739C4.41936 36.3178 4.3197 36.3592 4.31531 36.4432L3.80539 46.1729C3.80381 46.2031 3.81598 46.2324 3.8385 46.2526L42.9509 81.3165C43.0134 81.3726 43.1131 81.3312 43.1175 81.2473L43.6274 71.5175C43.629 71.4873 43.6168 71.458 43.5943 71.4378Z"
								fill="white"/>
					<path d="M62.547 71.4727H43.7245C43.6713 71.4727 43.6274 71.5143 43.6246 71.5674L43.1118 81.3537C43.1088 81.4109 43.1543 81.459 43.2116 81.459H62.0341C62.0873 81.459 62.1312 81.4173 62.134 81.3642L62.6468 71.5779C62.6498 71.5207 62.6043 71.4727 62.547 71.4727Z"
								fill="white"/>
					<path d="M35.0191 1H53.7611C53.8498 1 53.9076 1.10618 53.8531 1.16891L23.4097 36.1657C23.3761 36.2044 23.3837 36.2664 23.4268 36.305L62.4643 71.3019C62.5343 71.3646 62.5025 71.4708 62.4138 71.4708H53.1414H43.6719C43.6451 71.4708 43.6181 71.4601 43.597 71.4412L4.40406 36.305C4.36097 36.2664 4.35335 36.2044 4.38696 36.1657L34.9515 1.02959C34.968 1.01066 34.9923 1 35.0191 1Z"
								fill="white"/>
				</svg>
			</div>
			<div
					class="my-arrow right-arrow"
					:style="{ color: currentColor }"
					@click="goNext"
			>
				<svg width="64" height="82" viewBox="0 0 64 82" fill="none" :stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
					<path d="M10.1905 1.219L40.6283 36.2094C40.643 36.2262 40.6515 36.2475 40.6527 36.2698L41.1591 45.9318C41.1641 46.0268 41.0462 46.0744 40.9838 46.0027L10.546 11.0123C10.5313 10.9954 10.5227 10.9742 10.5216 10.9519L10.0152 1.28986C10.0102 1.1949 10.1281 1.14725 10.1905 1.219Z"
								fill="white"/>
					<path d="M20.4057 71.4378L59.5181 36.3739C59.5806 36.3178 59.6803 36.3592 59.6847 36.4432L60.1946 46.1729C60.1962 46.2031 60.184 46.2324 60.1615 46.2526L21.0491 81.3165C20.9866 81.3726 20.8869 81.3312 20.8825 81.2473L20.3726 71.5175C20.371 71.4873 20.3832 71.458 20.4057 71.4378Z"
								fill="white"/>
					<path d="M1.45303 71.4727H20.2755C20.3287 71.4727 20.3726 71.5143 20.3754 71.5674L20.8882 81.3537C20.8912 81.4109 20.8457 81.459 20.7884 81.459H1.96591C1.91272 81.459 1.86883 81.4173 1.86605 81.3642L1.35317 71.5779C1.35017 71.5207 1.39575 71.4727 1.45303 71.4727Z"
								fill="white"/>
					<path d="M28.9809 1H10.2389C10.1502 1 10.0924 1.10618 10.1469 1.16891L40.5903 36.1657C40.6239 36.2044 40.6163 36.2664 40.5732 36.305L1.53569 71.3019C1.46572 71.3646 1.49746 71.4708 1.58619 71.4708H10.8586H20.3281C20.3549 71.4708 20.3819 71.4601 20.403 71.4412L59.5959 36.305C59.639 36.2664 59.6467 36.2044 59.613 36.1657L29.0485 1.02959C29.032 1.01066 29.0077 1 28.9809 1Z"
								fill="white"/>
				</svg>
			</div>
		</div>

    <div class="work-phone">
      <WorkPage1 />
      <WorkPage2 />
      <WorkPage3 />
      <WorkPage4 />
      <WorkPage5 />
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import WorkPage1 from "./WorkPage1.vue";
import WorkPage2 from "./WorkPage2.vue";
import WorkPage3 from "./WorkPage3.vue";
import WorkPage4 from "./WorkPage4.vue";
import WorkPage5 from "./WorkPage5.vue";

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default {
  components: {
		Swiper,
		SwiperSlide,
    WorkPage1,
    WorkPage2,
    WorkPage3,
    WorkPage4,
    WorkPage5,
  },
	setup() {
		const currentColor = ref("#4AA6FF");
		const colors = ["#4AA6FF", "#FF8972", "#9671FF", "#4AA6FF", "#FF8972"];

		const swiperRef = ref(null);
		const swiperInstance = ref(null);
		const onSwiper = (swiper) => {
			swiperInstance.value = swiper;
		};
		const onSlideChange = () => {
			if (!swiperInstance.value) return;
			const index = swiperInstance.value.realIndex;
			currentColor.value = colors[index % colors.length];
		};

		const goPrev = () => swiperInstance.value?.slidePrev();
		const goNext = () => swiperInstance.value?.slideNext();

		return {
			swiperRef,
			currentColor,
			goPrev,
			goNext,
			onSlideChange,
			onSwiper,
		};
	},
}
</script>

<style>
.banner-layout {
	position: relative;
}

.my-arrow {
	position: absolute;
	top: 50%;
	transform: translateY(-50%);
	cursor: pointer;
	transition: opacity 0.3s;
	font-size: 24px;
	z-index: 1;
	opacity: 0;
	pointer-events: none;
}
.left-arrow {
	left: 20px;
}
.right-arrow {
	right: 20px;
}
.banner-layout:hover .my-arrow {
	opacity: 1;
	pointer-events: auto;
}

.work-phone {
  display: none;
}

@media screen and (max-width: 500px) {
  .work-pc {
    display: none;
  }
  .work-phone {
    display: flex;
    flex-direction: column;
  }
}
</style>
