export enum SkillEnum {
	// Languages
	TypeScript = 'TypeScript',
	CSharp = 'C#',
	SQL = 'SQL',
	Python = 'Python',
	Java = 'Java',
	Cpp = 'C++',
	JavaScript = 'JavaScript',
	PHP = 'PHP',

	// Frameworks & Platforms
	Angular = 'Angular',
	VueJS = 'Vue.js',
	TailwindCSS = 'Tailwind CSS',
	Flutter = 'Flutter',
	Android = 'Android',
	SwiftUI = 'SwiftUI',

	// Backend, Cloud & Tooling
	Dotnet = '.NET',
	AWS = 'AWS',
	Kubernetes = 'Kubernetes',
	Firebase = 'Firebase',
	Cloudflare = 'Cloudflare',
	Playwright = 'Playwright',
	Linux = 'Linux',
}

export type SkillCategory = 'Languages' | 'Frameworks & UI' | 'Backend & Tooling';

export const SKILL_CATEGORY_MAP: Record<SkillEnum, SkillCategory> = {
	[SkillEnum.TypeScript]: 'Languages',
	[SkillEnum.CSharp]: 'Languages',
	[SkillEnum.SQL]: 'Languages',
	[SkillEnum.Python]: 'Languages',
	[SkillEnum.Java]: 'Languages',
	[SkillEnum.Cpp]: 'Languages',
	[SkillEnum.JavaScript]: 'Languages',
	[SkillEnum.PHP]: 'Languages',

	[SkillEnum.Angular]: 'Frameworks & UI',
	[SkillEnum.VueJS]: 'Frameworks & UI',
	[SkillEnum.TailwindCSS]: 'Frameworks & UI',
	[SkillEnum.Flutter]: 'Frameworks & UI',
	[SkillEnum.Android]: 'Frameworks & UI',
	[SkillEnum.SwiftUI]: 'Frameworks & UI',

	[SkillEnum.Dotnet]: 'Backend & Tooling',
	[SkillEnum.AWS]: 'Backend & Tooling',
	[SkillEnum.Kubernetes]: 'Backend & Tooling',
	[SkillEnum.Firebase]: 'Backend & Tooling',
	[SkillEnum.Cloudflare]: 'Backend & Tooling',
	[SkillEnum.Playwright]: 'Backend & Tooling',
	[SkillEnum.Linux]: 'Backend & Tooling',
};
