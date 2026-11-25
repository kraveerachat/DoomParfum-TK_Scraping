export function panelSender(sender: {
    id?: string;
    url?: string;
    tab?: unknown;
}, extensionId: string): boolean {
    // An extension popup fallback is itself a tab. Its exact extension URL is
    // trusted; a content script still reports the host page URL and is rejected.
    return sender.id === extensionId && sender.url === `chrome-extension://${extensionId}/sidepanel.html`;
}
