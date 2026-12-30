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

  dashboard: () => shell(`<header class="top">
<div class="wrap bar">
<img src="/assets/logo.svg" alt="" width="30" height="30">
<h1>Site traffic</h1>
<a class="quiet" href="/">View site</a>
<form method="post" action="/dashboard/logout"><button class="quiet" type="submit">Sign out</button></form>
</div>
<div class="wrap controls">
<nav aria-label="Data source"><a href="#site" data-view="site">Readers</a><a href="#cloudflare" data-view="cloudflare">Cloudflare</a><a href="#bots" data-view="bots">Bots and AI</a></nav>
<div class="ranges" role="group" aria-label="Date range"></div>
</div>
</header>
<main id="report" class="wrap"><p class="note">Loading...</p></main>`, '<script src="/dashboard/client.js" defer></script>')
};

export const page = (name, message) => panels[name](message);
