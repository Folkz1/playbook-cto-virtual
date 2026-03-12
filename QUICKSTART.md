# Quickstart — CTO Virtual em 5 Minutos

> De zero a CTO virtual funcionando. Sem enrolação.

---

## Pré-requisitos

- [Claude Code CLI](https://docs.anthropic.com/en/docs/claude-code) instalado e autenticado
- Node.js 18+ e Git configurado
- Um projeto existente (qualquer linguagem)

## Opção A: Prompt Único (mais rápido)

```bash
# 1. Abra o terminal na raiz do seu projeto
cd ~/meu-projeto

# 2. Abra o Claude Code
claude

# 3. Cole o prompt do arquivo PROMPT-UNICO.md
# (copie o bloco entre as crases triplas)

# 4. Pronto! Teste com:
/status
/backlog
```

**Tempo estimado: 2 minutos.**

## Opção B: Setup Interativo

```bash
# 1. Clone o playbook
git clone https://github.com/Folkz1/playbook-cto-virtual.git
cd playbook-cto-virtual

# 2. Execute o setup
node setup.mjs --dir ~/meu-projeto

# 3. Abra o Claude Code no seu projeto
cd ~/meu-projeto
claude

# 4. Teste
/status
```

**Tempo estimado: 5 minutos (com perguntas interativas).**

## Opção C: Manual (para quem quer entender tudo)

```bash
# 1. Copie os templates para seu projeto
cp templates/CLAUDE.md ~/meu-projeto/CLAUDE.md
cp -r templates/skills/ ~/meu-projeto/.claude/skills/
cp -r templates/hooks/ ~/meu-projeto/.claude/hooks/
cp templates/settings.json ~/meu-projeto/.claude/settings.json

# 2. Edite o CLAUDE.md com seu nome e negócio

# 3. Crie o BACKLOG.md
touch ~/meu-projeto/BACKLOG.md

# 4. Abra o Claude Code
cd ~/meu-projeto
claude
```

---

## Primeiros Comandos

### 1. Ver estado geral
```
/status
```
Mostra: branch atual, últimos commits, tarefas pendentes.

### 2. Adicionar uma tarefa
```
/backlog add "Implementar autenticação JWT"
```

### 3. Antes de qualquer mudança
```
/impacto
```
Mostra: arquivos afetados, dependências, classificação de risco.

### 4. Rodar CI local
```
/ci
```
Roda: lint, typecheck, testes, scan de segredos.

---

## Exemplo Real: Output do /status

```
┌─────────────────────────────────────────────┐
│ STATUS — meu-saas                           │
├─────────┬────────┬──────────┬───────────────┤
│ Branch  │ main   │ Clean    │ ✅            │
├─────────┴────────┴──────────┴───────────────┤
│ Últimos commits:                            │
│   a1b2c3d feat: add user dashboard          │
│   d4e5f6g fix: login redirect loop          │
│   g7h8i9j chore: update dependencies        │
├─────────────────────────────────────────────┤
│ Backlog:                                    │
│   ALTA: 2 tarefas                           │
│   MÉDIA: 3 tarefas                          │
│   BAIXA: 1 tarefa                           │
└─────────────────────────────────────────────┘
```

## Exemplo Real: Output do /impacto

```
Mudança proposta: Adicionar campo "role" na tabela users

┌──────────┬────────────────────┬───────┬──────────────────┐
│ Área     │ Impacto            │ Risco │ Ação             │
├──────────┼────────────────────┼───────┼──────────────────┤
│ Banco    │ ALTER TABLE users  │ ALTO  │ Aguardar aprovação│
│ Backend  │ 3 rotas afetadas   │ MÉDIO │ Atualizar testes │
│ Frontend │ 2 componentes      │ BAIXO │ Executar         │
│ Testes   │ 5 testes quebram   │ MÉDIO │ Atualizar        │
└──────────┴────────────────────┴───────┴──────────────────┘

⚠️ RISCO ALTO: Migration de banco de dados detectada.
   Aguardando aprovação antes de prosseguir.
```

---

## Estrutura Criada

```
seu-projeto/
├── CLAUDE.md                    ← Cérebro do CTO virtual
├── BACKLOG.md                   ← Fila de tarefas
├── .claude/
│   ├── settings.json            ← Permissões e hooks
│   ├── skills/
│   │   ├── backlog/SKILL.md     ← /backlog
│   │   ├── impacto/SKILL.md     ← /impacto
│   │   ├── ci/SKILL.md          ← /ci
│   │   └── status/SKILL.md      ← /status
│   └── hooks/
│       ├── session-start.sh     ← Carrega contexto
│       ├── session-summary.sh   ← Salva resumo
│       └── detect-credentials.sh← Detecta segredos
```

---

## Próximos Passos

### Personalize
1. Edite o `CLAUDE.md` — adicione o nome do seu assistente, seu negócio, seus projetos
2. Popule o `BACKLOG.md` — adicione suas tarefas reais
3. Diga "Bom dia" ao Claude — ele vai carregar tudo automaticamente

### Evolua
- Adicione novas skills em `.claude/skills/nome-skill/SKILL.md`
- Adicione novos hooks em `.claude/hooks/`
- Crie memória persistente com `.claude/memory/`

### Quer mais poder? 🚀
O **Playbook PRO** (R$50/mês) adiciona:
- 12+ skills (WhatsApp, Propostas, YouTube, Deploy...)
- 9 hooks (sync, failure-log, precompact...)
- Pipeline multi-agente (orchestrator.mjs)
- Comunidade exclusiva + grupo WhatsApp
- Atualizações semanais

**[Assinar →](https://guyyfolkz.mbest.site/playbook)**
