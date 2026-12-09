# Upstream

| | |
| --- | --- |
| Package | `@hugeicons/react` |
| Repository | https://github.com/hugeicons/hugeicons (`packages/react`) |
| Version | 1.1.9 |
| Tag | none; the npm tarball says `gitHead` f2a1abff1ca777038e003f4a365f6f97e47f2a0b, which is not in the public clone |
| Commit | 3365154e0ae2461fbfb6249b89649127207a4f9e (the commit that set version 1.1.9; `packages/react/src/HugeiconsIcon.tsx` last changed in 582ffde8c8e52a44be7b6e6779e506b58c1a3231 and equals the tarball's `dist/esm/HugeiconsIcon.js` once types are erased) |
| Licence | MIT (`LICENSE.md`, "Copyright (c) 2025 Hugeicons"). `PRO-LICENSE.md` covers only the paid `@hugeicons-pro/*` packs and is not used. |
| Icon data | `@hugeicons/core-free-icons` 4.2.3 (MIT), not copied and not a dependency of the package: the consumer brings the icon data; it is a devDependency here, for the tests and the comparison |
| Fetched on | 2026-12-08 |

## What was taken

| From upstream | To here | How |
| --- | --- | --- |
| `LICENSE.md` | `upstream/LICENSE` and the top of `LICENSE` | byte-identical |
| `packages/react/src/HugeiconsIcon.tsx` | `upstream/HugeiconsIcon.tsx` | byte-identical, for reading; the port is written from it |
| tests | nothing | upstream has no test for `packages/react` at this commit (checked with `git ls-files packages/react`) |

The tests of this repository are characterization tests written for the port: see `characterization/` in the README.

## How to check the copy

```sh
git clone https://github.com/hugeicons/hugeicons.git .cache/upstream
git -C .cache/upstream checkout 3365154e0ae2461fbfb6249b89649127207a4f9e
diff .cache/upstream/packages/react/src/HugeiconsIcon.tsx upstream/HugeiconsIcon.tsx
diff .cache/upstream/packages/react/LICENSE.md upstream/LICENSE
git -C .cache/upstream ls-files packages/react | grep -i -E "test|spec"
```
