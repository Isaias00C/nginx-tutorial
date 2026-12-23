#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

sudo cp nginx.conf /etc/nginx/nginx.conf
sudo nginx -t
sudo service nginx reload 2>/dev/null || sudo service nginx start
