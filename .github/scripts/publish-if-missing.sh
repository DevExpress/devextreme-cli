#!/usr/bin/env bash
# Publishes a package unless the same name@version already exists in the target registry.
# Makes publish steps safe to re-run after a partial failure.
#
# Usage: publish-if-missing.sh <package.tgz | package-dir> [pnpm publish args...]
set -euo pipefail

target="$1"
shift

if [[ -d "$target" ]]; then
  manifest="$(cat "$target/package.json")"
else
  manifest="$(tar -xzOf "$target" package/package.json)"
fi

name="$(jq -er '.name' <<<"$manifest")"
version="$(jq -er '.version' <<<"$manifest")"
registry="$(jq -r '.publishConfig.registry // "https://registry.npmjs.org/"' <<<"$manifest")"

# Any failure here (404, network, auth) means "not confirmed as published": fall through to publish.
published="$(pnpm view "$name@$version" version --json --registry "$registry" 2>/dev/null \
  | jq -r 'if type == "array" then .[-1] else . end' 2>/dev/null || true)"

if [[ "$published" == "$version" ]]; then
  echo "::notice::$name@$version is already published to $registry, skipping"
  exit 0
fi

if [[ -d "$target" ]]; then
  cd "$target"
  pnpm publish "$@"
else
  pnpm publish "$target" "$@"
fi
