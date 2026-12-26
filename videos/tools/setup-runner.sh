#!/usr/bin/env bash
# Sets up a GitHub Actions runner to render the videos, for .github/workflows/video-releases.yml.
# It takes from npm only what a video needs, not the whole site, and none of what voicing needs.
set -euo pipefail
# A download now and then hangs or fails, so each gets five minutes and three tries.
try() { for _ in 1 2 3; do if timeout 300 "$@"; then return; fi; sleep 10; done; echo "gave up on: $*" >&2; exit 1; }
cd "$(dirname "$0")/../.."
tools="$RUNNER_TEMP/tools"
lucide=$(node -p "require('./package-lock.json').packages['node_modules/lucide-react'].version")
try npm install --silent --no-audit --no-fund --legacy-peer-deps --prefix "$tools" "lucide-react@$lucide" gsap@3.15.1 playwright@1.63.0
mkdir -p node_modules ~/.cache/cpabear-videos
ln -sfn "$tools/node_modules/lucide-react" node_modules/lucide-react
cp "$tools/node_modules/gsap/dist/gsap.min.js" ~/.cache/cpabear-videos/
echo "NODE_PATH=$tools/node_modules" >> "$GITHUB_ENV"
echo 'Acquire::http::Timeout "20"; Acquire::Retries "5";' | sudo tee /etc/apt/apt.conf.d/99-do-not-hang > /dev/null
try sudo env "PATH=$PATH" timeout 280 "$tools/node_modules/.bin/playwright" install-deps chromium
try "$tools/node_modules/.bin/playwright" install --only-shell chromium
command -v ffmpeg > /dev/null || try sudo timeout 280 apt-get install -y --no-install-recommends ffmpeg
# shellcheck disable=SC2046
try pip install --quiet $(grep -E '^(num2words|numpy|soundfile)' videos/requirements.txt)
