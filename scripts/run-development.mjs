import { disposeExpiredRuns, launchSynthetic, revokeRun, revokeScope } from './synthetic-runner.mjs';
import { ORIGIN } from '../apps/extension/src/development/scope.ts';

if (process.argv[2] === '--revoke') await revokeRun(process.argv[3] || '');
else if (process.argv[2] === '--revoke-scope') await revokeScope();
else if (process.argv[2] === '--cleanup') await disposeExpiredRuns();
else {
    const run = await launchSynthetic();
    const stop = () => { void run.stop('Runner stopped.'); };
    process.once('SIGINT', stop);
    process.once('SIGTERM', stop);
    console.log(`DEVELOPMENT / FIXTURE ONLY · ${ORIGIN}/fixtures/catalogue`);
    console.log(`Run ${run.sessionId} · fixture PID ${run.fixturePID}`);
    console.log(`Data Workspace: ${run.worker.url().replace(/background\.js$/, 'workspace.html')}`);
    console.log(`CSV/JSON output while running: ${run.exportsDir}`);
    console.log('Click the extension toolbar or press Alt+Shift+Y on the fixture.');
    console.log(await run.done);
}
