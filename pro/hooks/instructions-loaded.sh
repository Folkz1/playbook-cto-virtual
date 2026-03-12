#!/bin/bash
# Hook: Valida que o setup está correto ao iniciar
# Evento: UserPromptSubmit (primeira vez)
# Verifica que CLAUDE.md e skills existem

if [ ! -f "CLAUDE.md" ]; then
  echo "[AVISO] CLAUDE.md não encontrado na raiz do projeto!"
  echo "[AVISO] Rode: node setup.mjs para configurar o CTO virtual."
fi

if [ ! -d ".claude/skills" ]; then
  echo "[AVISO] Skills não encontradas em .claude/skills/"
  echo "[AVISO] Rode: node setup.mjs para instalar as skills."
fi
