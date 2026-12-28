interface Role {
	title: string;
	period?: string;
	description: string;
	responsibilities?: readonly string[];
	technologies: readonly string[];
}

export interface Company {
	name: string;
	period: string;
	roles: readonly Role[];
	current?: boolean;
}

export const journeyContent = {
	subtitle: "From software development to technical leadership.",
	returnLabel: "Back to home",
	sectionLabel: "Professional experience",
	educationLabel: "Education.",
} as const;

const azureTools = [
	"Azure",
	"Terraform",
	"Kubernetes",
	"Docker",
	"Jenkins",
	"GitLab CI/CD",
] as const;

export const companies: readonly Company[] = [
	{
		name: "IZERTIS",
		period: "January 2026 — Present",
		current: true,
		roles: [
			{
				title: "DevOps & Cloud Technical Lead | DevSecOps",
				period: "May 2026 — Present",
				description:
					"Leading the technical evolution of the Azure cloud platform at Aigües de Barcelona, driving infrastructure modernization, automation, security and engineering excellence.",
				responsibilities: [
					"Cloud architecture and technical decision-making.",
					"Infrastructure as Code standards and governance.",
					"DevSecOps adoption aligned with OWASP guidelines.",
					"Automated security controls across CI/CD pipelines.",
					"Kubernetes security and workload isolation.",
					"Technical leadership and engineering mentorship.",
				],
				technologies: [
					...azureTools,
					"SonarQube",
					"Gitleaks",
					"Trivy",
					"OWASP Dependency-Check",
				],
			},
			{
				title: "Azure DevOps Engineer",
				period: "January 2026 — May 2026",
				description:
					"Continued the development and operation of the Azure cloud platform following the integration of Icalia Solutions into Izertis, before progressing into technical leadership.",
				technologies: azureTools,
			},
		],
	},
	{
		name: "Icalia Solutions by Izertis",
		period: "May 2024 — January 2026",
		roles: [
			{
				title: "Azure DevOps Engineer",
				period: "August 2024 — January 2026",
				description:
					"Designed, automated and operated Azure cloud infrastructure for Aigües de Barcelona, improving infrastructure consistency, deployment reliability and operational efficiency.",
				technologies: azureTools,
			},
			{
				title: "Backend & Cloud DevOps Engineer",
				period: "May 2024 — August 2024",
				description:
					"Contributed to Synectic's cloud modernization by migrating legacy Azure Functions to Java Spring Boot microservices running on Kubernetes and automating supporting infrastructure and deployment workflows.",
				technologies: ["Java", "Spring Boot", ...azureTools, "REST", "SOAP"],
			},
		],
	},
	{
		name: "Five Koalas",
		period: "June 2023 — July 2023",
		roles: [
			{
				title: "Node.js Backend Developer",
				description:
					"Supported application maintenance, CMS functionality and REST API integrations within a Node.js and React ecosystem.",
				technologies: ["Node.js", "React", "MongoDB", "REST APIs"],
			},
		],
	},
	{
		name: "Deloitte",
		period: "April 2022 — June 2023",
		roles: [
			{
				title: "Java Backend Developer | Microservices",
				description:
					"Developed and maintained enterprise microservices for El Corte Inglés' digital commerce platform, resolving production incidents and participating in on-call rotations.",
				technologies: [
					"Java",
					"Spring Boot",
					"Microservices",
					"REST",
					"SOAP",
					"MongoDB",
					"DB2",
					"OpenShift",
					"Kibana",
				],
			},
		],
	},
	{
		name: "SAICA s.l.",
		period: "July 2021 — April 2022",
		roles: [
			{
				title: "Full-Stack Developer Intern",
				description:
					"Developed features for an internal CMS and independently created a REST API integrating facial recognition capabilities for restricted content access.",
				technologies: [
					"PHP",
					"CodeIgniter",
					"Node.js",
					"HTML",
					"CSS",
					"JavaScript",
					"REST APIs",
				],
			},
		],
	},
];

export function employmentYears(period: string): string {
	const years = period.split(" — ").map((date) => date.split(" ").at(-1));
	return [...new Set(years)].join(" — ");
}
