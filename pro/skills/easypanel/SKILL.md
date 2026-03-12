# /easypanel [ação] [args]

Gerencia serviços nos servidores EasyPanel. Deploy, env vars, domínios.

## Configuração
| Campo | Valor |
|-------|-------|
| IP | {{EASYPANEL_IP}} |
| API Key | {{EASYPANEL_API_KEY}} |
| Subdomain | {{EASYPANEL_SUBDOMAIN}} |

## Autenticação
- Header: `Authorization: Bearer {{API_KEY}}`
- Base URL: `https://{{SUBDOMAIN}}.easypanel.host/api/trpc/{procedure}`

## Ações

### listar
```
POST /api/trpc/projects.listProjectsAndServices
Body: {"json": {}}
```

### deploy <projeto> <serviço>
```
POST /api/trpc/services.app.deployService
Body: {"json": {"projectName": "x", "serviceName": "y"}}
```

### env <projeto> <serviço>
Gerenciar variáveis de ambiente.
```
POST /api/trpc/services.app.updateEnv
Body: {"json": {"projectName": "x", "serviceName": "y", "env": "KEY1=value1\nKEY2=value2"}}
```
**CRÍTICO: O campo é `env` (SINGULAR), NÃO `envs`!**

### dockerfile <projeto> <serviço>
Configurar Dockerfile inline como source.
```
POST /api/trpc/services.app.updateSourceDockerfile
Body: {"json": {"projectName": "x", "serviceName": "y", "dockerfile": "FROM node:22..."}}
```

### domínio <projeto> <serviço> <host>
```
POST /api/trpc/domains.createDomain
```

### inspect <projeto> <serviço>
```
GET /api/trpc/services.app.inspectService?input={"json":{"projectName":"x","serviceName":"y"}}
```

## Gotchas
- Campo env é `env` SINGULAR
- EasyPanel passa env vars como `--build-arg` no Docker build
- Para runtime: usar `ARG X` + `ENV X=${X}` no Dockerfile
- nixpacks.toml presente faz EasyPanel IGNORAR o Dockerfile
- ghcr.io é PRIVADO por padrão — source=image precisa auth
- Dockerfile inline com git clone é alternativa segura ao ghcr.io
