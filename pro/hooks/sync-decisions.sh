#!/bin/bash
# Hook: Sincroniza decisões importantes com backend
# Evento: PostToolUse (Edit, Write)
# Detecta mudanças em MEMORY.md e BACKLOG.md

TOOL_INPUT="$CLAUDE_TOOL_INPUT"

# Detecta edição em MEMORY.md ou BACKLOG.md
if echo "$TOOL_INPUT" | grep -qiE '(MEMORY\.md|BACKLOG\.md|CLAUDE\.md)'; then
  FILE=$(echo "$TOOL_INPUT" | grep -oE '(MEMORY|BACKLOG|CLAUDE)\.md' | head -1)
  echo "[SYNC] Decisão persistida em $FILE"

  if [ -n "$ORQUESTRA_URL" ] && [ -n "$ORQUESTRA_TOKEN" ]; then
    python -c "
import urllib.request, json
data = json.dumps({
    'content': 'Arquivo atualizado: $FILE',
    'source_type': 'decision',
    'project_name': '$(basename $(pwd))'
}).encode('utf-8')
req = urllib.request.Request('$ORQUESTRA_URL/api/memory/ingest', data=data,
    headers={'Authorization': 'Bearer $ORQUESTRA_TOKEN', 'Content-Type': 'application/json'})
try:
    urllib.request.urlopen(req)
except: pass
" 2>/dev/null
  fi
fi
