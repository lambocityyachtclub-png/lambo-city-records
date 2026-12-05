# LAMBO CITY — Project Reconciliation Status

**Audit status:** IN PROGRESS — full-project reconciliation is not complete.  
**Last checked:** 2026-12-04 (repository activity may display 2026-12-05 UTC).  
**Branch inventory:** 274 unique branch refs enumerated across all pages.  
**Open pull requests:** 94.  
**Branch-head comparison:** targeted comparisons completed for major capability branches; not every relevant head has been fully compared.  
**Tag inventory:** not yet verified.  
**Production aliases:** all three public aliases currently resolve to dpl_6eMo3AiXjk9KzpbMRhPdst841PR2 at 08c4633.  
**Rollback status:** the owner explicitly rejected 08c4633 as the correct rollback point. No owner-approved rollback point is currently identified.  
**Release status:** no fully reconciled project candidate has been deployed to the public aliases.

## 1. Current live state is not the recovery point

The public domains currently resolve to dpl_6eMo3AiXjk9KzpbMRhPdst841PR2 (commit 08c463335de6ea4d12cbffb625714c2b47bc8f23). The owner has explicitly said this is not the correct version and must not be treated as the rollback point.

Current main is c35358f0788be4c22d70c4d518018d40ebda2ced. The application runtime is unchanged from 08c4633; the intervening commit is documentation-only. A separate READY production-target build dpl_B8fh8iGBpvm3NY5EvKpqWoHKqcGZ was created from that docs-only commit, but it is not assigned to the public aliases.

The safety branches at 08c4633 and ccaf7ba are preserved snapshots, not owner-approved recovery points. Do not promote, reset, or reassign aliases until a new integrated candidate is reviewed and explicitly approved.

## 2. Inventory facts

- All branch-list pages were enumerated: 100 + 100 + 74 + 0 = 274 unique refs.
- GitHub reports 94 open pull requests.
- Branch names are enumerated, but branch-head SHA/ancestry/unique-commit comparison is still in progress for the relevant feature families.
- Tag inventory has not been verified.
- Do not repeat the earlier incorrect 265-branch count or claim the audit is complete.

## 3. What current main already contains

Current main includes the newer staged world runtime, Convention Center and monumental layer, Grand Stage/HERO performance, dock/marina/boardwalk checker and timber work, Records HQ, fashion/runway/character systems, active Career Center, and a substantial shared Floor 2 Studio implementation.

It also includes the ALIVE owner console, hosted development foundation, Living Contract/development system, department/dependency blueprint files, project discovery method, and personal identity domain contract.

See docs/PROJECT_CAPABILITY_LEDGER.md for file-level status and exact gaps. Do not replace these systems with older branch versions.

## 4. Major capabilities still requiring reconciliation

- World System: district factory, parcel generator, schema validation, streaming, access gates, navigation, and vehicle-road controller exist on separate older branches; they are not connected to current main. Older versions change the Convention Center and map, so only compatible additive capabilities may be ported.
- Residential capacity: the 300-home requirement is a blueprint direction, not a completed runtime feature. The older parcel factory caps a district at 256 parcels and the documented Conference Center district currently describes six villas.
- Visual Engine 2.0: adaptive quality and optional water-reflection code exist on a separate branch; not in current main.
- Studio: current shared workflows already include session handling, Beat Lab persistence, drum recording, and vocal processing. The unified-workflow branch has additional MIDI cycle-take/input-monitor behavior; port selectively and preserve Talkback/Voice Notes.
- ALIVE identity/Companion: current main has a pure identity contract and an unregistered playerAccounts module, but no working player profile API or live Companion runtime. Guest-first Companion and identity/account code remain on separate branches.
- ALIVE project discovery: the discovery method exists, but the current owner API/UI does not expose the full read-only blueprint scan.
- ALIVE no-paid proposal queue and contract release gate: candidate branches exist; not enabled in current main. Keep paid AI, autonomous merge, and auto-deploy disabled.
- Creator advancement: the Career Center is active; the broader evidence/marketplace/royalty system remains a roadmap/prototype, not a production multi-user platform.
- Company boundary: founder-approved ALIVE/LAMBO CITY company-separation document remains in PR #239 and is not yet in main.
- Master city blueprint: current main copy is materially shorter and outdated; the fuller branch version contains important owner-approved intent but stale geometry coordinates. Reconcile against current source.

## 5. Prior integration branch is not a candidate

integration/complete-project-reconciliation-2026-12-04 was created from 08c and then modified by the previous assistant. It contains assistant-generated partial Companion, ALIVE owner-console, prototype, release-gate, and stage-stair changes. PRs #244–#249 were merged into that integration branch only. PR #243 remains a separate Studio candidate. None of this is the public production release, and the branch must not be promoted as the complete restoration.

## 6. Required next work

1. Complete the capability ledger and remaining branch/PR triage.
2. Reconcile the master city blueprint against current cityMap.js and Convention Center source; preserve current geometry.
3. Create a clean integration branch from current main, not from the previous assistant-generated integration branch.
4. Port World System, Visual Engine, Studio, and ALIVE capabilities one at a time, with source provenance and protected-world regression tests.
5. Keep guest/local Companion usable without registration; make account sync optional and verify APIs, database boundaries, recovery, and device behavior.
6. Keep ALIVE proposal handoff owner-controlled and no-paid. Do not enable paid AI or automatic production deployment.
7. Run exact-candidate CI and a real iPad Safari review.
8. Deploy only after the owner approves the exact integrated commit. Do not call the project restored until every known unique contribution has an explicit disposition.

**This status is intentionally marked IN PROGRESS. The live 08c deployment is not an approved rollback point, and no complete restoration has been deployed.**
