interface Qualification {
	subject: string;
	degree: string;
	university: string;
	detail: string;
}

export const education: readonly Qualification[] = [
	{
		subject: "Cybersecurity & Privacy",
		degree: "Master's Degree",
		university: "Universitat Oberta de Catalunya",
		detail: "In progress",
	},
	{
		subject: "Computer Engineering",
		degree: "Bachelor's Degree",
		university: "Universidad de Cádiz",
		detail: "Specialization in Information Technology",
	},
];
