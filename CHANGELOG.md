# Changelog

All notable changes to Slateframe will be documented here.

## Release verification status

This changelog records changes when they were proposed, so statements such as
“pending exact-HEAD Actions” below describe the **original PR state**, not a
fresh assertion that a merged change is still awaiting its original checks.
A successful PR workflow does not establish success for the later squash-merge
commit on `main`. Before publishing a release, verify the release commit's
required checks and artifacts independently, including WordPress/PHP compatibility,
Theme Check, WPCS, static budgets, real WordPress/Chromium responsive and editor
screenshots, accessibility checks, Photography/Lightbox, and reproducible theme ZIPs.

The latest Gutenberg title-width change was merged in PR #295 at
`ba9bf4ab5b48ca6bd7be70e1b3c8c798ddbdd269` after the PR-head workflows
[Theme quality #41700006966](https://github.com/hsxk/Slateframe/actions/runs/41700006966)
and [Photography runtime #41700006951](https://github.com/hsxk/Slateframe/actions/runs/41700006951)
passed. Those are **PR-head checks only**. The merge commit's own required
Actions and release-level manual acceptance remain **unverified** here.
Safari/VoiceOver, Firefox, Gutenberg 400% visual polish, real-content
Photography/Portfolio review, and final WordPress.org artwork are also open
release-readiness work; do not infer completion from the changelog entries.

## Unreleased

+ Lock Core block stylesheet consolidation to one WordPress enqueue entry point and 48 shared-helper call sites, preventing future registrations from reintroducing duplicate URL, filesystem-path, and theme-version setup.

+ Keep the editor stylesheet within its existing 5 KB budget by removing the duplicate physical mobile title width declaration while preserving logical max-inline-size gutter containment. Add a static regression guard; browser 320–480px LTR/RTL 100%/200%/400% checks remain the visual acceptance gate.

+ Keep the mobile Gutenberg Post Title inset from both logical canvas edges at 320–480px, including 400% root text sizing and RTL. Add browser assertions for the shared 16px minimum gutter so large translated glyphs do not sit flush against or clip at the viewport edge.


+ Constrain the mobile Gutenberg Post Title to the editor content width and verify its edges against the iframe's visible client viewport at 100%, 200%, and 400% root text sizes in LTR and RTL. Keep title-specific containment separate from unrelated WordPress Core editor-shell overflow.

+ Consolidate 50 existing conditional Core block stylesheet registrations behind one shared WordPress enqueue helper, preserving their handles, URLs, filesystem paths, version and init hooks, including optional Tabs/Accordion guards. Replace the conflicting mobile title scale with a single rem-aware fluid scale for classic page and entry titles, retaining mobile wrapping. Add mapping regression and real WordPress viewport/RTL/text-resize tests with screenshot attachments. Exact-HEAD Actions and visual acceptance pending.

+ Align the Gutenberg editor's native Post Title with the same rem-aware fluid scale used by front-end Page/Entry titles. Verify 100%, 200% and 400% root text sizes in LTR/RTL at mobile and desktop widths, with exact-viewport editor screenshot evidence.

+ Extend the native Photography shoot plan with an accessible publishing workflow: responsive crop/sequence review, meaningful alternative text and captions, consent and licensing, and keyboard/touch checks for Core Gallery and Lightbox. No new runtime assets or proprietary blocks; pending exact-HEAD Actions and visual acceptance.

+ Add a portable Photography shoot-plan pattern built entirely from native WordPress groups, headings, paragraphs and lists. Covers scene/light, composition, access and consent, equipment checks, controlled frame comparison, backups and safe publishing. Reuses existing Slateframe styles without new runtime CSS, JavaScript, remote media or proprietary content; exact-HEAD Actions and visual acceptance required.

+ Show native post categories in Portfolio Query Loop cards so mixed editorial/project collections retain useful context without a custom taxonomy, post type, or proprietary block. Category terms remain WordPress-owned and editable in the Query Loop; exact-HEAD Actions, Gutenberg and responsive visual acceptance pending.

+ Extend the native Knowledge troubleshooting guide with an explicit expected-versus-observed result checkpoint, a keep-or-revert decision, and privacy-safe escalation evidence. Reuse Core headings/lists and existing Slateframe checklist styling; no new assets, dependencies, or proprietary content. Requires exact-HEAD WordPress/Gutenberg/visual acceptance.

+ Add a portable Knowledge troubleshooting guide pattern with Core headings, list styles and groups for symptoms, safe reversible checks, verification and escalation. No custom blocks, external images, CSS, JavaScript or plugin dependency; the pattern is subject to the existing exact-HEAD WordPress registration, Gutenberg, responsive and package gates. Release-candidate visual acceptance remains pending.

+ Reject hexadecimal IPv4-like final domain labels after alphabetic labels (for example `example.0x10`), which WHATWG interprets as invalid IPv4 rather than DNS. Preserve valid hexadecimal IPv4 shorthand, CJK hosts and responsive srcset fallback. Add seven executable URL/srcset/attachment cases and a source contract; exact-HEAD Actions and visual evidence required.

+ Reject numeric-only final labels after alphabetic labels in HTTP(S) media hosts (e.g. `example.123`): WHATWG parses these as invalid IPv4 rather than DNS. Preserve numeric IPv4 shorthand, CJK/RTL hosts and ordinary TLDs; add 13 URL/srcset/attachment regression cases (163 total). Exact-HEAD Actions and screenshot acceptance required.

+ Reject literal/percent-encoded WHATWG-forbidden `<`, `>`, `^`, `|` and non-IPv6 square brackets in absolute/protocol-relative media hostnames, while preserving genuine IPv6, CJK/RTL IDNs, browser-accepted punctuation, Core URLs and `srcset` fallback. Add 20 executable cases (150 total), static source-contract checks and attachment-boundary docs. No new CSS/JS/dependencies; exact-HEAD Actions and screenshot review required.

+ Reject malformed percent escapes and decoded literal percent signs in absolute/protocol-relative media hostnames that PHP accepted but Chromium's URL parser rejects (`%ZZ`, bare `%`, `%25`, nested `%252F`). Preserve valid encoded IDNs, encoded hostname dots/letters, and path percent escapes; add 20 executable URL/srcset/attachment cases (130 total), shared contract assertions, and Core attachment boundary documentation. No CSS/JS or dependencies added; exact-HEAD Actions and visual acceptance pending.

+ Reject browser-invalid bidi overrides, directional isolates and zero-width spaces in decoded HTTP(S) media hostnames. These could previously pass the PHP readable-host guard even when Chromium rejects the URL or silently normalizes its hostname. Preserve Arabic/CJK IDNs, relative media and contextual joiners; extend executable URL/srcset/attachment coverage from 96 to 110 cases without adding CSS, JS or dependencies. New exact-HEAD Actions and visual acceptance pending.

+ Reject browser-normalized backslash authority prefixes and ambiguous HTTP(S) userinfo that PHP otherwise misclassifies as relative media or a different host. Preserve ordinary backslashes within valid media paths and Core's original URL attributes. Extend executable PHP URL/srcset/attachment regressions from 82 to 96 cases without new CSS, JS or dependencies; exact-HEAD Actions and visual acceptance pending.

+ Reject ASCII control characters and parse space-padded media URLs using their browser-visible token before classifying HTTP(S), protocol-relative hosts, or relative paths. This closes a bypass where `  javascript:` and space-prefixed encoded-invalid hosts were accepted as relative media sources. Preserve the original Core URL, extend PHP URL/srcset/attachment regression cases to 82, and retain existing runtime budgets; exact-HEAD CI/visual review pending.

+ Reject mixed percent-encoded authority delimiters, whitespace and control bytes inside otherwise readable HTTP(S) media hostnames (for example `example%2F.org`), preserving Unicode/percent-encoded IDNs, valid ports and bracketed IPv6. Expand executable media URL/srcset/attachment cases from 41 to 61 without adding CSS, JavaScript or dependencies; exact-HEAD Actions and visual acceptance pending.

+ Reject punctuation-only absolute media hosts (including percent-encoded `/`, `#`, `?`, `@`, `.`, `-`, `*`) after decoding. Preserve legitimate CJK/RTL/IPv6 domains, relative media endpoints, and existing srcset fallback; expand executable PHP regression coverage to 41 cases without adding dependencies or changing CSS/JS.

+ Reject absolute and protocol-relative image/audio/video and attachment URLs with entirely unreadable percent-encoded hosts, while preserving valid CJK/RTL/IPv6 hosts, relative paths, query endpoints, and responsive srcset fallback. Add 30 executable PHP boundary cases and static regression checks; no new JS/CSS or dependencies.

+ Bound Gutenberg geometry evidence JSON files to 8 KiB before materializing ZIP members or reading local files; add regressions that reject oversized payloads without reading them. Existing screenshot and geometry thresholds remain unchanged.

+ Close the release-evidence gap introduced by downloadable Gutenberg 400% geometry JSON: accept only four exact fixture paths in the offline Actions ZIP auditor, validate bounded geometry/overflow and reject arbitrary private files. Require the same four reports in Browser CI, pin their screenshot widths, add adversarial tests, and update the 136-state provenance instructions. No runtime theme assets changed.

+ Persist four exact-HEAD Gutenberg Knowledge 400% LTR/RTL forced-colors element screenshots and geometry JSON in the actual Browser Actions artifact, not only Playwright report attachments. Require all four in the strict visual inventory without relaxing glyph or overflow assertions.

+ Add real Gutenberg 400% font-size and forced-colors checks for Knowledge glyph containment at 390/1440px, both LTR and RTL, with attached editor screenshots. Separate WordPress Core editor-shell overflow at 400% from theme procedure overflow: enforce the unchanged 1px tolerance on procedure reflow and any *additional* shell overflow, plus strict glyph/viewport containment. The first 390px run exposed 267px of root overflow in the full Core editor shell; pending new exact-HEAD WordPress/Chromium Actions and screenshot verification. No production CSS or JavaScript change.

+ Keep Gutenberg and published Knowledge procedure glyphs away from the viewport edge with a shared logical inline-gap inset. The seven-width editor glyph test now identifies the offending text source and independently checks viewport bounds; retain existing overflow thresholds and CSS budgets. Pending exact-HEAD WordPress/Chromium Actions and visual review.

+ Deduplicate Core checklist selectors and group first/last-child resets in `content-modes.css` without broadening scope or changing design tokens. Recover 255 bytes under the existing 7,000-byte budget; add explicit selector-scope regression tests. Pending exact-HEAD WordPress/Chromium visual and Actions verification.

+ Parse whitespace-separated ARIA fallback role tokens in filtered classic thumbnail wrappers, so `role="unknown grid"` cannot bypass the composite widget guard; retain inert fallback roles. Extend PHP and disposable real WordPress browser regressions without CSS/JS changes. Pending exact-HEAD Actions.

+ Reject composite ARIA widget roles (grid/menu/tablist/tree/radiogroup/toolbar and related descendants) injected into classic filtered thumbnails inside decorative permalinks. Preserve noninteractive group/none wrappers and accessible titles; add PHP and real WordPress RTL 400% axe/screenshot regression without CSS/JS changes. Pending exact-HEAD acceptance.

+ Reject interactive ARIA roles injected by filtered Core thumbnail wrappers inside classic decorative card permalinks, even without tabindex; retain inert image/presentation roles and accessible post titles. Add PHP, real WordPress/Chromium 390px RTL 400% axe and mandatory screenshot evidence without CSS/JS or dependencies. Pending exact-HEAD Actions and manual review.

+ Reject interactive elements injected into filtered classic card thumbnail HTML before it is placed inside the card's native decorative permalink. Prevent nested links, media controls, and focusable/editable wrappers while preserving safe Core image wrappers, CJK/RTL, responsive sources and title navigation; extend executable PHP, real WordPress/Chromium RTL 400% axe, visual evidence and docs without CSS/JS changes. Pending exact-HEAD Actions and screenshot acceptance.

+ Omit empty or broken decorative thumbnail links from classic WordPress index, archive, author and search cards when Core image filters return non-image, fragment-only, non-web or invisible sources. Preserve responsive Core images, lazy loading, readable multilingual alt and title links; add executable PHP, real WordPress seven-width RTL/400%/axe tests and mandatory screenshot evidence without new CSS/JS. Pending exact-HEAD Actions and manual visual acceptance.

+ Reject fragment-only Core media and attachment recovery URLs that resolve to the current HTML page instead of an image/audio/video file; preserve real URLs with fragments, relative query endpoints and multilingual media. Extend PHP and WordPress/Chromium regressions and mandatory RTL 400% visual evidence without new runtime assets.

+ Reject non-web Core image/audio/video preview sources, including srcset data-URL comma false positives, while preserving valid multilingual HTTP(S)/relative sources. Add executable PHP and exact-SHA WordPress/Chromium broken-image regression evidence without new CSS/JS.

+ Revalidate classic attachment recovery URLs after WordPress's `clean_url` filter, rejecting non-web and hostless rewrites while preserving valid relative/CDN destinations. Add executable PHP and real WordPress regression coverage without changing CSS/JS.

+ Restrict classic attachment original-file recovery actions to HTTP(S) through WordPress Core URL sanitization; omit filtered mail/FTP/telephone handlers while retaining relative and CJK/RTL URLs. Expand PHP and real WordPress browser regressions, including mandatory RTL 400% forced-colors evidence, without changing CSS/JS.

+ Restore an explicit empty decorative alt when filtered WordPress Core featured or attachment images omit the attribute entirely. Preserve meaningful CJK/RTL alt, native markup, responsive sources and editor parity; add executable PHP and real WordPress/Chromium axe regressions without new CSS/JS.

+ Normalize filtered Core media URLs after decoding percent-encoded invisible Unicode; suppress unreadable original-file recovery links and normalize invisible-only image alt to Core's decorative empty alt, preserving readable CJK/RTL and original media markup. Add 54 executable PHP cases and real WordPress browser/a11y evidence without new assets.

+ Reject Unicode-invisible Core featured/attachment image URLs, including srcset-only candidates with readable density descriptors. Preserve CJK/RTL and valid responsive-only images; add PHP and real WordPress browser regression with RTL forced-colors evidence.

+ Ignore Unicode-invisible direct and nested Core audio/video source URLs when deciding whether a classic attachment preview is usable. Preserve valid CJK/RTL and later playable sources; add 18 executable PHP cases and real WordPress browser checks without changing runtime assets.

+ Restrict classic Core audio/video nested-source detection to the active player element: a `<source>` after `</video>` or `</audio>` must not create a nonfunctional preview or orphaned caption. Add executable PHP and real WordPress browser regressions without new assets or dependencies.

+ Preserve WordPress Core's native audio/video `<source>` children through a narrowly extended `wp_kses()` media-shortcode allowlist; default post KSES removes those children. Keep URL protocol filtering, reject script/event handlers, and test actual playable nested sources plus unsafe-source suppression.

+ Prevent source-less Core audio/video shortcode filter output from creating nonfunctional attachment figures or orphaned captions. Retain valid direct and nested media sources, original-file recovery, native player behavior and zero additional runtime assets; extend executable PHP media regressions.

+ Normalize fallback WordPress Core attachment metadata through the same readable-label/value filter when a plugin returns an invalid metadata array; suppress invisible native MIME values without losing valid dimensions, filesize, or CJK/RTL terms. Add executable regression cases.

+ Present classic attachment metadata as native definition-list term/value pairs with independent bidi isolation and 400% responsive reflow; preserve Core media and sanitize rules. Improve the exact-SHA 1440px media screenshot by resetting scroll after focus verification, with executable PHP and browser semantic regressions.

+ Hide unreadable attachment metadata rows and Unicode-invisible classic image, video, audio and featured-hero captions without affecting native Core media, Gutenberg blocks, CSS/JS budgets or readable multilingual content. Add executable PHP and real WordPress/Chromium regression evidence.

+ Suppress orphaned classic taxonomy footer labels when Core category/tag HTML filters return whitespace, empty anchors, invisible Unicode entities or invalid values. Keep independently readable groups, Core links, 44px targets, CJK/RTL isolation and existing CSS/JS budgets; add executable PHP and real WordPress browser regressions with mandatory exact-SHA visual evidence. Pending Actions and manual review.

+ Restore the localized Home route in the native WordPress page-menu fallback when a filtered static-front-page list still contains other pages but omits the front page. Use Core HTML Tag Processor to avoid duplicate Home links, preserve page hierarchy and 44px navigation targets; add PHP and real-WordPress responsive, RTL/CJK, 400%, Axe, keyboard and screenshot regressions. Pending exact-HEAD Actions and visual acceptance.

+ Recover readable, localized H1 labels for WordPress Core category, tag, date, post-type and generic archives when a display filter returns empty, invisible or malformed values. Preserve native archive title markup, descriptions, queries, pagination and RTL/CJK isolation without CSS/JS; add executable PHP, real WordPress seven-width/400%/Axe/keyboard/forced-colors and exact-SHA visual evidence. Pending Actions and human visual acceptance.

+ Keep a readable, localized H1 when WordPress Core's posts index/site title or search term is blank or Unicode-invisible. Preserve the posts-page title, Core search form/results, escaped RTL/CJK queries and native Query Loop; add executable PHP cases, real WordPress seven-width/400%/Axe/keyboard/forced-colors regressions and four mandatory screenshots. Pending exact-HEAD Actions and human visual review.

+ Isolate mixed RTL/CJK/Latin titles in native WordPress previous/next post navigation using `bdi`, retaining Core adjacent-post selection, localized context labels, Gutenberg parity and zero additional runtime assets. Add executable PHP template checks, disposable real WordPress/Chromium seven-width, 400%, Axe, keyboard and forced-colors regression and two mandatory screenshots. Pending exact-HEAD Actions and visual acceptance.

+ Recover a readable, localized author archive heading when WordPress Core exposes an empty or Unicode-invisible display name; omit invisible biography text and suppress nameless classic byline links while retaining native author URLs, dates, CJK/RTL isolation and Core author blocks. Add executable PHP cases, a disposable real-WordPress author fixture, seven-width/400%/Axe/keyboard/forced-colors checks and two mandatory exact-SHA screenshots. Pending new-HEAD Actions and visual acceptance.

+ Restore a localized, visible Home identity in the Core footer when the site title is empty or Unicode-invisible, omit empty taglines and avoid inventing a copyright owner. Preserve native menus, widgets, Core identity, bidi isolation and CSS/JS budgets; add 12 executable PHP cases, seven-width real Chromium accessibility coverage and two required exact-SHA screenshots. Pending Actions acceptance.

+ Harden blank header identity against stale/non-image Core logo IDs and invisible taglines; match the Core display-filtered title, preserve 44px touch targets, and extend executable PHP regression from 16 to 19 cases. Exact new-HEAD Actions and screenshot review pending.

+ Restore a visible, localized Home identity when a WordPress Core site title is empty or Unicode-invisible and no custom logo is present; use a screen-reader-only Home label for logo-only identity. Share the existing Unicode readable-label check with discovery titles, give the brand a bounded 44–56px touch target, and preserve exact light/dark icon behavior with smaller CSS. Add 16 executable PHP cases, real seven-width RTL/400%/Axe/forced-colors coverage and two mandatory screenshots. Pending exact-HEAD Actions and visual acceptance.

+ Preserve accessible theme-owned discovery links when a WordPress title contains only HTML entities, Unicode separators, or invisible formatting characters. Check a decoded plain-text copy while retaining the original visible Core title; add 32 executable PHP cases and a static contract. PR #256 exact HEAD passed Theme quality, Photography, real Chromium screenshot review and byte-identical distribution builds.

+ Give classic Core-generated category/tag footer anchors bounded 44px touch targets without adding JavaScript or raising any CSS budget. Reuse the existing root light color-scheme declaration and compact equivalent dark-system icon rules, retain the `--slateframe-control` token, and extend real WordPress seven-width RTL/CJK/400% link geometry checks. PR #255 exact HEAD passed Theme quality, Photography, visual review, and ZIP reproducibility.

+ Isolate mixed RTL/CJK labels on classic WordPress taxonomy footer links without rewriting Core category/tag HTML or exceeding the strict 38KB shared CSS budget. Preserve existing 44px Core Post Terms and Categories targets, assert their bidi isolation in real WordPress, and add keyboard/Axe/400%/forced-colors coverage plus three required footer screenshots; PR #254 exact HEAD passed Theme quality and Photography.

+ Preserve strict Gutenberg Core Tabs undo checks against WordPress Core's semantically empty Query Loop `excludeCurrent: null` hydration. Compare every other serialized attribute, block ID and editor dirty flag unchanged; add nine executable Node regression assertions and a required CI check. PR #253 exact HEAD passed Theme quality and Photography.

+ Isolate localized published dates, related/404 dates, classic comment counts, attachment detail values and parent recovery titles with native `bdi` while retaining WordPress Core semantics and escaping. Add executable PHP contracts and real WordPress seven-width RTL/400%/Axe/forced-colors screenshots; PR #253 exact HEAD passed Theme quality and Photography.

+ Preserve WordPress Core archive title prefixes while isolating mixed-script listing headings (author name and biography, archive, posts index/site name) and localized search result counts with native `bdi`; add executable PHP contracts and real WordPress seven-width RTL/400%/Axe/forced-colors screenshot coverage. Pending exact-HEAD Actions and visual acceptance.

+ Isolate WordPress theme-owned mixed-script titles across single posts, pages, attachments, archive cards, related reading and 404 recovery with native `bdi`; preserve Core Post Title blocks, link semantics and existing typography. Add PHP lint/static contracts and real Chromium 400% RTL/Axe screenshots.

+ Isolate linked and unlinked author names with native HTML `bdi` in post metadata, preserving Core author URLs, localized dates, separator, escaping and zero-JS behavior. Add executable PHP cases and keep the existing responsive Chromium byline test from replacing the isolation element.

+ Isolate mixed-direction WordPress Core site title and optional tagline in the header with native HTML `bdi`; preserve menu, color control, no-JS navigation and CJK tracking. Add real PHP and WordPress/Chromium RTL/400%/forced-colors/Axe coverage and two mandatory exact-HEAD screenshots.

+ Isolate mixed Arabic/CJK/Latin site identity and the copyright-year group with native HTML `bdi` in the WordPress Core footer. Preserve `bloginfo()`, `wp_date()`, menu hierarchy, no-JS and existing CSS budgets; add executable PHP, real WordPress seven-width 400% RTL/forced-colors/Axe tests and two mandatory exact-HEAD screenshots.

+ Isolate the theme-owned classic comment form only when a different Query Loop post actually renders a Core form. Scope canonical field, reply/cancel and hidden input IDs; preserve Core's nested form and use WordPress's no-JS replytocom fallback for the outer thread, avoiding duplicate responders without custom JavaScript.

+ Keep the singular post's classic comments when a Core Query Loop Post Template contains its own queried-post discussion, including published synced patterns; preserve Core-first ownership outside the repeated-post context, bounded pattern resolution, and strict visual/accessibility gates.

+ Prevent duplicate classic comment forms when a published WordPress synced pattern owns Core Comments or Post Comments Form in a post, page or attachment. Reuse the existing bounded Core pattern resolver, preserve classic/locked fallbacks and unchanged asset budgets; add executable PHP cases and real WordPress RTL/400%/Axe/forced-colors screenshots.

+ Prevent duplicate classic comment forms on attachment pages that already contain WordPress Core Comments, Post Comments, or Post Comments Form blocks; retain closed-attachment comment history and nine executable PHP ownership scenarios.

+ Restore WordPress Core's full hierarchical footer navigation instead of silently dropping child links. Keep native Walker output, browser-native RTL list indentation, 44px link targets, CJK wrapping, and unchanged strict CSS/JS budgets; add executable and real WordPress/Chromium coverage.


+ Preserve the complete native WordPress Core comment-submit label at 400% text zoom by using the documented Core defaults filter to replace only its non-wrapping default input with a wrapping button. Preserve plugin/caller overrides, classic form behavior, RTL/CJK, 44px targets, and add executable PHP plus exact-HEAD browser visual regression. Pending new-SHA Actions and screenshot review.

+ Prevent duplicate comment forms on WordPress pages that author Core Comments, Post Comments, or Post Comments Form blocks. Preserve the classic fallback on ordinary pages and closed-page comment history; add executable PHP ownership cases and real WordPress/Chromium seven-width RTL/400%/Axe/forced-colors evidence. Pending exact-HEAD Actions and visual review.

+ Underline native WordPress `current-menu-parent` and `current_page_parent` links even without ancestor classes, including the posts-page parent; preserve unrelated links, 44px targets, RTL/CJK, Core Walker behavior, strict CSS budgets and real seven-width browser evidence. Pending exact-HEAD Actions and screenshot review.

+ Underline WordPress Core's current menu/page ancestors as well as the current leaf in deep navigation; remove redundant fallback-list selectors without increasing CSS size. Verify both native class families at seven widths and LTR/RTL in real WordPress/Chromium. Pending exact-HEAD Actions and visual review.

+ Replace the deep-menu browser's hand-authored DOM with a disposable WP-CLI menu rendered by the actual Core Walker, verify its keyboard order and Axe accessibility, and preserve all strict CSS aggregate budgets through cascade-equivalent selector factoring. The initial SHA's 13 static budget failures were fixed without changing thresholds. Latest HEAD still requires Actions and visual acceptance.

+ Preserve every authored level of a configured WordPress Core menu instead of silently dropping third-level links. Keep nested desktop links inside the existing scrollable dropdown with logical RTL/LTR hierarchy; add 320–1920px keyboard, 44px, forced-colors and exact-HEAD visual regressions without new JavaScript. Pending new-SHA Actions and screenshot review.

+ Correct the real Gutenberg 390px RTL/400% Core Tabs visual evidence: a passing element screenshot still lost the label's beginning under editor chrome. Temporarily fit the entire native control inside a taller editor viewport, assert both edges, capture forced-colors evidence and restore the original viewport for context. Pending exact-new-SHA Actions and visual review.

+ Preserve complete Core Tabs label visual evidence in the real Gutenberg 400% RTL editor: assert native multilingual tab text, capture whole-control screenshots at 390/1440px and forced colors alongside contextual viewport captures, and require all images in exact-HEAD CI without changing runtime assets or author content. Pending new-SHA Actions and visual review.

+ Align native Core Footnotes reference and note fragment offsets with the sticky header plus spatial gap, including 400% RTL keyboard navigation and forced-colors screenshots; factor equivalent empty-state CSS without changing presentation or raising runtime budgets. Pending exact-SHA Actions and visual acceptance.

+ Preserve native and class-only Core Table of Contents 44px link presentation while factoring equivalent nested Core Table/TOC CSS and removing redundant browser defaults; retain existing aggregate runtime budgets and exact link-contract negative tests.

+ Keep ordinary WordPress in-page fragment targets **and the global Skip to content landmark** visible below the sticky desktop header, preserving mobile non-sticky positions and existing Heading/Footnotes rules; add real Core Button keyboard, RTL/CJK, 400%, forced-colors, and skip-link geometry regressions. Pending exact-SHA Actions and screenshot review.

+ Add real WordPress/Chromium coverage for three native Core Button actions across seven widths, LTR/RTL, 100–400% text, 44px targets, forced-colors, Axe and exact-HEAD screenshots; retain Core markup, authored widths and existing runtime budgets. Pending new-SHA Actions acceptance.

+ Restore the real Gutenberg Core Tabs 400% RTL editor's post dirty state with Core undo, not nonpersistent insert/remove (which failed in actual WordPress/Chromium); assert original serialized content and client IDs after cleanup.

+ Verify real Gutenberg Core Tabs 400% RTL reflow at 390px/1440px using a disposable native block, preserving editor content and requiring exact-HEAD editor screenshots without adding runtime assets.

- Keep native Core File PDF preview objects within the content column at 320–1920px and 100–400% text scale, preserving authored preview URLs, download links, RTL/CJK, Gutenberg serialization and the strict 400-byte conditional CSS budget; add real WordPress/Chromium geometry and 400% screenshot regression coverage without JavaScript.

- Bound native Core Accordion decorative toggle icons to 24px at 200–400% text enlargement while preserving 16px appearance, native Core interaction, title wrapping, 44px controls, RTL/CJK, Gutenberg parity, forced-colors, print behavior and the existing 800-byte conditional CSS budget; extend real WordPress browser and static regression coverage.

- Keep native Core Details disclosure markers clear of the RTL Gutenberg canvas edge at 200–400% text scale with a bounded logical editor-only inset; add authenticated WordPress/Chromium zoom checks and static regressions without replacing Core interaction.

- Recover an accessible, visibly current Home link when WordPress Core returns an empty or malformed static-front-page list, while retaining the native hierarchy when pages exist. Reuse the existing `current_page_item` styling and add executable PHP regressions without runtime CSS/JS changes.

- Prevent duplicate Home links in the unassigned WordPress Core page-menu fallback: use the native static-front-page link and preserve its child-page hierarchy, or show a translated Home link with the correct current-page state on posts-front-page sites. Keep separate blog links and malformed-ID fallback; add six executable PHP-backed regressions without CSS/JS or plugins.


- Reject legacy project branding, paid unlock/license prompts, credential markers and remote CSS/JS/PHP network calls from the actual distributable ZIP; add 17 adversarial/positive tests and a packaging gate without changing runtime theme files or budgets.

- Enforce a mandatory 98-state exact-HEAD WordPress/Chromium screenshot inventory before Browser artifact upload: three Appearance modes, seven responsive widths, RTL/forced colors, Core Photography/Lightbox, Portfolio, Knowledge, Gutenberg, article, header, search, forms and footer. Add 14 adversarial/positive regressions without changing runtime assets or weakening existing quality gates.

- Reject malformed but CRC-correct PNG chunk structures in release evidence: duplicate IHDR, unknown critical chunks, nonconsecutive IDAT, illegal palette placement/size, missing indexed palettes, and invalid chunk type bytes. Add 14 positive/adversarial tests without changing runtime theme files or quality budgets.

- Validate complete, bounded PNG zlib scanline streams in the exact-SHA release auditor, including Adam7 and filter bytes; reject CRC-correct but undecodable or oversized screenshot payloads with nine positive/adversarial regression tests. No runtime theme changes.

- Bind exact-SHA Browser/Photography screenshots, reports, manifests and logs to their reviewed fixture-relative locations; reject disguised metadata and non-canonical ZIP path aliases. Add ten positive/adversarial regressions while preserving runtime theme files, CI budgets and manual visual inspection.

- Harden exact-SHA release artifact auditing with a strict WordPress theme payload allowlist: reject hidden/private files, source maps, unexpected directories, unreviewed root PHP templates and executable files in image folders; retain native Core templates, conditional CSS, vanilla JS and translations. Also reject stray private files in Browser/Photography evidence ZIPs; add eleven adversarial/positive regression tests without changing runtime assets or CI thresholds.

- Add a dependency-free offline Actions artifact auditor with exact-HEAD Browser/Photography screenshot provenance, ZIP/PNG integrity, nested WordPress.org distribution checks, and eleven adversarial regression cases; manual screenshot inspection remains required.

- Avoid duplicate expensive CI runs for each development-branch commit: keep full Theme quality and Photography on pull requests targeting main and on main pushes, while preserving exact-HEAD checkout, every existing job, and merge-SHA regression; add workflow-trigger regression tests.

- Add authenticated Gutenberg Core Tabs serialization regression for native block hierarchy, multilingual labels, stable parse/serialize, and non-destructive 390/1440px editor checks; no runtime assets or proprietary blocks.

- Bound native Core Code and Preformatted block/inline padding to 32px/24px at 400% text enlargement while preserving 16px spacing, horizontal keyboard scrolling, RTL/CJK, forced-colors and Gutenberg Core markup. Add real WordPress 42-state browser checks and exact-viewport screenshot evidence without new runtime assets or relaxed CSS budgets.

- Bound native Core Quote and disclosure-style Details inline spacing at 400% text enlargement to 24px, preserving normal 16px layout, RTL/CJK, Core plain quote, summary keyboard semantics, Gutenberg, and the unchanged CSS budget; extend real WordPress 42-state regressions.

- Bound native Core Pullquote vertical padding to 40px at 200–400% text enlargement while preserving default 16px rhythm, authored colors, citations, RTL/CJK, Gutenberg parity, existing CSS budgets and real WordPress browser regression coverage.

- Bound native Core Footnotes indentation and item spacing at 400% enlargement while preserving the 16px baseline; add 44–56px keyboard-accessible backlinks, conditional Gutenberg styles, 42-state RTL/CJK, Axe, forced-colors and exact WordPress screenshot verification without JavaScript or universal CSS growth.

- Bound native Core Project Brief vertical padding and Case Study section spacing at 400% enlargement: cap mobile block padding/margin at 40px and desktop at 64px, retain default 16px rhythm, RTL/CJK wrapping, Gutenberg parity, existing CSS budgets and exact-HEAD WordPress visual evidence; no new runtime assets.

- Bound native Core Project case study and Learning path feature-group vertical spacing at 200–400% text enlargement: preserve the 16px baseline, cap mobile padding at 40px and desktop at 64px, retain RTL/CJK, 44px Appearance controls, Gutenberg parity and original CSS budgets; add real WordPress 42-state, Axe, forced-colors, exact-viewport screenshot and editor regressions without new runtime assets.

- Contain three-digit default Knowledge Steps counters at 400% enlargement by bounding only the decorative counter font to 24px; preserve native Core list semantics, 44–56px Appearance controls, RTL/CJK, Gutenberg parity, 42-state real WordPress geometry/Axe/forced-colors and exact-HEAD screenshots without new runtime assets or raised budgets.

- Preserve authored Core List start, reversed and alphabetic/Roman type in Knowledge Steps using native accessible markers, proportional 400% scaling, RTL/CJK and Gutenberg parity; add 42-state browser checks, accessibility-tree ordinals, Axe, forced-colors, print and required screenshots without new assets or raised budgets.

- Bound native Core Knowledge Checklist decorative checkmarks to 24px and logical item gutters to 36px at 400% text enlargement, preserving the default 16px appearance, RTL/CJK, nested list markers and Gutenberg parity; add 42-state real WordPress checks, Axe, forced-colors and visual evidence without new runtime assets or raised CSS budgets.

- Keep native Core Knowledge Steps counters and their logical text gutter compact at 400% zoom: cap the badge at 64px and its following gap at 20px while preserving the 44–56px Appearance floor, RTL/CJK, nested Core lists and Gutenberg parity. Extend exact-computed browser and static contracts without adding assets or increasing CSS budgets.

- Cap image-free Portfolio card top spacing at 40px under 200–400% text enlargement instead of 112px at 400%, while preserving 28px at the default size, Core Query Loop, Gutenberg parity, RTL/CJK, accessibility tests and the existing 7,000-byte CSS budget.

- Keep image-free Portfolio cards readable at 200–400% text enlargement by bounding accent fallback logical inline padding at 20px while preserving the 16px baseline, native Query Loop, RTL/CJK, Gutenberg parity and unchanged 7,000-byte CSS budget; add real WordPress/Chromium visual and accessibility coverage.

- fix(spatial): Bound native Knowledge checklist checkpoint padding under 200–400% enlargement, preserving Core mobile stacking and Gutenberg parity; add real WordPress responsive/Axe/visual tests.

- Bound Core Knowledge learning-callout and Metrics column padding at 200–400% zoom without shrinking text, preserve the 16px baseline, RTL/CJK and Gutenberg behavior, and retain the strict 7,000-byte CSS budget with real WordPress regression evidence.

- Bound Knowledge glossary Definition padding at 200–400% text enlargement without shrinking accessible text: preserve the 16px baseline, cap logical inline padding at 24px and block padding at 20px, retain the existing 7,000-byte CSS budget, and assert real WordPress RTL/CJK computed geometry across seven widths and three font sizes.

- Preserve native Core Comments thread reflow at 400% RTL/CJK with 44px author/date/edit/reply targets, bounded nested replies and media, Gutenberg parity, conditional CSS, and real WordPress/Chromium evidence; no custom comment logic or JavaScript.

- Refine the Knowledge article Query Loop's native linked H2 titles with the existing fluid `lead` preset, preserving 400% text scaling, natural Japanese/Chinese/Korean tracking, RTL layout and Gutenberg roundtrip; add computed-style and editor regression coverage without new CSS/JS.

- Add a native Core Knowledge article Query Loop chooser pattern with portable typography-led post lists, pagination, translatable empty state, 42-case responsive RTL/CJK/400% browser checks, keyboard focus, Axe and exact-HEAD visual evidence; no new runtime CSS/JS or custom data types.

- Add a standalone native Core Query Loop Portfolio chooser pattern, registered for `core/query` with a Query root, portable post cards, pagination and empty state; preserve the existing full-section Project grid, 44px controls, responsive RTL/CJK presentation, and zero additional runtime CSS/JS. Include registered-pattern WordPress/Chromium and static contract coverage.

- Remove obsolete `displayLayout` from the Portfolio Core Query pattern; preserve existing three-column fallback and author-controlled Post Template Grid, with browser and static metadata regression coverage.

- Add a localized Core-only Knowledge glossary pattern with three editable term/meaning/context entries, responsive RTL/CJK/400% WordPress and Gutenberg tests, Axe and full-entry screenshots; reuse existing presentation without new CSS or JavaScript.

- Fail closed on truncated, corrupt, wrong-size or symlinked 390×900 Core Query/Comments Pagination print screenshots; clarify the boundary between Core block content and intentionally omitted classic comment templates.

- Keep native Core Comments Pagination out of printed discussions while preserving comment content and screen controls; retain 44px targets, RTL/CJK and forced-colors parity within the original CSS budget, with real 400% RTL print evidence.

- Hide native Core Query Pagination controls when printing without hiding Query Loop posts; verify Portfolio and generic Core print media, restore screen navigation, and require exact-HEAD RTL print evidence within the existing conditional CSS budget.

- Require complete real WordPress Core Social Links 400% LTR/RTL/forced-colors viewport evidence with focus, Axe and touch-geometry assertions; reject missing, corrupt or symlinked captures in CI without duplicating existing Core CSS.

- Add conditional Core Query Title and Term Description presentation with bounded CJK/RTL/400% reflow, Gutenberg editor parity, real WordPress browser evidence, Axe checks and documentation; Core retains archive queries and taxonomy semantics.

- Upgrade official GitHub Actions checkout, setup-node and artifact uploads to maintained Node 24-based v7 releases across both CI workflows. Preserve exact-HEAD, read-only checkouts, keep browser tests on Node 22, explicitly disable automatic npm caching, and update static regression contracts.

- Publish the exact-HEAD, Theme Check-validated WordPress.org distribution ZIP as a short-lived CI artifact with a separate SHA-256 checksum and commit provenance, enabling independent PR/main byte comparisons without changing theme runtime or package contents.

- Strengthen the Core Knowledge evidence trail's real WordPress visual evidence: multilingual and unbroken-text fixtures, per-column fragment containment, heading-anchored RTL 200%/400% viewport captures, and three full 400% column screenshots. Preserve the original portable pattern and theme runtime without extra CSS or JS.

- Add a Core-only Knowledge evidence trail pattern for claim, source/method and limits, with localized neutral prompts, responsive/RTL/CJK/400% text-fragment and screenshot evidence, Gutenberg responsive containment, Axe checks and portable documentation; no runtime CSS, JavaScript or plugin-owned data.

- Promote the visually reviewed, real WordPress/Chromium Field Notes preview as the distributable 1200×900 `screenshot.png`, preserving the exact source PNG bytes and excluding temporary transfer diagnostics from the final tree.

- Add a dry-run-first exact-HEAD release screenshot promotion tool with safe ZIP inventory/path validation, complete PNG validation, atomic unchanged-byte replacement, and ten negative/positive regression tests. No automatic promotion or new theme runtime.

- Replace the advertising-style WordPress.org screenshot fixture with a separate neutral Field Notes page rendered by real WordPress/Chromium. Require native Core blocks, local imagery, no personal or promotional copy, a single screenshot producer, and five regression contracts; keep the shipped PNG unchanged until the exact-HEAD candidate is visually approved.

- Bound native inline MathML in paragraphs, headings and lists to the containing reading/editor column at 100–400% text sizes, preserving standalone Core Math and RTL/CJK wrapping. Add real WordPress 42-case reflow, Gutenberg roundtrip and six exact-HEAD visual evidence gates without a renderer, JavaScript, or budget relaxation.

- Extend native Core Accordion acceptance to keyboard Space activation with retained focus and print/screen DOM-state immutability, preventing a theme presentation change from mutating WordPress-owned hidden/inert semantics. No runtime CSS or JavaScript growth.

- Add native WordPress 6.9+ Core Accordion presentation parity: conditional scoped CSS, Gutenberg-shared 44px CJK/RTL headings, forced-colors focus, print-only collapsed-panel visibility, real WordPress 42-case reflow/keyboard/Axe/roundtrip checks and four mandatory exact-HEAD PNGs without runtime JavaScript.

- Restore printed native Core Tabs panels for WordPress 7.1's actual `hidden=""` output as well as `hidden="until-found"`; preserve the original attribute and screen state, strengthen browser/contract checks, and remove redundant print Cover minimum-height CSS to stay within the unchanged 3,000-byte budget.

- Print all native WordPress 7.1 Core Tabs panels, including inactive `hidden="until-found"` content, without changing screen selection or editor behavior. Add real WordPress 390px LTR/RTL 400% print/screen regression, two exact-SHA PNG gates and strict evidence verification; no runtime JavaScript or universal CSS growth.

- Preserve the selected native WordPress Core Tab's visible state in forced-colors mode with a 3px logical Highlight indicator, separate from keyboard focus. Verify real Core activation, RTL 400% visibility, and a fourth exact-HEAD screenshot while retaining the existing 550-byte block CSS budget and no runtime JavaScript.

- Preserve natural aspect ratios for editorial featured-image heroes by replacing forced full-width/cover cropping with the shared responsive image sizing and centered intrinsic geometry. Validate inherited mixed-script caption wrapping and real WordPress seven-width LTR/RTL 100–400% zoom with screenshot regressions; reduce runtime CSS bytes rather than relaxing strict budgets.

- Require 22 exact-HEAD, real WordPress/Chromium cross-page screenshots across 11 release-review domains; surface them in a dedicated no-JavaScript gallery, fail the Browser gate on missing evidence, and preserve the existing focused Footnotes checks and full inventory. No theme runtime changes.

- Surface all mandatory exact-HEAD Browser captures in a dedicated first-class, keyboard-navigable review gallery, with section jump links and verified category counts; retain every original screenshot and add HTML navigation regressions. No theme runtime changes.

- Write Browser and Photography offline visual review HTML atomically through no-follow directory descriptors; reject linked output files, hardlinks, linked parents and writes inside verified evidence while preserving safe local regeneration. Add adversarial output-path tests; no theme runtime changes.

- Generate and gate the exact-HEAD offline Browser visual review HTML in real WordPress/Chromium Actions, upload the index alongside all screenshots, and exercise the CLI with positive, stale-SHA, linked-file and unsafe-output regression tests. No theme runtime changes.

- Add a separate exact-HEAD offline Photography screenshot review index with strict runtime manifest, PNG SHA-256/CRC/dimensions and linked-file safety, plus eight adversarial regression tests and accessible no-JS full-resolution review. No theme runtime changes.

- Keep every exact-HEAD visual acceptance screenshot visible as a clearly labeled required thumbnail in the offline review index, even under tight optional thumbnail limits; add regression coverage. No theme runtime changes.

- Harden the offline exact-HEAD visual evidence index: reject duplicate/non-finite manifest data, inconsistent names, duplicate acceptance entries, invalid PNG critical chunk/IHDR/IDAT ordering; keep all verified screenshots reachable through accessible no-JS remainder links, with adversarial regression coverage and deterministic mobile/desktop viewport-balanced thumbnails. No theme runtime changes.

- Add an offline, exact-HEAD visual review index for all browser screenshots, with secure no-follow file reads, full inventory/manifest/hash/PNG validation, 15 negative and functional tests, accessible local HTML contact sheets, and zero theme runtime changes.


- Expand native Core Post Featured Image to 42 verified computed 100/200/400% WordPress viewport/direction cases, preserving Core permalink and alt behavior with three focused 390×900 LTR/RTL/forced-colors screenshots, strict PNG/symlink evidence gates, and no runtime asset growth.

- Extend native Core Image linked/unlinked captions to 42 computed 100/200/400% WordPress viewport cases, with 390×900 LTR/RTL/forced-colors focused evidence, strict PNG/symlink CI verification, and no runtime asset growth.

- Expand native Core Cover to a 42-case real WordPress computed 100/200/400% multilingual/RTL reflow acceptance matrix, with three mandatory 390×900 400% focused screenshots, strict PNG/symlink-negative CI gates, and no runtime asset growth.

- Retain the existing zero-extra-CSS native Core Media & Text containment and expand real WordPress/Gutenberg parity to 42 computed-text viewport cases, LTR/RTL and three 390×900 400% focused screenshots with strict evidence gates.

- Add registered Core Knowledge FAQ 400% computed-text reflow coverage across seven viewports and LTR/RTL, with three real 390×900 focused WordPress screenshots, strict PNG/symlink gates and native Enter/Space checks; no runtime assets added.

- Extend native Core Categories hierarchy/dropdown to a complete seven-viewport × LTR/RTL × computed 100/200/400% reflow matrix, with focused 390×900 400% evidence, strict PNG/symlink checks and no runtime asset growth.

- Extend native Core Search button-inside to all eight responsive widths × LTR/RTL × computed 100/200/400% text scaling, with strict real 390×900 400% focus/forced-colors evidence, CRC/symlink-negative tests and no runtime asset growth.

- Add conditional WordPress 7.1 native Core Tabs presentation: bounded 44px tab controls, 400% RTL/CJK wrapping, Gutenberg parity, real 42-case WordPress/Chromium keyboard/Axe coverage, and strict 390×900 visual evidence. Core retains all tab interactivity and older WordPress support.


- Extend native Core Navigation to a real 42-case seven-width × LTR/RTL × 100/200/400% computed-root-font regression, with three required complete 390×900 400% screenshots (including forced colors), strict CI evidence and symlink/corruption negative tests. Preserve WordPress-owned overlay behavior, 44px controls and runtime budgets.

- Preserve native Portfolio Query Loop list resets in plugin/shortcode content: keep generic Core List indentation low-specificity with `:where()` exclusions so Steps/Checklist remain unindented while plugin grids retain zero padding at 100–400% text zoom, LTR and RTL.

- Restore inherited Core Footnotes link wrapping for long CJK/Arabic/Latin return labels at 400% text zoom, preventing mobile horizontal overflow without increasing runtime CSS; add seven-width keyboard/RTL/forced-colors and PNG evidence regression.

- Fix a 400% Knowledge Steps/Checklist cascade conflict: generic Core List indentation overrode their intentional zero outer padding, causing nested-list horizontal overflow at 320px; preserve native nested markers, editor parity and the existing 7000-byte reading CSS budget.

- Reduce excessive 400% text-zoom whitespace in native Knowledge Steps by bounding the numbered badge and logical gutter to a shared Appearance-aware dimension, with real seven-width LTR/RTL WordPress checks, Axe, forced-colors and strict screenshot evidence; preserve Core list semantics and the 7000-byte CSS budget.

- Guard the existing Core-first inherited wrapping of long multilingual related-reading, native previous/next post titles and 404 recovery labels at 400% text zoom with real seven-width LTR/RTL keyboard/Axe checks and seven required complete PNG captures; preserve all runtime CSS/JS budgets and WordPress queries.

- Preserve native Core Table fixed layouts, CJK/RTL cell and caption reflow, logical caption alignment and forced-colors stripe dividers with a conditional Gutenberg-shared stylesheet, real WordPress/Chromium evidence, editor roundtrip and ZIP checks.

- Fix the Core RSS browser fixture's false error banner: a URL-less Core block is an invalid feed and still emits a Core error. Render a real native RSS block against the shared deterministic XML via a disposable WordPress HTTP interception hook, assert three native lists and no error, and retain the original strict link/layout checks.

- Remove the self-feed warning from the Core RSS visual fixture while retaining Core-conditional stylesheet coverage; assert no error banner is present in the real WordPress screenshot.

- Bound native Core Comments Pagination links and active-page numbers to the 44px Spatial Control System, preserving Core URLs, labels, RTL/CJK wrapping, forced-colors semantics and Gutenberg roundtrip without runtime JavaScript.

- Preserve native Core RSS list/grid presentation, multilingual 44px links, RTL/zoom reflow and Gutenberg serialization without adding a feed service or runtime JavaScript.

### Testing

- Preserve native Core Image media links, attachment alt text and mixed-script captions with a 142-byte-class block-conditional Gutenberg-shared stylesheet, real WordPress media fixture, seven-width RTL/CJK/400% reflow, Axe/focus/forced-colors screenshots, 404 isolation and ZIP manifest checks.

- Preserve native Core Query Loop No Results visibility and nested content with a conditional 285-byte-class presentation stylesheet, Gutenberg parity, empty/populated disposable WordPress queries, seven-width RTL/CJK/400% reflow, 44px button, Axe/focus/forced-colors screenshots, 404 isolation and package checks.

- Preserve native Core Post Comments Count approved-only values and non-interactive semantics with a 145-byte conditional Gutenberg-shared stylesheet; add disposable WordPress moderation fixtures, seven-width RTL/CJK/400% reflow, Axe/keyboard/forced-colors screenshots, editor serialization, 404 isolation and package checks.

- Preserve native Core File download links, authored URLs and optional previews with a 356-byte Gutenberg-shared conditional stylesheet; add seven-width RTL/CJK/400%/keyboard/Axe/forced-colors WordPress screenshots, 404 isolation, editor serialization and ZIP manifest verification.

- Add native Core Post Comments Form conditional Gutenberg-shared styling for responsive form containment, CJK/RTL labels, cookie-consent wrapping and 44px cancel-reply controls. Test real open/closed WordPress comments, duplicate classic-form prevention, seven widths, 200%/400% zoom, keyboard, Axe, forced colors, screenshots, Gutenberg roundtrip, 404 isolation and strict package budget.

- Prevent duplicate classic/native comments UI on single posts containing Core Comments, legacy Post Comments or native Comments Form blocks; preserve classic fallback otherwise. Correct the Comments Title browser fixture to render one Core-owned `#comments` heading at a time and exercise both heading variants without duplicate IDs.

- Preserve native Core Comments Title approved-count, post-title and heading-level variants with conditional Gutenberg-shared styling; cover real approved/pending WordPress comments, seven widths, RTL/CJK/400% reflow, Axe, forced colors, editor roundtrip, exact-SHA screenshots, 404 asset isolation and ZIP reproducibility.

- Add native Core Post Comments Link parity: conditional 44px target, Core comment-count/permalink preservation, real WordPress approved-comment fixture, seven-width RTL/CJK/400% reflow, Axe/keyboard/forced-colors screenshots, Gutenberg roundtrip and 404 asset isolation.

- Preserve native Core Pullquote default/legacy solid-color variants, semantic citation, RTL/CJK long-string reflow and authored foreground colors in nested blockquotes and citations with a 396-byte Gutenberg-shared conditional stylesheet. Add real WordPress/Chromium evidence at seven widths, Axe, focus, forced colors, Gutenberg roundtrip, 404 isolation, package and static-budget checks.

- Restore native Core Quote plain-style parity with a conditional Gutenberg-shared 422-byte stylesheet. Preserve citations and default quotation accents; add WordPress/Chromium checks for seven responsive widths, RTL/CJK, zoom, Axe, forced colors, keyboard order, Gutenberg roundtrip, 404 asset isolation and exact-SHA screenshots.

- Add native Core Separator presentation with a 226-byte conditional Gutenberg-shared stylesheet, retaining semantic `<hr>`, wide/dots variants and authored colors. Cover seven responsive widths, RTL/CJK, 200%/400% zoom, native keyboard focus order, Axe, forced colors, exact-SHA screenshots, Gutenberg roundtrip, 404 asset isolation and reproducible WordPress.org ZIP inclusion.

- Verify native Core Details `name` grouping exclusivity and independent disclosures in real WordPress, including Enter/Space, 44px summary targets, RTL/CJK, seven widths, 200%/400% reflow, Axe, forced colors, 404 asset isolation and mandatory exact-SHA screenshots without introducing accordion JavaScript.

- Extend the existing native Core Details `<details>/<summary>` disclosure acceptance and open state with a 351-byte conditional Gutenberg-shared stylesheet. Cover 44px summary targets, keyboard Enter/Space, CJK/RTL reflow, seven widths, 200%/400% text, Axe, forced colors, exact-SHA screenshots, editor serialization and 404 asset isolation without runtime JavaScript.

- Bound nested native Core Group containers for long RTL/CJK content with a conditional editor-shared 111-byte stylesheet, preserving authored wide/full alignments; add seven-width/400%/Axe/focus/forced-colors WordPress screenshots, Gutenberg serialization and a strict 240-byte budget.

- Add native Core Columns intrinsic-width containment with editor-shared conditional CSS, default and non-stacked mobile behavior, seven-width RTL/CJK/400% reflow, 44px nested controls, Axe/focus/forced-colors screenshots, Gutenberg roundtrip, and strict asset budget.

- Preserve native Core Site Tagline with conditional editor-shared multilingual reflow that preserves Core heading levels, wide/full alignment and fitText, seven-width RTL/CJK/400%/forced-colors/Axe screenshots, WordPress description parity, Gutenberg serialization and 404 asset isolation.

- Add native Core Site Title conditional Gutenberg-shared styling: 44px home link, multilingual brand reflow, native heading/link options, seven widths, RTL/400%/forced-colors/Axe/keyboard screenshots, editor roundtrip and 404 asset isolation.

- Add native Core Site Logo conditional Gutenberg-shared presentation, 44px linked target and bounded images; test request-scoped WordPress custom-logo media without global setting changes, RTL/zoom/Axe/focus, seven responsive widths, 404 isolation and editor roundtrip.

- Add native Core Avatar conditional editor-shared presentation for 44px linked targets and oversized images, with seven-width RTL/zoom/forced-colors/Axe screenshots, WordPress author context, Gutenberg serialization and 404 isolation.


- Preserve native Core Post Author Biography context and empty-profile semantics with a conditional Gutenberg-shared CSS asset, seven-width RTL/CJK/400% reflow, Axe/forced-colors screenshots, editor serialization, and strict asset isolation.

- Preserve native Core Read More Query Loop permalink, accessible post-title and target with conditional 44px editor-shared CSS, seven-width RTL/CJK/zoom/Axe/keyboard/forced-colors screenshots, Gutenberg parity, 404 isolation and a 300-byte budget.

- Add real WordPress and Gutenberg regression coverage for native Core Previous/Next Post links: adjacent permalinks, RTL/CJK long labels, seven viewport widths, 200%/400% zoom, 44px keyboard targets, Axe, forced colors, screenshots and 404 asset isolation; enforce a dedicated 550-byte conditional CSS cap.

- Add native Core Post Featured Image conditional presentation with real local media attachment, linked/unlinked Core permalink and alt text, seven-width RTL/CJK/zoom/forced-colors/Axe/keyboard screenshots, Gutenberg parity and 404 isolation.

- Add conditional native Core Post Title linked/unlinked heading presentation, seven-width RTL/CJK/zoom/forced-colors/Axe/keyboard screenshots, Gutenberg roundtrip, 404 asset isolation and strict CSS budget.

- Add native Core Post Excerpt presentation with conditional editor-shared 44px Read More links, seven-width CJK/RTL/zoom/Axe/keyboard/forced-colors screenshots, WordPress permalink fixtures, Gutenberg roundtrip and 404 asset isolation.

- Preserve native Core Post Author Name archive links, optional unlinked text and new-tab target with conditional editor-shared 44px CSS, seven-width RTL/CJK/zoom/Axe/keyboard/forced-colors screenshots, Gutenberg roundtrip and 404 isolation.

- Preserve native Core Post Date time semantics, permalink and unlinked dates with conditional editor-shared 44px styling, seven-width RTL/CJK/zoom/forced-colors/Axe/keyboard screenshots, Gutenberg roundtrip and 404 asset isolation.

- Preserve native Core Login/out link, optional form and nonce-bearing logout URLs with conditional editor-shared 44px presentation, seven-width RTL/CJK/zoom/Axe/keyboard/forced-colors screenshots, authenticated Gutenberg roundtrip, 404 isolation and strict CSS budget.

- Align public theme Author and copyright metadata to the repository handle, and enforce consistent attribution in the release validator and regression tests without changing licensing or history.
- Add native Core Post Terms tag/category presentation with conditional editor-shared CSS, 44px multilingual term links, real taxonomy URL fixtures, seven responsive widths, RTL/CJK, 200%/400% text, Axe, keyboard, forced-colors, screenshots, Gutenberg roundtrips and package budget.

- Add conditional native Core Latest Comments presentation, preserving approved-only Core queries, author/comment permalinks, date/avatar/excerpt variants, editor roundtrips, 44px link targets, seven widths, CJK/RTL, 200%/400% text, forced colors, Axe, keyboard, screenshots, 404 isolation and package budget.

- Add native Core Page List published hierarchy navigation with conditional Gutenberg-shared 44px link targets, CJK/RTL/long-title containment, seven responsive widths, 200%/400% text, Axe, forced colors, keyboard, screenshots, editor serialization, 404 asset isolation and release budget.


- Correct a real WordPress/Chromium visual regression in Core Tag Cloud: inline-flex split native parenthesized term counts into detached vertical flex items at 390/1440px. Preserve native font weights, use inline-block links and unbroken count spans, with an exact-SHA screenshot and computed-style regression contract.

- Add native Core Tag Cloud term/category presentation with conditional Gutenberg-shared 303-byte CSS, preserving Core weights, counts, accessible names, taxonomy URLs and navigation. Exercise 44px targets, seven widths, RTL/CJK, 200%/400% text, forced colors, Axe, screenshots, authenticated editor serialization and release budgets.

- Add native Core Archives list/dropdown containment and 44px logical targets using a small block-scoped Gutenberg-shared stylesheet. Verify exact monthly WordPress URLs, native select navigation, seven widths, RTL, 200%/400% text, keyboard, Axe, forced colors, screenshots, editor roundtrip, and distribution budget without custom JavaScript.

- Correct Core Categories conditional-asset regression for actual WordPress footer widgets: a Categories block legitimately appears on 404 and must load its stylesheet. Verify both positive footer-block loading and negative 404 isolation after temporarily clearing the disposable sidebar, restoring the exact widget assignments in `finally`.

- Correct Core Categories dropdown assertions against actual WordPress 7.1.3 markup: option values are taxonomy slugs, not numeric term IDs. Verify `category_name` and the native change navigation without replacing Core's script or weakening accessibility/viewport coverage.

- Fix the native Categories browser fixture to assign authored taxonomy slugs (WP-CLI treats numeric arguments as term names) and preserve WordPress Core's additional existing categories instead of assuming an isolated two-item list. Verify both exact archive URLs and nested child, and check every rendered control.

- Add native Core Categories hierarchical lists and dropdowns with 44px logical targets, long RTL/CJK label containment, conditional Gutenberg-shared CSS, disposable WordPress taxonomy fixtures, seven-width/zoom/forced-colors/Axe screenshots, editor serialization and strict packaging budgets.

- Align native Latest Posts Gutenberg serialization assertions with the registered WordPress Core block schema: preserve supported list/grid attributes, reject removed legacy attributes, and always verify post count, dates and excerpt settings while retaining real list/grid runtime coverage.

- Preserve native Core Latest Posts list/grid queries while bounding multilingual titles, excerpts and dates with 44px title targets. Add isolated WordPress category fixtures, seven-width LTR/RTL/200%/400%/forced-colors/keyboard/Axe screenshots, authenticated Gutenberg roundtrips and a 500-byte conditional editor-shared CSS budget.

- Preserve native Core Embed iframe/fallback/caption reflow in a small conditional Gutenberg-shared stylesheet. Add real WordPress 320–1920px RTL/CJK, 200%/400% text, keyboard, Axe, forced-colors and screenshot coverage, plus native editor serialization. No embed provider, custom player or extra JavaScript.

- Preserve native Core Video/Audio figure and caption containment with conditional, Gutenberg-shared styles; add real WordPress seven-width LTR/RTL, CJK, 200%/forced-colors, keyboard/Axe and screenshot regression. No custom media player or extra JavaScript.

- Add native Core Post Navigation Link 44px logical targets, CJK/RTL/long-title reflow and Gutenberg parity with a small conditional block stylesheet; verify real adjacent WordPress post URLs, 320–1920px, 100–400% text, focus, Axe, forced colors and exact-HEAD screenshots without replacing Core rendering.

- Fix native Core Navigation's mobile-only overlay opener at desktop widths: center the 44px controls without overriding Core's responsive `display:none`, and verify 320/375/390/412 mobile visibility plus 768/1440/1920 desktop hiding, RTL screenshots, and keyboard interaction.

- Stabilize real WordPress Core Navigation overlay visual evidence: wait for the native fade-in, assert an opaque settled surface and in-viewport RTL link, and keep Core-owned/default/custom overlay colors untouched. Preserve the 811-byte conditional CSS budget and existing 44px controls.

- Fix a real 320px Core Navigation regression (454px document overflow) by bounding Core's flex container, not just individual links, within the existing 850-byte block asset cap. Preserve WordPress wrapping and RTL/CJK labels; also re-dismiss the native Gutenberg welcome guide when responsive media changes reopen it during Knowledge FAQ visual checks.

- Give authored native Core Navigation links, submenus, overlays, and WordPress 7+ close controls bounded 44px targets with CJK/RTL wrapping; preserve Gutenberg parity and conditional block loading, and add real seven-width/400%/keyboard/Axe/forced-colors visual regression without theme JavaScript.

- Make native Core Query Pagination current-page emphasis consistent outside Portfolio, protect long CJK/RTL page labels and numeric alignment, and expose a distinct active page in forced colors. Preserve the existing 44px Core targets and all global CSS+JS budgets by loading a tiny Core-only block stylesheet; add real WordPress 320–1920px, keyboard, 200%/400%, Axe and two-page navigation regression evidence without JavaScript.

- Restore native Core Search button-inside mobile readability with scoped 320–640px full-width controls, long CJK/RTL label wrapping, and real WordPress eight-width/400%/forced-colors/keyboard/Axe regressions without extra runtime JavaScript.


- Fix a real 320px Chromium native Buttons failure: stacking the wrappers alone left the short action at 154.58px; stretch uncustomized mobile groups and their actual clickable links, preserve authored widths and unrelated `is-nowrap` layouts, and extend link/vertical/RTL/LTR/200%/400% browser assertions within the unchanged 400-byte block CSS budget.

- Scope the optional native Buttons nowrap refinement to `wp-block-buttons`, not every Core/plugin `is-nowrap` flex container; protect non-Button layout and child minimum sizes at 320–1920px in RTL/LTR and enlarged text without relaxing the 400-byte stylesheet budget.

- Correct a real exact-SHA 320px/400% visual regression: keep native Core nowrap actions in source order but stack uncustomized mobile groups instead of rendering one-character-wide vertical text columns. Assert full-width stacked geometry, RTL/LTR, enlarged text, author-width bypass, and unchanged desktop layout without increasing the 400-byte block CSS budget.

- Keep both actions in a two-button native nowrap group readable on desktop when one translated label is exceptionally long; honor author custom widths, preserve the 400-byte scoped CSS budget, and add 768/1440/1920 geometry plus custom-width regression.

- Keep the existing 15 route CSS+JS budgets unchanged by moving only native Core Button forced-colors/mobile refinements into a WordPress-enqueued `core/button` stylesheet; enforce its own 400-byte cap, editor parity, real-page/404 asset isolation, and deterministic release ZIP inclusion.


- Balance two uncustomized native nowrap actions on 320–412px mobile rather than compressing the short translated action into a 44px vertical text column; preserve author widths and natural desktop layout, and add readable-width geometry plus 320px LTR/RTL screenshots.


- Restore native Core Button foreground/background contrast and visible system focus colors under forced-colors mode, including custom inline palettes; require real Chromium Axe checks for the previously failing RTL 200% reflow fixture and the five-button color/outline fixture.


- Keep Core Buttons groups, non-wrapping/vertical author layouts, and very long multilingual labels bounded at 320–1920px without a custom renderer; shrink only uncustomized nowrap children to their automatic content minimum (preserve author-set widths), cap enlarged-text inline padding, retain 44px targets, and add real WordPress RTL/400%/forced-colors/Axe/Gutenberg visual regression. Avoid forced smooth scrolling; consolidate redundant mobile kicker tracking without changing Core markup.

- Keep native Core Classic/Freeform preformatted text and tables keyboard-scrollable without altering saved HTML; preserve authored tabindex, skip wrapping Verse, and cover seven responsive widths, RTL/CJK, 200%/400% zoom, forced-colors focus, and 390/1440 Chromium screenshots.

- Preserve explicit Core `is-layout-grid` author tracks in plugin-rendered Portfolio shortcodes while resetting semantic `ul/li` list chrome; test two-card RTL/CJK/Arabic 320–1920px, 200% text, 44px links, no root overflow and exact-SHA screenshots without new runtime dependencies.

- Preserve the real enqueue dependency-closure contract in isolated PHP fixtures by stubbing WordPress filter semantics; add five additive-plugin opt-in/false-opt-out regression cases instead of weakening the existing eleven comment tests.

- Exercise real disposable WordPress MU-plugin shortcodes for dynamic forms, Photography and Portfolio presentation, checking five route-isolation cases, 320–1920px LTR/RTL, 200%/400% zoom, forced colors, Axe, native-marker precedence and exact-SHA screenshots.

- Regress WordPress Core's 8 KB theme-header extraction so `Tags` never swallows minified CSS, and reject malformed comment termination in release metadata validation.


- Verify the registered Photography sequence itself in real WordPress/Chromium at seven widths, RTL, 200%/400% text, forced colors, Axe and authenticated Gutenberg; require exact-SHA 390/1440 screenshots and static Core-image serialization contracts.

- Keep native Core Social Links palettes, shapes, labels and Gutenberg serialization while enforcing shared 44px targets and responsive wrapping. Cover seven widths, RTL/CJK, 200%/400% text, forced-colors focus, Axe and real screenshots without a new runtime dependency.

- Correct the Gutenberg Quote parity fixture to use the current Core Quote nested Paragraph structure: a legacy `value` attribute silently dropped quotation text. Assert both native paragraph and citation survive round-trip on mobile and desktop, while Pullquote retains its Core attributes.

- Keep the public README pattern inventory and WordPress.org readme aligned with the 24 distributable native patterns, including the Core editorial pullquote; enforce both with a regression test.

- Exercise native Core Quote and Pullquote in seven responsive widths, LTR/RTL, CJK/Arabic long citations, 200%/400% text, forced-colors keyboard focus, Axe, print, authenticated Gutenberg serialization, and exact-SHA screenshots.

- Keep the strict 2px Core File forced-colors focus assertion while waiting for Chromium's computed outline to settle after focus and media changes.

- Cover standalone Core Gallery Photo sequence rendering and responsive image proportions in the Photography runtime suite.

- Assert native Gutenberg content/wide layout variables follow bounded Appearance widths at default, compact and spacious settings; retain mobile/desktop screenshots and verify opaque sticky-header rendering.
- Verify 320/390px real-raster Photography contact sheets switch to a readable single-column layout with portrait/square image containment.

- Guard deterministic release ZIP timestamps across synthetic PR and push Git histories, with explicit SOURCE_DATE_EPOCH support and archive integrity regressions.
- Refuse external, internal, and dangling symbolic links before creating a public ZIP to prevent file dereferencing and leakage.

- Reject malformed PNG chunk ordering, invalid indexed palettes/bit depths, unknown critical chunks, and trailing compressed bytes; guard release-builder executable permissions in static CI.

- Decode the complete 1200×900 release PNG stream in static quality, the ZIP builder, and package CI; add corruption regressions for truncation, CRC, dimensions, and trailing data instead of trusting header-only image metadata.
- Replace virtualized full-height Gutenberg Portfolio screenshots with first/middle/last real card captures at 390/1440px, retain a focused viewport overview, and require those artifacts in Actions.

- Make Portfolio responsive-image smoke compare decoded pixels with the actual rendered crop, preserving genuine 4:3 WordPress srcset behavior at narrow widths instead of a fixed 300px raster-height assumption.
- Expand default/compact/spacious real-WordPress visual evidence to single posts, attachments, empty search, empty author, and 404 recovery; require actual HTTP status, main landmark, and root containment on each route.
- Wait for Core lightbox animations and stable image geometry before Appearance screenshots; assert enlarged media remains fully inside the viewport.
- Preserve compact Appearance screenshots even when the preceding general browser smoke fails, so the visual failure can be diagnosed alongside spacious evidence.
- Replace the synthetic Portfolio thumbnail with reproducible landscape and portrait WordPress media imports; assert decoded responsive sources, alternative text, orientation diversity and native 4:3 crop geometry across browser viewports.

### Fixed

- Make native WordPress Core Code and Preformatted scroll containers keyboard reachable with a narrowly scoped root-`pre` render filter. Preserve author tabindex and Gutenberg storage, RTL/CJK wrapping, seven responsive widths, 200%/400% text zoom, forced-colors focus and existing scroll-containment regression coverage.

- Remove browser-default bullets from plugin-rendered semantic Core Query Loop lists inside the Portfolio presentation layer. Preserve zero inline indentation, responsive grid tracks, RTL/CJK long-title wrapping, 44px focusable project links, and 400% forced-colors evidence without increasing CSS budgets.


- Terminate the `style.css` theme header on a separate line before minified rules: previously the last `Tags` field swallowed thousands of bytes of CSS under WordPress Core's header parser despite Theme Check passing.


- Replace three source-free Photography sequence starter Image blocks with local landscape/portrait/square Core images, native optional lightbox, natural-ratio composition, shared pattern spacing and translated replacement/alt-text guidance; no new runtime assets.

- Keep native Core Cover content tracks shrinkable in frontend and Gutenberg, preserving WordPress background overlays, image focal positioning, and author-defined height without scripts; verify 7 responsive widths, RTL/CJK, enlarged text, forced-colors keyboard focus, Axe, and editor round-trip in disposable WordPress.

- Preserve natural letter spacing for Chinese, Japanese and Korean site titles while keeping Latin brand tracking and the existing bounded navigation CSS budget; verify RTL, 400% text, keyboard focus and responsive widths in real WordPress Chromium.

- Preserve shared form-control CSS for open and historical comment threads even when an integration opts out of general form styles; retain selective loading and threaded-reply gating.

- Align native numbered-step badge positioning with inherited RTL direction in both published content and Gutenberg, and assert the badge's physical inset against the list text gutter rather than checking padding alone.

- Preserve the native Knowledge Steps badge gutter in the Gutenberg canvas at narrow RTL widths; assert editor badge/text separation and keep the editor stylesheet under its existing 5000-byte budget.

- Load the optional Photography stylesheet for a Core Gallery using the `slateframe-gallery-sequence` class without a lightbox, and bound portrait images to the same non-cropping height as the registered Photo sequence style.

- Align standalone Core Gallery Photo sequence layout, captions, Gutenberg styling and reduced-motion hover behavior with the bundled Photography patterns.

- Synchronize WordPress constrained/wide block layout variables with Slateframe reading/canvas Appearance settings on the front end and in the block editor.
- Replace the translucent blurred sticky header with a quiet opaque surface, reducing compositing work while keeping light/dark contrast.
- Give narrow Photography contact sheets full-width media and multilingual captions instead of cramped two-column thumbnails, while removing redundant physical image-sizing declarations in favor of equivalent logical properties to preserve the original runtime asset budget.

- Replace the truncated WordPress.org screenshot with an authentic 1200×900 WordPress Chromium showcase capture, using an indexed PNG to keep the source asset compact without third-party image dependencies.

- Keep mobile color and navigation controls vertically aligned under long multilingual site identities at 200% text zoom by sharing a compact control line-height; retain real-browser alignment and equal-height assertions at 320–412px.

- At narrow mobile widths, long CJK/RTL/mixed-script site identities and 200% zoom now move color and navigation controls to a separate row instead of vertically centering them against an oversized brand. Short names still share one row; contextual Search CSS no longer duplicates the global mobile rule.

### Added

- Add a translatable, content-portable Editorial pullquote pattern using WordPress Core Pullquote and an editable source citation; no theme-owned quote renderer or runtime script.

- Introduce a portable, translatable Knowledge FAQ composition using native Core Details, with real WordPress keyboard, RTL/zoom, forced-colors and print evidence.

- Native multipage post and Page navigation now has a labelled landmark, shared touch-sized controls, RTL-safe wrapping, and compact/default/spacious browser screenshot coverage.
- Mobile site identity and header controls now stay in one aligned row for ordinary titles while preserving translated-title wrapping and keyboard access.

- Portfolio Query Loop titles now use the existing Lead typography preset; Gutenberg no longer promotes nested Query Loop titles to display headings, and browser tests assert the native preset and responsive containment.
- The distributed theme metadata now includes an explicit copyright notice for WordPress.org Theme Check readiness.

- Browser coverage now preserves native image-submit geometry and keyboard order at mobile and desktop widths across Appearance profiles, while Gutenberg Core Search is located by block control class and captured in its own editor screenshot evidence.
- Shared form selectors explicitly exclude image-based submit inputs without increasing the existing 1300-byte form asset ceiling.
- Shared semantic form primitives now cover text-like inputs, selects, textareas, fieldsets, legends, placeholders, readonly/invalid states, and ordinary form buttons with the same bounded Slateframe control system used by Search and comments.
- Browser CI now exercises the real multilingual/RTL semantic-form fixture, keyboard order, forced-colors invalid state, editorial `kbd`/`mark`/`abbr` primitives, and compact/default/spacious Appearance geometry in the existing screenshot pages.

- Gutenberg CI now separates shipped starter-pattern validity from deterministic visual evidence: real landscape/portrait Core Gallery media exercises Photography editor parity, while a fixture-owned filtered native Query Loop keeps Portfolio authoring screenshots free from unrelated default content.
- Portfolio browser fixtures now use a deterministic, isolated native Query Loop dataset and exercise the real second pagination page instead of relying on same-second post ordering.
- Focused Photography CI now creates real landscape, portrait, and square JPEG attachments, checks responsive candidates and intrinsic orientation, opens portrait media in Core lightbox, runs dialog-scoped Axe WCAG A/AA regression, and retains page/landscape/portrait screenshot evidence across representative widths.
- Photography gallery and caption containment now explicitly shrink inside the wide canvas so mixed orientations and long multilingual captions cannot establish document-level horizontal overflow.
- Browser regression and screenshot evidence for long mixed-script site identity at 200% text enlargement across 320/375/390/412/768/1440/1920 viewports, including narrow-header row separation, non-sticky zoom fallback, compact-menu focus reachability, and vertical flow containment.
- Release CI now performs two independent builds of the same revision and requires byte-identical SHA256 output.
- Native archive pagination, translated search/footer actions, and comment reply/cancel controls now have browser contracts for complete target geometry, wrapping, RTL containment, and bounded Appearance behavior.
- Appearance screenshot evidence now includes home pagination and search/control surfaces at representative mobile and desktop widths for default, compact, and spacious profiles.
- Appearance default/compact/spacious browser evidence now opens the real WordPress Core Photography lightbox at 390px and 1440px, validating token-driven controls, long multilingual captions, focus restoration, containment, and screenshot artifacts.
- Photography runtime contracts now verify scroll-lock restoration, normalized lightbox control geometry, RTL/200% close-control containment, and caption/root overflow together with the existing responsive-raster checks.
- CI now guards the dedicated Photography workflow/test files, asserts Photography editor-style parity in a real WordPress activation, and adds latest WordPress + PHP 8.3 to the compatibility matrix.
- Full H2–H6 editorial rhythm, native definition-list treatment, and token-driven thematic separators for long-form publishing and editor parity.
- Logical threaded-comment hierarchy with RTL-safe indentation and real parent/child WordPress fixture coverage.
- Portfolio cards now share one vertical flow, semantic media spacing, and row-aligned dates across mixed image/no-image Query Loop results.
- Self-updating shipped-pattern runtime validation derived from pattern headers, with exact registry parity, duplicate/mismatched slug detection, and parseability coverage for future patterns.
- Gutenberg visual fixtures now dismiss the Core welcome guide before screenshot capture so editor artifacts remain directly reviewable.
- Gutenberg visual evidence is split into editor-top and representative Editorial, Photography, Portfolio, and Knowledge pattern captures at mobile and desktop widths so Core's long editor canvas cannot hide the surfaces under review.
- Focused Gutenberg evidence temporarily suppresses only outer fixed editor chrome while preserving the full editor-top capture, and now includes table, code, disclosure, footnote, and pullquote authoring surfaces.
- Authenticated real-Gutenberg authoring regression at representative mobile/desktop widths, with registered Photography/Portfolio/Knowledge/Editorial patterns, invalid-block detection, editor containment checks, and screenshot artifacts.
- Editor-canvas parity for Code, Pullquote, Details, and Footnotes primitives while preserving the existing editor stylesheet budget.
- Native attachment publishing surface with responsive media, content-owned captions, portable metadata, original-file access, parent-document recovery, and browser/Axe screenshot coverage.
- Shared Page/post featured-media rendering, locale-aware search result totals, a translatable untitled-content fallback, and restrained native sticky-post status.
- Optional native `footer-content` block/widget region for portable rich footers without site-specific template injection.
- Responsive footer-widget grid and deterministic multilingual footer fixture with shared 44px control targets and overflow coverage.
- Portfolio regression fixture for a real no-featured-image project with mixed CJK/RTL long-title wrapping.
- Site-neutral content discovery layer with filterable related reading, 404 recent-content recovery, author destinations, taxonomy presentation hooks, optional post-navigation control, opt-in local author media, and TOC compatibility migrated from recurring site-level presentation needs.
- Public Slateframe hybrid-theme baseline.
- WordPress-native template hierarchy and `theme.json` design system.
- Accessible responsive navigation with a no-JavaScript fallback and mobile focus containment.
- Reusable post-list presentation and expanded single-post/Page reading system.
- Language-agnostic multilingual extension boundary, logical-property architecture, and RTL baseline.
- Public CI for syntax, metadata, namespace/i18n guards, asset budgets, WPCS/PHPCS, production-package WordPress.org Theme Check, real WordPress runtime, Playwright browser regression, and package validation.
- Real WordPress + MariaDB installation and activation smoke tests.
- Reproducible distributable ZIP packaging with development-file exclusions and validated 1200×900 screenshot metadata.
- Keep repository-only README documentation out of the WordPress.org distributable, which uses readme.txt.
- Release metadata consistency validation across style.css, readme.txt, and package.json.
- WordPress 6.7/current compatibility smoke coverage on PHP 7.4 and PHP 8.3.
- Automated Axe WCAG A/AA checks on representative mobile and desktop routes.
- Browser regressions for visible keyboard focus, accessible form names, and 44 px mobile touch targets.
- Responsive Chromium coverage at 320, 375, 390, 412, 768, 1440, and 1920 px.
- Wide/full block layout while preserving readable normal prose width.
- Photo essay, photography contact sheet, project case study, portfolio index, learning path, knowledge outline, editorial note, and curated reading-list patterns.
- Editor-canvas parity for content width, title rhythm, captions, and wide/full alignment.
- Block styles for editorial notes, framed images, photo sequences, contact sheets, project/learning sections, data tables, native disclosures, numbered steps, checklists, key facts, and editorial ledgers.
- Long-form primitives for footnotes, pullquotes, captions, multi-page content, native tables, and TablePress-friendly overflow.
- Public architecture, extension-point, roadmap, contribution, and security documentation.

- Classic WordPress alignment, caption, sticky-post, and post-author compatibility styling.
- Threaded comment-reply script loading on singular discussions only.
- Contextual content-mode stylesheet so photography, portfolio, and knowledge presentation does not inflate base archive/navigation CSS.
- Photography feature, project brief, and lesson chapter patterns with matching block styles.
- Real browser fixtures for mixed-orientation photography, long portfolio references, and RTL/CJK knowledge content.
- Representative 390px and 1440px showcase screenshots for photography, portfolio, and knowledge pages.
- Editorial lead and table-of-contents reading treatments plus print-friendly long-form output.
- Photography diptych, project outcomes, knowledge definition, and editorial opening patterns with matching block styles.
- Browser fixtures and regressions for diptych imagery, project metrics, definitions, reading leads, table-of-contents structure, and print presentation.
- Photography sequence, native Query Loop project grid, and knowledge checklist patterns with responsive presentation.
- Public `slateframe_content_mode_markers` filter for integrations that reuse contextual presentation without creating a hard dependency.
- Real showcase regression for responsive sequence galleries, 1/2/3-column project grids, pagination, checkpoint layouts, and intrinsic image dimensions.
- Project decision-log, knowledge-procedure, and knowledge-comparison patterns built entirely from portable core blocks and Slateframe's shared spatial/block-style system.
- Real showcase and browser coverage for decision evidence, procedural verification, mixed CJK/RTL comparisons, and long-form containment.
- Project case studies now prompt for inspectable evidence; project outcomes prompt for baseline/time-frame/source context; lesson chapters include prerequisites and verification; learning paths include an explicit checkpoint.
- Added semantic prose, heading, heading-after, and list-item rhythm tokens shared by frontend and editor block gaps, with Appearance spacing-density scaling.
- Refined long-form hierarchy with distinct H2/H3 scale and spacing, nested-list rhythm, blockquote citations, readable code metrics, table heading surfaces, TOC rhythm, and 44px post-navigation targets.
- Expanded real WordPress browser fixtures and regression assertions for heading hierarchy, nested lists, inline/code rhythm, quoted sources, table presentation, and reading-token behavior across compact/default/spacious profiles.
- Mirrored bounded Appearance token overrides into the block-editor canvas and added runtime checks that editor styles and dynamic token metadata remain registered.
- Extended editor-canvas parity to H2/H3 hierarchy, nested lists, quotes, inline code, and table surfaces while consolidating article transitions, pagination, table cells, entry footers, and search buttons onto shared spatial/control tokens.
- Split long-form reading presentation into a singular-only stylesheet, reducing base-route CSS while keeping the same layer always available inside the block editor.
- Added separate CI ceilings for base, reading, discussion, specialized content-mode, and content-mode-plus-discussion runtimes so every shipped request is counted without inflating the base budget.
- Added adaptive light/dark presentation with system-preference fallback, a 44px accessible header toggle, server-rendered explicit site defaults, and a first-party visitor preference cookie.
- Added bounded Appearance color-mode selection with System, Light, and Dark choices plus matching block-editor token parity.
- Added browser regression and screenshot evidence for system/light/dark modes across article, search, comments, mobile navigation, and photography surfaces.
- Added Photography Appearance evidence for compact/default/spacious profiles and focused native-lightbox screenshots at representative mobile and desktop widths.

### Changed

- Split generic form controls, authored form states, and theme-owned search layout into contextual assets with route-specific CI budgets; form-free routes no longer pay for form presentation, while comments and Core Search keep the shared control contract without raising existing aggregate ceilings.

- The release builder now emits deterministic ZIP archives with sorted entries and normalized commit-derived timestamps and permissions while preserving the existing distribution exclusions.
- Completed the shared control family across primary/language navigation, search/buttons, native pagination, footer links, and comment auxiliary actions with minimum target width as well as height.
- Centralized ordinary semantic borders on `--slateframe-rule`, removing duplicated border composition across frontend/editor assets while keeping existing runtime budgets unchanged.
- Native lightbox presentation now clips overlay overflow, normalizes control box geometry without extra JavaScript, and hardens gallery-item intrinsic-width containment while staying inside the existing Photography runtime budget.
- Split Photography/lightbox presentation into a dedicated contextual stylesheet so Portfolio/Knowledge routes no longer pay for image-viewer CSS; editor parity is preserved.
- Detect Core image/gallery blocks with native lightbox enabled so ordinary WordPress lightboxes receive Slateframe presentation without requiring a theme-specific class.
- Added the narrow `slateframe_photography_markers` extension point while bridging additions from the existing broad content-mode filter for compatibility.
- Capped enlarged lightbox media itself under 200% text enlargement so a constrained container cannot hide child overflow.
- Tightened shared content-mode and Portfolio aggregate budgets after the asset split and introduced explicit Photography route budgets.
- Brought WordPress Core lightbox controls fully into Slateframe's control family with shared radius/contrast/touch behavior and safe-area-aware dynamic-viewport containment while leaving interaction ownership in Core; the shared global focus ring remains the single focus language.
- Expanded focused Photography runtime evidence from two representative widths to mobile, tablet, desktop, and wide-desktop captures without increasing frontend JavaScript.
- Unified index, archive, search, and author empty states with contextual recovery guidance, contextual styling, and no empty pagination chrome.

- Centralized global navigation/footer stylesheet enqueueing and kept both inside the existing aggregate base-runtime ceilings.
- Refined native Portfolio Query Pagination with shared radius/current-state/spacing tokens and explicit horizontal-number grouping.
- Aligned responsive navigation runtime, Discovery, Design System, Appearance, and screenshot contracts on the same 1280px compact-navigation breakpoint.

- Core Search, Core Buttons, Query Pagination, comment auxiliary actions, and optional footer content now consume the same bounded control/spatial system instead of maintaining parallel sizing and spacing rules.
- Portfolio Query Loop grid presentation now ships in its own project-only stylesheet, with CI budgets for both that asset and the real combined Portfolio route cost.
- Portfolio/Knowledge contextual spacing and Query Loop sizing now use Slateframe semantic/logical primitives where equivalent magic values previously remained.
- Converted recurring child-theme repair patterns into first-class Slateframe contracts: tokenized page-start rhythm, script-neutral title measure, content-relative reading widths, viewport-contained mobile navigation, and sticky-header-aware anchor spacing.

- Isolated author, related-reading, 404 recovery, and optional TOC compatibility styles into a bounded contextual publishing asset so new discovery features do not increase the base-route CSS budget.
- Matured the spatial system into semantic control-padding, inline/component/stack/media/caption gaps, header height, border/focus, reading-width, and wide-canvas tokens.
- Centralized responsive primary navigation and language-slot presentation in its dedicated stylesheet instead of maintaining conflicting base and navigation rules.
- Asset budgets now count the always-loaded navigation stylesheet and contextual comment CSS rather than under-reporting the base runtime.
- Added bounded reading-width and wide-canvas Appearance controls and tightened the original density/radius/gutter ranges to preserve Slateframe's designed proportions.
- Expanded the editor typography scale to Small, Body, Lead, Heading, and Display presets while retaining system fonts.
- Added compact/default/spacious Appearance browser profiles with mobile/desktop screenshot evidence and overflow/control/measure checks.
- Set the public theme author metadata to Hao Kexin and enforce it in release validation.

- Normalized the public development version to 0.1.0 across release metadata and tooling.

- Moved specialized Photography/Portfolio/Knowledge rules out of the base stylesheet and added separate base-runtime/contextual asset budgets.
- Project-grid dates now use the site's locale-aware WordPress date format instead of a theme-imposed month/year format.
- Theme color presets now resolve through Slateframe's semantic design tokens so authored Ink, Paper, Surface, Muted, and Accent colors remain coherent across light and dark presentation.
- Navigation shadows and photography media chrome now use shared semantic tokens instead of light-only magic colors.
- Contact sheets, diptychs, photography sequences, and feature captions now consume the shared media/caption/stack rhythm instead of maintaining separate gap and padding values.

### Fixed

- Photography diptych captions now share the same below-image, non-gradient, multilingual wrapping contract as contact sheets and sequences on both the frontend and Gutenberg canvas.
- Let long site titles and visible taglines reflow instead of truncating multilingual identity text with `nowrap`/ellipsis in the sticky header.
- Keep native lightbox SVG controls on Slateframe's media-chrome text token even when WordPress Core injects its own inline `fill`, including forced-colors mode.
- Keep translated primary and language-adapter navigation in the desktop row only when intrinsic labels actually fit; otherwise enter the accessible compact menu without exposing `nowrap` during rendering or 200% text enlargement.
- Make contextual asset detection class-aware so marker names in prose or code do not trigger Photography/Portfolio/Knowledge CSS.
- Let integrations extend Portfolio Query Loop detection through `slateframe_query_loop_markers` without page IDs, slugs, post types, or locale assumptions.
- Ensure documents that opt into Query Loop presentation also receive its shared content-mode dependency.
- Exercise the real native Portfolio Query Loop in browser CI with populated cards, featured media, multilingual long titles, responsive 1/2/3-column tracks, 44px pagination, reduced motion, and horizontal-containment checks.

- Keep direct plugin-style TablePress output locally scrollable and keyboard reachable without requiring TablePress, while CI now reproduces long-table and real pretty-404 failure modes.
- Preserve a readable minimum table-cell measure on narrow screens instead of collapsing long plugin/Core table values into character-by-character wrapping; mirror the same rule into Gutenberg.
- Keep ordinary frontend and editor blocks shrinkable inside the reading measure so intrinsic long content cannot recreate inconsistent box/table widths or root overflow.

- Prevent Photo Feature media chrome from leaking into the native lightbox overlay as a dark edge during desktop opening.
- Make post metadata and common TOC links honor the shared accessible touch-target baseline.
- Make photo essay, contact sheet, diptych, and sequence patterns explicitly preserve natural image ratios instead of serializing Core Gallery crop defaults.
- Avoid default Gravatar traffic on author archives while preserving a sanitized adapter for locally owned avatar/profile media.
- Prevent intrinsic long-string and wrapped control content from establishing a wider root document during 200% text resizing.
- Give Core/TablePress table wrappers sole ownership of horizontal scrolling while preserving intrinsic table width and editor parity.
- Extend compact/default/spacious visual evidence to portfolio and knowledge fixtures and verify comment-submit, footer, and Query Loop control sizing.
- Target WordPress Core's actual lightbox close/navigation controls with Slateframe's accessible control baseline.
- Override Core lightbox minimum image dimensions in contextual photography CSS so enlarged media stays inside short desktop viewports without cropping.
- Bring multi-page post pagination and comment form/reply targets into the shared control-size system.
- Preserve readable gutters for text inside full-width Group blocks while leaving the full-width surface intact.
- Keep photography pattern copy constrained while feature, contact-sheet, photo-essay, and diptych media can use the wide canvas.

- Place contact-sheet captions below photographs instead of inheriting WordPress Core's gradient image overlay.
- Keep photography-sequence captions below images with Core-compatible selector specificity instead of the nested Gallery overlay.
- Let native Query Loop project grids use the wide canvas so three-column desktop cards remain readable rather than collapsing into narrow text columns.
- Balance mixed portrait/landscape contact sheets and diptychs with natural-ratio dynamic-viewport caps instead of letting tall images create oversized desktop voids.
- Harden Core lightbox presentation with overscroll locking, dynamic viewport containment, safe-area-aware close placement, and contextual reduced-motion safeguards without replacing Core's interaction logic.
- Keep long translated photography captions inside the viewport with logical sizing and anywhere wrapping.

- Restrict content-mode asset loading to documents that actually use Slateframe photography, portfolio, or knowledge styles.

- Avoid invalid nested anchors when a WordPress Custom Logo is configured.
- Keep fresh-install navigation structurally consistent with assigned menus.
- Keep nested fallback page navigation usable.
- Keep comment form controls inside narrow mobile viewports.
- Render comments and reply forms on Pages when WordPress enables them.
- Treat the custom-logo image as decorative when the visible site name already labels the brand link.
- Repair the quality workflow after malformed package-validation fragments prevented jobs from starting.
- Restore valid theme bootstrap syntax after the WPCS migration exposed a malformed support-registration block.

### Accessibility

- Validate native lightbox control geometry, visible focus, forced-colors borders, RTL containment, and 200% text enlargement in real WordPress + Chromium.
- Keep comment consent labels, reply-cancel actions, comment navigation, Core Search/Buttons, and Query Pagination on the shared accessible target baseline, including bounded Appearance profiles.
- Keep Core table scroll regions keyboard-focusable with Slateframe's shared focus ring, while preserving an author-supplied tabindex.
- Keep normal data tables on the centered reading measure instead of stretching their scroll wrapper to the viewport.
- Keep long table headers and cells shrinkable during 200% text resizing so readable mobile pages do not gain document-level horizontal scrolling.
- Avoid empty author links when content has no resolvable WordPress author, preserving discernible-link semantics.

- Render the footer menu in an explicit navigation landmark only when assigned.
- Exercise skip-link keyboard navigation in the browser regression suite.
- Trap focus within the open mobile navigation and return focus to the toggle when closed.
- Exercise reduced-motion behavior and long mixed-script titles in browser regression.
- Disable decorative Portfolio featured-image hover transforms when reduced motion is requested, with a dedicated browser regression.
- Exercise project pagination touch targets and run Axe against the combined content-mode showcase.
