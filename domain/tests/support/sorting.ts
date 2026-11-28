/**
Orders strings as `Array#sort` with no compare function does: by UTF-16 code unit.
*/
export const byCodeUnit = (left: string, right: string): number => Number(left > right) - Number(left < right);

/**
A sorted copy of the items. The items themselves keep their order.
*/
export function sortedCopy<T>(items: Iterable<T>, compare: (left: T, right: T) => number): T[] {
    const copy = [...items];
    copy.sort(compare);
    return copy;
}
