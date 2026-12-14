#!/usr/bin/env python3
"""Check all original Full HD assets on an existing HTTPS host, then write site configuration.
No upload or deployment is performed here. No cloud account is required by this script.
"""
import argparse
import hashlib
import json
from pathlib import Path
from urllib.parse import urlparse
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
INVENTORY = ROOT / 'content/media-inventory.json'
CONFIG = ROOT / 'content/presentation.json'

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--base-url', required=True,
                        help='HTTPS URL of the published media directory, no trailing slash')
    parser.add_argument('--site-origin', default='https://vinbot.app')
    parser.add_argument('--media-dir', type=Path, help='Optional local staging folder for checksum verification')
    parser.add_argument('--full-hash', action='store_true', help='Download and hash each remote file (about 2 GB)')
    parser.add_argument('--write', action='store_true', help='Write config only after every asset passes')
    args = parser.parse_args()
    base = args.base_url.rstrip('/')
    parsed = urlparse(base)
    if (parsed.scheme != 'https' or parsed.hostname not in ('vinbot.app', 'videos.vinbot.app')
        or parsed.port or parsed.username or parsed.password or parsed.query or parsed.fragment):
        parser.error('Use an approved first-party HTTPS media host')
    inventory = json.loads(INVENTORY.read_text())
    config = json.loads(CONFIG.read_text())
    config.setdefault('tutorials', {})
    for item in inventory['files']:
        name = item['path']
        if args.media_dir:
            with (args.media_dir / name).open('rb') as f:
                digest = hashlib.file_digest(f, 'sha256').hexdigest()
            if digest != item['sha256']:
                raise RuntimeError('Local checksum mismatch: ' + name)
        url = base + '/' + name
        common = {'Origin': args.site_origin, 'Accept-Encoding': 'identity'}
        with urlopen(Request(url, method='HEAD', headers=common), timeout=30) as r:
            if r.status != 200 or r.headers.get_content_type() != 'video/mp4':
                raise RuntimeError('Bad HEAD or MIME: ' + url)
            if int(r.headers.get('Content-Length', '-1')) != item['bytes']:
                raise RuntimeError('Unexpected length: ' + url)
            if parsed.hostname == 'videos.vinbot.app' and r.headers.get('Access-Control-Allow-Origin') not in ('*', args.site_origin):
                raise RuntimeError('CORS missing: ' + url)
        with urlopen(Request(url, headers={**common, 'Range': 'bytes=0-1023'}), timeout=30) as r:
            if r.status != 206 or r.headers.get('Content-Range') != f"bytes 0-1023/{item['bytes']}" or len(r.read(1025)) != 1024:
                raise RuntimeError('Range requests unsupported: ' + url)
        if args.full_hash:
            with urlopen(Request(url, headers=common), timeout=60) as r:
                digest = hashlib.sha256()
                for chunk in iter(lambda: r.read(1024 * 1024), b''):
                    digest.update(chunk)
            if digest.hexdigest() != item['sha256']:
                raise RuntimeError('Remote checksum mismatch: ' + url)
        if name.startswith('presentation/'):
            config['videos'][item['locale']]['src'] = url
        else:
            slug = name.split('/')[1]
            config['tutorials'].setdefault(slug, {})[item['locale']] = url
        print('OK', name, flush=True)
    if args.write:
        CONFIG.write_text(json.dumps(config, ensure_ascii=False, indent=2) + '\n')
        print('Configuration written. Browser playback and review still required before merge.')
    else:
        print('All checks passed; no configuration changed.')

if __name__ == '__main__':
    main()
