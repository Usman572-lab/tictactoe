# THE ARCADE WORLDS

A browser arcade with four solo games and online Tic-Tac-Toe. GitHub Pages serves the site. Supabase handles multiplayer accounts, rooms, and live updates.

[Open the lobby](https://usman572-lab.github.io/tictactoe/) · [Play the solo arcade](https://usman572-lab.github.io/tictactoe/quiz.html#arcade)

## Play solo

Choose **Play solo arcade games** on the homepage. No account or sign-in is needed.

| Game | Goal |
| --- | --- |
| Void Striker | Shoot enemies and survive waves. |
| Neon Rush | Jump over obstacles. |
| Brick Havoc | Break every brick. |
| Undead Outlast | Survive the zombie swarm. |

## Play Tic-Tac-Toe with a friend

1. Open the lobby. Under **Sign in for multiplayer**, enter your email and password and choose **Sign in**. If you're new, choose **Create account**. If asked to confirm your email, open the confirmation link, then return to the lobby and sign in.
2. Choose **Create room**. Share the six-character room code or the invite link with your friend.
3. Your friend signs in with their own account, enters the room code or pastes the invite link into **Room code**, then chooses **Join room**. Opening the invite link directly also fills in the code.
4. Play a round. For another round, both players choose **Rematch**. Use **Leave room** when you're done.

There is no separate login page. You can browse the lobby or open the solo arcade before signing in.

## Maintainer setup

You don't need these steps to play on the existing site. For a new deployment:

1. **Configure Supabase Auth.** Enable email/password sign-in and allow new accounts if players should be able to register from the lobby. Keep **Allow anonymous sign-ins** off for an email-only deployment. The lobby rejects anonymous sessions, but the frontend check does not verify or replace backend settings and database policies.
2. **Set the authentication return URL.** In Supabase Auth URL Configuration, set **Site URL** to the published homepage, including the project path and trailing slash (for this site, `https://usman572-lab.github.io/tictactoe/`). Add the actual URLs you use for email confirmation to the redirect allow list. If you also register from an invite URL, check that confirmation returns to the intended lobby. See [Supabase redirect URL configuration](https://supabase.com/docs/guides/auth/redirect-urls) and [email/password authentication](https://supabase.com/docs/guides/auth/passwords).
3. **Use an existing configured database or recover its schema first.** The old `supabase-setup.sql` and `supabase-tests.sql` are not in this branch. The checked-in frontend alone cannot set up multiplayer on a blank Supabase project. Before deploying against a fresh project, obtain the versioned schema or a schema-only backup from the working project, and review its room functions, permissions, Realtime setup, and any chat configuration. Keep the existing database in place if you're only updating the website.
4. **Configure the frontend.** In [`supabase-config.js`](supabase-config.js), set your project URL and public publishable key. An older project may call its public key the legacy `anon` key; that key is separate from the anonymous sign-in setting. Never put a secret key, `service_role` key, or database password in the repository.
5. **Publish the complete site.** In GitHub **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/ (root)**. Keep all frontend files together; the homepage imports additional JavaScript modules and the solo arcade has its own scripts and styles. No npm install or custom build command is required. See [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

For an optional local preview, run `python3 -m http.server 8000` from the repository folder and open `http://localhost:8000/`. Don't open the HTML files directly with `file://`: the site uses JavaScript modules. Add the local return URL to your Supabase allow list if you're testing email confirmation locally.

## What to test after changes

Use two separate accounts in two browser profiles or on two devices. Two tabs signed into the same account are not two players.

- While signed out, open the lobby and start a solo game. **Create room** and **Join room** should not be available to a guest.
- Register a test account and, if required, confirm the email. Verify that the link returns to the lobby and that sign-in enables the multiplayer controls.
- Create a room with the first account. Join with the second using a code, then repeat with an invite link. Check that moves and results match on both screens.
- Try **Rematch**, a page reload, and **Leave room**. If you use room chat, check text delivery and test microphone permissions and two-way audio separately.

## Troubleshooting

| What you see | What to check |
| --- | --- |
| The confirmation email doesn't arrive | Check spam and the address you entered. If it still doesn't arrive, the maintainer should check the project's Auth email delivery and limits. |
| The confirmation link opens the wrong page | Check the Site URL and allowed redirect URLs in Supabase, including the `/tictactoe/` path. |
| Create/Join stays disabled | Confirm you're signed in with an email account. If you see the setup banner or a connection error, the maintainer should check the public project URL and key, project status, and browser network errors. Do not enable anonymous sign-in as a workaround. |
| Room not found | Check the six-character code or ask the host for a new invite. A room may no longer exist if the host left. |
| Moves or chat don't reach the other player | First check that both players joined the same room. The maintainer should then check the room service, Realtime connection, and backend policies. |
| Voice chat doesn't connect | Allow microphone access in your browser and check that both players joined voice. Voice also depends on browser and network support. |
