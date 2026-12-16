/**
Orders strings as `Array#sort` with no compare function does: by UTF-16 code unit.
*/
export const byCodeUnit = (left: string, right: string): number => {
    const isAfter = left > right;
    const isBefore = left < right;
    const afterCount = Number(isAfter);
    const beforeCount = Number(isBefore);
    return afterCount - beforeCount;
};

/**
A sorted copy of the items. The items themselves keep their order.
*/
export function sortedCopy<T>(items: Iterable<T>, compare: (left: T, right: T) => number): T[] {
    const copy = [...items];
    copy.sort(compare);
    return copy;
}
