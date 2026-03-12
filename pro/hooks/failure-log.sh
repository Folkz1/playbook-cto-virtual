#!/bin/bash
# Hook: Loga falhas de ferramentas
# Evento: PostToolUseFailure

TOOL_NAME="$CLAUDE_TOOL_NAME"
TOOL_ERROR="$CLAUDE_TOOL_ERROR"

echo "[FALHA] Tool: $TOOL_NAME"
echo "[FALHA] Erro: $(echo "$TOOL_ERROR" | head -3)"

# Salvar em arquivo de log local
LOG_FILE=".claude/logs/failures.log"
mkdir -p "$(dirname "$LOG_FILE")" 2>/dev/null
echo "[$(date -u +%Y-%m-%dT%H:%M:%SZ)] $TOOL_NAME: $(echo "$TOOL_ERROR" | head -1)" >> "$LOG_FILE"
