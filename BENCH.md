# Bench: the React original against the port

Written by `bun run bench`. Chromium 156.0.8078.4, headless, 20 runs for each side of each case, every run on a fresh page, the two sides taking turns. A time is the case's script plus a forced layout, in milliseconds. A long task is a main-thread task over 50 ms, counted with a PerformanceObserver.

## Where the port is slower or larger

- SLOWER: first mount: port median 6.15 ms against 5.90 ms for the original (1.04x).
- SLOWER: mount 1,000 icons: port median 25.7 ms against 24.2 ms for the original (1.06x).
- SLOWER: mount 1,000 icons with props: port median 28.6 ms against 26.2 ms for the original (1.09x).
- LARGER: the minimal consumer bundle of the port is 63.3 kB gzip against 59.6 kB for the original (1.06x).

## Bundle size of a minimal consumer

Each side is one entry file that imports the package and mounts it once, bundled and minified with everything it needs.

| Side | Files | Bytes | Gzip bytes |
| --- | --- | --- | --- |
| original | 1 | 191199 (191.2 kB) | 59634 (59.6 kB) |
| port | 1 | 182125 (182.1 kB) | 63253 (63.3 kB) |

## Cases

| Case | Original median | Original spread | Port median | Port spread | Port against original | Long tasks, original | Long tasks, port |
| --- | --- | --- | --- | --- | --- | --- | --- |
| first mount (one icon) | 5.90 | 5.70 to 9.90, middle half 5.80 to 6.00 | 6.15 | 6.00 to 6.90, middle half 6.10 to 6.23 | 1.04x | 0 | 0 |
| mount 1,000 icons (1,000 different icons, default props, in one list) | 24.2 | 24.0 to 26.2, middle half 24.1 to 24.3 | 25.7 | 25.2 to 26.5, middle half 25.5 to 25.8 | 1.06x | 0 | 0 |
| mount 1,000 icons with props (size, class, style and aria attributes on each) | 26.2 | 25.8 to 26.9, middle half 26.0 to 26.3 | 28.6 | 28.2 to 29.9, middle half 28.5 to 28.7 | 1.09x | 0 | 0 |
| update 1,000 icons (mount, then 10 changes of size, the DOM read after each) | 61.5 | 60.8 to 64.2, middle half 60.9 to 61.6 | 61.1 | 60.4 to 67.1, middle half 60.7 to 61.4 | 0.99x | 20 in 20 of 20 runs, longest 64.0 ms | 20 in 20 of 20 runs, longest 67.0 ms |
