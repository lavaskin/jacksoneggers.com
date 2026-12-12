import { SkillEnum } from '../models/enums/skills.enum';
import Experience from '../models/experience.model';

const experiences: Experience[] = [
	{
		id: 'office-ally',
		legacyId: 4,
		kind: 'job',
		shortName: 'Office Ally',
		link: 'https://www.officeally.com/',
		place: 'Office Ally',
		position: 'Application Developer',
		summary: 'Application Developer on the real-time healthcare clearinghouse team, working on Service Center: the claims and eligibility platform used by over 80,000 healthcare organizations.',
		highlights: [
			'Build new product features and maintain mission-critical client applications and internal tooling.',
			'Work across Angular frontends, .NET services and SQL for real-time eligibility checks and claims submission.',
			'Ship to containerized Kubernetes environments built for clearinghouse scale.',
		],
		start: '2025-09',
		end: null,
		skills: [ SkillEnum.Dotnet, SkillEnum.CSharp, SkillEnum.SQL, SkillEnum.Angular, SkillEnum.TypeScript, SkillEnum.Kubernetes ],
	},
	{
		id: 'buildable',
		legacyId: 1,
		kind: 'job',
		shortName: 'Buildable',
		link: 'https://buildableworks.com/',
		place: 'Buildable',
		position: 'Software Engineer',
		summary: 'Full-stack software engineer across TV streaming apps, mobile apps and enterprise web platforms.',
		highlights: [
			"Primary developer for CatholicTV's streaming apps and website, used by millions of viewers a month. Built the Apple TV and Samsung TV apps from scratch.",
			"Primary frontend developer on the Vue.js rewrite of Dialsmith's Slidermetrix audience-research platform.",
			"Contributed to Stanford's Flutter health-tracking app and the 72Disciples community app.",
		],
		start: '2022-03',
		end: '2025-09',
		skills: [ SkillEnum.Angular, SkillEnum.Dotnet, SkillEnum.SQL, SkillEnum.AWS, SkillEnum.Java, SkillEnum.Android, SkillEnum.Flutter, SkillEnum.VueJS, SkillEnum.SwiftUI, SkillEnum.Python, SkillEnum.PHP ],
	},
	{
		id: 'etherform',
		legacyId: 3,
		kind: 'job',
		shortName: 'EtherForm',
		link: 'https://etherform.com',
		place: 'EtherForm Inc.',
		position: 'Software Engineering Contractor',
		summary: 'Software engineer for a defense-contracting startup, on internal tooling and AFSIM integration research.',
		highlights: [
			"Wrote the company's C++ Sensor Resource Manager.",
			'Continued development of the Nuxt 3 / Vue frontend for a real-time platform-monitoring suite.',
		],
		start: '2022-11',
		end: '2023-09',
		skills: [ SkillEnum.Cpp, SkillEnum.VueJS, SkillEnum.Linux ],
	},
	{
		id: 'independent',
		legacyId: 2,
		kind: 'independent',
		shortName: 'Independent',
		place: 'Independent Projects',
		position: 'Full-Stack Developer',
		summary: 'Self-hosted platforms, web apps and open-source tools I design, build and run myself, from in-game FFXIV plugins to .NET APIs and FFmpeg tooling.',
		highlights: [],
		start: '2022-05',
		end: null,
		skills: [
			SkillEnum.Angular,
			SkillEnum.TypeScript,
			SkillEnum.Dotnet,
			SkillEnum.CSharp,
			SkillEnum.SQL,
			SkillEnum.TailwindCSS,
			SkillEnum.Firebase,
			SkillEnum.Cloudflare,
			SkillEnum.Playwright,
			SkillEnum.Python,
			SkillEnum.Linux,
		],
	},
	{
		id: 'oregon-state',
		legacyId: 0,
		kind: 'education',
		shortName: 'Oregon State',
		link: 'https://oregonstate.edu/',
		place: 'Oregon State University',
		position: 'B.S. Applied Computer Science',
		summary: 'Bachelor of Science in Applied Computer Science, on the Artificial Intelligence track.',
		highlights: [
			'Graduated with a 3.57 GPA.',
			'Coursework in machine learning, natural language processing and computer vision.',
			'Team-based mobile and systems engineering projects.',
		],
		start: '2017-09',
		end: '2021-12',
		skills: [ SkillEnum.Java, SkillEnum.Cpp, SkillEnum.Python, SkillEnum.SQL, SkillEnum.Android ],
	},
];

/** Ongoing first, then by most recent end, then by most recent start */
export default [...experiences].sort(
	(a, b) =>
		(b.end ?? '9999-99').localeCompare(a.end ?? '9999-99') ||
		b.start.localeCompare(a.start)
);
