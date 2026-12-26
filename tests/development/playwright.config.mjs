import { defineConfig } from '@playwright/test';
import { resolve } from 'node:path';

export default defineConfig({
    testDir: '.',
    workers: 1,
    fullyParallel: false,
    timeout: 100_000,
    reporter: [['list'], ['json', { outputFile: resolve('.runtime/synthetic-e2e-results.json') }]],
    outputDir: '../../.runtime/synthetic-test-results'
});
