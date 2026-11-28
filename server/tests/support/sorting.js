/**
Orders strings as `Array#sort` with no compare function does: by UTF-16 code unit.
*/
export const byCodeUnit = (left, right) => Number(left > right) - Number(left < right);
