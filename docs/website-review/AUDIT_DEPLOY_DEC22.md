# December 22 website review — repository and deployment audit

Audited December 30, 2026 against [the staging alias](https://wallprotectsolutions.vercel.app). Paths below are relative to the Next.js repository. “Live” means visible on that alias.

## Summary

The strongest explanation for Beau seeing unchanged pages is that the last website change was merged on December 15. The refreshed production-branch candidate and the working branch contain identical files. The only uncommitted work is review material.  
Staging serves the December review content with unconfirmed records visible. Its complete search JSON matches the current source built with the preview flag enabled. The Vercel deployment-to-commit mapping remains Unknown.  

1. Verify the live deployment ID and Git SHA in Vercel, then track the December 22 fixes as a new change against that baseline.
2. Have Beau approve the healthcare photos, project facts, city coverage and suppliers individually so launch can use the default visibility setting.
3. Remove the public drafting instructions and legacy FRP claims. Complete the three technical articles and correct the manufacturer references.
4. Configure real form delivery, verify receipt and align the privacy policy and success messages with the actual handling of submissions.
5. Recheck the launch build, search payload and browser assets with the production flags before assigning the production domain.

## Part A — Why staging appears unchanged

| Check | Finding and evidence |
|---|---|
| Working tree | Before this report, `git status` showed only `?? docs/` and `?? website-review/`. No staged, modified or deleted tracked files. `git diff --stat` was empty. 97 untracked review files, inventoried below. |
| Branch and upstream | Current `dev` at `915eab9` tracks `origin/dev` at the same commit. **Assumed** production branch is `main`. No `vercel.json`, `.vercel/project.json` or Vercel CLI was available. Local `main` is at `29de86e`, 78 commits behind refreshed `origin/main`. |
| Remote comparison | Fetch from GitHub succeeded and advanced the previously cached `origin/main` from `37f79e8` to `a0cd139`. After fetch, `origin/main..HEAD` is empty. The reverse range contains the 37 PR merges listed below. There are no unpushed commits on the working branch. The two tips have exactly the same Git tree, `317b3ef750d27ee8bdb6d6be4df7a16168212afe`. |
| Last production-branch changes | PR #37 merged the review at 03:13 IST December 15. No later commit on refreshed `origin/main`. See dated log below. |
| Deployment | Homepage returned HTTP 200. HTML references `dpl_EC9JEJ8U4eA7YorFmYVXjNEnVcWw` and Next build ID `b48cdz-reLenkcOXsNdu0`. Header `x-vercel-id: bom1::kjtb2-1798624009145-28f3ff8cda4d` identifies this request. `age: 1339293` seconds (15.5 days), `x-vercel-cache: HIT`, `x-robots-tag: noindex`, `date: Wed, 30 Dec 2026 09:46:49 GMT`. ETag `"c5ffe6688cc941ce564846746a929ce5"`. Ten-deployment history, statuses, current production assignment and SHA are **Unknown** without project access. Beau’s December 15/22 deployment ID and raw 207-page captures were not supplied for independent historical comparison. |
| Build health | Local Next 16.1.4 production build passed with network access, including TypeScript and 170/170 static outputs. Initial sandbox attempt failed at `app/layout.tsx` with `ENOTFOUND fonts.googleapis.com`, “Failed to fetch `Red Hat Display` from Google Fonts.” Both runs suppressed Next’s automatic rewrite of the existing `next-env.d.ts` to honor the file restriction. Build caches were regenerated. Content guard exited 0, “0 content errors”, with advisory matches for “seamless”, “waterproof”, “structural”, “healthcare knowledge centre” and “supply-and-install contractor”. Vercel build history remains Unknown. |
| Build-time visibility | `app/lib/visibility.ts:1–2` tests `process.env.NEXT_PUBLIC_SHOW_UNCONFIRMED === "true"` and includes false records when enabled. No such key in local `.env.local`. Direct evaluations produced 53 cities by default and 68 enabled. The 68 live cities, contractor placeholder, suppliers and exact search JSON all match the enabled setting. Hosted env settings were not directly inspected. |

**Conclusion.** No newer application source on either checked branch was waiting for deployment. The December 22 issues are reproducible in the December 15 source. A stale local remote ref initially obscured the December 15 merge. Evidence does not establish a failed deployment. Preview visibility explains concrete differences between staging and a default local build.

**Last ten commits on refreshed origin/main** (author dates, IST)

```text
a0cd139 2026-12-15 03:13:03 +0530 Merge pull request #37 from amit-bhattacharya2002/dev
915eab9 2026-12-15 03:07:23 +0530 Apply Dec 2026 website review: content, forms, search, projects and audit fixes
37f79e8 2026-11-28 09:06:26 +0530 Merge pull request #36 from amit-bhattacharya2002/dev
6f7900a 2026-11-28 09:02:33 +0530 Add custom headers to next.config.ts for SEO compliance
64f15f3 2026-09-15 20:37:42 +0530 Merge pull request #35 from amit-bhattacharya2002/dev
badca7d 2026-09-15 20:37:13 +0530 Refactor SearchPageClient layout for improved mobile responsiveness and visual hierarchy. Adjusted padding, font sizes, and element positioning to enhance user experience on smaller screens.
0c1cb09 2026-09-15 20:31:40 +0530 Update next.config.ts to pin app directory and configure turbopack settings. This prevents Next.js from treating the parent folder as the workspace root, which could cause startup issues.
4a4dd33 2026-09-07 23:18:48 +0530 Merge pull request #34 from amit-bhattacharya2002/dev
c18990b 2026-09-07 23:18:02 +0530 Keep the VRCA and Procore badges on one row on mobile About.
a4a2a6c 2026-09-07 23:11:16 +0530 Merge pull request #33 from amit-bhattacharya2002/dev
```

**Commits on origin/main absent from dev**, newest first. These are PR merge commits #37 through #1 in order.

`a0cd139`, `37f79e8`, `64f15f3`, `4a4dd33`, `a4a2a6c`, `5c8742f`, `63dfc69`, `e26806d`, `0477598`, `024b70f`, `b946962`, `2115ff5`, `3470c11`, `d37de21`, `e05860a`, `181b7a8`, `5ea4340`, `985141d`, `736987f`, `56fefa4`, `d049e92`, `eecb98b`, `a4425d7`, `c540558`, `71873ee`, `549ba92`, `f9caa8c`, `1372b1f`, `750fbcf`, `634d578`, `3e0d512`, `09d976a`, `1f5b474`, `d92adcc`, `1f6f0cd`, `9e76a8b`, `f4202d4`.

**Untracked files by folder** (before writing this report)

- `docs/website-review/` (6) — `FOLLOW_UP_PROMPT.md`, `HANDOFF.md`, `IMPLEMENTATION_REPORT.md`, `baseline-matches.csv`, `checklist.csv`, `photo-picker.html`
- `docs/website-review/audit/` (20) — `AUDIT_SUMMARY.md`, `about.csv`, `audit-all.csv`, `careers.csv`, `contact.csv`, `faq.csv`, `get-a-quote.csv`, `healthcare.csv`, `industries.csv`, `knowledge-centre-articles.csv`, `manufacturer-detail-pages.csv`, `manufacturer-partners.csv`, `on-site-measurement.csv`, `pre-construction.csv`, `products.csv`, `projects.csv`, `search.csv`, `service-areas.csv`, `services.csv`, `why-wall-protection.csv`
- `website-review/` (6) — `BEAU_CONFIRMATIONS.md`, `DECISIONS.md`, `MASTER_PROMPT.md`, `README.md`, `route-register.csv`, `sitewide-issues.csv`
- `website-review/reviews/` (19) — `about.md`, `careers.md`, `contact.md`, `faq.md`, `healthcare.md`, `homepage.md`, `industries.md`, `knowledge-articles.md`, `manufacturer-details.md`, `manufacturers.md`, `on-site-measurement.md`, `pre-construction.md`, `products.md`, `projects.md`, `quote.md`, `search.md`, `service-areas.md`, `services.md`, `why-wall-protection.md`
- `website-review/reviews/media/about/media/` (13) — image1.jpg through image13.jpg
- `website-review/reviews/media/homepage/media/` (26) — image1.jpg through image26.jpg
- `website-review/reviews/media/services/media/` (7) — image1.jpg through image7.jpg

## Part B — Changes since the December 15 deployment

The exact live SHA is Unknown, so the comparison uses the requested end-of-December-15 fallback. There are **zero post-baseline commits and zero pending application changes**. Review documents describe proposed changes and do not implement them. The live examples below identify what was already present at the baseline.

| Route | Change | Status | Evidence |
|---|---|---|---|
| All public routes | No later copy, route, redirect, component, data or image diff | Live (sampled baseline features) | Identical Git trees. Live matches the source article bodies, project details, gallery counts and flag-enabled search JSON. Historical byte identity of each page is Unknown. |
| No public route | Reports, checklists, review briefs, CSVs, photo picker and review screenshots | Repo only, uncommitted | Full inventory in Part A. These files sit outside `app/` and `public/`. No changed source references publish them. |
| Healthcare, manufacturers, washroom, cities and search | Existing flag-dependent content shows on staging | Live | 68 city links, “Confirm contractor”, and “Prospective suppliers” appear live. These are differences between build settings, with no later Git diff. |
| Three resource articles, legacy wall protection and both galleries | Original titles, legacy claims and gallery sizes remain | Live | Part C records the source and live evidence. No later committed replacement was found. |

## Part C — Beau’s 17 items

Live inspection covered all 178 distinct sitemap page paths and `/search`, using cache-busted GETs. All 179 returned HTML successfully. The sitemap is a current inventory, independent of Beau’s earlier 207-URL crawl. Word counts use whitespace-separated words in **Overview plus Key Takeaways**, excluding title, description, navigation and disclaimer. Repo and live counts agreed on all three articles.

| # | Item | Status | Evidence from source and live | What’s missing | Needs Beau? |
|---|---|---|---|---|---|
| 01 | Healthcare photos, contractor and stats | Partially done | `app/data/site-photos.ts:56–63` and `app/healthcare/page.tsx:186,243` use Breathe 009 and 012. Both image URLs and Breathe alt text are live in the UPCC and hospital sections. Live table says “Confirm contractor” beside Chilliwack UPCC phase 2 and Seymour Clinic. `app/data/facilities.ts:107–113` gates that GC row and Williams Lake PCN. `app/data/stats.ts:25–31` marks “20+” including projects in progress false. Lily’s five building metrics are **ungated** in `app/healthcare/page.tsx:37–43,159`, also in `app/data/project-audit.ts:96–104`. Live displays “Approximately 50,000 sq. ft.” Only the separate Lily’s scope paragraph at lines 24–28,127 has the false flag. | Verified UPCC and hospital images, GC/package status and approval of Lily’s metrics. | Yes — images, permissions and facts. |
| 02 | Value engineering | Partially done | Live and `app/data/resources.ts:320–333` say “What architects should know about value engineering wall protection scopes”, **132 words**. “adjust manufacturer, product family, or finish level” covers alternatives. Maintenance and long-term function get brief mentions. | Requested title “Value engineering without compromising design intent”; utilization/waste, installation labour, accessories, procurement and substantive lifecycle comparison. | Technical review. |
| 03 | Corridor protection | Partially done | Live and `app/data/resources.ts:337–350`, **120 words**. Description names chair rails. Body names crash rails, wall guards, corner guards, handrails and combination rails. “actual source and height of impact exposure” gives a selection principle. | Product selection table, comparative guidance, sheets, door/frame protection, specific impact heights, backing and installation photos. No table or article illustration. | Approved photos and technical details. |
| 04 | Transitions | Partially done | Live and `app/data/resources.ts:303–316`, **134 words**. “drywall, base, flooring, ceilings” and “trim thickness, reveal conditions, corner build-ups, movement joints”. Adjacent finish trades and mockups are mentioned. | Door/window, millwork, separate inside/outside details, partial height, sealants, dimensioned thickness/interface guidance and illustrations. Base/floor and ceiling/drywall receive mentions only. | Approved details/illustrations. |
| 05 | Legacy wall protection | Not done | Live `/wall-protection` serves the page. `app/wall-protection/page.tsx:119–122` and live say “impervious to mold and mildew” and “required and specified by the various health authorities”. `app/sitemap.ts:14` and live sitemap include the bare route. `next.config.ts:105–112` redirects descendants only. | Retire/redirect the bare route and remove the sitemap entry, or review and replace its claims if retained. | Only if retaining claims. |
| 06 | Public drafting notes | Not done | `app/systems/hygienic-wall-cladding/page.tsx:39,45` and live render “Include suitable washroom, bathing and long-term care applications” and “Present as another option for suitable applications”. Other public editorial hits were “Confirm contractor” on healthcare, “Prospective brand — pending confirmation” twice on manufacturers, and “Prospective suppliers” / “pending confirmation” on washroom. See 01 and 09 for source lines. | Replace the two product instructions and resolve the three other routes. The scan found no rendered TODO, TBD, lorem, literal placeholder, “confirm with” or standalone “insert” in the main text crawled. JSX photo comments, CSS and functional input hints were excluded. | Facts only. |
| 07 | AG-TUF reference | Not done | `app/data/manufacturers.ts:196` and live AG-TUF manufacturer href are `https://www.palram.com/product/ag-tuf-pvc-corrugated-sheets/`. | Requested destination is `https://www.palram.com/product/ag-tuf/`. | No. |
| 08 | Ricochet specification PDF | Not done | `app/wall-protection/manufacturers/inpro/page.tsx:191` and the live link point to `https://prod.inprocorp.com/globalassets/resource-documents/ricochet-flexible-wall-protection_specifications.pdf`. Redirect-following HEAD failed with curl exit 6, “Could not resolve host: prod.inprocorp.com”, including with network access. | HTTP status **Unknown**. DNS failed before any HTTP response. A reachable specification link is needed. | Only if supplier help is required. |
| 09 | ASI / Frost | Partially done | `app/data/manufacturers.ts:232` sets both suppliers false. `app/data/products.ts:93–94` also contains the two slug references. Live washroom says “Prospective suppliers · ASI and Frost (pending confirmation)” (`app/systems/washroom-accessories-partitions/page.tsx:56`). Both cards in the live manufacturers directory say “Prospective brand — pending confirmation” (`app/manufacturers/page.tsx:190`). | Decide which brands can be named and remove public pending labels. | Yes — supplier relationships. |
| 10 | Breathe and CSN galleries | Done in repo + live | `app/data/galleries/{breathe-medical-manufacturing,csn-pharma}.json:3` contains **53 and 36** image entries respectively. Live detail pages display the same counts and expose that many numbered photo URLs. Both show “Industrial & Agricultural”, from `app/data/project-audit.ts:48,71` and `app/data/industries.ts:64`. | Counts are unchanged from December 22. No target reduced count or approved shortlist was specified. | Only for photo selection or scope approval. |
| 11 | C/S, Inpro and Altro | Partially done | C/S uses a flat numbered list, including “Wall guards, crash rails and corner guards”, “Handrails” and specialty items (`app/data/manufacturers.ts:32`). Inpro groups “Sheet Goods and Graphics”, “Impact Protection and Handrails”, “Door and Frame Protection” and “Specialty Products” (`app/wall-protection/manufacturers/inpro/page.tsx:15–35`). Live matches both structures. Neither lists combination rails. Altro says “Puraguard panels are trim-finished” in source and live (`app/data/manufacturers.ts:64–65`). | Explicit combination rails for each applicable brand and an explicit, verified non-weldable statement for Puraguard. | Confirm applicable lines/details. |
| 12 | Search index and client bundle | Partially done | `app/lib/search/build.ts:145` assembles product, manufacturer, service, completed project, published article, FAQ, city and core-page documents. `app/search-index.json/route.ts:4–8` serves build-time JSON. Live has **203 documents / 162 unique pathnames**. Exact set differences and the unconfirmed product leak appear below. | Decide legacy route disposition, approve city records and keep unconfirmed product keywords and source records out of public payloads. | City/product confirmations only. |
| 13 | Project pages | Partially done | `app/data/projects.ts:272–303` yields **47**, all record-level `confirmed: true`. Live directory says “Showing 12 of 47”; all 47 detail routes were fetched and their available year/city and facility type matched. `app/projects/[slug]/page.tsx:76` substitutes status for missing year. Field inventory below. | 13 years, 3 municipalities and 38 records with open field-level confirmation notes. All 47 have a facility type. | Yes — validate missing or disputed fields. |
| 14 | City pages | Partially done | `app/data/cities.ts:80` filters city records. Live directory and sitemap have **68**, of which **20** have a local project link and **48** use the fallback. Default repo build has **53**, of which **16** have links and **37** do not. Flag-enabled repo yields 68/20/48. `app/city/[slug]/page.tsx:32,102–107,119–125` matches completed projects by exact city. | Fallback pages share the entire “From major hospital projects to smaller commercial renovations…” paragraph. In the next paragraph only the city changes. Regional links and place names vary. 15 cities await approval. | Yes — coverage and local references. |
| 15 | Forms and privacy | Partially done | Source supports only off and mock. Live contact, quote and careers advertise a 4 MB total limit. Live policy claims “through standard web analytics”. See delivery and privacy details below. | Real provider, receipt testing, approved recipients and privacy wording that describes careers, files, retention and actual analytics. | Yes — recipients, retention and operating policy. |
| 16 | Launch readiness | Partially done | `next.config.ts:43–48` scopes the page-wide noindex rule to the exact staging host. Live home returns it. Independent `/search-index.json` endpoint sets its own noindex for every host. All **179** inspected HTML canonicals and **178** sitemap URLs use `www.frpinstallations.com`; `app/data/site.ts:3` specifies HTTPS. The default build passes. | Production deployment/headers Unknown. Holding the flag off removes 15 city pages, 20+/15+/90%+ stats, proposed suppliers and unapproved portfolio details. Core pages and all 47 projects build without it. Approve launch-critical records individually. | Yes — approved facts and launch scope. |
| 17 | Division 10 wordmark | Not done | All three live homepage wordmarks read “FRP Installations Inc. Wall Protection Solutions”. `app/components/Header.tsx:246,430` contains the responsive header and mobile menu wordmarks. `app/components/Footer.tsx:99` contains the footer version. Each renders only legal name and brand. | Third line absent in all three. Choose “+ Division 10 Specialties” or “+ Division 10 Accessories”. | Yes — final wording. |

### Search coverage and disclosure

Path comparison removes query strings and fragments so FAQ anchors and Ricochet’s Inpro section count against their parent page. Live index contains **every sitemap pathname except** `/wall-protection` and these 15 under `/city/`: comox, gibsons, hope, ladysmith, mission, port-hardy, port-mcneill, qualicum-beach, sechelt, sidney, sooke, squamish, tofino, west-vancouver, whistler. **Extra pathnames: none.** `/search` itself is omitted by both. With default repo settings the sitemap has 163 paths and only `/wall-protection` is missing from search.

The complete live JSON equalled the flag-enabled source output. Only the Marlite document changed against the default output. Its live summary and keywords include “Induro — laminate-faced FRP”, “Symmetrix — tile-effect finish” and “Artizan”. The source explicitly places them in `unconfirmedProducts` (`app/data/manufacturers.ts:115,229`), then indexes the expanded product list (`app/lib/search/build.ts:71–76`). A literal marker scan alone misses this. No `needsConfirmation`, `FORM_TO_`, “Confirm contractor” or false-record marker appeared in the JSON. Three of the 12 scripts loaded by live `/search` contained false records. Examples include `slug:"tofino",confirmed:!1` in chunk `1373-9d2c5cb0567a3f8c.js` and `name:"BCWCA",confirmed:!1` in the layout and `360-f63c1bbabb120ac2.js` chunks.

### Project field inventory

- **Missing year (13)** — `101-6470-201-street`, `breathe-medical-manufacturing`, `chilliwack-urgent-and-primary-care-center`, `csn-pharma`, `dtes`, `katsuya`, `langley-urgent-and-primary-care-center`, `lions-gate-hospital-angiography-upgrade`, `port-moody-urgent-and-primary-care-center`, `sd70-port-alberni-secondary-school`, `surrey-newton-urgent-and-primary-care-centre`, `vgh-endoscopy`, `peace-arch`.
- **Missing municipality (3)** — Breathe and Katsuya display “Metro Vancouver, BC”. CSN Pharma lacks both municipality and region and displays “British Columbia”. Display fallback is in `app/lib/project-display.ts:19–22`.
- **Missing facility type (0). Whole records flagged false (0).** Of 47 records, **38** have a nonempty internal `needsConfirmation` list. Those flags are distinct from absent fields and from whole-record approval. They apply to all 13 missing-year slugs above plus `bc-cancer-agency-x-ray-room`, `hello-fresh-abbotsford-warehouse`, `enterprise-richmond`, `south-vancouver-medical-clinic-primacy`, `fraser-health-authority-urgent-and-primary-care-center`, `langley-cannabis-producer`, `bcit-cari-lab`, `houwellings-delta`, `bc-hops-co-white-paneling-brewery`, `bc-hops-co-stainless-steel-paneling-kiln-room`, `cannabis-cultivation-facility-curing-and-drying-room`, `abbotsford-cannabis-cultivation-rooms`, `starbucks-fraser-hwy`, `tofino-wilderness-resort`, `7-seas-fish-co-ltd`, `big-rock-urban-brewery`, `tiny-hoppers-day-care`, `montanas-kitchen`, `milestones-kitchen`, `milano-penthouses`, `five-west-hastings`, `craft-beer-market-kelowna`, `33-acres-brewery`, `richmond-caring-place`, `hastings-street-residence`. Source: `app/data/project-audit.ts` and `app/data/projects.ts:297–301,314–317`. No factual accuracy assessment was made.

### Form delivery and privacy

- `app/lib/forms/server.ts:16–29,191–200` defaults to off unless `FORM_DELIVERY=mock`. Off returns 503, “Online submissions are not active yet.” Mock writes JSON to `FORM_MOCK_DIR` or the OS temporary directory under `frp-form-mock`, including submitted fields and attachment names, sizes, media types and hashes. Raw attachment bytes are read during processing. No transport or email-provider API key is implemented. Neither mode emails the team. Hosted off/mock selection is **Unknown** from a read-only review. No form submission was made.
- Routing supports `FORM_TO_ESTIMATING`, `FORM_TO_SALES`, `FORM_TO_SUPPORT`, `FORM_TO_CAREERS` and fallback `FORM_TO_DEFAULT`. They identify intended recipients. Mock can record that a recipient is unconfigured. Setting a recipient alone cannot enable real email.
- `app/lib/forms/definitions.ts:46–48,412–417` caps the aggregate upload at 4 MiB and accepts PDF, JPG/JPEG, PNG, HEIC/HEIF, DOC and DOCX. The live forms label this “4 MB”. `app/api/forms/[form]/route.ts:10,34–49` and `app/lib/forms/server.ts:45–63` implement honeypot, minimum three-second fill time, per-instance five requests per ten minutes per form/IP, and retry deduplication. Bot matches receive generic success. Successful UI says “Thank you. We have received your submission.” and displays the intake reference (`app/components/forms/SmartForm.tsx:153–163`).
- `app/privacy-policy/page.tsx:17–45` and live describe voluntarily supplied contact/project fields and responses to inquiries. Actual forms also accept job applications, résumés and files. The copy does not explain mock storage, attachment metadata or inactive delivery. The mock writer has no expiry step. The policy asserts standard analytics collection; no analytics integration was found in the app layout or package manifest. Platform-level analytics and retention are **Unknown**.

## Other issues noticed

- **Intake acknowledgement can overpromise.** Mock success tells applicants the team will review their submission although no email reaches a recipient. Off mode only reveals inactive delivery after submit. This affects visitors who have already prepared an application or quote package.
- **Search publishes an unapproved product range.** Marlite’s unconfirmed products are in the live downloadable index even though whole false records are filtered. See item 12.
- **Portfolio labels can imply greater certainty than the data supports.** Missing years render a status, and the mapper defaults status to “complete” (`app/data/projects.ts:287–289`). For example, Lily’s detail page says “Status Complete” while its source asks for confirmation of the completion date. Beau should resolve those fields before stronger claims are made.
- **Gallery alt text exposes a camera-style filename.** `app/data/galleries/breathe-medical-manufacturing.json:6` uses “Breathe Medical Manufacturing — Photo 2020 07 14, 7 08 16 PM”. The public healthcare placeholder, two drafting instructions, unsupported legacy wording and unreachable PDF are documented in items 01, 05, 06 and 08.

## Commands run

Commands below include the source inspections, failed network attempts, authorized retries and in-memory audit scripts. Initial discovery ran from the workspace root; subsequent commands ran in `wallprotectionsolutions/frpinstallations`. Tool polling collected output from the same processes. The report itself was created with one file-add patch.

<details><summary>Full command log</summary>

```sh
cat '/Users/amitbhattacharya/.codex/attachments/ff62a771-d0af-4625-9f71-a857c13d1433/Pasted text.txt'
pwd
rg --files --hidden -g '.git/HEAD' -g 'package.json' -g '!node_modules' -g '!**/.next' -g 'AGENTS.md' -g 'AUDIT_DEPLOY_DEC22.md' | head -100
ls -la
ls -la wallprotectionsolutions/frpinstallations

git status --short --branch
git branch -vv
git remote -v
git diff --stat
command -v vercel
ls .vercel vercel.json
ls docs/website-review
cat package.json

git fetch

curl -sSIL -H 'Cache-Control: no-cache' "https://wallprotectsolutions.vercel.app/?audit=$(date +%s)"

rg --files app scripts docs website-review | sort

node scripts/content-guard.mjs

git fetch

curl -sSIL -H 'Cache-Control: no-cache' "https://wallprotectsolutions.vercel.app/?audit=$(date +%s)"

cat package.json
ls -l node_modules/.bin/next
ls -l .local-deps.nosync
ls -la .next/server/app | head
rg -n 'Ricochet|ricochet|ag-tuf' app/data | head -35

git log origin/main..HEAD --oneline
git log HEAD..origin/main --oneline
git log origin/main -10 --format='%h %ad %s' --date=iso
git status --porcelain=v1 --untracked-files=all

nl -ba app/data/resources.ts | head -240
nl -ba app/healthcare/page.tsx | head -230

rg -n 'pdf|Ricochet' app/wall-protection/manufacturers/inpro/page.tsx
cat app/lib/visibility.ts
rg -n 'confirmed|contractor|UPCC|Breathe|Lily' app/components/{FeaturedHealthcareProject,HealthcareApplications}.tsx app/data/{stats,site-photos,project-audit}.ts | head -110
cat app/sitemap.ts

cat app/lib/search/build.ts
cat app/lib/forms/server.ts

rg -in 'include suitable|present as another option|\bTODO\b|\bTBD\b|placeholder|confirm with|confirm contractor|\binsert\b|lorem|pending confirmation|prospective' --hidden -g '!**/.git/**' -g '!**/.local-deps.nosync/**' -g '!*.tsbuildinfo' -g '!*.lock' | cut -c1-240 | head -200

rg -n 'export|project|paragraph' 'app/city/[slug]/page.tsx' app/data/{cities,projects,legacy-projects}.ts | head -90
cat 'app/resources/[slug]/page.tsx' | head -180
ls -lO next-env.d.ts tsconfig.json .git/refs/remotes/origin/*
command -v vercel

python3 -c 'import bs4; print(bs4.__version__)'
rg -in 'pdf' app/wall-protection/manufacturers/inpro/page.tsx app/lib/product-links.ts app/data/manufacturers.ts
cat 'app/city/[slug]/page.tsx' | head -125
cat app/lib/visibility.ts
rg -n 'showUnconfirmed|confirmed|sitePhoto|SitePhoto|breathe' app/healthcare/page.tsx

rg -A18 'slug: "(value-engineering-wall-protection-scopes|crash-rails-corner-guards-corridor-protection|wall-protection-transitions-adjacent-finishes)"' -n app/data/resources.ts
rg -in 'pending confirmation|prospective|Include suitable|Present as another option|Confirm contractor|\bASI\b|\bFrost\b' app | head -75
rg -n 'redirect|noindex|vercel.app|wall-protection"' next.config.ts | head -45

python3 - <<'PY'
import re,html,subprocess,time,json,concurrent.futures,collections,os,urllib.parse as u
from pathlib import Path
base='https://wallprotectsolutions.vercel.app'
def fetch(p):
 return subprocess.check_output(['curl','-fsSL','--retry','2','--max-time','40','-H','Cache-Control: no-cache',base+p+('?audit=' if '?' not in p else '&audit=')+str(time.time_ns())]).decode()
def plain(h):
 return ' '.join(html.unescape(re.sub('<[^>]+>',' ',re.sub(r'<(script|style)\b[^>]*>.*?</\1>',' ',h,flags=re.S))).split())
def main(h):
 m=re.search('<main[^>]*>(.*?)</main>',h,re.S)
 return m[1] if m else h
sm=fetch('/sitemap.xml'); urls=re.findall('<loc>(.*?)</loc>',sm); paths={u.urlsplit(v).path.rstrip('/') or '/' for v in urls}
idx=json.loads(fetch('/search-index.json')); print('index shape',type(idx),list(idx)[:1] if isinstance(idx,dict) else str(idx[0])[:350],flush=True)
rows=idx if isinstance(idx,list) else next(v for v in idx.values() if isinstance(v,list)); ix={u.urlsplit(i.get('href') or i.get('url') or i.get('path')).path for i in rows}
print('sitemap',len(paths),set(u.urlsplit(v).netloc for v in urls),'index',len(rows),len(ix),'missing',sorted(paths-ix),'extra',sorted(ix-paths),'index markers',re.findall('confirmed.{0,12}false|needsConfirmation|Confirm contractor|Include suitable|Present as another option|pending confirmation|prospective|FORM_TO_',json.dumps(idx),re.I),flush=True)
checks=re.compile(r'include suitable|present as another option|\bTODO\b|\bTBD\b|placeholder|confirm with|confirm contractor|\binsert\b|lorem|pending confirmation|prospective|owner action required',re.I)
def check(p):
 h=fetch(p); m=main(h); v=plain(m); local=Path('.next/server/app/'+(p.strip('/') or 'index')+'.html'); same=local.exists() and plain(main(local.read_text()))==v
 markers=[' '.join(v[max(0,a.start()-26):a.end()+35].split()) for a in checks.finditer(v)]
 canon=re.findall('<link rel="canonical" href="([^"]+)',h)
 if p.startswith('/city/') : info=bool(re.search('href="/projects/[^"]+',m))
 elif p in ['/projects','/city']: info=len(set(re.findall('href="('+p+'/[^"#?]+)"',m)))
 elif p=='/healthcare': info=(re.findall('(?:src|alt)="([^"]*(?:breathe|UPCC|hospital)[^"]*)"',m,re.I)[:30], 'Confirm contractor' in v,'50,000' in v)
 elif p.startswith('/projects/') and ('breathe' in p or 'csn' in p):info=(re.findall(r'.{0,25}(?:\d+ photos|gallery.{0,12}\d+|manufacturing|Pharmaceutical).{0,20}',v,re.I)[:14],len(set(re.findall(r'/projects/'+p.split('/')[-1]+r'/(\d+)\.webp',u.unquote(h)))))
 elif p in ['/wall-protection','/systems/washroom-accessories-partitions','/manufacturers'] or p.endswith(('/inpro','/altro','/acrovyn','/ag-tuf')): info=(re.findall(r'.{0,28}(?:impervious|health authorities|combination rails?|puraguard|\bASI\b|\bFrost\b).{0,48}',v,re.I)[:16],re.findall(r'href="([^"]*(?:ag-tuf-pvc|specifications.pdf)[^"]*)"',m))
 elif p.endswith(('adjacent-finishes','wall-protection-scopes','corridor-protection')):info=(plain(re.search('<h1[^>]*>(.*?)</h1>',m,re.S)[1]),len(v.split('Overview ')[-1].split('This article is')[0].replace('Key Takeaways','').split()),'<table' in m)
 else:info=None
 return p,same,markers,canon,info
allp=sorted(paths|{'/wall-protection','/search','/projects','/city'}); errs=[];out=[]
with concurrent.futures.ThreadPoolExecutor(10) as ex:
 for p,f in [(p,ex.submit(check,p)) for p in allp]:
  try:out.append(f.result())
  except Exception as e:errs.append((p,str(e)))
print('errs',errs,'matched cached local main',sum(x[1] for x in out),'of',len(out),'mismatch',[x[0] for x in out if not x[1]],'canonical hosts',collections.Counter(tuple(u.urlsplit(c).netloc for c in x[3]) for x in out))
print('markers',[(p,a) for p,s,a,c,i in out if a]);print('city with locals',[p for p,s,a,c,i in out if p.startswith('/city/') and i]);print('counts',collections.Counter(p.split('/')[1] for p,s,a,c,i in out))
for p,s,a,c,i in out:
 if not p.startswith('/city/') and i is not None:print(p,i)
h=fetch('/search'); js=set(re.findall('<script src="([^"]+\.js)[^"]*"',h)); print('search JS',len(js))
for path in js:
 t=fetch(path); hits=[k for k in ['needsConfirmation','Confirm contractor','confirmed:!1','confirmed:false','FORM_TO_','pending confirmation','prospective','Include suitable','Present as another option'] if k.lower() in t.lower()]
 if hits:print('JS markers',path,hits)
PY

curl -sSIL --max-time 40 https://prod.inprocorp.com/globalassets/resource-documents/ricochet-flexible-wall-protection_specifications.pdf

cat next-env.d.ts
rg -n 'writeFile|next-env' node_modules/next/dist/lib/typescript/writeAppTypeDeclarations.js | head -25
rg -n 'MODE|FORM_|mock|off|attachment|LIMIT|honeypot|rate|success|Thank you|consent' app/lib/forms/{server,definitions}.ts 'app/api/forms/[form]/route.ts' app/privacy-policy/page.tsx | cut -c1-230 | head -125
cat .env.local | cut -d= -f1

rg -n 'upcc:|hospital:|breathe|lilysBuilding|isVisible|status' app/data/site-photos.ts app/healthcare/page.tsx app/data/facilities.ts | tail -65
rg -in 'combination|puraguard|products:|slug: "(altro|acrovyn)' app/data/manufacturers.ts app/wall-protection/manufacturers/inpro/page.tsx | head -38
rg -n 'export|filter|href|internal|confirmed' app/lib/search/build.ts | head -85
cat app/sitemap.ts | tail -80
sed -n '35,51p' next.config.ts

git log -1 --format='%h %ad %s' --date=iso HEAD
git log origin/main -10 --format='%h %ad %s' --date=iso
git log --all --since='2026-12-15T23:59:59Z' --oneline
ls -lO .git/FETCH_HEAD
rg -n 'headline|Protection Solutions|Division 10' app/components/{Header,Footer}.tsx | head -26

NODE_OPTIONS="--import=data:text/javascript,import%20fs%20from%20'node:fs/promises'%3Bimport%20path%20from%20'node:path'%3Bconst%20write%3Dfs.writeFile.bind(fs)%3Bfs.writeFile%3Dasync%20(p,...args)%3D%3E%7Bif(typeof%20p%3D%3D%3D'string'%26%26path.resolve(p)%3D%3D%3Dpath.resolve('next-env.d.ts'))return%3Breturn%20write(p,...args)%7D" npm run build

git branch -vv
git log origin/main..HEAD --oneline
git log HEAD..origin/main --oneline
git diff --stat HEAD origin/main
git rev-parse 'HEAD^{tree}' 'origin/main^{tree}'
rg -n 'confirmed: false|needsConfirmation|year:|city:|facilityType:' app/data/project-audit.ts | head -36
sed -n '219,305p' app/data/projects.ts
cat app/search-index.json/route.ts
rg -n 'Limit|LIMIT|MAX_|received|submitted|RouteKey|Thank|seconds' app/lib/forms/definitions.ts app/components/forms/SmartForm.tsx 'app/api/forms/[form]/route.ts'
sed -n '8,48p' app/privacy-policy/page.tsx

NEXT_PUBLIC_SHOW_UNCONFIRMED=false node --require tsx/cjs - <<'JS'
const {projects}=require('./app/data/projects.ts'),{cities}=require('./app/data/cities.ts'), {resourceArticles}=require('./app/data/resources.ts'),{buildSearchIndex}=require('./app/lib/search/build.ts'),sm=require('./app/sitemap.ts').default
const sl=p=>p.map(i=>i.slug);console.log('counts',projects.length,cities.length,'local links',cities.filter(c=>projects.some(p=>p.city===c.name&&p.status==='complete')).length);
for(const k of ['year','city','region','facilityType','confirmed'])console.log(k,sl(projects.filter(p=>!p[k])).join(', '));console.log('pending',sl(projects.filter(p=>p.needsConfirmation.length)).join(', '));
for(const a of resourceArticles.slice(-3))console.log(a.slug,[...a.summary,...a.takeaways].join(' ').split(/\s+/).length);
const docs=buildSearchIndex().docs, urls=new Set(docs.map(d=>new URL(d.url,'https://x').pathname)),s=new Set(sm().map(d=>new URL(d.url).pathname));console.log('idx',docs.length,urls.size,s.size,'missing',[...s].filter(x=>!urls.has(x)),'extra',[...urls].filter(x=>!s.has(x)),'anchored', [...new Set(docs.map(d=>d.url).filter(u=>u.includes('#')))].slice(0,6));
JS

NEXT_PUBLIC_SHOW_UNCONFIRMED=true node --require tsx/cjs - <<'JS'
const {projects}=require('./app/data/projects.ts'),{cities}=require('./app/data/cities.ts'), {resourceArticles}=require('./app/data/resources.ts'),{buildSearchIndex}=require('./app/lib/search/build.ts'),sm=require('./app/sitemap.ts').default
const sl=p=>p.map(i=>i.slug);console.log('counts',projects.length,cities.length,'local links',cities.filter(c=>projects.some(p=>p.city===c.name&&p.status==='complete')).length);
for(const k of ['year','city','region','facilityType','confirmed'])console.log(k,sl(projects.filter(p=>!p[k])).join(', '));console.log('pending',sl(projects.filter(p=>p.needsConfirmation.length)).join(', '));
for(const a of resourceArticles.slice(-3))console.log(a.slug,[...a.summary,...a.takeaways].join(' ').split(/\s+/).length);
const docs=buildSearchIndex().docs, urls=new Set(docs.map(d=>new URL(d.url,'https://x').pathname)),s=new Set(sm().map(d=>new URL(d.url).pathname));console.log('idx',docs.length,urls.size,s.size,'missing',[...s].filter(x=>!urls.has(x)),'extra',[...urls].filter(x=>!s.has(x)),'anchored', [...new Set(docs.map(d=>d.url).filter(u=>u.includes('#')))].slice(0,6));
JS

rg -n 'logo|wordmark|Wall Protection|FRP Installations' app/components/{Header,Footer}.tsx
rg -in 'impervious|health authorities' app/wall-protection/page.tsx
rg -n 'title:|heading:|combination|rail' app/wall-protection/manufacturers/inpro/page.tsx | head -38
cat app/api/forms/\[form\]/route.ts | sed -n '22,104p'
sed -n '43,63p' app/lib/forms/server.ts
sed -n '145,166p' app/components/forms/SmartForm.tsx
rg -n 'analytics|gtag|tagmanager|plausible' app/layout.tsx package.json
cat app/data/galleries/breathe-medical-manufacturing.json | head -c 350
rg -n 'showUnconfirmed|SHOW_UNCONFIRMED|confirmed: false' app/data/facilities.ts | tail -15
rg -n 'UPCC|status' app/healthcare/page.tsx | head -34
rg -n 'SITE_URL' app/data/site.ts
rg -n 'initial|slice\(|projectCount|projects.length' app/components/ProjectsGrid.tsx

git status --short --branch
git diff --stat
rg -n 'type.*year|status|confirmed: false|UNDER|progress' app/healthcare/page.tsx app/data/facilities.ts
rg -n 'wordmark|brandName|brandLine|brand\.' app/components/{Header,Footer}.tsx app/data/site.ts
sed -n '242,262p;426,446p' app/components/Header.tsx
rg -n 'industrial|Industrial' app/data/{industries,project-audit}.ts | head -14
rg -n 'MIN_FILL|ALLOWED' 'app/api/forms/[form]/route.ts' app/lib/forms/definitions.ts
node -e "for(const s of ['breathe-medical-manufacturing','csn-pharma'])console.log(s,require('./app/data/galleries/'+s+'.json').images.length)"
git ls-files --others --exclude-standard | awk -F/ '{NF--;print}' | sort | uniq -c

NODE_OPTIONS="--import=data:text/javascript,import%20fs%20from%20'node:fs/promises'%3Bimport%20path%20from%20'node:path'%3Bconst%20write%3Dfs.writeFile.bind(fs)%3Bfs.writeFile%3Dasync%20(p,...args)%3D%3E%7Bif(typeof%20p%3D%3D%3D'string'%26%26path.resolve(p)%3D%3D%3Dpath.resolve('next-env.d.ts'))return%3Breturn%20write(p,...args)%7D" npm run build

cat app/data/facilities.ts | tail -44
rg -n 'slug:' app/data/manufacturers.ts | head -5
sed -n '85,106p' app/data/project-audit.ts
ls -a .vercel
rg -n 'gallery|curat' website-review/reviews/projects.md | head -22
rg -n 'confirmed: false' app/data/cities.ts | head -4

python3 - <<'PY'
import subprocess,re,html,time,collections,json
from urllib.parse import unquote
def get(p):return subprocess.check_output(['curl','-fsSL','-H','Cache-Control: no-cache','https://wallprotectsolutions.vercel.app'+p+'?audit='+str(time.time_ns())]).decode()
def clean(s):return ' '.join(html.unescape(re.sub('<[^>]+>',' ',re.sub(r'<(script|style)\b[^>]*>.*?</\1>',' ',s,flags=re.S))).split())
for p in ['/','/projects','/privacy-policy','/contact','/quote','/careers','/wall-protection/manufacturers/construction-specialties','/wall-protection/manufacturers/inpro','/search','/projects/csn-pharma','/projects/katsuya']:
 h=get(p);v=clean(h)
 print(p, re.findall(r'.{0,26}(?:\b47\b|of 47|standard web analytics|4 MB|Sheet Goods and Graphics|Acrovyn rigid sheets|Combination rails|Industrial & Agricultural|Project Details|Location British Columbia|Wall Protection Solutions \+ Division 10).{0,55}',v,re.I)[:8])
 if p=='/': print('wordmarks', [clean(s)[:110] for s in re.findall(r'<(?:a|div)[^>]*class="brand-wordmark[^>]*>(.*?)</(?:a|div)>',h,re.S)],'dpl',set(re.findall(r'dpl_[A-Za-z0-9]+',h)),'build id',re.findall(r'\\"b\\":\\"([^"\\]+)',h)[:2])
 if p=='/search':
  for src in set(re.findall('<script src="([^"]+\.js)[^"]*"',h)):
   j=get(src); m=re.search('confirmed:!1',j)
   if m:print('JS',src,j[max(m.start()-85,0):m.end()+60])
PY

git ls-files --others --exclude-standard | rg -v '/reviews/media/'
sed -n '90,125p' app/healthcare/page.tsx
rg -in 'status|confirmed' app/data/{stats,site,facilities}.ts | head -36
rg -n 'asi|frost' app -i | rg -v 'FrostWash|frosted|Basic|basis|emphasis|Frost that|easing' | head -22

rg -n 'dpl_|a0cd139|915eab9|Dec 22' docs website-review -g '*.md' | head -32
sed -n '175,244p' app/healthcare/page.tsx
rg -n 'Breathe|CSN' website-review/reviews/projects.md | head -12
cat app/lib/search/build.ts | sed -n '23,46p;81,163p'
rg -n -i '\bTODO\b|\bTBD\b|placeholder|confirm with|confirm contractor|\binsert\b|lorem|include suitable|present as another option|pending confirmation|prospective' app public --glob '!*.svg' --glob '!*.json' | cut -c1-200 | tail -58

sed -n '50,80p' app/lib/search/build.ts
cat app/data/stats.ts | head -83
rg -n 'status|UPCC|primary-care' app/data/project-audit.ts | head -24
sed -n '114,124p' app/wall-protection/page.tsx
cat app/robots.ts
rg -n 'ASI|Frost|pending confirmation|Gallery' website-review/BEAU_CONFIRMATIONS.md | head -14
ls -lt .next | head -12

python3 - <<'PY'
import json,subprocess,time,os,re,html,concurrent.futures
def get(p):return subprocess.check_output(['curl','-fsSL','--retry','2','-H','Cache-Control: no-cache','https://wallprotectsolutions.vercel.app'+p+'?audit='+str(time.time_ns())]).decode()
def run(code,flag):return json.loads(subprocess.check_output(['node','--require','tsx/cjs','-e','console.log(JSON.stringify('+code+'))'],env=dict(os.environ,NEXT_PUBLIC_SHOW_UNCONFIRMED=flag)))
idx=json.loads(get('/search-index.json'))
for flag in ['false','true']:
 local=run("require('./app/lib/search/build.ts').buildSearchIndex()",flag);print('equal entire search JSON',flag,idx==local,'changed docs',[d['url'] for d,e in zip(idx['docs'],local['docs']) if d!=e])
print('Marlite',next(d for d in idx['docs'] if d['title']=='Marlite'))
records=run("require('./app/data/projects.ts').projects.map(p=>({slug:p.slug,year:p.year,city:p.city,facility:p.facilityType}))",'false')
def check(p):
 h=get('/projects/'+p['slug']);t=' '.join(html.unescape(re.sub('<[^>]+>',' ',re.sub(r'<script\b[^>]*>.*?</script>',' ',h,flags=re.S))).split())
 details=t.split('Project Details')[-1].split('Products Used')[0]
 return p['slug'],(p.get('year') or '') in details and (p['city'] or '') in details and p['facility'] in details,details[:250]
with concurrent.futures.ThreadPoolExecutor(8) as ex: out=list(ex.map(check,records))
print('detail mismatches',[(s,d) for s,v,d in out if not v]);print('samples',out[:5])
PY

git status --short --branch
git diff --stat
rg -n 'year|Year' 'app/projects/[slug]/page.tsx'
rg -n 'confirmed|status' app/data/faq.ts | tail -12
cat app/lib/project-display.ts | head -45
sed -n '102,120p;223,233p' app/data/manufacturers.ts
sed -n '14,35p' app/wall-protection/manufacturers/inpro/page.tsx

node --require tsx/cjs -e "const p=require('./app/data/projects.ts').projects;console.log(JSON.stringify({year:p.filter(x=>!x.year).map(x=>x.slug),pending:p.filter(x=>x.needsConfirmation.length).map(x=>x.slug)}))"
git log origin/main -10 --format='%h %ad %s' --date=iso
git log HEAD..origin/main --format='%h' 
git ls-files --others --exclude-standard
rg -n 'show|proposal|estimated|pending|confirm' app/healthcare/page.tsx | tail -15
```

</details>
