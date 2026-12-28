export const subtitle = "Personal projects, experiments and practical engineering.";

type HttpsUrl = `https://${string}`;

export interface Project {
	name: string;
	period: string;
	status: string;
	description: string;
	focus: readonly string[];
	sourceUrl: HttpsUrl;
	liveUrl?: HttpsUrl;
	image?: { src: string; alt: string; width: number; height: number };
}

export const projects: readonly Project[] = [
	{
		name: "lokeon.me",
		period: "2026 — Present",
		status: "In development",
		description:
			"A static-first personal website built around performance, accessibility and security-conscious engineering.",
		focus: ["Astro", "TypeScript", "CSS"],
		sourceUrl: "https://github.com/Lokeon/portfolio",
	},
	{
		name: "Tailscale UI",
		period: "2021",
		status: "Collaborative project",
		description:
			"A collaboratively developed graphical user interface for Tailscale on Ubuntu.",
		focus: ["Linux", "Networking", "Open source"],
		sourceUrl: "https://github.com/muchobien/tailscale-ui",
	},
];

export const moreProjects: { label: string; href: HttpsUrl } = {
	label: "More projects on GitHub.",
	href: "https://github.com/Lokeon",
};
