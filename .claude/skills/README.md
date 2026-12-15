# Agent skills for this repo

Claude Code picks up every folder here as a project skill when it works in this repo. Each folder is copied as is from its source repo, with that repo's license next to it. Nothing here changes the site.

| Skill folders | Source | Commit | License |
|---|---|---|---|
| design-taste-frontend | github.com/Leonxlnx/taste-skill (skills/taste-skill) | 952435f | MIT |
| animate, animate-expo, animation-performance, animation-vocabulary, apple-design, ask-emil, ask-sonner, break-ui, choreograph, emil-design-eng, find-animation-opportunities, fix-layout-shift, gestures, improve-animations, interrupt-ui, learn-taste, mobile-native, pick-ui-library, prototype, remove-animations, review-animations, write-swift | github.com/emilkowalski/skills (skills/) | 8660ace | MIT |
| impeccable | github.com/pbakaus/impeccable (.claude/skills/impeccable) | fc1cbb9 | Apache 2.0 |
| playwright-cli | github.com/microsoft/playwright-cli (skills/playwright-cli) | 08f3db1 | Apache 2.0 |

## Not included on purpose
- Impeccable's design-check hooks (its `.claude/settings.json`). They run a script after every edit, so they're left for you to turn on with `npx impeccable install` if you want them.
- The Playwright CLI itself. The skill needs it installed: `npm install -g @playwright/cli`.

## Updating
Rerun the source's own installer in this repo, for example `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"`, `npx skills@latest add emilkowalski/skills`, `npx impeccable install` or `playwright-cli install --skills`.

## Review checklist
- Open Claude Code in this repo and run `/skills`: all 25 skills above should be listed.
- Try `/impeccable critique index.html` and `/design-taste-frontend` on the landing page.
- Taste Skill scripts need Node 22+ and Chrome; Playwright skill needs `npm install -g @playwright/cli`.
- The site is unchanged: index.html, img/ and CNAME match main.
- GitHub Pages also serves this folder (the repo has .nojekyll), so these files are public at the site address. They are all public open source already.
- The Taste Skill folder is about 40 MB because it bundles stand-in photos.
