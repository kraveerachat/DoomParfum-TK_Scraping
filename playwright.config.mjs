import { defineConfig } from '@playwright/test';
import path from 'node:path';
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.resolve('.runtime/browsers');
export default defineConfig({
  testDir:'./tests/e2e',fullyParallel:false,workers:1,timeout:30000,
  reporter:[['list'],['json',{outputFile:'.runtime/e2e-results.json'}]],
  use:{headless:true,viewport:{width:1280,height:800}},
  webServer:{command:'node scripts/fixture-server.mjs',url:'http://127.0.0.1:4173/fixtures/catalogue',reuseExistingServer:false,timeout:15000}
});
