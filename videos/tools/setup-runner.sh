#!/usr/bin/env bash
# Sets up a GitHub Actions runner to render the videos, for video-releases.yml and
# video-review.yml in .github/workflows.
# It takes from npm only what a video needs, not the whole site, and none of what voicing needs.
set -euo pipefail
# Each step takes seconds, but GitHub's own mirror of Ubuntu is at times so slow that one takes many minutes.
# So a step gets two minutes, then two more tries without that mirror.
try() {
  for _ in 1 2 3; do
    if timeout 120 "$@"; then return; fi
    sudo sed -i /azure/d /etc/apt/apt-mirrors.txt || true
    sudo dpkg --configure -a || true
  done
  echo "gave up on: $*" >&2; exit 1
}
cd "$(dirname "$0")/../.."
tools="$RUNNER_TEMP/tools"
lucide=$(node -p "require('./package-lock.json').packages['node_modules/lucide-react'].version")
try npm install --silent --no-audit --no-fund --legacy-peer-deps --prefix "$tools" "lucide-react@$lucide" gsap@3.15.1 playwright@1.63.0
mkdir -p node_modules ~/.cache/cpabear-videos
ln -sfn "$tools/node_modules/lucide-react" node_modules/lucide-react
cp "$tools/node_modules/gsap/dist/gsap.min.js" ~/.cache/cpabear-videos/
echo "NODE_PATH=$tools/node_modules" >> "$GITHUB_ENV"
try sudo env "PATH=$PATH" timeout 110 "$tools/node_modules/.bin/playwright" install-deps chromium
try "$tools/node_modules/.bin/playwright" install --only-shell chromium
command -v ffmpeg > /dev/null || try sudo timeout 110 apt-get install -y --no-install-recommends ffmpeg
# shellcheck disable=SC2046
try pip install --quiet $(grep -E '^(num2words|numpy|soundfile)' videos/requirements.txt)
