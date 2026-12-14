# Vinbot: Full HD video deployment

The 15 selected masters were recovered and prepared on 2026-12-14, all 1920×1080 H.264/AAC MP4. Their video and audio stream hashes match the sources: no re-encoding. See `content/media-inventory.json` for the precise mapping, source filenames, durations and SHA-256 hashes. TUT06 is absent and TUT10 is empty in TUT04.zip; do not invent their media.

## Hosting without another account
Prefer the existing Vinbot hosting if its owner authorizes access and it can serve approximately 1.95 GB of media plus playback bandwidth. Serve the prepared directory on either the existing `vinbot.app` origin under a dedicated media path, or a first-party `videos.vinbot.app` HTTPS subdomain. It can be an existing Nginx/Apache/static host; no Cloudflare R2 account is required. Do not copy the large binaries into this source repository or use GitHub raw links as a production CDN.

The prepared directory contains `presentation/vinbot-<locale>.mp4` (seven languages) and `tutorials/<article-slug>/es.mp4` (eight Spanish tutorials). Upload the directory contents to the selected host using its existing authorized deployment mechanism. Configure HTTPS, correct `video/mp4` MIME, byte-range requests, caching, and if cross-origin, CORS for the actual site origins (GET, HEAD). Never place credentials in GitHub or the chat. The upload must be confirmed by the hosting owner and all media checked for confidential information before public delivery.

## Verify and activate
Run from the web repository:
```sh
python3 scripts/activate-media.py --base-url '<actual HTTPS media directory>' --media-dir '<local prepared directory>' --full-hash
python3 scripts/activate-media.py --base-url '<actual HTTPS media directory>' --media-dir '<local prepared directory>' --write
```
The first command verifies the local and remote checksums and range support; the second writes the verified URLs to `content/presentation.json`. The current local video, posters and fallback behavior remain in place until URLs are confirmed.

Test all languages and all eight guide articles on mobile and desktop: playback, seeking, fullscreen, content legibility, actual language and correct article. Confirm no duplicate player is shown in a guide with a dedicated tutorial. Verify the Spanish master against the current approved visuals; the recovered newer candidate was selected from two matching-audio files. Keep the existing YouTube/Vimeo consent behavior. Do not silently substitute Spanish audio for a missing translated tutorial.

## Status
Source inventory and player code prepared; media upload, HTTPS origin validation and actual browser playback are pending. Draft PR only. Do not deploy before checks pass.
