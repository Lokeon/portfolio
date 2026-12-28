export const introduction = {
	role: "DevOps & Cloud Technical Lead",
	description: "I design secure cloud infrastructure and automate systems.",
} as const;

export type TransitionId = "expertise" | "journey" | "projects" | "contacts";

export interface Destination {
	transition: TransitionId;
	label: string;
	href: `/${string}/`;
}

interface HomeDestination extends Destination {
	position: "upper-left" | "upper-right" | "lower-right" | "lower-left";
}

export const expertise = {
	label: "What I do",
	href: "/what-i-do/",
	transition: "expertise",
} as const;

export const journey = {
	transition: "journey",
	label: "My journey",
	href: "/my-journey/",
} as const;

export const build = {
	label: "What I build",
	href: "/what-i-build/",
	transition: "projects",
} as const;

export const findMe = {
	label: "Find me",
	href: "/find-me/",
	transition: "contacts",
} as const;

export const destinations: readonly HomeDestination[] = [
	{ ...expertise, position: "upper-left" },
	{ ...journey, position: "upper-right" },
	{ ...build, position: "lower-right" },
	{ ...findMe, position: "lower-left" },
];
