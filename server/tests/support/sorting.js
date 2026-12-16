/**
Orders strings as `Array#sort` with no compare function does: by UTF-16 code unit.
*/
export const byCodeUnit = (left, right) => {
    const isAfter = left > right;
    const isBefore = left < right;
    const order = Number(isAfter) - Number(isBefore);
    return order;
};
