# Session Handoff — Resume Pipeline & GitHub Profile Cleanup

Context for continuing this work in a new session (local or cloud).

## Repos involved

- `ashtonet/ashtonet.github.io` — personal portfolio site (React 19 + TypeScript + Vite, hash-based routing `#/page`) and the resume-variant pipeline. This repo.
- `ashtonet/ashtonet` — the GitHub profile README repo (shown on `github.com/ashtonet`). Cloned separately at `~/Desktop/ashtonet`.

## Resume variant pipeline (this repo)

Tailored LaTeX resumes live at `public/resume-*.tex`, compiled by GitHub Actions into `public/generated-pdfs/*.pdf`, served at `https://ashtonet.github.io/generated-pdfs/<name>.pdf`. None are linked from the site's React source — reachable only by direct URL.

**Every new variant must be wired into exactly 4 places, in lockstep:**
1. `scripts/build-tex-pdfs.sh` — `DOCS=(...)` array
2. `.github/workflows/generate-pdfs.yml` — both the `paths:` trigger list and the final `git add` line
3. `.githooks/pre-commit` — both the file list and the `git add` line
4. `.githooks/pre-push` — both the file list and the `git add` line

No local LaTeX compiler is installed, so local commits always print "Skipping local PDF generation/freshness check" — PDFs are only verified by fetching the live GitHub-Actions-built URL afterward (commit → push → poll Actions API → fetch PDF → check page count/whitespace with `pymupdf`).

**Core principle:** every resume bullet must be traceable to real, pre-existing content in `cv.tex`/`resume.tex`/other variants. Never fabricate skills, metrics, or experience. Proactively flag gaps to the user instead of overselling fit. When asked "are you confident," give direct, non-hedging answers that name the actual gap.

**Fill-out pattern:** if `grep -c "resumeItem{" public/resume-X.tex` and trailing whitespace (via pymupdf: `page.rect.height - max(b[3] for b in page.get_text('blocks'))`) are low relative to other variants (established range: ~11-17 bullets, ~40-106pt whitespace), add 1-2 more genuinely-backed bullets rather than inflating existing ones.

Variants built so far (all wired into the 4 points above): `resume-plaid-security`, `-plaid-backend`, `-plaid-fullstack`, `-plaid-ml-credit`, `-plaid-ds-credit`, `-jane-street-security`, `-data-engineer`, `-pdt-research-engineer`, `-airbnb-ml-engineer`, `-notion-research-engineer`, `-notion-growth-ds`, `-notion-infra-security`, `-openai-security-observability`, `-openai-codex-agent`, `-openai-observability`, `-salesforce-applied-research-engineer`.

No GitHub auth (`gh`, `GH_TOKEN`, `GITHUB_TOKEN`) is available in a fresh local session — CI status must be checked via unauthenticated `curl` against the public Actions API, and a stuck/failed run needs manual intervention by the user via the Actions UI.

## GitHub profile README (`ashtonet/ashtonet`, separate repo)

Recent work: refreshed the bio (dropped a stale "SDE I" level, fixed the M.S.E. end date which had passed — it's completed, not in progress), added a typing-animation header (`readme-typing-svg`, currently `width=750` after fixing a clipping bug on the longest line), added two separate badges (`ashtonet.github.io` → site root, `Portfolio` → `#/projects`), and a Featured Projects section linking `geoguessr-ai` and `invariant-learning-experiments` (NOT `virtual-memory-pager`, removed per request).

### Repo rename/cleanup project (in progress, many still pending manual action by the user)

Cryptic course-numbered repo names are being renamed to descriptive ones. Renamed so far: `Geoguessr442`→`geoguessr-ai`, `ECE_553_Final_Project`→`invariant-learning-experiments`, `482p4`→`virtual-memory-pager` **(this one is WRONG — see below)**.

**Known error to fix:** `482p4` actually contains the *networked file server* code (`FileServer.h`, socket/directory management), not the virtual memory pager. The real pager (`vm_pager.cpp`, `Clock.h`, swap/eviction tests) is in `482p3`. Correct fix: rename `virtual-memory-pager` (currently 482p4) → `networked-file-server`, and rename `482p3` → `virtual-memory-pager`.

**Also misnamed:** `482p1` was renamed to `os-thread-library`, but the actual thread-library *implementation* (`thread.cpp`, `mutex.cpp`, `cv.cpp`) is in `482p2`; `482p1` only has the interface header + prebuilt `.o` files plus application demos (pizza-delivery producer/consumer sim, ping-pong). Correct fix: `482p1` → `concurrent-pizza-delivery-sim`, `482p2` → `os-thread-library`.

Proposed names agreed but not yet applied by the user (all require manual GitHub Settings → rename, no API access available):
- `EECS_281_P1_3D_Puzzle_Solver` → `3d-puzzle-solver`
- `EECS_281_P2_PQ_Zombies` → `priority-queue-implementations`
- `EECS_281_P3_Bank` → `bank-transaction-simulator`
- `EECS_281_P4_ZOO` → `traveling-salesman-solver`
- `EECS_280_P1` → `csv-statistics-library` (or `tsv-statistics-library`, data is tab-separated — undecided)
- `p4-web` → `office-hours-queue-server`
- `p1-insta485-static` → `instagram-clone-static-site`
- `p3-euchre` → `euchre-card-game`
- `EECS_370_p1` → `lc2k-assembler-simulator`
- `EECS_370_p2` → `lc2k-linker`
- `EECS_370_p3` → `lc2k-pipeline-simulator`
- `EECS_370_p4` → `lc2k-cache-simulator`
- `eecs498p1` → `quantum-circuit-simulator`
- `eecs498p2` → `grovers-algorithm-sat-solver`
- `eecs498p3` → `quantum-error-correction`

**Other open items:**
- `eecs498p2` and `eecs498p3` each have a **434MB committed Python venv** (`env/`) in git history — never resolved whether to strip it or leave it.
- `gitDummy` — private repo, unknown contents, user was going to check before deciding delete vs. keep.
- `mdst` — unknown contents, rename undecided.
- `camping-simulator` — confirmed to be just a marketing/landing website (HTML5UP template) for a VR camping-safety-training sim, not the sim itself. Team: Ashton Thomas, Charles Vu, Justin Lo, Scott Gilbert, Shawn Halimman. User hasn't said whether to rename to something like `camping-simulator-website` for accuracy, or whether there's a separate repo with the actual VR project.
- `EECS_559_Final_Project` — archived (was empty, no content).
- 9 old coursework/discussion repos already archived AND made private: `hw2-2022`, `hw3-2023`, `hw7-2022`, `homework5-2023`, `339_hw4`, `339week3`, `Week-3-Discussion`, `SI-339-discussion1`, `SI-339-Discussion-1`.

### READMEs written so far (real content pulled from actual repo code, not assumed)

- `geoguessr-ai`: team project (Ashton Thomas, Claire O'Neill, Sushrita Rakshit, Emre Hayir) — ResNet-50 fine-tune regressing to lat/lon coordinates, custom weighted MSE loss, haversine-distance eval. EECS 442 final project.
- `invariant-learning-experiments`: team project (Ashton Thomas, Devashish Juyal, Marko Veljanovski) — ERM/IRM/IRM-Games implemented from scratch in NumPy, tested on Colored MNIST, a synthetic IRM-paper replication, and real finance data (yfinance). Real results pulled from output logs showing ERM's catastrophic test-time collapse vs. IRM's stability. Note: this repo's original README was corrupted (UTF-16 encoded gibberish) — when editing files in this repo, check encoding with `file <path>` before trusting `cat` output.

Still need real READMEs if these get featured/renamed: most of the EECS_281/370/498/482 repos above only have a one-line auto-generated README stub.

## SSH access note

A working SSH alias (`git@github.com-ashtonet:ashtonet/<repo>.git`) already has push access to all of this account's repos, including private ones — confirmed by successfully cloning the private `eecs498p1` without any `gh` auth. Use this instead of trying `gh` (which has no credentials in a fresh session).
