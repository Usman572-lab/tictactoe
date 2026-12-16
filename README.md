# THE ARCADE WORLDS

A browser arcade with four solo games and online Tic-Tac-Toe. GitHub Pages serves the site. Supabase handles multiplayer guest sessions, rooms, and live updates.

[Open the lobby](https://usman572-lab.github.io/tictactoe/) · [Play the solo arcade](https://usman572-lab.github.io/tictactoe/quiz.html#arcade)

[See more projects in Usman's portfolio](https://usman-front-end-portfolio.steelybough.chatgpt.site/)

## Play solo

Choose **Play solo arcade games** on the homepage. No account or sign-in is needed.

| Game | Goal |
| --- | --- |
| Void Striker | Shoot enemies and survive waves. |
| Neon Rush | Jump over obstacles. |
| Brick Havoc | Break every brick. |
| Undead Outlast | Survive the zombie swarm. |

## Play Tic-Tac-Toe with a friend

1. Open the lobby. The site connects automatically as a guest; no email or password is needed.
2. Choose **Create room**. Share the six-character room code or the invite link with your friend.
3. Your friend opens the lobby, enters the room code or pastes the invite link into **Room code**, then chooses **Join room**. Opening the invite link directly also fills in the code.
4. Play a round. For another round, both players choose **Rematch**. Use **Leave room** when you're done.

Guest sessions are stored in the browser. Use a different browser profile or device for the second player; two tabs in the same profile usually share a session.

## Maintainer setup

You don't need these steps to play on the existing site. For a new deployment:

1. **Configure Supabase Auth.** In **Authentication → Sign In / Providers**, enable **Allow anonymous sign-ins** for guest multiplayer. Guest sessions are authenticated to Supabase; keep room permissions and Realtime policies in place.
2. **Use an existing configured database or recover its schema first.** The old `supabase-setup.sql` and `supabase-tests.sql` are not in this branch. The checked-in frontend alone cannot set up multiplayer on a blank Supabase project. Before deploying against a fresh project, obtain the versioned schema or a schema-only backup from the working project, and review its room functions, permissions, Realtime setup, and any chat configuration. Keep the existing database in place if you're only updating the website.
3. **Configure the frontend.** In [`supabase-config.js`](supabase-config.js), set your project URL and public publishable key. An older project may call its public key the legacy `anon` key; that key is separate from the anonymous sign-in setting. Never put a secret key, `service_role` key, or database password in the repository.
4. **Publish the complete site.** In GitHub **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/ (root)**. Keep all frontend files together; the homepage imports additional JavaScript modules and the solo arcade has its own scripts and styles. No npm install or custom build command is required. See [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

For an optional local preview, run `python3 -m http.server 8000` from the repository folder and open `http://localhost:8000/`. Don't open the HTML files directly with `file://`: the site uses JavaScript modules.

## What to test after changes

Use two fresh browser profiles or two devices so they receive separate guest sessions.

- Verify **Create room** and **Join room** become available without entering any credentials. Check that the solo arcade still opens.
- Create a room in the first profile. Join from the second using a code, then repeat with an invite link. Check that moves and results match on both screens.
- Try **Rematch**, a page reload, and **Leave room**. If you use room chat, check text delivery and test microphone permissions and two-way audio separately.

## Troubleshooting

| What you see | What to check |
| --- | --- |
| Create/Join stays disabled | Wait for the guest connection. If it fails, the maintainer should check that anonymous sign-ins are enabled, the Supabase project is online, and the public URL and key are correct. |
| Room not found | Check the six-character code or ask the host for a new invite. A room may no longer exist if the host left. |
| Moves or chat don't reach the other player | First check that both players joined the same room. The maintainer should then check the room service, Realtime connection, and backend policies. |
| Voice chat doesn't connect | Allow microphone access in your browser and check that both players joined voice. Voice also depends on browser and network support. |
