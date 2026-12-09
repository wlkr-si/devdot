/**
 * devdot: a small floating circle that opens a menu of dev and preview tools.
 * It works on any web page. The page that mounts it decides who sees it; devdot never checks.
 */
export type Corner = 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';
export type Option = {
    id: string;
    label: string;
};
export type Item = 
/** Pick one of several (states, versions, users). Number keys and the arrow keys flip the first keyed switch. */
{
    type: 'switch';
    label?: string;
    options: Option[];
    value: string;
    onChange: (id: string) => void;
    keys?: boolean;
}
/** Go somewhere. */
 | {
    type: 'link';
    label: string;
    href: string;
    newTab?: boolean;
}
/** Do something. */
 | {
    type: 'button';
    label: string;
    onClick: () => void;
}
/** A label and its value, read only. */
 | {
    type: 'info';
    label: string;
    value: string;
}
/** On and off. */
 | {
    type: 'toggle';
    label: string;
    value: boolean;
    onChange: (on: boolean) => void;
}
/** Anything else: draw into the given element. Return a cleanup function if needed. */
 | {
    type: 'custom';
    label?: string;
    render: (el: HTMLElement) => void | (() => void);
} | {
    type: 'divider';
};
export type Config = {
    items: Item[];
    /** Separates remembered corner and hidden state between tools on the same site. */
    id?: string;
    /** Where the circle starts before the user drags it. */
    corner?: Corner;
    /** What the circle says on hover. */
    label?: string;
};
export type Devdot = {
    update: (config: Config) => void;
    open: () => void;
    close: () => void;
    destroy: () => void;
};
/** Puts the circle on the page. Call it only where the circle should show. */
export declare function mount(initial: Config): Devdot;
