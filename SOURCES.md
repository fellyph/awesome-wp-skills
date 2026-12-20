# Research notes

The initial documentation review took place on **2026-09-05**. The [December update](#december-2026-update) covers 13 additions reviewed on **2026-12-20**.

## Scope and method

The catalog lists 42 agent skills and 8 MCP integrations across three language editions.

Entries were selected from maintainer-controlled repositories and product documentation. Individual skill instructions were inspected, along with installation notes and relevant migration notices. The WordPress use cases and suggested combinations are editorial assessments of documented capabilities.

This was a source review, not an installation test, security audit, accessibility conformance assessment, or live-site benchmark. The review date records when documentation was checked, not a guarantee about future availability. Changing prices, tool counts, star counts, and installation counts are deliberately omitted from the catalog.

## Source families

The README entry links are the primary evidence for each description. These collection-level sources establish ownership and setup context:

| Source | What was checked |
| --- | --- |
| [WordPress/agent-skills](https://github.com/WordPress/agent-skills) | The initial 16 skills, including wpds and wp-performance, plus four additions in December. The collection targets WordPress 7.0+ and PHP 7.4+. Check individual requirements for older projects. |
| [Impeccable](https://impeccable.style/) and [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Original repository, design skill/command distribution, and installation guidance. |
| [Addy Osmani's web-quality-skills](https://github.com/addyosmani/web-quality-skills) | Six individual skill files; collection is unofficial and stack-agnostic. |
| [Chrome DevTools skills](https://github.com/ChromeDevTools/chrome-devtools-mcp) | Accessibility debugging instructions (a11y-debugging) using the accessibility tree, Lighthouse, and Chrome DevTools MCP. |
| [Anthropic skills](https://github.com/anthropics/skills) | Frontend design and Python Playwright web application testing instructions. |
| [Vercel agent-skills](https://github.com/vercel-labs/agent-skills) | Web design guidelines skill file. The collection's React guidance was reviewed and excluded; see below. |
| [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | Skill file, its eval checklist, README, and MIT license, reviewed on 2026-09-07. Community project by Peter Yang, also distributed as a ChatGPT/Codex plugin. Suggested by Rafael M. Ehlers in comments on the maintainer's post and evaluated in [issue #3](https://github.com/fellyph/awesome-wp-skills/issues/3). Instructions, banned-word list, and examples are in English; behavior on Portuguese or Spanish text was not assessed. The skill names patterns and does not claim to detect AI authorship. |
| [Cloudflare security-audit-skill](https://github.com/cloudflare/security-audit-skill) | Actual skill, independent validation workflow, subagent support, and Node.js requirements. |
| [Skills CLI](https://github.com/vercel-labs/skills) | Documented installation syntax; commands in the READMEs were not executed. |

## December 2026 update

We compared the catalog with the maintainers' repositories and searched skills.sh. We inspected the 13 new `SKILL.md` files linked in the READMEs and checked the supporting materials below. The review also covered the two [exclusions](#migrations-and-exclusions) recorded in December. The existing MCP entries and benchmark inputs retain their earlier review scope.

| Source | Scope and limitations |
| --- | --- |
| [WordPress/agent-skills](https://github.com/WordPress/agent-skills/tree/trunk/skills) | `wp-abilities-audit` proposes abilities from REST controllers, `wp-ability-development` defines their behavior, and `wp-abilities-verify` checks the implementation. They complement the existing registration skill. Verifying exported tools requires calls to the actual MCP endpoint in a test environment. |
| [Gutenberg’s wp-env package](https://github.com/WordPress/gutenberg/blob/trunk/packages/env/package.json) | The `wp-env` skill lists Node.js 18.12+, but the package manifest on `trunk` at review time (12.4.1) requires Node.js 22.13+. Check the installed version’s `engines` field. The Docker workflow supports MySQL and separate tests. The experimental Playground option has fewer features. |
| [Gutenberg contributor skills](https://github.com/WordPress/gutenberg/tree/trunk/.agents/skills) | Reviewed the Jest, PHPUnit, and Playwright references for `testing` and the [package compatibility guide](https://github.com/WordPress/gutenberg/blob/trunk/docs/contributors/code/package-runtime-compatibility.md). These workflows depend on the Gutenberg checkout. The compatibility checks cover packages and WordPress dependencies that can update independently. |
| [Automattic’s Claude WooCommerce Toolkit](https://github.com/Automattic/claude-woocommerce-toolkit) | `woocommerce-plugin-dev` covers new extensions and uses PHP 8.1 in its sample brief. `woocommerce-upgrade-safety` reviews changes affecting existing stores. Its three required reference files live in [woocommerce-plugin-dev/references](https://github.com/Automattic/claude-woocommerce-toolkit/tree/main/skills/woocommerce-plugin-dev/references). Keep them available when reviewing upgrades. |
| [WooCommerce/agent-skills](https://github.com/woocommerce/agent-skills) | `abilities-api-implement` needs a valid audit document. Its loader skips registration below WooCommerce 10.9. The skill lists WordPress 6.9+ while the companion WordPress skills target 7.0+. The full workflow needs repository access to push commits and open a pull request. |
| [WordPress Marketing](https://github.com/WordPress/marketing/blob/main/skills/README.md) | Reviewed the four writing workflows for News, flagship WordCamp recaps, Showcase and social posts. All use the [brand writing guide](https://github.com/WordPress/marketing/blob/main/shared/references/wordpress-brand-writing-style-guide.md). Both News workflows also require the [News post rules](https://github.com/WordPress/marketing/blob/main/shared/references/wordpress-news-post-rules.md). The guidance targets US English. Human review is expected before publication. |

## MCP requirements and status

| Source | Important distinction |
| --- | --- |
| [WordPress MCP Adapter installation](https://github.com/WordPress/mcp-adapter/blob/trunk/docs/getting-started/installation.md) | WordPress 6.9+ and PHP 7.4+. The adapter exposes abilities; it does not imply every plugin already provides them. |
| [WordPress.com MCP support](https://wordpress.com/support/mcp/) and [custom client guide](https://developer.wordpress.com/docs/mcp/connect-custom-mcp-client/) | Hosted, authenticated service with eligibility requirements. WordPress.com and eligible Jetpack-connected sites are distinct from arbitrary self-hosted installations. |
| [Elementor 4.3 beta announcement](https://github.com/orgs/elementor/discussions/37152) and [MCP documentation](https://github.com/elementor/elementor/tree/main/docs/atomic-builder/mcp) | September 1, 2026 announcement. Official integration was beta at review; administrator connection and Pro-element requirements apply. |
| [EMCP Tools readme](https://github.com/msrbuilds/elementor-mcp/blob/main/readme.txt) | Community project using MCP Adapter. WordPress 6.9+ and PHP 8.1+; distinct from Elementor's official integration. |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | Browser automation through accessibility snapshots; snapshots do not establish accessibility conformance. |
| [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) | Browser inspection and performance tooling; Node.js and Chrome requirements are upstream. |
| [Context7](https://github.com/upstash/context7) | Documentation retrieval, with library-specific coverage and service limits. Not a universal WordPress API reference. |
| [Figma MCP guide](https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server) | Design context, not direct WordPress administration. Desktop and remote access differ. |

## Migrations and exclusions

- [Automattic/agent-skills](https://github.com/Automattic/agent-skills) is archived and directs development to WordPress/agent-skills. The original block-theme recommendation now uses the maintained source.
- [Automattic/wordpress-mcp](https://github.com/Automattic/wordpress-mcp) directs users toward WordPress/mcp-adapter; it is not recommended as a separate current integration.
- [WPCursor/elementor-mcp](https://github.com/WPCursor/elementor-mcp) describes tools still to be implemented. It was excluded from this first round.
- [React Best Practices](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md) from Vercel was listed in the first round and later removed. Its guidance is framework-specific and has no distinct WordPress use case beyond generic React advice.
- [Automattic/wordpress-agent-skills](https://github.com/Automattic/wordpress-agent-skills) is a different repository with prototype theme/site workflows. Its beta/non-production status and lack of individual skill verification in this review kept it out of the initial catalog.
- [Automattic/wp-skill](https://github.com/Automattic/wp-skill) combines Playground site management with block markup checks. We left it out in December because its [local setup guide](https://github.com/Automattic/wp-skill/blob/trunk/wordpress/references/local-sites.md) calls for disabling sandbox protections in some clients. The catalog already covers local Playground development and block editing.
- [Flavian’s figma-to-fse-autonomous-workflow](https://github.com/PMDevSolutions/Flavian/blob/main/.claude/skills/figma-to-fse-autonomous-workflow/SKILL.md), suggested by its maintainer in [issue #36](https://github.com/fellyph/awesome-wp-skills/issues/36), failed source validation on 2026-12-20. The unquoted `description` contains a colon followed by a space after `Keywords`, which breaks YAML parsing. Recheck after the maintainer quotes the full value or uses a YAML block scalar. The workflow depends on Flavian’s project layout, Claude Code, Figma MCP and Playwright MCP.

## Localization

English is the source edition. The Spanish and Brazilian Portuguese editions preserve the catalog, source links, setup examples, and limitations.

The Brazilian Portuguese review consulted the [WordPress glossary](https://translate.wordpress.org/locale/pt-br/default/glossary/) and [translation best practices](https://br.wordpress.org/team/handbook/traducao/boas-praticas/). Product and skill names stay unchanged. The glossary confirms “bloco” and “editor de blocos”; “acessibilidade” and “padrões” are contextual translations where the consulted glossary did not return matching entries.

## Benchmark implementation (September 7, 2026)

The [benchmark framework](benchmark/README.md) evaluates 15 focused diagnostic WordPress tasks (`files-only-v1`) alongside the practical [editable agency landing-page scenario](benchmark/LANDING-PAGE.md) (`wordpress-project-v2` / `agency-landing-page` v1.0.0) with individually applied skills. Upstream skill commits and file hashes are recorded in its lockfile; downloaded resources stay in an ignored cache. This does not change the catalog's documentation-only verification status.

Native adapters cover OpenAI, Anthropic, Gemini, Kimi and GLM, with optional OpenRouter routing. API sources and runtime limitations are documented in the benchmark guides. Provider formats and cost calculations are tested in CI using simulated responses; Playground fixture and assertion-audit checks verify reference and deliberately broken solutions. Tracked [model snapshots](benchmark/results/) publish sanitized single-repetition exploratory runs (`gpt-6-astra` and `claude-fable-5-1`) with public criterion evidence and pending human visual reviews; they do not establish general model or skill rankings.

## Design-to-WordPress workflow guide (October 8, 2026)

The [design-to-WordPress workflow guide](DESIGN-WORKFLOW.md), added for [issue #5](https://github.com/fellyph/awesome-wp-skills/issues/5), documents the path from visual reference to a validated WordPress block theme. It separates participant reports shared on the maintainer's discussion post (combining Canva, Google Stitch, and Google Antigravity via MCP; hybrid theme layout review; and quality-control workflows) from the repository's tested WordPress Playground workflow.

Additional primary documentation and MCP tool schemas checked for the case study:

| Source | Important distinction |
| --- | --- |
| [Google Antigravity documentation](https://antigravity.google/docs) and [MCP guide](https://antigravity.google/docs/mcp) | AI-first IDE and agent client that loads local `SKILL.md` files and connects to MCP servers; distinct from the external design or WordPress servers it orchestrates. |
| [Google Stitch](https://stitch.withgoogle.com/) | Experimental Google Labs UI design generator. Its MCP server exposes project, `DESIGN.md`, and screen generation tools (`create_project`, `upload_design_md`, `create_design_system_from_design_md`, `generate_screen_from_text`, `get_screen`). Screen generation can take several minutes and outputs UI prototypes rather than WordPress block themes. |
| [Canva Developers](https://www.canva.dev/) | Documents two separate MCP servers: the assistant-facing Canva MCP server (`https://mcp.canva.com/mcp`) for user designs and brand kits, and the Canva Dev MCP server for building Canva apps. Neither exports WordPress block markup directly. |

The reproducible walkthrough uses the repository's local Northline fixture (`benchmark/tasks/agency-landing-page/`), Playwright/Axe checks, Gutenberg editor-handover verification, and recorded token/cost telemetry from `benchmark/results/`. Conversion-optimization suggestions from design skills or screenshot reviews are documented strictly as hypotheses requiring live-traffic validation, not measured conversion gains.
