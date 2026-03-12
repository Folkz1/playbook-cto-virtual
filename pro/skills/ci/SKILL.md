# /ci

Pipeline de CI local. Roda lint, typecheck, testes e scan de segredos.

## Uso
```
/ci          — rodar pipeline completo
/ci lint     — só lint
/ci test     — só testes
/ci secrets  — só scan de segredos
```

## Detecção Automática de Stack
1. Se `package.json` com script `lint` → `npm run lint`
2. Se `package.json` com script `test` → `npm test`
3. Se `tsconfig.json` existe → `npx tsc --noEmit`
4. Se `requirements.txt` ou `pyproject.toml` → `pytest`
5. Se `.eslintrc*` existe → `npx eslint .`
6. Se `Makefile` com target `test` → `make test`

## Pipeline
```
1. Lint ─────────► 2. TypeCheck ─────► 3. Testes ─────► 4. Secrets Scan
   (eslint/ruff)     (tsc/mypy)         (jest/pytest)     (regex diff)
```

## Secrets Scan
Verificar no `git diff` se não há segredos:
- API keys: `sk_*`, `AKIA*`, `ghp_*`, `gho_*`
- Tokens hardcoded em strings
- Senhas em texto (`password = "..."`)
- URLs de banco com credenciais (`postgres://user:pass@`)
- Chaves privadas (BEGIN RSA/EC PRIVATE KEY)

## Output
```
── Pipeline CI Local ──────────────
  1/4 Lint................ ✅ PASS
  2/4 TypeCheck........... ✅ PASS
  3/4 Testes.............. ✅ PASS (47/47)
  4/4 Secrets Scan........ ✅ PASS
── Resultado: PASS ────────────────
```

Se QUALQUER etapa falhar: mostrar detalhes do erro e sugestão de fix.
