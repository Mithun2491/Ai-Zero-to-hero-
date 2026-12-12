import unittest
from research import build_briefing


class BriefingTest(unittest.TestCase):
    def test_deduplicates_and_validates(self):
        record = {'id': '1', 'title': 'Example', 'summary': 'Fictional', 'url': 'https://example.com'}
        report, count = build_briefing([record, record])
        self.assertEqual(count, 1)
        self.assertEqual(report.count('## Example'), 1)
        with self.assertRaises(ValueError):
            build_briefing([{'id': '1'}])


if __name__ == '__main__':
    unittest.main()
