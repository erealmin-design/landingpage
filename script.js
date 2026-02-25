// Slider functionality with dot navigation
document.addEventListener('DOMContentLoaded', function() {
	const slides = document.querySelectorAll('.slide');
	const nextBtn = document.querySelector('.slider-controls .next');
	const prevBtn = document.querySelector('.slider-controls .prev');
	const dots = document.querySelectorAll('.slider-dots .dot');
	let current = 0;
	let slideInterval;

	function showSlide(idx) {
		slides.forEach((slide, i) => {
			slide.classList.toggle('active', i === idx);
		});
		dots.forEach((dot, i) => {
			dot.classList.toggle('active', i === idx);
		});
		current = idx;
	}

	function nextSlide() {
		showSlide((current + 1) % slides.length);
	}

	function prevSlide() {
		showSlide((current - 1 + slides.length) % slides.length);
	}

	function startAutoSlide() {
		slideInterval = setInterval(nextSlide, 5000);
	}

	function stopAutoSlide() {
		clearInterval(slideInterval);
	}

	if (nextBtn && prevBtn) {
		nextBtn.addEventListener('click', () => {
			stopAutoSlide();
			nextSlide();
			startAutoSlide();
		});
		prevBtn.addEventListener('click', () => {
			stopAutoSlide();
			prevSlide();
			startAutoSlide();
		});
	}

	if (dots.length) {
		dots.forEach((dot, idx) => {
			dot.addEventListener('click', () => {
				stopAutoSlide();
				showSlide(idx);
				startAutoSlide();
			});
		});
	}

	showSlide(0);
	startAutoSlide();
});

// Animation: reveal sections on scroll
document.addEventListener('DOMContentLoaded', function() {
	const sections = document.querySelectorAll('.about, .services, .contact');
	function revealSections() {
		const triggerBottom = window.innerHeight * 0.85;
		sections.forEach(section => {
			const sectionTop = section.getBoundingClientRect().top;
			if (sectionTop < triggerBottom) {
				section.classList.add('visible');
			}
		});
	}
	window.addEventListener('scroll', revealSections);
	revealSections();

	// Button ripple effect
	const buttons = document.querySelectorAll('.button');
	buttons.forEach(btn => {
		btn.addEventListener('click', function(e) {
			const circle = document.createElement('span');
			circle.className = 'ripple';
			circle.style.left = e.offsetX + 'px';
			circle.style.top = e.offsetY + 'px';
			this.appendChild(circle);
			setTimeout(() => circle.remove(), 600);
		});
	});
});