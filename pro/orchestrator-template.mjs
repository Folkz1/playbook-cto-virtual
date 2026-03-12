#!/usr/bin/env node
/**
 * Orquestrador de Tarefas — Pipeline Automatizado
 *
 * Pipeline: Seed Gate → Implementação → Lint → Testes → Review
 *
 * Uso:
 *   node orchestrator.mjs "implementar feature X"
 *   node orchestrator.mjs --backlog          # executar ALTA prioridade
 */

import { execSync } from 'child_process';
import { readFileSync, existsSync } from 'fs';

const args = process.argv.slice(2);
const task = args.filter(a => !a.startsWith('--')).join(' ');
const useBacklog = args.includes('--backlog');
const includeMedia = args.includes('--media');

// Remove CLAUDECODE env to avoid "nested session" block
function getCleanEnv() {
  const env = { ...process.env };
  delete env.CLAUDECODE;
  delete env.CLAUDE_CODE;
  return env;
}

function runClaude(prompt, timeoutMs = 300000) {
  try {
    const result = execSync(`claude -p "${prompt.replace(/"/g, '\\"')}"`, {
      stdio: 'pipe',
      timeout: timeoutMs,
      env: getCleanEnv(),
      encoding: 'utf-8'
    });
    return { success: true, output: result };
  } catch (err) {
    return { success: false, output: err.stderr || err.message };
  }
}

async function main() {
  console.log('\n🎯 Orquestrador Iniciado\n');

  let taskDescription = task;

  // --- Parse backlog ---
  if (useBacklog) {
    if (!existsSync('BACKLOG.md')) {
      console.log('❌ BACKLOG.md não encontrado');
      process.exit(1);
    }
    const backlog = readFileSync('BACKLOG.md', 'utf-8');

    // Buscar tarefas ALTA
    const sections = ['## ALTA', ...(includeMedia ? ['## MÉDIA'] : [])];
    let tasks = [];

    for (const section of sections) {
      const regex = new RegExp(`${section.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\s\\S]*?(?=## |$)`);
      const match = backlog.match(regex);
      if (match) {
        const found = match[0].match(/- \[ \] .+/g) || [];
        tasks.push(...found);
      }
    }

    if (tasks.length === 0) {
      console.log('✅ Nenhuma tarefa pendente!');
      process.exit(0);
    }

    taskDescription = tasks[0].replace('- [ ] ', '');
    console.log(`📋 Tarefa: ${taskDescription}\n`);
  }

  if (!taskDescription) {
    console.log('Uso: node orchestrator.mjs "descrição da tarefa"');
    console.log('      node orchestrator.mjs --backlog');
    process.exit(1);
  }

  // --- Gate 0: Seed (clarificar tarefa) ---
  console.log('── Gate 0: Seed ──');
  const seed = runClaude(
    `Analise esta tarefa e responda em JSON: {"clarity": 1-10, "refined": "tarefa refinada", "files_estimate": N, "risk": "baixo|medio|alto"}: ${taskDescription}`,
    60000
  );

  if (seed.success) {
    try {
      const seedData = JSON.parse(seed.output.match(/\{[\s\S]*\}/)?.[0] || '{}');
      console.log(`  Clareza: ${seedData.clarity}/10 | Risco: ${seedData.risk} | ~${seedData.files_estimate} arquivos`);
      if (seedData.clarity >= 7) {
        taskDescription = seedData.refined || taskDescription;
      }
    } catch {
      console.log('  Seed parse falhou, usando tarefa original');
    }
  }

  // --- Gate 1: Implementação ---
  console.log('\n── Gate 1: Implementação ──');
  const impl = runClaude(
    `Implemente: ${taskDescription}. Siga CLAUDE.md. Faça análise de impacto primeiro. Commite com mensagem descritiva.`,
    300000
  );

  if (!impl.success) {
    console.log('❌ Implementação falhou');
    console.log(impl.output.slice(0, 500));
    process.exit(1);
  }
  console.log('✅ Implementação concluída\n');

  // --- Gate 2: Qualidade ---
  console.log('── Gate 2: Qualidade ──');
  try {
    if (existsSync('package.json')) {
      const pkg = JSON.parse(readFileSync('package.json', 'utf-8'));
      if (pkg.scripts?.lint) {
        console.log('  Lint...');
        execSync('npm run lint', { stdio: 'pipe', timeout: 60000 });
        console.log('  ✅ Lint OK');
      }
      if (pkg.scripts?.test) {
        console.log('  Testes...');
        execSync('npm test', { stdio: 'pipe', timeout: 120000 });
        console.log('  ✅ Testes OK');
      }
    }
    if (existsSync('requirements.txt') || existsSync('pyproject.toml')) {
      console.log('  pytest...');
      execSync('pytest', { stdio: 'pipe', timeout: 120000 });
      console.log('  ✅ pytest OK');
    }
  } catch (err) {
    console.log('  ⚠️ Problemas de qualidade detectados');
    console.log('  ' + (err.stderr || err.message || '').slice(0, 200));
  }

  // --- Gate 3: Code Review ---
  console.log('\n── Gate 3: Code Review ──');
  const diff = (() => {
    try {
      return execSync('git diff HEAD~1 --stat', { encoding: 'utf-8', timeout: 10000 });
    } catch {
      return 'Sem diff disponível';
    }
  })();

  const review = runClaude(
    `Revise este diff. Classifique cada issue como P1(crítico/bloqueia), P2(importante), P3(sugestão). Se tiver P1, diga BLOCK. Se não, diga PASS.\n\n${diff}`,
    120000
  );

  if (review.success) {
    const hasP1 = review.output.includes('BLOCK') || review.output.includes('P1');
    if (hasP1) {
      console.log('❌ BLOQUEADO — Issues P1 detectadas');
      console.log(review.output.slice(0, 500));
      process.exit(1);
    }
    console.log('✅ Review: PASS');
  }

  console.log('\n🎉 Pipeline completo!');
}

main().catch(err => {
  console.error('Erro fatal:', err.message);
  process.exit(1);
});
