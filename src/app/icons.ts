import { IconDefinition } from '@fortawesome/fontawesome-common-types';
import { faAmazon, faApple, faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import {
	faArrowLeft,
	faArrowRight,
	faArrowUpRightFromSquare,
	faBriefcase,
	faCaretDown,
	faChevronDown,
	faChevronLeft,
	faChevronRight,
	faCloudShowersHeavy,
	faCubes,
	faEnvelope,
	faFilePdf,
	faFilter,
	faGlobe,
	faMagnifyingGlass,
	faRobot,
	faRotateLeft,
	faStore,
	faTerminal,
	faTriangleExclamation,
	faTv,
	faWind,
	faXmark,
} from '@fortawesome/free-solid-svg-icons';

/**
 * Every icon the site uses, by name. Only these end up in the bundle,
 * instead of the whole Font Awesome font.
 */
export const ICONS = {
	'amazon': faAmazon,
	'apple': faApple,
	'arrow-left': faArrowLeft,
	'arrow-right': faArrowRight,
	'briefcase': faBriefcase,
	'caret-down': faCaretDown,
	'chevron-down': faChevronDown,
	'chevron-left': faChevronLeft,
	'chevron-right': faChevronRight,
	'close': faXmark,
	'cubes': faCubes,
	'email': faEnvelope,
	'external': faArrowUpRightFromSquare,
	'filter': faFilter,
	'github': faGithub,
	'globe': faGlobe,
	'linkedin': faLinkedin,
	'pdf': faFilePdf,
	'rain': faCloudShowersHeavy,
	'reset': faRotateLeft,
	'robot': faRobot,
	'scanlines': faTv,
	'search': faMagnifyingGlass,
	'store': faStore,
	'terminal': faTerminal,
	'warning': faTriangleExclamation,
	'wind': faWind,
} satisfies Record<string, IconDefinition>;

export type IconName = keyof typeof ICONS;
