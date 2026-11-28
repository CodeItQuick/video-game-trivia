/**
The first class of the element that has the focus, which names the control.
*/
export const focused = () => document.activeElement?.className.split(' ', 1)[0];
