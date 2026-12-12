#!/bin/sh
# Run only on a Linux host you are authorised to inspect. No sudo or state-changing commands.
printf '=== Disk ===\n'
df -h /
printf '\n=== Memory ===\n'
free -h
printf '\n=== Running services ===\n'
systemctl --no-pager --type=service --state=running || true
printf '\n=== nginx service ===\n'
systemctl is-active nginx || true
printf '\n=== Local application health ===\n'
curl --max-time 5 -sS -o /dev/null -w 'HTTP %{http_code}\n' http://127.0.0.1:8000/health || true
