// A node:test reporter that turns failed tests into GitHub annotations, so they show on the
// run's summary page, also for people who are not signed in.
export default async function* annotate(source) {
  for await (const event of source) {
    if (event.type !== 'test:fail' || !event.data.details || !event.data.details.error) continue;
    const error = event.data.details.error;
    const message = String((error.cause && error.cause.message) || error.message || 'failed')
      .replace(/\r?\n/g, ' ')
      .slice(0, 500);
    const title = String(event.data.name).replace(/[,:\r\n]/g, ' ');
    yield `::error title=Test failed – ${title}::${message}\n`;
  }
}
