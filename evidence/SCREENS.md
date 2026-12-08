# Screenshots: the React original against the port

Written by `bun run screens`. Each state is opened in a fresh agent-browser 0.45.0 session for each side, the steps are replayed, and the two screenshots are compared pixel by pixel.

Result: **PASS**

| Measure | Value |
| --- | --- |
| Screenshot pairs | 4 |
| Worst difference | 0.00% (initial) |
| Pairs over their allowance | 0 |

## Pairs

| State | Size | Pixels that differ | Difference | Allowed | Result |
| --- | --- | --- | --- | --- | --- |
| initial | 700x520 | 0 | 0.00% | 0% | identical |
| after the toggle | 700x520 | 0 | 0.00% | 0% | identical |
| toggled twice | 700x520 | 0 | 0.00% | 0% | identical |
| narrow page | 420x600 | 0 | 0.00% | 0% | identical |

## Images

| State | Original | Port | Difference |
| --- | --- | --- | --- |
| initial | ![original](initial.original.png) | ![port](initial.port.png) | ![difference](initial.diff.png) |
| after the toggle | ![original](after-the-toggle.original.png) | ![port](after-the-toggle.port.png) | ![difference](after-the-toggle.diff.png) |
| toggled twice | ![original](toggled-twice.original.png) | ![port](toggled-twice.port.png) | ![difference](toggled-twice.diff.png) |
| narrow page | ![original](narrow-page.original.png) | ![port](narrow-page.port.png) | ![difference](narrow-page.diff.png) |
