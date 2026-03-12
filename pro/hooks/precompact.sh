#!/bin/bash
# Hook: Salva contexto antes de compressão de memória
# Evento: PreCompact
# Garante que informações importantes não se percam

echo "[PRECOMPACT] Salvando contexto antes de comprimir..."

# Salvar estado atual do git
BRANCH=$(git branch --show-current 2>/dev/null)
DIRTY=$(git status --porcelain 2>/dev/null | wc -l | tr -d ' ')
LAST_COMMIT=$(git log --oneline -1 2>/dev/null)

echo "Branch: $BRANCH | Dirty: $DIRTY | Last: $LAST_COMMIT"

# Salvar snapshot do backlog
if [ -f "BACKLOG.md" ]; then
  ALTA=$(grep -cE "^- \[ \]" BACKLOG.md 2>/dev/null || echo 0)
  echo "Backlog: $ALTA tarefas pendentes"
fi
