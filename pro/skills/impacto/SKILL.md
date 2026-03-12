# /impacto

Análise de impacto OBRIGATÓRIA antes de qualquer mudança no código.

## Uso
```
/impacto                        — analisar mudança planejada
/impacto "adicionar campo X"    — analisar mudança específica
```

## Checklist de Análise
1. **Arquivos afetados**: listar TODOS que serão modificados
2. **Dependências**: quem importa/require esses arquivos?
3. **Banco de dados**: tem migration? Altera dados existentes?
4. **Testes**: quais quebram? Quais criar?
5. **Config**: env vars, package.json, Docker, CI/CD afetados?
6. **APIs**: endpoints públicos mudam? Clientes afetados?

## Classificação de Risco
- **BAIXO**: arquivo isolado, sem dependências cruzadas → executa direto
- **MÉDIO**: múltiplos arquivos, testes existem e cobrem → executa + avisa
- **ALTO**: banco de dados, auth, pagamento, interface pública → PARA e aguarda aprovação

## Output Obrigatório
Gerar tabela resumo:
```
| Área      | Impacto              | Risco | Ação               |
|-----------|----------------------|-------|---------------------|
| Backend   | 3 rotas afetadas     | MÉDIO | Atualizar testes    |
| Banco     | ALTER TABLE users    | ALTO  | Aguardar aprovação  |
| Frontend  | 2 componentes        | BAIXO | Executar            |
| Config    | Nova env var         | BAIXO | Documentar          |
```

## Regras
- Se QUALQUER área é ALTO → parar e perguntar antes de prosseguir
- Banco de dados: SEMPRE classificar como ALTO
- Auth/pagamento: SEMPRE classificar como ALTO
- Mudanças em interface pública (API endpoints): ALTO
