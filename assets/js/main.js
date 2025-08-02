(function ($) {
	"use strict";

	/*=========================
	PRELOADER JS
	===========================*/
	$(window).on('load', function (event) {
		$('.preloader').delay(500).fadeOut(500);
	});

	/*=========================
	HERO SLIDER JS
	===========================*/
	function heroSlider() {
		var BasicSlider = $('.hero-slider');
		BasicSlider.on('init', function (e, slick) {
			var $firstAnimatingElements = $('.hero-slide:first-child').find('[data-animation]');
			doAnimations($firstAnimatingElements);
		});
		BasicSlider.on('beforeChange', function (e, slick, currentSlide, nextSlide) {
			var $animatingElements = $('.hero-slide[data-slick-index="' + nextSlide + '"]').find('[data-animation]');
			doAnimations($animatingElements);
		});
		BasicSlider.slick({
			autoplay: false,
			autoplaySpeed: 10000,
			dots: false,
			fade: true,
			arrows: true,
			prevArrow: '<button type="button" class="slick-prev"><i class="far fa-arrow-left"></i></button>',
			nextArrow: '<button type="button" class="slick-next"><i class="far fa-arrow-right"></i></button>',

		});
		function doAnimations(elements) {
			var animationEndEvents = 'webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend';
			elements.each(function () {
				var $this = $(this);
				var $animationDelay = $this.data('delay');
				var $animationType = 'animated ' + $this.data('animation');
				$this.css({
					'animation-delay': $animationDelay,
					'-webkit-animation-delay': $animationDelay
				});
				$this.addClass($animationType).one(animationEndEvents, function () {
					$this.removeClass($animationType);
				});
			});
		}
	}
	heroSlider();


	/*=========================
	product-slider
	===========================*/
	$('.product-slider').slick({
		slidesToShow: 2,
		slidesToScroll: 1,
		dots: false,
		arrows: true,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-arrow-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-arrow-right"></i></button>',
		responsive: [{
				breakpoint: 1200,
				settings: {
					slidesToShow: 2,
				}
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 2,
				}
			},
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 1,
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 1,
				}
			}
		]
	});

	/*=========================
	promo-slider
	===========================*/
	$('.promo-slider').slick({
		slidesToShow: 2,
		slidesToScroll: 1,
		dots: false,
		arrows: true,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-arrow-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-arrow-right"></i></button>',
		responsive: [{
				breakpoint: 1200,
				settings: {
					slidesToShow: 2,
				}
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 2,
				}
			},
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 1,
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 1,
				}
			}
		]
	});

	/*=========================
	detail-slider
	===========================*/
	$('.detail-slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		dots: false,
		arrows: true,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-arrow-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-arrow-right"></i></button>',
	});

	/*=========================
	testimony-slider
	===========================*/
	$('.testimony-slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		dots: false,
		arrows: true,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-arrow-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-arrow-right"></i></button>',
	});

	
	const gallerySlider = () =>{
		if (window.matchMedia("(max-width: 700px)").matches) {
			$('.gallery-content').slick({
				slidesToShow: 1,
				slidesToScroll: 1,
				dots: false,
				arrows: true,
				prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-arrow-left"></i></button>',
				nextArrow: '<button type="button" class="slick-next"><i class="fal fa-arrow-right"></i></button>',
			});
		}
	}
	gallerySlider()

	/*=========================
	magnificPopup image JS
	===========================*/
	$('.video-btn').magnificPopup({
		type: 'iframe'
	});
	$('.pop-img-btn').magnificPopup({
		type: 'image'
	});
	$('.footer-gallery-item').magnificPopup({
		type: 'image',
		gallery: {
			enabled: true,
		}
	});
	$('.quick-view').magnificPopup({
		type: 'image',
		gallery: {
			enabled: true,
		}
	});
	
	//FAQ ACCORDION
	const faqWrap = document.querySelectorAll(".faq-box-wrap");
	faqWrap.forEach((wrap) => {
		let faqBox = wrap.querySelectorAll(".faq-box");
		faqBox.forEach((bx) => {
			let title = bx.querySelector(".faq-box-title");
			let body = bx.querySelector(".faq-box-body");
			if (bx.classList.contains("active")) {
				body.style.maxHeight = body.scrollHeight + "px";
			}
			title.addEventListener("click", () => {
				if (bx.classList.contains("active")) {
					bx.classList.remove("active");
					body.style.maxHeight = null;
				} else {
					for (let i = 0; i < faqBox.length; i++) {
						faqBox[i].classList.remove("active");
						faqBox[i].querySelector(".faq-box-body").style.maxHeight =
							null;
					}
					bx.classList.add("active");
					body.style.maxHeight = body.scrollHeight + "px";
				}
			});
		});
	});

	// applyLergestheight
	window.addEventListener('load', ()=>{
		applyLergestheight(document.querySelectorAll('.blog-item'))
		applyLergestheight(document.querySelectorAll('.footer-item'))
	})
	function applyLergestheight(items) {
		const itemheight = []
		items.forEach(item => {
			itemheight.push(item.getBoundingClientRect().height)
		});
		items.forEach(item => {
			item.style.height = Math.max.apply(null, itemheight) + 'px'
		});
	}


	// reponsive menu
	const resBar = document.querySelectorAll('.humberger-bar, .sidebar, .sidebar-overlay')
	resBar.forEach(btn => {
		btn.addEventListener('click', ()=>{
			for (let i = 0; i < resBar.length; i++) {
				resBar[i].classList.toggle('active')
			}
		})
	});

	// header height holder
	const headerHolder = document.querySelectorAll('.header-holder')
	headerHolder.forEach(holder => {
		let headerHeight = document.querySelector('.header-area').getBoundingClientRect().height;
		holder.style.height = headerHeight + 'px';
	});

	// sticky
	var wind = $(window);
	wind.on('scroll', function () {
		var sticky = $('.header-area');
		var scroll = wind.scrollTop();
		if (scroll < 150) {
			sticky.removeClass('sticky');
		} else {
			sticky.addClass('sticky');
		}
	});

	
   // niceSelect
   $("select").niceSelect();

	/*=========================
	SCROLL-UP JS
	===========================*/
	$.scrollUp({
		scrollName: 'scrollUp', // Element ID
		topDistance: '300', // Distance from top before showing element (px)
		topSpeed: 300, // Speed back to top (ms)
		animation: 'fade', // Fade, slide, none
		animationInSpeed: 200, // Animation in speed (ms)
		animationOutSpeed: 200, // Animation out speed (ms)
		scrollText: '<i class="fal fa-angle-up"></i>', // Text for element
		activeOverlay: false, // Set CSS color to display scrollUp active point, e.g '#00FFFF'
	});

	// skrollr activation
	var s = skrollr.init({
		forceHeight: false,
		smoothScrollingDuration: 500,
	});
	if (s.isMobile()) {
			s.destroy();
	}

		
	// One Page Nav
	var top_offset = $('.header-area').height() - 170;
	$('.mainmenu ul, .sidebar-menu ul').onePageNav({
		scrollOffset: top_offset,
	});

	
})(jQuery);