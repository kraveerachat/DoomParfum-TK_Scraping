import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: '.',
    workers: 1,
    fullyParallel: false,
    timeout: 100_000,
    reporter: [['list'], ['json', { outputFile: '.runtime/synthetic-e2e-results.json' }]],
    outputDir: '../../.runtime/synthetic-test-results'
});
