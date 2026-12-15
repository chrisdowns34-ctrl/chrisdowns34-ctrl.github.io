# Custom avatars

Drop custom headshot images here and reference them from `src/utils/avatar.ts`.

Files in `public/` are served from the site root, so `public/avatars/maya-reed.jpg`
is reachable at `/avatars/maya-reed.jpg`.

Currently the only persona with a dedicated slot is Maya Reed (the primary
logged-in user). Point `MAYA_AVATAR` in `src/utils/avatar.ts` at her image file.

Everyone else uses deterministic randomuser.me portraits via `randomuserAvatar()`.
