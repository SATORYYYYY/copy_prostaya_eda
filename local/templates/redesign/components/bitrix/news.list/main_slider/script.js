$(function() {
	var mainSlider = new Swiper('.b-mainSlider .swiper-container', {
		autoplay : {
				delay:  autoplayParams.delay,
			},
		centeredSlides: true,
		slidesPerView: 1.25,
		loop: true,
		pagination: {
			el: '.b-mainSlider .swiper-pagination',
			clickable: true,
		},
		navigation: {
			nextEl: '.b-mainSlider .swiper-button-next',
			prevEl: '.b-mainSlider .swiper-button-prev',
		},
		breakpoints: {
			480: {
				slidesPerView: 1,
			},
			481: {
				slidesPerView: 1.25,
			},
		},
		on: {
			init: function () {
				$(".b-mainSlider").removeClass("not_initialized");
			},
		}
	});
	if (!autoplayParams.active){
		mainSlider.autoplay.stop();
	}
});



