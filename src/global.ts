import { mount } from './index';

/** For pages without a bundler: <script src="devdot.global.js"></script>, then devdot.mount({...}). */
(globalThis as unknown as { devdot: { mount: typeof mount } }).devdot = { mount };
