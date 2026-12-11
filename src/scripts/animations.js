import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const setInitialState = (elements) => {
	gsap.set(elements, { autoAlpha: 0, y: 28 });
};

const animateHomeIntro = () => {
	const introElements = document.querySelectorAll(
		".hero .kicker, .hero h1, .hero .lead, .hero .button",
	);

	if (!introElements.length) return;

	setInitialState(introElements);
	gsap.to(introElements, {
		autoAlpha: 1,
		y: 0,
		duration: 0.8,
		stagger: 0.12,
		ease: "power3.out",
		clearProps: "transform",
	});
};

const animatePageHeader = () => {
	const headerElements = document.querySelectorAll(".page-hero .kicker, .page-hero h1, .page-hero > p:last-child");

	if (!headerElements.length) return;

	setInitialState(headerElements);
	gsap.to(headerElements, {
		autoAlpha: 1,
		y: 0,
		duration: 0.75,
		stagger: 0.1,
		ease: "power3.out",
		clearProps: "transform",
	});
};

const animateRevealSections = () => {
	const revealElements = document.querySelectorAll(".reveal");

	revealElements.forEach((element) => {
		gsap.fromTo(
			element,
			{ autoAlpha: 0, y: 36 },
			{
				autoAlpha: 1,
				y: 0,
				duration: 0.75,
				ease: "power3.out",
				scrollTrigger: {
					trigger: element,
					start: "top 88%",
					once: true,
				},
			},
		);
	});
};

const createScrollProgress = () => {
	const progress = document.querySelector(".scroll-progress");
	if (!progress) return;

	gsap.to(progress, {
		scaleX: 1,
		ease: "none",
		scrollTrigger: {
			trigger: document.documentElement,
			start: "top top",
			end: "bottom bottom",
			scrub: true,
		},
	});
};

const runAnimations = () => {
	ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
	gsap.set(".reveal", { clearProps: "all" });

	if (reduceMotion.matches) {
		gsap.set(".hero .kicker, .hero h1, .hero .lead, .hero .button, .page-hero *, .reveal", {
			autoAlpha: 1,
			y: 0,
		});
		return;
	}

	animateHomeIntro();
	animatePageHeader();
	animateRevealSections();
	createScrollProgress();
};

runAnimations();
reduceMotion.addEventListener("change", runAnimations);
