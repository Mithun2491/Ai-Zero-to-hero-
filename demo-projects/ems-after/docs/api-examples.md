# Before / after — API examples

These are the exact calls used in the Section 04 recording. **Before** is the
repository state prior to the AI-assisted work; **after** is the reference
implementation.

## BEFORE — no API exists

```bash
curl -i http://127.0.0.1:8000/api/employees/
```

```http
HTTP/1.1 404 Not Found
```

Only the HTML page is available:

```bash
curl -s "http://127.0.0.1:8000/?q=asha" | grep -c "<tr>"
# 1  (the filtered table row)
```

## AFTER — token-authenticated, paginated API

Create a token once:

```bash
python manage.py shell -c \
  "from django.contrib.auth.models import User; from rest_framework.authtoken.models import Token; \
u, _ = User.objects.get_or_create(username='demo'); print(Token.objects.get_or_create(user=u)[0].key)"
```

List (10 per page):

```bash
curl -i -H "Authorization: Token <your-token>" \
  http://127.0.0.1:8000/api/employees/
```

```http
HTTP/1.1 200 OK
{
  "count": 8,
  "next": null,
  "previous": null,
  "results": [
    {"id": 1, "name": "Asha Menon", "email": "asha@northstar.example",
     "department": "Engineering", "status": "Active", "joined_on": "2023-04-12"}
  ]
}
```

Filtered search — same semantics as the page:

```bash
curl -H "Authorization: Token <your-token>" \
  "http://127.0.0.1:8000/api/employees/?q=asha&department=Engineering"
```

Without a token the API refuses:

```bash
curl -i http://127.0.0.1:8000/api/employees/
# HTTP/1.1 401 Unauthorized
```
