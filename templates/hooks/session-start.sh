#!/bin/bash
# Hook: Carrega contexto ao iniciar sessão Claude Code
# Throttle: só roda se última execução foi há mais de 30 min

LOCK_FILE="/tmp/.cto_session_start_lock"
THROTTLE_SECONDS=1800

if [ -f "$LOCK_FILE" ]; then
  LAST_RUN=$(cat "$LOCK_FILE" 2>/dev/null || echo 0)
  NOW=$(date +%s)
  DIFF=$((NOW - LAST_RUN))
  if [ "$DIFF" -lt "$THROTTLE_SECONDS" ]; then
    exit 0
  fi
fi

date +%s > "$LOCK_FILE"

echo "Carregando contexto do projeto..."

# Mostrar tarefas pendentes do BACKLOG.md
if [ -f "BACKLOG.md" ]; then
  echo ""
  echo "── Tarefas Pendentes ──"
  grep -E "^- \[ \]" BACKLOG.md 2>/dev/null | head -5
  TOTAL=$(grep -cE "^- \[ \]" BACKLOG.md 2>/dev/null || echo 0)
  if [ "$TOTAL" -gt 5 ]; then
    echo "  ... e mais $((TOTAL - 5)) tarefas"
  fi
fi

# Git status resumido
echo ""
echo "── Git Status ──"
BRANCH=$(git branch --show-current 2>/dev/null || echo "?")
DIRTY=$(git status --porcelain 2>/dev/null | wc -l | tr -d ' ')
echo "Branch: $BRANCH | Arquivos modificados: $DIRTY"
git log --oneline -3 2>/dev/null
