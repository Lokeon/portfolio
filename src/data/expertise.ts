interface Pillar {
	title: string;
	description: string;
	label: "Technologies" | "Focus";
	items: readonly string[];
}

export const subtitle = "Building secure, scalable and reliable cloud platforms.";

export const pillars: readonly Pillar[] = [
	{
		title: "Cloud Architecture.",
		description:
			"Designing secure and scalable cloud infrastructure, with a focus on reliability, governance and maintainability.",
		label: "Technologies",
		items: ["Azure", "Terraform", "Kubernetes"],
	},
	{
		title: "DevOps & Automation.",
		description:
			"Reducing operational complexity through Infrastructure as Code, automated workflows and reliable software delivery.",
		label: "Technologies",
		items: ["Jenkins", "GitLab CI/CD", "Docker"],
	},
	{
		title: "DevSecOps.",
		description:
			"Embedding security throughout the software delivery lifecycle, making it a shared engineering responsibility.",
		label: "Technologies",
		items: ["OWASP", "Trivy", "Gitleaks", "SonarQube", "Dependency-Check"],
	},
	{
		title: "Technical Leadership.",
		description:
			"Guiding architectural decisions, defining engineering standards and fostering a culture of continuous improvement.",
		label: "Focus",
		items: ["Architecture", "Mentorship", "Engineering culture"],
	},
];
