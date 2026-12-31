interface ContactLink {
	name: string;
	description: string;
	href: `https://${string}` | `mailto:${string}`;
}

export const subtitle = "Where to find me and get in touch.";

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
	{
		name: "Email",
		description: "kevin@lokeon.me",
		href: "mailto:kevin@lokeon.me",
	},
];
