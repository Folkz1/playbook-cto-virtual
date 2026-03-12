# Orquestra — CTO Virtual com Claude Code

> Um framework que transforma o Claude Code no seu CTO pessoal. Um prompt, tudo configurado.

## Setup em 2 minutos

### Opcao A: Prompt unico (recomendado)

1. Abra o Claude Code na raiz do seu projeto
2. Copie o prompt abaixo e substitua os campos `[entre colchetes]`
3. Cole no Claude Code — ele configura tudo sozinho

```
Voce e meu novo CTO virtual. Configure este projeto agora.

MEU NOME: [seu nome]
MEU NEGOCIO: [descreva em 1 linha]
NOME DO ASSISTENTE: [ex: Jarbas, Atlas, Nova]

PASSO 1 - Baixar templates:
git clone https://github.com/Folkz1/playbook-cto-virtual.git /tmp/cto-setup

PASSO 2 - Instalar no projeto:
- Crie as pastas .claude/skills/ e .claude/hooks/ se nao existirem
- Copie templates/CLAUDE.md para ./CLAUDE.md
- Copie templates/skills/* para ./.claude/skills/
- Copie templates/hooks/* para ./.claude/hooks/
- Copie templates/settings.json para ./.claude/settings.json
- Delete /tmp/cto-setup

PASSO 3 - Personalizar:
No CLAUDE.md, substitua {{NOME_ASSISTENTE}}, {{SEU_NOME}}, {{SEU_NEGOCIO}} pelos meus dados.

PASSO 4 - Backlog real:
Analise o projeto (git log, codigo, TODOs) e crie BACKLOG.md com 5+ tarefas REAIS priorizadas.

PASSO 5 - Rode /status e me mostre o resultado.
```

### Opcao B: Setup interativo

```bash
git clone https://github.com/Folkz1/playbook-cto-virtual.git
cd playbook-cto-virtual
node setup.mjs --dir ~/meu-projeto
```

## O que e instalado

```
seu-projeto/
├── CLAUDE.md                      <- Cerebro do CTO virtual
├── BACKLOG.md                     <- Fila de tarefas priorizadas
├── .claude/
│   ├── settings.json              <- Permissoes e hooks
│   ├── skills/
│   │   ├── backlog/SKILL.md       <- /backlog
│   │   ├── impacto/SKILL.md       <- /impacto
│   │   ├── ci/SKILL.md            <- /ci
│   │   └── status/SKILL.md        <- /status
│   └── hooks/
│       ├── session-start.sh       <- Carrega contexto ao abrir
│       ├── session-summary.sh     <- Salva resumo ao fechar
│       └── detect-credentials.sh  <- Detecta segredos
```

## Skills incluidas

| Skill | Comando | O que faz |
|-------|---------|-----------|
| Backlog | `/backlog` | Gerencia tarefas com prioridades (ALTA/MEDIA/BAIXA) |
| Impacto | `/impacto` | Analise de risco antes de qualquer mudanca |
| CI | `/ci` | Pipeline local: lint, typecheck, testes, secrets scan |
| Status | `/status` | Snapshot completo do projeto |

## Versao PRO

O Playbook PRO adiciona 8 skills extras, 6 hooks avancados e pipeline multi-agente:

- `/daily` — Briefing matinal completo
- `/whatsapp` — Ler e enviar mensagens (Evolution API)
- `/proposta` — Gerar propostas comerciais B2B
- `/orquestrar` — Workflow: impacto -> implementa -> review
- `/youtube` — Tendencias e producao de conteudo
- `/easypanel` — Deploy automatizado
- `orchestrator.mjs` — Pipeline autonomo (Seed Gate -> Worker -> Reviewer)

**[Ver mais em guyyfolkz.mbest.site/playbook](https://guyyfolkz.mbest.site/playbook)**

## Por GuyFolkz

Canal YouTube sobre IA, automacao e negocios digitais.

---

MIT License
