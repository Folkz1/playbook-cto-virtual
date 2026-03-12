# /video [descrição] [--site URL] [--voice VOICE_ID]

Cria vídeos profissionais com Remotion + ElevenLabs. Narração PT-BR, motion graphics, fotos reais.

## Pré-requisitos
```bash
npm install remotion @remotion/cli @remotion/player react react-dom typescript
```

## Pipeline Completo (7 etapas)

### 1. CONTEÚDO
Extrair conteúdo da fonte (site, documento, vídeo YouTube).
**REGRA**: Nunca inventar conteúdo. Usar texto REAL da fonte.

### 2. ASSETS
Baixar imagens/logos do site fonte. Salvar em `public/images/`.
**CRÍTICO**: Usar fotos REAIS. Nunca IA generativa para assets.

### 3. SCRIPT (Copy Profissional)
Framework AIDA:
1. **Attention**: Pergunta provocativa ou dado chocante
2. **Interest**: Problema agitado com estatísticas
3. **Desire**: Solução com prova social
4. **Action**: CTA claro com urgência

### 4. ÁUDIO SEGMENTADO
**NUNCA gerar áudio único longo.** Sempre segmentar por cena.

ElevenLabs Config:
- Endpoint: `POST /v1/text-to-speech/{voice_id}?output_format=mp3_44100_128`
- Model: `eleven_multilingual_v2` (obrigatório para PT-BR)
- Voice settings: `stability: 0.65, similarity_boost: 0.8, style: 0.25`

Calcular duração: `durationSec = (fileSize * 8) / 128000`
Gap de 500ms entre segmentos.

### 5. COMPOSIÇÃO REMOTION
- Resolução: 1920x1080 (landscape) ou 1080x1920 (vertical)
- FPS: 30
- Sincronização: scene start = audio start - 15 frames

### 6. RENDER
```bash
npx remotion render src/index.ts CompositionId public/output.mp4
```

### 7. ITERAÇÃO
Ajustes comuns: timing, voz, texto, B-roll, screenshots.

## Custos
- ElevenLabs TTS: ~R$0.30-0.80 por narração
- Remotion: grátis (open source)
- **Total por vídeo: < R$1.00**

## Regras
- Textos SEMPRE com acentuação PT-BR correta
- NUNCA usar geradores de imagem IA para assets
- Screenshots reais, fotos reais, banco público (Unsplash/Pexels)
