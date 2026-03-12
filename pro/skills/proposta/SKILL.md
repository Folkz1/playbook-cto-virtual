# /proposta [cliente] [descrição]

Gera propostas comerciais profissionais para serviços de automação B2B.

## Instruções

1. **Coletar informações**:
   - Nome do cliente e contato
   - O que o cliente pediu
   - Valor e condições de pagamento
   - Prazo estimado

2. **Gerar proposta** seguindo o template abaixo

3. **Salvar** em `propostas/<slug-cliente-projeto>.md`

4. **Enviar** via WhatsApp (skill /whatsapp) se configurado

## Template da Proposta

```markdown
# PROPOSTA COMERCIAL

**<Título descritivo da automação>**

---

**Cliente:** <Nome> - <Empresa>
**Contato:** <Telefone>
**Data:** <DD/MM/YYYY>
**Validade:** <+10 dias>

---

## O Problema

<2-3 linhas descrevendo a dor do cliente nas palavras DELE>

## A Solução

<1-2 linhas descrevendo a solução em linguagem simples>

---

## Escopo de Entrega

### 1. <Funcionalidade Principal>
- <Detalhe>
- <Detalhe>

### 2. <Segunda Funcionalidade>
- <Detalhe>

---

## Prazo de Entrega

**X a Y dias úteis** após confirmação do pagamento.

---

## Investimento

| | Valor |
|---|---|
| **Total** | **R$ X.XXX,00** |
| 1ª parcela (início) | R$ XXX,00 |
| 2ª parcela (entrega) | R$ XXX,00 |

**Forma de pagamento:** PIX ou transferência bancária.

---

## Próximos Passos

1. Confirmar a proposta respondendo esta mensagem
2. Pagamento da 1ª parcela
3. Início da construção

---

**{{SEU_NOME}}**
{{SEU_NEGOCIO}}
WhatsApp: {{SEU_TELEFONE}}
```

## Faixas de Preço (referência)

| Complexidade | Faixa |
|---|---|
| Bot WhatsApp simples | R$ 2.000 - 4.000 |
| Dashboard + IA | R$ 5.000 - 10.000 |
| Automação completa | R$ 8.000 - 15.000 |
| SaaS white-label | R$ 15.000 - 30.000 |

## Tom da Proposta
- Direto, sem juridiquês
- Foco no PROBLEMA do cliente (não na tecnologia)
- Linguagem simples, termos que o cliente usa
- SEMPRE listar o que NÃO está incluído
- Acentuação correta OBRIGATÓRIA
