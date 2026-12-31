#!/bin/bash
cd "$(dirname "$0")" || exit 1
if ! /usr/bin/env python3 -c 'pass' 2>/dev/null; then
  echo "Python 3 が見つかりません。ターミナルで xcode-select --install を実行してから、もう一度開いてください。"; read -r; exit 1
fi
exec /usr/bin/env python3 server.py
