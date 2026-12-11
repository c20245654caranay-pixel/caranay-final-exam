export interface Festival {
	name: string;
	season: string;
	description: string;
	image: string | null;
}

export const festivals: Festival[] = [
	{
		name: "MassKara Festival",
		season: "October",
		description:
			"A joyful celebration of smiling masks, colorful costumes, street dancing, and Bacolod's enduring optimism.",
		image: "/masskara-feature.png",
	},
	{
		name: "Panaad sa Negros",
		season: "April",
		description:
			"A province-wide festival showcasing the culture, products, cuisine, and communities of Negros Occidental.",
		image: "/panaad-festival.jpg",
	},
	{
		name: "Bacolaodiat Festival",
		season: "January–February",
		description:
			"Bacolod's Chinese New Year celebration featuring lanterns, dragon dances, cultural performances, and Filipino-Chinese heritage.",
		image: "/bacolaodiat-festival.png",
	},
	{
		name: "Tapsanay Festival",
		season: "January",
		description:
			"A vibrant cultural celebration featuring colorful costumes, community pride, and lively festival performances.",
		image: "/tapsanay-festival.png",
	},
];
