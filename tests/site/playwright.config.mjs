import { defineConfig } from '@playwright/test';
import { resolve } from 'node:path';

process.env.PLAYWRIGHT_BROWSERS_PATH ||= resolve('.runtime/browsers');
export default defineConfig({
    testDir: '.', workers: 4, fullyParallel: true, timeout: 45_000,
    reporter: [['list'], ['json', { outputFile: resolve('.runtime/site-e2e-results.json') }]],
    outputDir: resolve('.runtime/site-test-results')
});
