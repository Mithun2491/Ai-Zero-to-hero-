"""Deterministic tool loop over fictional tasks; no model or network access."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def run(objective, records, max_steps=2):
    if not objective.strip() or max_steps < 1:
        raise ValueError('A non-empty objective and positive step limit are required')
    # ponytail: fixed routing demonstrates the loop, not model-driven planning.
    if 'open' not in objective.lower():
        return {'objective': objective, 'status': 'unsupported', 'steps': [], 'result': []}
    state = {'objective': objective, 'status': 'running', 'steps': [], 'result': []}
    for _ in range(max_steps):
        if not state['steps']:
            result = [task for task in records if task['status'] == 'open']
            state['steps'].append({'tool': 'list_open_tasks', 'observed_count': len(result)})
            state['result'] = result
        else:
            state['status'] = 'complete'
            break
    else:
        state['status'] = 'step_limit'
    return state


if __name__ == '__main__':
    records = json.loads((ROOT / 'input/tasks.json').read_text(encoding='utf-8'))
    result = run('Find open project tasks', records)
    output = ROOT / 'output'
    output.mkdir(exist_ok=True)
    (output / 'execution.json').write_text(json.dumps(result, indent=2) + '\n', encoding='utf-8')
    print(json.dumps(result, indent=2))
