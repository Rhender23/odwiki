// HTML shells for the owner's reports. worker/client.js.txt fills in the
// numbers after sign-in; no data is in the page itself.
const shell = (body, script = '') => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>The OD Wiki</title>
<link rel="icon" href="/assets/logo.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/tokens.css">
<link rel="stylesheet" href="/dashboard/client.css">
${script}
</head>
<body>
${body}
</body>
</html>
`;

const panels = {
  login: (message) => shell(`<main class="gate"><h1>Sign in</h1>
<form method="post" action="/dashboard">
<label for="password">Password</label>
<input id="password" name="password" type="password" autocomplete="current-password" required autofocus${message ? ' aria-describedby="problem"' : ''}>
${message ? `<p id="problem" class="problem" role="alert">${message}</p>` : ''}
<button type="submit">Sign in</button>
</form></main>`),

  dashboard: () => shell(`<header class="bar">
<h1>Site traffic</h1>
<div class="ranges" role="group" aria-label="Date range">
<button type="button" data-days="7">7 days</button><button type="button" data-days="30" aria-pressed="true">30 days</button><button type="button" data-days="90">90 days</button><button type="button" data-days="365">1 year</button>
</div>
<a href="/">View site</a>
<form method="post" action="/dashboard/logout"><button type="submit">Sign out</button></form>
</header>
<main id="report" aria-live="polite"><p class="note">Loading...</p></main>`, '<script src="/dashboard/client.js" defer></script>')
};

export const page = (name, message) => panels[name](message);
