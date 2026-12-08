# Bench: the React original against the port

Written by `bun run bench`. Chromium 156.0.8078.4, headless, 20 runs for each side of each case, every run on a fresh page, the two sides taking turns. A time is the case's script plus a forced layout, in milliseconds. A long task is a main-thread task over 50 ms, counted with a PerformanceObserver.

## Where the port is slower or larger

- SLOWER: first mount: port median 6.35 ms against 6.05 ms for the original (1.05x).
- SLOWER: mount 1,000 icons: port median 26.7 ms against 25.3 ms for the original (1.06x).
- SLOWER: mount 1,000 icons with props: port median 29.8 ms against 26.9 ms for the original (1.11x).
- SLOWER: update 1,000 icons: port median 67.6 ms against 63.5 ms for the original (1.06x).
- LARGER: the minimal consumer bundle of the port is 67.2 kB gzip against 59.6 kB for the original (1.13x).

## Bundle size of a minimal consumer

Each side is one entry file that imports the package and mounts it once, bundled and minified with everything it needs.

| Side | Files | Bytes | Gzip bytes |
| --- | --- | --- | --- |
| original | 1 | 191199 (191.2 kB) | 59634 (59.6 kB) |
| port | 1 | 193595 (193.6 kB) | 67165 (67.2 kB) |

## Cases

| Case | Original median | Original spread | Port median | Port spread | Port against original | Long tasks, original | Long tasks, port |
| --- | --- | --- | --- | --- | --- | --- | --- |
| first mount (one icon) | 6.05 | 5.70 to 6.70, middle half 5.80 to 6.30 | 6.35 | 6.00 to 7.20, middle half 6.10 to 6.60 | 1.05x | 0 | 0 |
| mount 1,000 icons (1,000 different icons, default props, in one list) | 25.3 | 24.2 to 29.0, middle half 24.8 to 25.7 | 26.7 | 25.5 to 37.8, middle half 26.4 to 27.4 | 1.06x | 0 | 0 |
| mount 1,000 icons with props (size, class, style and aria attributes on each) | 26.9 | 26.5 to 28.0, middle half 26.8 to 27.0 | 29.8 | 29.4 to 30.7, middle half 29.7 to 30.0 | 1.11x | 0 | 0 |
| update 1,000 icons (mount, then 10 changes of size, the DOM read after each) | 63.5 | 62.5 to 80.8, middle half 62.9 to 66.0 | 67.6 | 66.4 to 111.5, middle half 67.1 to 68.6 | 1.06x | 20 in 20 of 20 runs, longest 80.0 ms | 20 in 20 of 20 runs, longest 111.0 ms |
