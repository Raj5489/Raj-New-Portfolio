# Test Plan — Raj Vankar Portfolio

## Scope
Smoke + unit coverage for the static portfolio: data integrity, validation helpers, the
Ask-Raj matcher, navigation, the contact form, and no browser console errors.

## Environment
- Node 22 (CI) / Node 24 (local), npm.
- Build: `npm run build` (tsc + Vite).
- Unit: Vitest + jsdom. E2E: Playwright (chromium) against the production preview (`vite preview` on :4173).

## Commands
| Command | Purpose |
|---|---|
| `npm run test` | Unit tests (Vitest) |
| `npm run test:watch` | Watch mode |
| `npm run test:e2e` | Playwright smoke tests (run `npm run build` first) |
| `npm run test:all` | Unit + e2e |
| `npm run lint` / `npm run typecheck` | Static checks (also run in CI before deploy) |

## Unit test cases (Vitest)

### `src/lib/validators.test.ts`
| ID | Case | Expected |
|---|---|---|
| U1 | `isEmail` valid vs invalid | true/false correctly |
| U2 | `isEmpty` with spaces | true |
| U3 | `minLength` on trimmed value | correct boolean |
| U4 | `normalizeText` collapses whitespace | `"a b"` |
| U5 | `sanitizeText` strips `< >` | angle brackets removed |

### `src/data/portfolio.test.ts`
| ID | Case | Expected |
|---|---|---|
| U6 | identity complete | name/email/socials/languages present |
| U7 | experience length & order | 3 roles, FlexiFunnels first |
| U8 | project slugs unique & well-formed | 3 projects, bullets ≥2 |
| U9 | skill groups non-empty | all groups have items |
| U10 | education/certs/achievements exist | counts > 0 |
| U11 | stats positive & labelled | ≥5 entries |
| U12 | contact topics include standard set | all four present |

### `src/lib/fuse.test.ts`
| ID | Case | Expected |
|---|---|---|
| U13 | FlexiFunnels question | answer contains "26" |
| U14 | tools question | non-trivial answer |
| U15 | education question | mentions "Parul" |
| U16 | gibberish | fallback answer |
| U17 | empty input | `""` |

## E2E smoke cases (Playwright)
| ID | Case | Assert |
|---|---|---|
| E1 | Page load | title matches, #home/#about/#projects/#contact visible, no console errors |
| E2 | Nav click | scrolls to #experience |
| E3 | Section dots | rail present |
| E4 | Form empty submit | field errors shown |
| E5 | Form valid submit | "Message sent!" success state |
| E6 | Ask Raj | sample question answered from data ("26 modules") |

## CI pipeline (GitHub Actions)
On push to `main`: install → lint → typecheck → Vitest → build → Playwright → upload `dist`
→ deploy to Pages. **Deploy only runs if every step above passes.**

## Results
- **Unit (Vitest):** 17 passed / 17 (validators 5, portfolio 7, fuse 5).
- **E2E (Playwright, chromium):** 6 passed / 6 (load, nav, dots, form validation, form success, Ask Raj).
- **Build:** ok (`tsc -b && vite build`).
- **Lint / Typecheck:** ok.
- **Branches:** `main` → GitHub Actions runs the same gates before deploying.
