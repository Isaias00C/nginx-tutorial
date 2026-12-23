# nginx-tutorial

Projeto de estudo sobre Nginx: configurar um load balancer com `least_conn`, redirecionamento HTTP → HTTPS e terminação SSL na frente de múltiplas réplicas de uma aplicação Node.js.

## Estrutura

- `server.js` / `index.html` / `package.json` — aplicação Express simples que serve uma página estática e loga qual réplica atendeu a requisição.
- `Dockerfile` — imagem Node da aplicação.
- `docker-compose.yml` — sobe três réplicas da aplicação (`app1`, `app2`, `app3`), cada uma identificada por `APP_NAME` e exposta em uma porta diferente (3001, 3002, 3003).
- `nginx.conf` — configuração do Nginx:
  - upstream `nodejs_cluster` balanceando entre as 3 réplicas via `least_conn`;
  - servidor HTTPS (porta 443) com certificado SSL fazendo proxy para o upstream;
  - servidor HTTP (porta 8080) que redireciona (301) tudo para HTTPS.
- `deploy-nginx.sh` — copia `nginx.conf` para `/etc/nginx/nginx.conf`, valida (`nginx -t`) e recarrega/inicia o serviço Nginx local.

## Pré-requisitos

- Docker e Docker Compose
- Nginx instalado localmente (para usar o `deploy-nginx.sh`)
- Um certificado SSL autoassinado em `/home/isaias/nginx-certs/` (ou ajuste os caminhos em `nginx.conf`)

## Como rodar

1. Suba as três réplicas da aplicação:

   ```bash
   docker-compose up --build
   ```

   Isso expõe as réplicas em `localhost:3001`, `localhost:3002` e `localhost:3003`.

2. Aplique a configuração do Nginx (requer `sudo`):

   ```bash
   ./deploy-nginx.sh
   ```

3. Acesse:
   - `https://localhost` — tráfego balanceado entre as réplicas.
   - `http://localhost:8080` — redireciona automaticamente para HTTPS.

## Observação

Os certificados SSL referenciados em `nginx.conf` apontam para um caminho fixo (`/home/isaias/nginx-certs/`). Gere seu próprio certificado autoassinado ou ajuste o caminho antes de rodar `deploy-nginx.sh`.
