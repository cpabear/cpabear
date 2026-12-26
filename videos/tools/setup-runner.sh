#!/usr/bin/env bash
# Sets up a GitHub Actions runner to render the videos, for .github/workflows/video-releases.yml.
# It takes from npm only what a video needs, not the whole site, and none of what voicing needs.
set -euo pipefail
cd "$(dirname "$0")/../.."
tools="$RUNNER_TEMP/tools"
lucide=$(node -p "require('./package-lock.json').packages['node_modules/lucide-react'].version")
npm install --silent --no-audit --no-fund --legacy-peer-deps --prefix "$tools" "lucide-react@$lucide" gsap@3.15.1 playwright@1.63.0
mkdir -p node_modules ~/.cache/cpabear-videos
ln -sfn "$tools/node_modules/lucide-react" node_modules/lucide-react
cp "$tools/node_modules/gsap/dist/gsap.min.js" ~/.cache/cpabear-videos/
echo "NODE_PATH=$tools/node_modules" >> "$GITHUB_ENV"
"$tools/node_modules/.bin/playwright" install --with-deps --only-shell chromium
command -v ffmpeg > /dev/null || sudo apt-get install -y --no-install-recommends ffmpeg
# shellcheck disable=SC2046
pip install --quiet $(grep -E '^(num2words|numpy|soundfile)' videos/requirements.txt)
