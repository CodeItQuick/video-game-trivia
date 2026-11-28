/**
A seeded stand-in for `Math.random` (mulberry32). A spy that answers with it
makes a random draw repeat on every run, so a test of the draw cannot flake.
*/
export function seededRandom(seed: number): () => number {
    // An Int32Array wraps each store to 32 bits, as `| 0` did.
    const state = Int32Array.of(seed);
    return () => {
        state[0] += 0x6D_2B_79_F5;
        const current = state[0];
        let mixed = Math.imul(current ^ (current >>> 15), 1 | current);
        mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed);
        return ((mixed ^ (mixed >>> 14)) >>> 0) / 4_294_967_296;
    };
}
