interface ContactLink {
	name: string;
	description: string;
	href: `https://${string}`;
}

export const subtitle = "My presence across the web.";

export const contacts: readonly ContactLink[] = [
	{
		name: "LinkedIn",
		description: "Professional insights and engineering conversations.",
		href: "https://www.linkedin.com/in/kevin-lopez-cala/",
	},
	{
		name: "GitHub",
		description: "Code, personal projects and experiments.",
		href: "https://github.com/Lokeon",
	},
];
