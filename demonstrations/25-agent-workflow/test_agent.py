import unittest
from agent import run


class AgentTest(unittest.TestCase):
    def test_routing_and_limit(self):
        tasks = [{'id': '1', 'status': 'open'}, {'id': '2', 'status': 'done'}]
        result = run('Find open tasks', tasks)
        self.assertEqual(result['status'], 'complete')
        self.assertEqual([x['id'] for x in result['result']], ['1'])
        self.assertEqual(run('Find open tasks', tasks, 1)['status'], 'step_limit')
        self.assertEqual(run('Send an email', tasks)['status'], 'unsupported')


if __name__ == '__main__':
    unittest.main()
