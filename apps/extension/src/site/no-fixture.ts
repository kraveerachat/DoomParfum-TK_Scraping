// The build replaces both fixture policy modules with this file, so the shared picker has no fixture authority here.
export const authorize = () => ({ allowed: false, reason: 'Not available in this build.' });
export const isCurrentFixtureInspection = () => false;
