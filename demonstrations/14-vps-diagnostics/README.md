# Read-only VPS diagnostics

The included input is fictional and the reference report is a locally prepared example, not an AI result. To try a live collection, use only a Linux VPS you are authorised to inspect. Review `collect.sh`, ensure the health URL and service name match your own system, then run `bash collect.sh > diagnostics.txt` on that host. No remote connection or collection is performed by this demo automatically.

Inspect and redact sensitive information before uploading diagnostic output. Copy `prompt.md` to your AI assistant with the file. Verify each observation against the original output. A missing service, HTTP error, or unavailable systemd is an observation to investigate, not proof of a cause. Do not restart services as part of this read-only demonstration.
