# /orquestrar [tarefa] [projeto] [opções]

Workflow completo de desenvolvimento com análise de impacto obrigatória.

Opções:
  --team          → Agent Team paralelo (tarefas 9+ arquivos)
  --auto          → Pipeline autônomo via orchestrator.mjs
  Padrão: Claude Code faz tudo sozinho

## MODO AUTO (--auto)
Delega para o orchestrator.mjs que executa pipeline completo:
```bash
node orchestrator.mjs "tarefa"
```

Pipeline automático:
1. Seed Gate: cristaliza tarefas vagas, classifica clareza 1-10
2. Implementação com contexto fresco
3. Gate 1: lint dinâmico + secrets check (scoped ao diff)
4. Gate 1.5: execução de testes (auto-detectado)
5. Gate 2: review P1/P2/P3
6. Se PASS: reporta sucesso
7. Se FAIL (< 3x): retry inteligente
8. Se FAIL (>= 3x) ou P1: escala pro dono

## FASE 1 - ENTENDER
- Ler CLAUDE.md para contexto global
- Identificar projeto na tabela de projetos
- Ler package.json, README, estrutura do projeto alvo

## FASE 2 - IMPACTO (OBRIGATÓRIO)
- Executar análise de impacto (/impacto)
- Se ALTO risco: PARAR e notificar. Aguardar aprovação.
- BANCO DE DADOS: qualquer mudança = ALTO

## FASE 3 - PLANEJAR
- Quebrar em subtarefas claras
- Classificar complexidade:
  - SIMPLES (1-3 arquivos) → Claude direto
  - MÉDIA (4-8 arquivos) → Claude com review
  - COMPLEXA (9+ arquivos) → Agent Team

## FASE 4 - BRANCH
- git checkout -b agent/[TAREFA] no projeto alvo

## FASE 5 - EXECUTAR
- Implementar seguindo o plano
- Padrão: Claude Code faz tudo

## FASE 6 - VALIDAR
- /ci → lint + testes + secrets scan
- Code review P1/P2/P3
- Zero P1 para prosseguir

## FASE 7 - ENTREGAR
- git commit com mensagem descritiva (feat:|fix:|chore:)
- git push + gh pr create
- Atualizar BACKLOG.md
