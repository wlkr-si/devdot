import {
  mount2
} from "./shared.js";

// src/react.ts
import { useEffect, useRef } from "react";
function useDevdot(config) {
  const handle = useRef(null);
  const latest = useRef(config);
  latest.current = config;
  const on = config !== null;
  useEffect(() => {
    if (!on || !latest.current)
      return;
    handle.current = mount2(latest.current);
    return () => {
      handle.current?.destroy();
      handle.current = null;
    };
  }, [on]);
  useEffect(() => {
    if (config)
      handle.current?.update(config);
  });
}
export {
  mount2 as mount,
  useDevdot
};
