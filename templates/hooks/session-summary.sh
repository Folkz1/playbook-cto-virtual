#!/bin/bash
# Hook: Salva resumo da sessão ao sair do Claude Code

echo "Salvando resumo da sessão..."

# Log dos commits feitos nesta sessão (últimas 3 horas)
LAST_COMMITS=$(git log --oneline --since="3 hours ago" 2>/dev/null | head -5)

if [ -n "$LAST_COMMITS" ]; then
  echo ""
  echo "── Commits desta sessão ──"
  echo "$LAST_COMMITS"
fi

# Arquivos modificados não commitados
DIRTY=$(git status --porcelain 2>/dev/null | wc -l | tr -d ' ')
if [ "$DIRTY" -gt 0 ]; then
  echo ""
  echo "⚠️  $DIRTY arquivo(s) modificado(s) sem commit"
fi
