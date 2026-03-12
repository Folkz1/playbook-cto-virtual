#!/usr/bin/env node
/**
 * Playbook CTO Virtual — Setup PRO (Completo)
 * Configura Claude Code como CTO virtual com todos os módulos.
 *
 * Uso: node setup.mjs [--dir /caminho/projeto] [--update]
 */

import { createInterface } from 'readline';
import { writeFileSync, mkdirSync, existsSync, readFileSync, copyFileSync, readdirSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rl = createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise(r => rl.question(q, r));
const isUpdate = process.argv.includes('--update');
const allModules = process.argv.includes('--all');
function getArg(flag) {
  const i = process.argv.indexOf(flag);
  return i !== -1 ? process.argv[i + 1] : null;
}

function ensureDir(dir) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  if (!existsSync(src)) return 0;
  ensureDir(dest);
  let count = 0;
  for (const item of readdirSync(src, { withFileTypes: true })) {
    const srcPath = join(src, item.name);
    const destPath = join(dest, item.name);
    if (item.isDirectory()) {
      count += copyDir(srcPath, destPath);
    } else {
      copyFileSync(srcPath, destPath);
      count++;
    }
  }
  return count;
}

async function main() {
  console.log(`
╔══════════════════════════════════════════════════╗
║   Playbook CTO Virtual — Setup PRO              ║
║   Todos os módulos + pipeline autônomo           ║
╚══════════════════════════════════════════════════╝
`);

  const targetDir = process.argv.includes('--dir')
    ? resolve(process.argv[process.argv.indexOf('--dir') + 1])
    : process.cwd();

  console.log(`Projeto: ${targetDir}\n`);

  let config;

  if (isUpdate && existsSync(join(targetDir, '.playbook-config.json'))) {
    config = JSON.parse(readFileSync(join(targetDir, '.playbook-config.json'), 'utf-8'));
    console.log(`Atualizando configuração de ${config.name} (mantendo suas customizações)...\n`);
  } else {
    config = {
      name: getArg('--name') || (await ask('Nome do seu assistente (default: Jarbas): ')).trim() || 'Jarbas',
      owner: getArg('--owner') || (await ask('Seu nome: ')).trim(),
      business: getArg('--business') || (await ask('Seu negócio: ')).trim(),
      phone: getArg('--phone') || (await ask('Seu WhatsApp (ex: 5511999999999): ')).trim(),
      modules: {},
      credentials: {}
    };

    if (!config.owner) {
      console.log('\nErro: Nome é obrigatório.');
      rl.close();
      process.exit(1);
    }

    // --- Módulos ---
    if (allModules) {
      config.modules = { whatsapp: true, propostas: true, orchestrator: true, youtube: true, easypanel: true, n8n: true, video: true, orquestra: true };
      console.log('\n── Todos os módulos ativados (--all) ──');
    } else {
      console.log('\n── Módulos PRO ──────────────────────────────');
      console.log('Fundação e Projetos são sempre ativados.\n');

      config.modules.whatsapp = (await ask('Ativar WhatsApp (Evolution API)? (S/n): ')).toLowerCase() !== 'n';
      config.modules.propostas = (await ask('Ativar Propostas comerciais? (S/n): ')).toLowerCase() !== 'n';
      config.modules.orchestrator = (await ask('Ativar Orquestrador multi-agente? (S/n): ')).toLowerCase() !== 'n';
      config.modules.youtube = (await ask('Ativar YouTube analytics? (S/n): ')).toLowerCase() !== 'n';
      config.modules.easypanel = (await ask('Ativar EasyPanel deploy? (s/N): ')).toLowerCase() === 's';
      config.modules.n8n = (await ask('Ativar N8N workflow manager? (s/N): ')).toLowerCase() === 's';
      config.modules.video = (await ask('Ativar Vídeo (Remotion + ElevenLabs)? (s/N): ')).toLowerCase() === 's';
      config.modules.orquestra = (await ask('Ativar Orquestra backend? (s/N): ')).toLowerCase() === 's';
    }

    // --- Credenciais (skip se --all sem credenciais) ---
    if (!allModules && config.modules.whatsapp) {
      console.log('\n── Credenciais WhatsApp ─────────────────────');
      config.credentials.evolution_url = await ask('URL Evolution API: ');
      config.credentials.evolution_key = await ask('API Key: ');
      config.credentials.evolution_instance = await ask('Instância: ');
    }

    if (!allModules && config.modules.easypanel) {
      console.log('\n── Credenciais EasyPanel ────────────────────');
      config.credentials.easypanel_ip = await ask('IP do servidor: ');
      config.credentials.easypanel_key = await ask('API Key: ');
      config.credentials.easypanel_subdomain = await ask('Subdomain: ');
    }

    if (!allModules && config.modules.n8n) {
      console.log('\n── Credenciais N8N ─────────────────────────');
      config.credentials.n8n_url = await ask('URL N8N: ');
      config.credentials.n8n_key = await ask('API Key: ');
    }

    if (!allModules && config.modules.orquestra) {
      console.log('\n── Credenciais Orquestra ────────────────────');
      config.credentials.orquestra_url = await ask('URL Backend: ');
      config.credentials.orquestra_token = await ask('Token: ');
    }

    if (!allModules && config.modules.video) {
      console.log('\n── Credenciais ElevenLabs ───────────────────');
      config.credentials.elevenlabs_key = await ask('API Key ElevenLabs: ');
    }
  }

  console.log(`\nConfigurando ${config.name}...\n`);

  const templateDir = join(__dirname, 'templates');

  // --- 1. CLAUDE.md (só se não é update ou não existe) ---
  if (!isUpdate || !existsSync(join(targetDir, 'CLAUDE.md'))) {
    const freeTemplateDir = join(__dirname, '..', 'free', 'templates');
    let claudeContent = readFileSync(join(freeTemplateDir, 'CLAUDE.md'), 'utf-8');
    claudeContent = claudeContent
      .replace(/\{\{NOME_ASSISTENTE\}\}/g, config.name)
      .replace(/\{\{SEU_NOME\}\}/g, config.owner)
      .replace(/\{\{SEU_NEGOCIO\}\}/g, config.business);

    // Adicionar módulos ativos
    const activeModules = Object.entries(config.modules)
      .filter(([_, v]) => v)
      .map(([k]) => `- ${k.charAt(0).toUpperCase() + k.slice(1)}`)
      .join('\n');

    claudeContent += `\n## Módulos Ativos\n${activeModules}\n`;
    writeFileSync(join(targetDir, 'CLAUDE.md'), claudeContent);
    console.log('  ✅ CLAUDE.md');
  } else {
    console.log('  ⏭️  CLAUDE.md existente mantido');
  }

  // --- 2. BACKLOG.md ---
  if (!existsSync(join(targetDir, 'BACKLOG.md'))) {
    writeFileSync(join(targetDir, 'BACKLOG.md'), `# Backlog\n\n## ALTA (Prioridade)\n- [ ] Configurar ambiente\n\n## MÉDIA\n- [ ] Testes\n\n## BAIXA\n- [ ] Docs\n\n## Concluídas\n`);
    console.log('  ✅ BACKLOG.md');
  }

  // --- 3. Skills (todas do PRO) ---
  const allSkills = ['backlog', 'impacto', 'ci', 'status', 'daily', 'whatsapp', 'proposta', 'orquestrar', 'youtube', 'easypanel', 'pesquisar', 'orquestra', 'n8n', 'video'];

  for (const skill of allSkills) {
    // Pular skills de módulos não ativados
    const moduleMap = { whatsapp: 'whatsapp', proposta: 'propostas', orquestrar: 'orchestrator', youtube: 'youtube', easypanel: 'easypanel', n8n: 'n8n', video: 'video', orquestra: 'orquestra' };
    if (moduleMap[skill] && !config.modules[moduleMap[skill]]) continue;

    const dest = join(targetDir, '.claude', 'skills', skill);
    ensureDir(dest);

    // Tentar PRO template primeiro, depois FREE
    const proSrc = join(templateDir, 'skills', skill, 'SKILL.md');
    const freeSrc = join(__dirname, '..', 'free', 'templates', 'skills', skill, 'SKILL.md');
    const src = existsSync(proSrc) ? proSrc : freeSrc;

    if (existsSync(src)) {
      let content = readFileSync(src, 'utf-8');
      // Substituir placeholders
      content = content
        .replace(/\{\{EVOLUTION_URL\}\}/g, config.credentials?.evolution_url || 'CONFIGURAR')
        .replace(/\{\{EVOLUTION_API_URL\}\}/g, config.credentials?.evolution_url || 'CONFIGURAR')
        .replace(/\{\{EVOLUTION_API_KEY\}\}/g, config.credentials?.evolution_key || 'CONFIGURAR')
        .replace(/\{\{EVOLUTION_INSTANCE\}\}/g, config.credentials?.evolution_instance || 'CONFIGURAR')
        .replace(/\{\{INSTANCE\}\}/g, config.credentials?.evolution_instance || 'CONFIGURAR')
        .replace(/\{\{API_KEY\}\}/g, config.credentials?.evolution_key || 'CONFIGURAR')
        .replace(/\{\{EASYPANEL_IP\}\}/g, config.credentials?.easypanel_ip || 'CONFIGURAR')
        .replace(/\{\{EASYPANEL_API_KEY\}\}/g, config.credentials?.easypanel_key || 'CONFIGURAR')
        .replace(/\{\{EASYPANEL_SUBDOMAIN\}\}/g, config.credentials?.easypanel_subdomain || 'CONFIGURAR')
        .replace(/\{\{N8N_URL\}\}/g, config.credentials?.n8n_url || 'CONFIGURAR')
        .replace(/\{\{N8N_API_KEY\}\}/g, config.credentials?.n8n_key || 'CONFIGURAR')
        .replace(/\{\{ORQUESTRA_URL\}\}/g, config.credentials?.orquestra_url || 'CONFIGURAR')
        .replace(/\{\{ORQUESTRA_TOKEN\}\}/g, config.credentials?.orquestra_token || 'CONFIGURAR')
        .replace(/\{\{SEU_NOME\}\}/g, config.owner || '')
        .replace(/\{\{SEU_NEGOCIO\}\}/g, config.business || '')
        .replace(/\{\{SEU_TELEFONE\}\}/g, config.phone || '')
        .replace(/\{\{NOME\}\}/g, config.owner || '');
      writeFileSync(join(dest, 'SKILL.md'), content);
      console.log(`  ✅ skills/${skill}`);
    }
  }

  // --- 4. Hooks (todos os 9) ---
  const hooksDir = join(targetDir, '.claude', 'hooks');
  ensureDir(hooksDir);

  const hookSources = [
    join(__dirname, '..', 'free', 'templates', 'hooks'),
    join(templateDir, 'hooks')
  ];

  for (const hookDir of hookSources) {
    if (!existsSync(hookDir)) continue;
    for (const file of readdirSync(hookDir)) {
      if (file.endsWith('.sh')) {
        copyFileSync(join(hookDir, file), join(hooksDir, file));
        console.log(`  ✅ hooks/${file}`);
      }
    }
  }

  // --- 5. settings.json ---
  const hooks = {
    SessionStart: [{ type: 'command', command: 'bash .claude/hooks/session-start.sh', timeout: 20000 }],
    Stop: [{ type: 'command', command: 'bash .claude/hooks/session-summary.sh', timeout: 15000 }],
    UserPromptSubmit: [
      { type: 'command', command: 'bash .claude/hooks/detect-credentials.sh', timeout: 10000 },
      { type: 'command', command: 'bash .claude/hooks/instructions-loaded.sh', timeout: 5000 }
    ],
    PreCompact: [{ type: 'command', command: 'bash .claude/hooks/precompact.sh', timeout: 10000 }]
  };

  if (config.modules.orquestra) {
    hooks.PostToolUse = [
      { type: 'command', command: 'bash .claude/hooks/sync-orquestra.sh', timeout: 15000 },
      { type: 'command', command: 'bash .claude/hooks/sync-decisions.sh', timeout: 10000 }
    ];
    hooks.PostToolUseFailure = [{ type: 'command', command: 'bash .claude/hooks/failure-log.sh', timeout: 10000 }];
    hooks.SubagentStop = [{ type: 'command', command: 'bash .claude/hooks/subagent-stop.sh', timeout: 10000 }];
  }

  const allowList = [
    'Bash(git *)', 'Bash(npm *)', 'Bash(node *)', 'Bash(gh *)',
    'Bash(python *)', 'Bash(curl *)',
    'Bash(ls *)', 'Bash(cat *)', 'Bash(mkdir *)', 'Bash(cp *)',
    'Bash(mv *)', 'Bash(rm *)', 'Bash(pwd)', 'Bash(echo *)',
    'Bash(PYTHONIOENCODING=* python *)', 'Bash(PYTHONUTF8=* python *)'
  ];

  const settings = {
    permissions: {
      allow: allowList,
      deny: ['Bash(rm -rf /)', 'Bash(*--force*)', 'Bash(*--no-verify*)']
    },
    hooks
  };

  writeFileSync(join(targetDir, '.claude', 'settings.json'), JSON.stringify(settings, null, 2));
  console.log('  ✅ settings.json');

  // --- 6. Orchestrator (se ativado) ---
  if (config.modules.orchestrator) {
    const orchSrc = join(__dirname, 'orchestrator-template.mjs');
    if (existsSync(orchSrc)) {
      copyFileSync(orchSrc, join(targetDir, 'orchestrator.mjs'));
    }
    console.log('  ✅ orchestrator.mjs');
  }

  // --- 7. Salvar config ---
  config.tier = 'pro';
  config.version = '1.0.0';
  config.updatedAt = new Date().toISOString();
  writeFileSync(join(targetDir, '.playbook-config.json'), JSON.stringify(config, null, 2));

  // --- Pronto ---
  const activeModules = Object.entries(config.modules).filter(([_, v]) => v).map(([k]) => k);

  console.log(`
╔══════════════════════════════════════════════════╗
║   ✅ CTO Virtual PRO configurado!                ║
╚══════════════════════════════════════════════════╝

Módulos ativos: ${activeModules.join(', ')}

Próximos passos:
  1. cd ${targetDir}
  2. claude
  3. /daily — briefing matinal
  4. /status — visão geral
  5. /backlog — tarefas pendentes

${config.modules.whatsapp ? '  /whatsapp — mensagens\n' : ''}\
${config.modules.orchestrator ? '  node orchestrator.mjs "tarefa" — pipeline autônomo\n' : ''}\
${config.modules.video ? '  /video "título" — criar vídeo com Remotion\n' : ''}\

Documentação:
  ARCHITECTURE.md — diagrama do sistema
  TROUBLESHOOTING.md — erros comuns
`);

  rl.close();
}

main().catch(err => {
  console.error('Erro:', err.message);
  rl.close();
  process.exit(1);
});
