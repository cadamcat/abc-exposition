#!/usr/bin/env python3
"""1080p/60 previews with the music bed, one chapter at a time, one page worker.

Usage (from the film directory, studio Python): preview.py [--name pilot] c1 c2 ...
Per chapter (skipped when out/preview-<name>/<ch>/done exists): scene and title checks, render at 1080p,
encode with the chapter narration, contact sheet, full-size frames every 6 s, decode check; the PNG
sequence is removed afterwards. Then the listed chapters are joined with the release music mix
(assemble.join) into out/preview-<name>/film-1080p.mp4."""
import argparse, importlib.util, os, subprocess, sys
from pathlib import Path

FILM = Path(__file__).resolve().parents[1]
SCENES = FILM / 'scenes'
spec = importlib.util.spec_from_file_location('assemble', FILM / 'tools' / 'assemble.py')
assemble = importlib.util.module_from_spec(spec); spec.loader.exec_module(assemble)
os.environ['ENCODE_THREADS'] = '2'
if (FILM / '.pw').is_dir():
    os.environ['PLAYWRIGHT_BROWSERS_PATH'] = str(FILM / '.pw')


def run(args, log, cwd=SCENES):
    with open(log, 'w') as f:
        r = subprocess.run([str(a) for a in args], cwd=cwd, stdout=f, stderr=subprocess.STDOUT)
    if r.returncode:
        raise SystemExit(f'failed ({r.returncode}): {args}; see {log}')


def beat(step):
    stamp = subprocess.check_output(['date', '-u', '+%Y-%m-%dT%H:%M:%SZ'], text=True).strip()
    with open(FILM.parent / 'LOG.md', 'a') as f:
        f.write(f'{stamp} {step}\n')


def chapter(ch, root):
    dst = root / ch
    dst.mkdir(parents=True, exist_ok=True)
    if (dst / 'done').exists():
        return
    beat(f'preview {ch}: checks and 1080p render')
    run(['node', 'tools/check.js', 'all', f'{ch}/scene.html', f'{ch}/beats.json'], dst / 'checks.log')
    run(['node', '../tools/check_titles.js', ch], dst / 'titles.log')
    n = assemble.frames_for(FILM / 'audio' / f'{ch}.wav')
    run(['ffmpeg', '-y', '-v', 'error', '-i', FILM / 'audio' / f'{ch}.wav', '-af', f'apad=whole_len={n * 400}',
         '-c:a', 'pcm_s16le', dst / f'{ch}.wav'], dst / 'pad.log')
    frames = dst / 'frames'
    run(['node', 'tools/render.js', f'{ch}/scene.html', f'{ch}/beats.json', frames, '--scale', '1', '--fps', '60',
         '--to', f'{(n - 1) / 60:.6f}', '--stats', dst / 'render-stats.json'], dst / 'render.log')
    run([FILM / 'tools' / 'encode.sh', frames, dst / f'{ch}.wav', dst / f'{ch}.mp4', '60'], dst / 'encode.log')
    run(['node', 'tools/contact.js', frames, f'{ch}/beats.json', dst / f'{ch}-contact.png', '--fps', '60'], dst / 'contact.log')
    for k in range(0, n, 360):
        src = frames / f'f{k:05d}.png'
        if src.exists():
            (dst / f'{ch}-{k / 60:.1f}-full.png').write_bytes(src.read_bytes())
    run(['ffmpeg', '-v', 'error', '-i', dst / f'{ch}.mp4', '-f', 'null', '-'], dst / 'decode.log')
    for p in list(frames.glob('f*.png')) + list(frames.glob('.contact-*')):
        p.unlink()
    frames.rmdir()
    (dst / 'done').write_text(f'{n} frames, {n / 60:.6f} s\n')
    beat(f'preview {ch}: done ({n} frames)')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--name', default='pilot')
    ap.add_argument('chapters', nargs='+')
    a = ap.parse_args()
    root = FILM / 'out' / f'preview-{a.name}'
    for ch in a.chapters:
        chapter(ch, root)
    assemble.CHAPTERS = list(a.chapters)
    assemble.join(out=root, tags=('1080p',), write_texts=False)
    print('preview joined:', root / 'film-1080p.mp4', flush=True)


if __name__ == '__main__':
    main()
