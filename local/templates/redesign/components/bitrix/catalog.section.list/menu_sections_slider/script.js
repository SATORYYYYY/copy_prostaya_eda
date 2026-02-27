$(function() {
	var mainSlider = new Swiper('.b-mainCatalogMenu .swiper-container', {
		slidesPerView: 5,
		spaceBetween: 30,
		navigation: {
			nextEl: '.b-mainCatalogMenu .swiper-button-next',
			prevEl: '.b-mainCatalogMenu .swiper-button-prev',
		},
		breakpoints: {
			400: {
				slidesPerView: 1,
				spaceBetween: 10
			},
			500: {
				slidesPerView: 2,
				spaceBetween: 10
			},
			767: {
				slidesPerView: 3,
				spaceBetween: 10
			},
			1400: {
				slidesPerView: 4,
				spaceBetween: 30
			},
			1919: {
				slidesPerView: 5,
				spaceBetween: 30
			}
		}
	});
});
