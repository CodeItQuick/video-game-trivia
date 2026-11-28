/**
The first class of the element that has the focus, which names the control.
*/
export const focused = () => globalThis.document.activeElement?.className.split(' ', 1)[0];
