#!/bin/bash
# Hook: Detecta credenciais mencionadas no prompt do usuário
# Roda em UserPromptSubmit — alerta antes do Claude processar

INPUT="$CLAUDE_USER_PROMPT"

# Padrões de segredos comuns
if echo "$INPUT" | grep -qiE '(sk_[a-zA-Z0-9]{20,}|sk-[a-zA-Z0-9]{20,}|AKIA[A-Z0-9]{16}|ghp_[a-zA-Z0-9]{36}|gho_[a-zA-Z0-9]{36}|password[[:space:]]*[:=][[:space:]]*["\x27][^"\x27]+|Bearer [a-zA-Z0-9_\-]{20,})'; then
  echo ""
  echo "CREDENCIAL DETECTADA no prompt!"
  echo "Lembre-se: NUNCA commitar segredos. Use variaveis de ambiente (.env)."
  echo ""
fi
