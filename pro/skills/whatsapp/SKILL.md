# /whatsapp [ação] [args]

Controle completo do WhatsApp via Evolution API.

## Credenciais (configurar no setup)
- **URL**: {{EVOLUTION_API_URL}}
- **Key**: {{EVOLUTION_API_KEY}}
- **Instância**: {{EVOLUTION_INSTANCE}}

## Comandos

### Leitura
- `/whatsapp conversas` — Lista conversas recentes
- `/whatsapp mensagens [número|nome]` — Últimas mensagens de um contato
- `/whatsapp buscar [texto]` — Busca mensagens por conteúdo
- `/whatsapp status` — Status de conexão

### Envio
- `/whatsapp enviar [número] [texto]` — Envia texto
- `/whatsapp mídia [número] [url] [caption]` — Envia imagem/vídeo/doc
- `/whatsapp audio [número] [url]` — Envia áudio PTT

## API Reference (Evolution API v2)

### Mensagens (Envio)
```
POST /message/sendText/{instance}
Body: { "number": "5511999999999", "text": "msg", "delay": 1200 }

POST /message/sendMedia/{instance}
Body: { "number": "...", "mediatype": "image", "media": "url_or_base64", "caption": "..." }
```

### Chat (Leitura)
```
POST /chat/findChats/{instance}
Body: {}

POST /chat/findMessages/{instance}
Body: { "where": { "key": { "remoteJid": "...@s.whatsapp.net" } } }
```

## IMPORTANTE: UTF-8 no Windows
No Windows, curl via Bash QUEBRA caracteres UTF-8 (ç,ã,é viram ?).
SEMPRE usar Python urllib para enviar/receber mensagens:

```python
import urllib.request, json
url = '{{EVOLUTION_URL}}/message/sendText/{{INSTANCE}}'
payload = {'number': 'NUMERO', 'text': 'Mensagem com acentuação', 'delay': 1200}
data = json.dumps(payload, ensure_ascii=False).encode('utf-8')
req = urllib.request.Request(url, data=data, method='POST')
req.add_header('Content-Type', 'application/json; charset=utf-8')
req.add_header('apikey', '{{API_KEY}}')
resp = urllib.request.urlopen(req)
print(json.loads(resp.read().decode('utf-8')))
```

## Regras
- NUNCA enviar mensagem sem confirmação do dono (exceto teste)
- Não fazer spam ou bulk messaging
- Rate limit: max 1 msg/segundo
- SEMPRE verificar número antes de enviar
