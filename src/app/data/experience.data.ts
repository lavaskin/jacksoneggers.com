import { ExperienceIdEnum } from '../models/enums/experience.enum';
import { SkillEnum } from '../models/enums/skills.enum';
import Experience from '../models/experience.model';
import projectsData from './projects.data';

const experiencesData: Experience[] = [
	{
		id: ExperienceIdEnum.OSU,
		shortName: 'Oregon State',
		link: 'https://oregonstate.edu/',
		place: 'Oregon State University',
		position: 'B.S. Applied Computer Science',
		description: "Bachelor of Science in Applied Computer Science (3.57 GPA). Focused on the Artificial Intelligence track with coursework in machine learning, natural language processing, and computer vision, alongside team-based mobile and systems engineering.",
		start: 'September 2017',
		end: 'December 2021',
		skills: [ SkillEnum.Java, SkillEnum.Cpp, SkillEnum.Python, SkillEnum.SQL, SkillEnum.AI, SkillEnum.ML, SkillEnum.Git, SkillEnum.Algorithms ],
		relevantProjects: [],
	},
	{
		id: ExperienceIdEnum.Freelance,
		shortName: 'Solo & Freelance',
		place: 'Solo Contracting & Independent Projects',
		position: 'Full-Stack Developer & Consultant',
		description: "Independent contracting and full-stack personal platforms spanning Angular, ASP.NET Core, SQL Server, Firebase, Python, and C# tooling. Includes contract engineering (such as EtherForm Inc.) alongside self-hosted ecosystems like Mentor Roulette Tracker, the GUAPISH platform, interactive web apps, and open-source FFmpeg/Dalamud tools.",
		start: 'May 2022',
		end: 'Present',
		skills: [
			SkillEnum.Angular,
			SkillEnum.TypeScript,
			SkillEnum.Dotnet,
			SkillEnum.CSharp,
			SkillEnum.SQL,
			SkillEnum.TailwindCSS,
			SkillEnum.PrimeNG,
			SkillEnum.Firebase,
			SkillEnum.Cloudflare,
			SkillEnum.Python,
			SkillEnum.FFmpeg,
			SkillEnum.Dalamud,
		],
		relevantProjects: [],
	},
	{
		id: ExperienceIdEnum.EtherForm,
		shortName: 'EtherForm Inc.',
		link: 'https://etherform.com',
		place: 'EtherForm Inc.',
		position: 'Software Engineering Contractor',
		description: "General software engineer for a defense contracting startup focusing on internal tooling and AFSIM integration research. Authored the company's C++ Sensor Resource Manager and continued development on the Nuxt 3 / Vue GUI frontend of a real-time platform monitoring suite.",
		start: 'November 2022',
		end: 'September 2023',
		skills: [ SkillEnum.Cpp, SkillEnum.Nuxt3, SkillEnum.VueJS, SkillEnum.Vuetify, SkillEnum.Drogon, SkillEnum.AFSIM, SkillEnum.Linux ],
		relevantProjects: [],
	},
	{
		id: ExperienceIdEnum.Buildable,
		shortName: 'Buildable',
		link: 'https://buildableworks.com/',
		place: 'Buildable',
		position: 'Software Engineer',
		description: "Full-stack software engineer across TV streaming apps, mobile apps, and complex enterprise web platforms. Served as primary developer for CatholicTV's multi-platform TV apps and website, primary frontend developer on Dialsmith's Slidermetrix rewrite, and contributor on Stanford's health tracking app and the 72Disciples community app.",
		start: 'March 2022',
		end: 'September 2025',
		skills: [ SkillEnum.Angular, SkillEnum.Dotnet, SkillEnum.SQL, SkillEnum.AWS, SkillEnum.Java, SkillEnum.Android, SkillEnum.Flutter, SkillEnum.VueJS, SkillEnum.Vuetify, SkillEnum.UIKit, SkillEnum.SwiftUI, SkillEnum.Tizen, SkillEnum.Python, SkillEnum.PHP ],
		relevantProjects: [],
	},
	{
		id: ExperienceIdEnum.OfficeAlly,
		shortName: 'Office Ally',
		link: 'https://www.officeally.com/',
		place: 'Office Ally',
		position: 'Application Developer',
		description: "Application Developer on the real-time healthcare clearinghouse team. Responsible for building new product features and maintaining mission-critical client applications and internal tooling across .NET, Angular, SQL, and Kubernetes.",
		start: 'September 2025',
		end: 'Present',
		skills: [ SkillEnum.Dotnet, SkillEnum.CSharp, SkillEnum.SQL, SkillEnum.Angular, SkillEnum.TypeScript, SkillEnum.Kubernetes ],
		relevantProjects: [],
	}
];

// Populate relevantProjects in reverse chronological order (matching projectsData)
experiencesData.forEach(e => {
	projectsData.forEach(p => {
		if (p.relevantExperience === e.id) e.relevantProjects.push(p.id);
	});
});

export default [...experiencesData].reverse();
