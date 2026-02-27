$(function() {

	new Swiper(".b-videoGallery__slider", {
		slidesPerView: 1,
		spaceBetween: 10,
		breakpoints: {
			3000: {
				slidesPerView: 3,
				spaceBetween: 60,
			},
			1440: {
				slidesPerView: 3,
				spaceBetween: 40,
			},
			1200: {
				slidesPerView: 2,
				spaceBetween: 60,
			},
			767: {
				slidesPerView: 2,
				spaceBetween: 30,
			},
			560: {
				slidesPerView: 1,
				spaceBetween: 60,
			},
		},
		navigation: {
			nextEl: ".b-videoGallery .swiper-button-next",
			prevEl: ".b-videoGallery .swiper-button-prev",
		},
	});

	lightGallery($('#lightgallery')[0], {
		speed: 500,
		thumbnail: true,
		youtubePlayerParams: {
			modestbranding: 1,
			showinfo: 0,
			controls: 0,
			mute: 0
		},
	});
});
