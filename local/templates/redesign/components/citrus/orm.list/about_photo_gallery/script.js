$(function() {

	new Swiper(".b-photoGallery__slider", {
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
			nextEl: ".b-photoGallery .swiper-button-next",
			prevEl: ".b-photoGallery .swiper-button-prev",
		},
	});

	lightGallery(document.getElementById('lightPhotoGallery'), {
		speed: 500,
		thumbnail: true,
	});
});
