#!/usr/bin/env node
// Reports the source files a suite barely touches, ignoring the ones that
// flatter the headline.
//
//   cd domain && npx vitest run --coverage --coverage.reporter=json-summary
//   node ../.claude/skills/verifying-tests/scripts/weakest-covered.mjs domain [threshold]
//
// The headline percentage is not the number to read here. domain reports 81.6%
// statements, but 62 of its 83 covered files are question banks — arrays of
// literals that every suite "covers" by importing them. Excluding data and test
// support gives the figure that means something.

import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

/** Paths whose coverage says nothing about whether the code is tested. */
const NOT_LOGIC = [
    /_questions\//,     // question banks: arrays of literals
    /\/generated\//,    // generated citation tables
    /\/tests?\//,       // the tests and their support modules
    /\.definition\.ts$/, // one-statement quiz config objects
    /\.d\.ts$/,
];

export function isLogic(path) {
    return !NOT_LOGIC.some(pattern => pattern.test(path.replace(/\\/g, '/')));
}

export function logicFiles(summary) {
    return Object.entries(summary)
        .filter(([path]) => path !== 'total' && isLogic(path))
        .map(([path, metrics]) => ({
            path: path.replace(/\\/g, '/'),
            statements: metrics.statements.pct,
            branches: metrics.branches.pct,
        }));
}

/** Statement coverage across logic files only, weighted by nothing but count. */
export function meanStatements(files) {
    if (files.length === 0) return 0;
    return files.reduce((sum, file) => sum + file.statements, 0) / files.length;
}

export function main(argv) {
    const pkg = argv[2] ?? 'domain';
    const threshold = Number(argv[3] ?? 80);
    const summaryPath = join(pkg, 'coverage', 'coverage-summary.json');

    if (!existsSync(summaryPath)) {
        console.error(`No ${summaryPath}. Run this first:`);
        console.error(`  cd ${pkg} && npx vitest run --coverage --coverage.reporter=json-summary`);
        return 2;
    }

    const summary = JSON.parse(readFileSync(summaryPath, 'utf8'));
    const files = logicFiles(summary);
    const weak = files
        .filter(file => file.statements < threshold)
        .sort((a, b) => a.statements - b.statements);

    console.log(`${pkg}: ${files.length} logic files (of ${Object.keys(summary).length - 1} covered)`);
    console.log(`Headline statements: ${summary.total.statements.pct}%`);
    console.log(`Logic-only mean:     ${meanStatements(files).toFixed(1)}%`);

    if (weak.length === 0) {
        console.log(`\nEvery logic file is at or above ${threshold}% statements.`);
        return 0;
    }

    console.log(`\nBelow ${threshold}% statements (${weak.length}):`);
    for (const file of weak) {
        console.log(`  ${String(file.statements).padStart(6)}%  branches ${String(file.branches).padStart(6)}%  ${file.path}`);
    }

    console.log('\nCoverage says a line ran, never that a test would notice it changing.');
    console.log('Run mutation on anything here you are about to trust.');
    return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv));
