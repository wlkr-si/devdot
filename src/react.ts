import { useEffect, useRef } from 'react';
import { mount, type Config, type Devdot } from './index';

export * from './index';

/** Shows devdot while this component is on the page. Pass null to hide it (for example, when the viewer is not an admin). */
export function useDevdot(config: Config | null) {
  const handle = useRef<Devdot | null>(null);
  const latest = useRef(config);
  latest.current = config;
  const on = config !== null;
  useEffect(() => {
    if (!on || !latest.current) return;
    handle.current = mount(latest.current);
    return () => { handle.current?.destroy(); handle.current = null; };
  }, [on]);
  useEffect(() => { if (config) handle.current?.update(config); });
}
