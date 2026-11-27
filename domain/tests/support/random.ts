/**
A seeded stand-in for `Math.random` (mulberry32). A spy that answers with it
makes a random draw repeat on every run, so a test of the draw cannot flake.
*/
export function seededRandom(seed: number): () => number {
    let state = seed;
    return () => {
        state = (state + 0x6D_2B_79_F5) | 0;
        let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
        mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
        return ((mixed ^ (mixed >>> 14)) >>> 0) / 4_294_967_296;
    };
}
