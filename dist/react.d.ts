import { type Config } from './index';
export * from './index';
/** Shows devdot while this component is on the page. Pass null to hide it (for example, when the viewer is not an admin). */
export declare function useDevdot(config: Config | null): void;
