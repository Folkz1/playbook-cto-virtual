#!/usr/bin/env node
/**
 * Playbook CTO Virtual — Setup FREE (Simplificado)
 * Configura Claude Code como CTO virtual no seu projeto.
 *
 * Uso: node setup.mjs [--dir /caminho/projeto]
 *       node setup.mjs --name Jarbas --owner Diego --business "Automação B2B"
 */

import { createInterface } from 'readline';
import { writeFileSync, mkdirSync, existsSync, readFileSync, copyFileSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
function getArg(flag) {
  const i = process.argv.indexOf(flag);
  return i !== -1 ? process.argv[i + 1] : null;
}
const rl = createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise(r => rl.question(q, r));

function ensureDir(dir) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

function copyTemplate(src, dest) {
  if (existsSync(src)) {
    copyFileSync(src, dest);
    return true;
  }
  return false;
}

async function main() {
  console.log(`
╔══════════════════════════════════════════════════╗
║   Playbook CTO Virtual — Setup FREE             ║
║   Transforme o Claude Code no seu CTO virtual    ║
╚══════════════════════════════════════════════════╝
`);

  // --- Diretório alvo ---
  const targetDir = process.argv.includes('--dir')
    ? resolve(process.argv[process.argv.indexOf('--dir') + 1])
    : process.cwd();

  console.log(`Projeto: ${targetDir}\n`);

  // --- Config básica (aceita args CLI ou interativo) ---
  const name = getArg('--name') || (await ask('Nome do seu assistente (default: Jarbas): ')).trim() || 'Jarbas';
  const owner = getArg('--owner') || (await ask('Seu nome: ')).trim();
  const business = getArg('--business') || (await ask('Seu negócio (ex: "Consultoria tech", "SaaS B2B"): ')).trim();

  if (!owner) {
    console.log('\\nErro: Nome é obrigatório.');
    rl.close();
    process.exit(1);
  }

  console.log(`\nConfigurando ${name} como CTO virtual do ${owner}...\n`);

  // --- 1. CLAUDE.md ---
  const templateDir = join(__dirname, 'templates');
  let claudeContent = readFileSync(join(templateDir, 'CLAUDE.md'), 'utf-8');
  claudeContent = claudeContent
    .replace(/\{\{NOME_ASSISTENTE\}\}/g, name)
    .replace(/\{\{SEU_NOME\}\}/g, owner)
    .replace(/\{\{SEU_NEGOCIO\}\}/g, business);

  writeFileSync(join(targetDir, 'CLAUDE.md'), claudeContent);
  console.log('  ✅ CLAUDE.md');

  // --- 2. BACKLOG.md ---
  if (!existsSync(join(targetDir, 'BACKLOG.md'))) {
    writeFileSync(join(targetDir, 'BACKLOG.md'), `# Backlog

## ALTA (Prioridade — Receita/Urgente)
- [ ] Configurar ambiente de produção

## MÉDIA (Produtividade)
- [ ] Adicionar testes nas rotas principais

## BAIXA (Nice-to-have)
- [ ] Documentar API endpoints

## Em Andamento

## Concluídas
`);
    console.log('  ✅ BACKLOG.md');
  } else {
    console.log('  ⏭️  BACKLOG.md já existe, mantendo');
  }

  // --- 3. Skills ---
  const skills = ['backlog', 'impacto', 'ci', 'status'];
  for (const skill of skills) {
    const dest = join(targetDir, '.claude', 'skills', skill);
    ensureDir(dest);
    const src = join(templateDir, 'skills', skill, 'SKILL.md');
    if (copyTemplate(src, join(dest, 'SKILL.md'))) {
      console.log(`  ✅ skills/${skill}`);
    } else {
      console.log(`  ⚠️  Template não encontrado: ${skill}`);
    }
  }

  // --- 4. Hooks ---
  const hooks = ['session-start.sh', 'session-summary.sh', 'detect-credentials.sh'];
  const hooksDir = join(targetDir, '.claude', 'hooks');
  ensureDir(hooksDir);
  for (const hook of hooks) {
    const src = join(templateDir, 'hooks', hook);
    if (copyTemplate(src, join(hooksDir, hook))) {
      console.log(`  ✅ hooks/${hook}`);
    } else {
      console.log(`  ⚠️  Template não encontrado: ${hook}`);
    }
  }

  // --- 5. settings.json ---
  const settingsSrc = join(templateDir, 'settings.json');
  const settingsDest = join(targetDir, '.claude', 'settings.json');
  if (!existsSync(settingsDest)) {
    copyTemplate(settingsSrc, settingsDest);
    console.log('  ✅ settings.json');
  } else {
    console.log('  ⏭️  settings.json já existe, mantendo');
  }

  // --- 6. Salvar config ---
  writeFileSync(
    join(targetDir, '.playbook-config.json'),
    JSON.stringify({ name, owner, business, tier: 'free', version: '1.0.0', installedAt: new Date().toISOString() }, null, 2)
  );

  // --- Pronto! ---
  console.log(`
╔══════════════════════════════════════════════════╗
║   ✅ CTO Virtual configurado com sucesso!        ║
╚══════════════════════════════════════════════════╝

Próximos passos:
  1. cd ${targetDir}
  2. claude
  3. Diga "Bom dia" — o ${name} te dá o briefing!

Comandos disponíveis:
  /status   — visão geral do projeto
  /backlog  — gerenciar tarefas
  /impacto  — análise antes de mudanças
  /ci       — pipeline de qualidade

Quer mais poder? O Playbook PRO (R$50/mês) adiciona:
  /daily, /whatsapp, /proposta, /orquestrar, /youtube, /easypanel
  + 9 hooks avançados + pipeline autônomo + comunidade
  https://guyyfolkz.mbest.site/playbook
`);

  rl.close();
}

main().catch(err => {
  console.error('Erro:', err.message);
  rl.close();
  process.exit(1);
});
