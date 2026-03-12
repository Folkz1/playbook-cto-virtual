#!/bin/bash
# Hook: Loga resultado de subagentes
# Evento: SubagentStop
# Registra quando um Agent (subagente) termina execução

AGENT_RESULT="$CLAUDE_AGENT_RESULT"

if [ -n "$AGENT_RESULT" ]; then
  echo "[SUBAGENT] Agente finalizado"
  echo "[SUBAGENT] $(echo "$AGENT_RESULT" | head -2)"

  # Log local
  LOG_FILE=".claude/logs/subagents.log"
  mkdir -p "$(dirname "$LOG_FILE")" 2>/dev/null
  echo "[$(date -u +%Y-%m-%dT%H:%M:%SZ)] $(echo "$AGENT_RESULT" | head -1)" >> "$LOG_FILE"
fi
