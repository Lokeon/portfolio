interface Qualification {
	subject: string;
	degree: string;
	university: string;
	detail: string;
	current?: boolean;
}

export const education: readonly Qualification[] = [
	{
		subject: "Cybersecurity & Privacy",
		degree: "Master's Degree",
		university: "Universitat Oberta de Catalunya",
		detail: "In progress",
		current: true,
	},
	{
		subject: "Computer Engineering",
		degree: "Bachelor's Degree",
		university: "Universidad de Cádiz",
		detail: "Specialization in Information Technology",
	},
];
