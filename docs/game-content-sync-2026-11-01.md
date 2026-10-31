# Game portfolio content sync - 2026-11-01

## Follow-up: card presentation, 2026-11-01

The owner requested removing the visible Credits metadata rows and the exact `AI-assisted implementation` sentence from all six Role fields. Those display changes are applied; all other descriptions, tags, roles, innovations and factual authorship boundaries remain unchanged. The source/attribution research below is retained as internal history, not displayed card content.

Game covers now fill the card width at their original 63:50 ratio, without the old 32 px inset or fixed 260 px logo slot. They remain uncropped and unstretched. The game-only close button has a small contrast backing; photography styling is unchanged.

TypeScript and scope checks passed. Final browser checks confirmed six full-width uncropped covers, no Credits rows or AI sentence, working links/carousel/filter, and unchanged photography/full-screen/About behavior across the tested viewport sizes. The earlier Turbopack preview persisted an obsolete generated CSS rule despite the changed source and a restart; the local preview is currently running with `next dev --webpack --hostname 127.0.0.1 --port 3000`. No cache deletion or configuration migration was used. No new production build or deployment is claimed for this refinement.

This refinement's source backups and screenshots are in `C:/Users/KevinKaslana/.codex/visualizations/2026/07/19/019f7a3c-fc5e-7d01-a889-55407be5bfc4/elysiae_card_refine_20261101/`. `audit/final/browser-qa.json` is the successful final check; the retained `browser-qa-partial.json` is the preceding stale-CSS diagnostic, not the final result.

## Initial sync record

Scope: update the Game Design entries and their cover assets; retain the accepted glass carousel, star chart, About visuals and all 116 photography entries. Add Abyssky as the sixth game. No deployment is performed by this content update.

## Source and copy policy

The main introductions were read from the creator's live itch.io pages on 2026-11-01. Their wording is preserved in plain text with paragraph breaks. Vafi and Under the Mask retain their short feature lists. Controls and system requirements remain on itch.io; attribution is retained in metadata. Infinity remains explicitly unofficial and non-commercial.

| Entry | Introduction source | Cover source in `D:/Creation/Games/PORTFOLIO` |
| --- | --- | --- |
| Vafi | https://lvkksyringa.itch.io/vafi | `Vafi/cover_630x500.png` |
| Infinity | https://lvkksyringa.itch.io/infinity | `Infinity/cover_630x500.png` |
| Safe Harbor | https://lvkksyringa.itch.io/safeharbor | `SafeHarbor/SafeHarbor-itch-630x500.png` |
| Under the Mask | https://lvkksyringa.itch.io/underthemask | `UnderTheMask/06-store-cover.jpg` |
| AfterLight | https://lvkksyringa.itch.io/afterlight | `AfterLight/AfterLight-itch-cover-630x500.png` |
| Abyssky | Newly written from the existing portfolio evidence and the author's confirmed roles | `Abyssky/Review_02/media/originals/flower_down.png` |

The five itch cover files are byte-identical copies. New, dated paths in `public/covers/` avoid replacing the old `public/logos/` files. The Abyssky cover is a layout composition using the unchanged opening screenshot and a typeset title: the picture window excludes the bottom input prompt. No generative repainting, game run, or game-project modification was used.

## Authorship and version corrections

- Vafi: the current two-visit garden story, not the old randomized maze or fading-flashlight synopsis. Sole original writer and designer; AI-assisted implementation. Music, sounds and textures are separately credited. The grayscale mechanic is not claimed to simulate a medical condition.
- Infinity: the current two-era watch and persistent-causality design, not the earlier dust-wave/fuel structure. Sole game writer, narrative adapter and designer; the Interstellar IP remains its creators' work. AI-assisted implementation and third-party music/assets are distinguished.
- Safe Harbor: the classroom adaptation was designed, tested and iterated by Fengqiao Shi, Jiaqi Zhang, Zean Zhou and Ewon Suh in USC SCA Summer Program, 18355 Essentials of Game Design. Fengqiao independently digitized it. The original Up the River rules and Pixabay music are not claimed as original authorship.
- Under the Mask: project lead, game/mechanic/level/generation design and programming throughout; Yihan Peng (imy!han) supplied music and sound effects; Yuyuan Sang was art director for 1.x. The 1.x/2.x/3.0 chronology and pair-first generation principle come from the creator-confirmed portfolio materials.
- AfterLight: sole original writer and designer; art and concept art by Yihan Peng & Xiuning Shi. The omitted memento and the two attitude-driven endings are separate systems. Added its existing public itch URL.
- Abyssky: original concept, writing, dialogue, worldbuilding, storyboarding, cinematics, mechanics, level/map design and creative direction by Fengqiao Shi; AI-assisted implementation. Third-party production resources remain separately credited. Unreal Engine 5.8.1; no itch page or public release is claimed.

Design details were cross-checked against each project's existing portfolio copy, `UnderTheMask/evidence/creator_confirmed_credits.json`, `SafeHarbor/SlideRoom_Entry_EN.txt`, and the Abyssky Review_02 materials. They describe design authorship, not independent gameplay or performance acceptance.

## Minimal presentation change

`Work.availability` is an optional content field. For a game with no itch URL, GlassCard uses that text if provided and otherwise retains the existing `Coming soon!` fallback. Abyssky is labeled `Portfolio showcase · No public download`; no disabled or fake play link is added.

No routing, navigation, keyboard handling, animation, preload, layout, styling, photo content, tag filtering logic or dependencies were changed. Existing game IDs and relative order are retained, with `game-6` appended.

The final tag vocabulary uses ten shared genre/form labels. Initial browser review showed that fifteen labels wrapped under the card in a short window; narrowing the content taxonomy fixes this without changing CSS. First-person play, multiplayer, Game Jam context and traversal remain explained in the copy.

## Verification

Completed locally on 2026-11-01:

- Content audit passed: exact main itch introduction paragraphs, 122 unique work IDs, six game entries, 116 unchanged photography entries, all image paths valid, original cover hashes unchanged, and only the optional availability label changed in GlassCard.
- Next.js production build and its TypeScript check passed. The pre-existing parent/child lockfile warning remains; no lockfiles or dependencies were changed.
- Installed Chrome, headless with software rendering: all six game cards loaded their covers; all five itch links matched; Abyssky had no fake play link; long content scrolled without horizontal overflow. Keyboard and arrow-button navigation passed.
- Resizing with a card open passed at 1280x720, 1536x864, 2560x1440 and 3840x2160. The final tag row stayed above the active card at each tested size. These are viewport tests, not native-device performance or an actual browser-zoom acceptance test.
- The Action filter isolated Abyssky and constrained carousel navigation. Photography image loading, full-screen opening, two-stage Escape handling, and About navigation passed.
- No browser page errors or local HTTP errors were recorded. The final six card screenshots and the compact view were visually inspected.
- Repository-wide lint was not run; the known unrelated baseline is not claimed fixed. No commit, push, Vercel deployment, native-hardware performance test, or owner visual acceptance is claimed.

Recovery and evidence: `C:/Users/KevinKaslana/.codex/visualizations/2026/07/19/019f7a3c-fc5e-7d01-a889-55407be5bfc4/elysiae_games_sync_20261101/` contains original source backups in `before/`, the original and final browser captures, live itch HTML snapshots, content checks, the cover source template, and the source/hash manifest. Original public logos and all game/portfolio source files remain untouched.
