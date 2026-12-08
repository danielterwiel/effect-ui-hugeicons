# Oracle: the React original against the port

Written by `bun run oracle`. Both sides run in Chromium 156.0.8078.4, each in its own page, and are compared after mount and after every step.

Result: **PASS**

| Measure | Count |
| --- | --- |
| Scenarios hand-written | 148 |
| Scenarios generated (sequences run, shrinking included) | 25 |
| Steps compared | 281 |
| Mismatches | 0 |

## What is compared

Tags, every attribute (`role`, `aria-*`, `data-*` and the rest), text, the value and checked state of form controls, which element has focus, every callback with its arguments in order, the return value of every command, and uncaught errors.

- `class`: compared
- `style`: compared
- Generated ids are numbered by first appearance when they match: `:r[0-9a-z]+:`, `«r[0-9a-z]+»`, `_r_[0-9a-z]+_`

### Not compared

| What | Reason | Set by |
| --- | --- | --- |
| elements matching `head, script, style, link, template, noscript` | not rendered content | the kit |
| argument 0 of callback `onClick` | React passes a SyntheticEvent, Effect UI a plain payload; the call itself is compared | this repository |
| argument 0 of callback `onKeyDown` | React passes a SyntheticEvent, Effect UI a plain payload; the call itself is compared | this repository |
| attribute `style` on `svg[style=""]` | React leaves an empty style attribute on an element whose style properties were all removed; the port has no attribute then, and the two draw the same | this repository |

## Hand-written scenarios

| Scenario | Subject | Clock | Steps | Steps compared | Result |
| --- | --- | --- | --- | --- | --- |
| plain: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| plain: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| plain: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| plain: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| plain: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| plain: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| plain: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| plain: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| size16: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| size16: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| size16: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| size16: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| size16: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| size16: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| size16: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| size16: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| sizeText: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| sizeText: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| sizeText: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| sizeText: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| sizeText: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| sizeText: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| sizeText: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| sizeText: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| accessible: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| accessible: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| accessible: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| accessible: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| accessible: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| accessible: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| accessible: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| accessible: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| stroke: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| stroke: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| stroke: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| stroke: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| stroke: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| stroke: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| stroke: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| stroke: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| strokeAbsolute: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| strokeAbsolute: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| strokeAbsolute: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| strokeAbsolute: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| strokeAbsolute: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| strokeAbsolute: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| strokeAbsolute: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| strokeAbsolute: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| colors: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| colors: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| colors: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| colors: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| colors: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| colors: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| colors: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| colors: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| primary: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| primary: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| primary: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| primary: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| primary: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| primary: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| primary: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| primary: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| styled: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| styled: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| styled: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| styled: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| styled: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| styled: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| styled: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| styled: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| alt: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| alt: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| alt: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| alt: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| alt: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| alt: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| alt: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| alt: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| overrides: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| overrides: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| overrides: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| overrides: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| overrides: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| overrides: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| overrides: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| overrides: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| html: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| html: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| html: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| html: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| html: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| html: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| html: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| html: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| nan: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| nan: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| nan: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| nan: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| nan: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| nan: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| nan: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| nan: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| objects: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| objects: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| objects: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| objects: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| objects: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| objects: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| objects: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| objects: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| cssFloat: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| cssFloat: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| cssFloat: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| cssFloat: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| cssFloat: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| cssFloat: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| cssFloat: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| cssFloat: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| everything: icons 0 to 1699 | `icons` | real | 1 | 1 | equal |
| everything: icons 1700 to 3399 | `icons` | real | 1 | 1 | equal |
| everything: icons 3400 to 5099 | `icons` | real | 1 | 1 | equal |
| everything: icons 5100 to 6799 | `icons` | real | 1 | 1 | equal |
| everything: icons 6800 to 8499 | `icons` | real | 1 | 1 | equal |
| everything: icons 8500 to 10199 | `icons` | real | 1 | 1 | equal |
| everything: icons 10200 to 11899 | `icons` | real | 1 | 1 | equal |
| everything: icons 11900 to 13555 | `icons` | real | 1 | 1 | equal |
| plain: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| size16: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| sizeText: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| accessible: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| stroke: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| strokeAbsolute: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| colors: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| primary: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| styled: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| alt: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| altHidden: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| booleans: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| overrides: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| html: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| nan: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| objects: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| cssFloat: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| everything: the 1208 icons with an opacity, fill, transform, fill rule or a tag other than path | `icons` | real | 1 | 1 | equal |
| props change over time on 60 icons | `icons` | real | 19 | 19 | equal |
| handler props and ref on one icon | `clickable` | real | 6 | 6 | equal |

## Generated scenarios

Sequences are drawn with fast-check from the steps the repository lists. A failing sequence is shrunk to the shortest one that still differs.

| Scenario | Subject | Clock | Seed | Sequences asked | Sequences run | Longest | Steps compared | Shrinks | Result |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| random changes of props on 40 icons | `icons` | real | 20261208 | 25 | 25 | 8 | 110 | 0 | equal |
