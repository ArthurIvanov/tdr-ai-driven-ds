# Review: Button

**Roles:** Design System Engineer · Accessibility Specialist  
**Figma:** [Button `112334:139`](https://www.figma.com/design/LdO81YUBAaLBGr2jKHf3fD/TDR-01?node-id=112334-139)  
**Status:** isolated review — rules refresh 2026-12-11 (`a11y-*`, typography, spacing)

Matrix: [`docs/api-matrix.md`](../../../../docs/api-matrix.md) § Button.

---

## Accessibility (G-04)

| Topic | Spec |
|-------|------|
| **Role** | Native `button` |
| **Name** | From `children`; icon-only → consumer `aria-label` / `aria-labelledby` (R-05, D-21) |
| **Keys** | Enter / Space activate; blocked when `disabled` or `loading` |
| **ARIA** | `disabled` → native `disabled`; `loading` → `aria-busy` + `aria-disabled` (focus kept); decorative slots/spinner `aria-hidden` when label present |
| **Focus** | `:focus-visible` ring `box-shadow: 0 0 0 var(--tdr-2) var(--tdr-focus-ring)`; not removed without replacement (R-11) |
| **Motion** | Spinner respects `prefers-reduced-motion` |
| **HCM** | `forced-colors` + `prefers-contrast: more` |

---

## A11y checklist (R-*)

| ID | Result |
|----|--------|
| R-01, R-04, R-05, R-06, R-09, R-10, R-11 | OK |
| R-07, R-14, R-19, R-21*, R-23, R-24, R-25, R-26 | OK (*sizes via height/padding tokens; wrap enabled vs Figma nowrap — Adapt) |
| R-27…R-30 | Deferred to package CI / Storybook / axe |

---

## Typography (T-*)

**Проверено:** T-S-01…04, T-C-01…03

| Design (Figma) | Code token | Status |
|----------------|------------|--------|
| text/small/medium (base) | `--tdr-fontFamily-text` + `--tdr-fontSize-text-small` + `--tdr-fontWeight-medium` + `--tdr-lineHeight-small` | OK |
| component/extraSmall/medium (small) | `--tdr-fontFamily-component` + `--tdr-fontSize-component-extraSmall` + … | OK |
| component/small/medium (large) | `--tdr-fontSize-component-small` + … | OK |
| text/base/medium (extraLarge) | `--tdr-fontSize-text-base` + `--tdr-lineHeight-base` | OK |

**Отклонения:** ранее `line-height: 1.25` и `rem` literals → убраны (`LITERAL_IN_COMPONENT` fixed).  
Utility classes `.tdr-text-*` не подключены в CSS Module (допущение: vars эквивалентны).

---

## Spacing (S-*)

**Проверено:** S-S-*, S-U-01…03, S-C-01…04

| Role | Design | Code | Layer |
|------|--------|------|-------|
| gap | `component/close` = 4 | `--tdr-component-close` | component OK |
| padding-inline | paddings sm/lg/xl | `--tdr-paddings-*` | component OK |
| min-height | 24/32/40/48 | `--tdr-height-*` | component OK |
| min-width | 64 / 80 | `--tdr-64` / `--tdr-80` (primitive scale) | OK temporary |
| icon box | 16/20/24 | `--tdr-16` / `--tdr-20` / `--tdr-24` | OK temporary |
| radius | s / m | `--tdr-s` / `--tdr-m` | OK |

**Пробелы токенов (предложение Foundations):**

| Proposed | Role | Notes |
|----------|------|-------|
| `--tdr-button-min-width-small` | component | alias → `--tdr-64` |
| `--tdr-button-min-width` | component | alias → `--tdr-80` |
| `--tdr-icon-size-sm/md/lg` | component | alias → 16/20/24 |

**Роли:** gap только между детьми; padding только inline — OK. Layout tokens не используются внутри Button — OK.

---

## Open DS (кратко)

| DS | Take | Skip |
|----|------|------|
| Atlassian | `appearance` naming | ADS inventory |
| Base UI | native button + ref | asChild v1 |
| ShadCN / Chakra | loading / slots | CVA / style-props |
| Ant | danger appearance | Ant sizes |

---

## Preview

```bash
npx --yes serve . -p 5180
# → /apps/docs/review/button/demo.html
```

## Remaining before merge

1. Visual QA vs Figma (nowrap vs wrap).
2. Foundations: optional button/icon size component tokens.
3. `packages/components` + tests (axe, keyboard) + eslint-jsx-a11y (R-27…30).
4. Landed in `@tdr/components` + Storybook — this folder remains historical review notes.
