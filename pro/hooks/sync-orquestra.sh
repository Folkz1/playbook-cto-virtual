#!/bin/bash
# Hook: Sincroniza commits/pushes/deploys com o backend Orquestra
# Evento: PostToolUse (Bash)
# Detecta git push, commit, deploy e notifica o backend

TOOL_OUTPUT="$CLAUDE_TOOL_OUTPUT"

# Detecta git push
if echo "$TOOL_OUTPUT" | grep -qiE '(git push|->.*main|->.*master|deployed)'; then
  BRANCH=$(git branch --show-current 2>/dev/null || echo "unknown")
  LAST_COMMIT=$(git log --oneline -1 2>/dev/null || echo "unknown")
  PROJECT_NAME=$(basename "$(pwd)")

  echo "[SYNC] Push detectado em $PROJECT_NAME ($BRANCH): $LAST_COMMIT"

  # Se tiver Orquestra backend configurado, notificar
  if [ -n "$ORQUESTRA_URL" ] && [ -n "$ORQUESTRA_TOKEN" ]; then
    python -c "
import urllib.request, json
data = json.dumps({
    'content': 'Push: $PROJECT_NAME ($BRANCH) - $LAST_COMMIT',
    'source_type': 'git_push',
    'project_name': '$PROJECT_NAME'
}).encode('utf-8')
req = urllib.request.Request('$ORQUESTRA_URL/api/memory/ingest', data=data,
    headers={'Authorization': 'Bearer $ORQUESTRA_TOKEN', 'Content-Type': 'application/json'})
try:
    urllib.request.urlopen(req)
except: pass
" 2>/dev/null
  fi
fi
