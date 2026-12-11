export interface Landmark {
	name: string;
	description: string;
	image: string | null;
	category: string;
}

export const landmarks: Landmark[] = [
	{
		name: "Negros Museum",
		description:
			"Explore the art, history, and cultural stories that shaped Negros Occidental.",
		image: "/negros-museum.jpg",
		category: "Museum",
	},
	{
		name: "San Sebastian Cathedral",
		description:
			"A landmark of faith and heritage at the heart of Bacolod City.",
		image: "/san-sebastian-cathedral.jpg",
		category: "Heritage",
	},
	{
		name: "Capitol Park & Lagoon",
		description:
			"A spacious green retreat framed by iconic provincial architecture.",
		image: "/capitol-park-lagoon.jpg",
		category: "Public space",
	},
	{
		name: "Pope John Paul II Tower",
		description:
			"A modern landmark honoring the historic papal visit to Bacolod.",
		image: "/pope-john-paul-tower.jpg",
		category: "Monument",
	},
	{
		name: "Bacolod Public Plaza",
		description:
			"A central gathering place known for its bandstand, trees, and community events.",
		image: "/bacolod-public-plaza.png",
		category: "Public space",
	},
	{
		name: "Dizon-Ramos Museum",
		description:
			"A historic family home preserving local art, furniture, and stories from Bacolod.",
		image: "/dizon-ramos-museum.png",
		category: "Museum",
	},
];
