"""Offline, deterministic scheduled briefing; no AI or external requests."""
import argparse
import json
import logging
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def build_briefing(records):
    seen = set()
    lines = ['# Fictional research briefing', '', 'Illustrative local test data; not actual news.', '']
    for item in records:
        if not all(isinstance(item.get(key), str) and item[key].strip() for key in ('id', 'title', 'summary', 'url')):
            raise ValueError('Each record requires non-empty id, title, summary and url')
        if item['id'] in seen:
            continue
        seen.add(item['id'])
        lines.extend([f"## {item['title']}", item['summary'], f"Source: {item['url']}", ''])
    return '\n'.join(lines), len(seen)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--dry-run', action='store_true', help='Print briefing without writing output or log')
    args = parser.parse_args()
    try:
        config = json.loads((ROOT / 'config.json').read_text(encoding='utf-8'))
        records = json.loads((ROOT / config['input']).read_text(encoding='utf-8'))
        report, count = build_briefing(records)
        if args.dry_run:
            print(report)
            print(f'Dry run: {count} unique records; no files written.')
            return
        output = ROOT / config['output']
        output.parent.mkdir(parents=True, exist_ok=True)
        logging.basicConfig(filename=ROOT / config['log'], level=logging.INFO, format='%(asctime)s %(levelname)s %(message)s', encoding='utf-8')
        output.write_text(report, encoding='utf-8')
        logging.info('Wrote briefing with %s unique records', count)
        print(f'Wrote {output} ({count} unique records).')
    except (OSError, ValueError, KeyError, TypeError) as exc:
        logging.error('Briefing failed: %s', exc)
        parser.exit(1, f'Briefing failed: {exc}\n')


if __name__ == '__main__':
    main()
