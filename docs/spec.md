# Botany Bay — Product Requirements Specification

*A great place to grow yourself.*

Oct 29, 2026 · @Bryan

## Document control

This is a working draft (v1.0). Sections are filled in order and locked as decisions are confirmed by the owner.

| Field | Value |
| --- | --- |
| Product | Botany Bay (iOS and Android) |
| Owner | Bryan, Chief New-Product Designer |
| Status | Draft v1.0 — all 16 sections drafted and confirmed by the owner; ready for refinement |
| Intended readers | The owner, human developers, and AI coding agents (Claude Code) |

**Normative language.** "Shall" marks a mandatory requirement. "Should" marks a strong recommendation that may be waived with a recorded reason. "May" marks an option.

**Requirement IDs.** Each requirement carries a stable ID of the form `BB-<AREA>-<NNN>`, for example `BB-GREEN-001`. IDs are never reused after deletion.

**Working terms.** *Green* is the working name for the core object and may be renamed; when it is, this document is updated globally.

## 1. Product Purpose and Strategic Intent

Botany Bay is a mobile social network for gardeners, built around documented Greens rather than isolated posts, so it is useful to one person on day one and more useful as growers in similar conditions join.

### 1.1 Mission

Help people grow plants, and grow as growers, by learning from others growing in conditions like theirs.

### 1.2 Vision

A grower anywhere in the US can find real, season-long records of plants grown in their climate and conditions, see what worked and what failed, and add their own.

### 1.3 Problem statement

Gardening advice online is abundant but poorly matched to the reader's conditions. Social platforms show isolated, flattering snapshots; forum threads lose context; garden-journal apps keep records private. A grower cannot easily answer: "How did this plant actually do, over a whole season, for someone growing where and how I grow?"

### 1.4 Value proposition

- **For one grower:** a fast, photo-first journal of each Green that is worth keeping even with no followers.
- **For the community:** Greens tagged with climate and conditions, so advice and inspiration come from comparable gardens.
- **Versus alternatives:** continuity (whole seasons, including failures) and local relevance, which general social apps and forums do not provide.

### 1.5 Core concept: the Green

A *Green* is a single plant or planting (for example, one lemon tree or a row of carrots) that a user documents over time through updates (photos, notes, conditions, problems, and results). Greens may optionally be organized into *grow beds* (Section 6.3). Posts, questions, and conversations attach to Greens. The Green is the fundamental unit of value and the center of the data model. The name "Green" replaced the earlier working name "grow" (D-24).

### 1.6 Primary market and segment

| Decision | Choice |
| --- | --- |
| Primary segment | Serious hobby gardeners who already document their gardens on other social platforms |
| Secondary segments | Beginners and aspiring gardeners (consumers of content); professional greenhouse growers (later phase) |
| Platforms | iOS and Android at launch; no web client for the MVP |
| Geography | United States only for the MVP |

### 1.7 Competitive positioning

Botany Bay competes for the attention gardeners currently give to Instagram, Facebook groups, Reddit gardening communities, and garden-journal apps. It wins by combining the journal (private value) with the community (shared value), and by matching growers on climate and conditions instead of on popularity.

### 1.8 Strategic principles

1. **Useful before the network exists.** Every core capability must deliver value to a single user with no followers.
2. **Local relevance over viral reach.** Discovery favors growers in comparable conditions over globally popular content.
3. **Expertise is shown, not claimed.** Credibility comes from documented Greens and outcomes, not follower counts.
4. **Solo-maintainable.** The product must be buildable and operable by one person working with AI coding agents. Prefer managed services and simple architecture; add complexity only when measured need justifies it.
5. **Sustain, don't extract.** Monetization must not depend on maximizing time-in-app or selling user data.

### 1.9 Business intent

Botany Bay is a bootstrapped product intended to gain enough funding to sustain itself. This spec does not assume that it will be used as a portfolio piece nor a venture-scale bet unless evidence supports the change of intent.

### 1.10 Strategic objective and definition of success

The first-year objective is proof of genuine, organic value. Success is met when:

- **SO-1:** At least one user with no prior connection to the owner logs Green updates routinely (at least one update per week) for at least 8 consecutive weeks; and
- **SO-2:** At least two further users, who joined through that user's influence, each meet the same bar.

This requires the product to measure update cadence per user and attribute how each user arrived (Section 14).

### 1.11 Non-goals for the MVP

- A web client.
- Users outside the United States.
- A marketplace, seed or plant sales, or other commerce.
- A proprietary plant-identification engine (a third-party service may be integrated).
- General-purpose chat or non-plant content.
- Features specific to commercial greenhouse operations.

### 1.12 Constraints

- **Team:** one developer (the owner) working with Claude Code.
- **Schedule:** no fixed MVP date. Effort and availability set the date; a target of December 2027 at the latest, with an earlier release preferred.
- **Budget:** self-funded; operating costs must stay low until revenue exists (thresholds set in Section 9).

### 1.13 Strategic assumptions to validate

| ID | Assumption | How it will be tested |
| --- | --- | --- |
| SA-1 | Serious hobbyists will journal Greens in a new app even with few followers | Owner and early testers use the journal for a full season |
| SA-2 | Growers value climate-matched content over popular content | Compare engagement with matched versus unmatched Greens |
| SA-3 | Journaling users will invite other growers | Track invitations and referral-driven sign-ups |
| SA-4 | One person with AI agents can build and run the MVP | Delivery against the phase plan in Section 16 |

## 2. Stakeholders, Users, and Market Context

The MVP serves adult US hobby gardeners, led by the Documenter persona, across all kinds of home growing, with the owner and family as the first users.

### 2.1 Stakeholders

| Stakeholder | Interest | Influence on the product |
| --- | --- | --- |
| Owner (Bryan) | A useful, self-sustaining product that one person can build and run | Final authority on all decisions in this spec |
| Documenters | A low-effort journal and an audience of comparable growers | Primary source of content; their retention decides SO-1 and SO-2 |
| Learners | Trustworthy, locally relevant examples and answers | Main audience for content; future Documenters |
| Apple App Store and Google Play | Compliance with store review guidelines | Can block release or updates; constrain content and payment rules |
| Third-party service providers | Paid or rate-limited use of their services (hosting, media, plant ID, weather) | Availability, cost, and terms affect features and budget |
| Future moderators | Clear rules and workable tools | Required before the community grows beyond what the owner can review |
| Pros (deferred) | Professional record-keeping and visibility | Out of scope for the MVP |

### 2.2 Personas

**The Documenter (primary).** An experienced hobby gardener who already photographs and posts about their garden on Instagram, Reddit, or Facebook groups. Wants a better home for their records and an audience that understands their conditions. Frustrated that posts vanish into feeds and journal apps have no community.

**The Learner (secondary).** A beginner or aspiring gardener. Mostly reads, saves, and asks questions. Wants to know what will actually work where they live, and is discouraged by advice that ignores their climate.

**The Pro (deferred).** A professional or commercial greenhouse grower. Not designed for in the MVP; recorded here so early decisions do not block them later.

### 2.3 User zero and early testers

The owner and a family member will journal their own gardens from the first usable build. Expected early Greens include a miniature lemon tree, a lilac bush, a vegetable garden, and tulips, which together exercise indoor containers, perennial shrubs, annual beds, and bulbs.

### 2.4 Content scope

The MVP covers all home growing: ornamentals, edibles, houseplants, trees and shrubs, bulbs, and containers. No niche is favored.

**Cannabis (excluded for the MVP; intended for a later release).** Cannabis Greens are prohibited at launch. This is a temporary restriction driven by the current legal patchwork: cultivation is lawful in some states and unlawful in others and under federal law, and app-store policies follow that law. The owner's position is that these restrictions are not grounded in science, and Botany Bay intends to support cannabis Greens when the legal and platform environment allows. The user-facing statement and enforcement rules are defined in Section 8.

### 2.5 Age eligibility

Accounts are limited to users 18 and older for the MVP. Opening the platform to younger users is a stated future goal and requires the child-safety and privacy work in Sections 8 and 13 first.

### 2.6 Market context and alternatives

| Alternative | What growers get | What is missing |
| --- | --- | --- |
| Instagram | Audience and visual sharing | Continuity, conditions, local relevance |
| Reddit gardening communities | Expert answers and discussion | Persistent records; threads lose context |
| Facebook groups | Local and niche communities | Searchable, structured records |
| Gardenize and similar journal apps | Private, structured garden records | Any social or community element |

Gardenize's lack of a social layer is the direct inspiration for Botany Bay.

### 2.7 Early-adopter acquisition

The owner will recruit the first Documenters by participating in existing gardening communities on Reddit, Instagram, and plant forums, and inviting active posters to try the app. The product must therefore make it easy to share a Green outside the app and to invite a specific person (Sections 7 and 14).

### 2.8 Accessibility

The app should meet the intent of WCAG 2.2 Level AA as applied to native mobile apps, and support platform accessibility features (screen readers, dynamic text size, reduced motion). Measurable targets are set in Section 12.

## 3. Product Scope and Capabilities

The MVP delivers a complete single-grower journal (Greens, updates, and care reminders) plus a minimal social layer (following, feed, reactions, comments, sharing), and nothing else.

### 3.1 Release phases

| Phase | Purpose | Exit condition |
| --- | --- | --- |
| MVP (pre-launch) | Prove single-user value and basic social value with the owner, family, and invited testers | Owner and at least one tester journal for 8 weeks without blocking defects |
| Phase 2 (post-launch growth) | Improve discovery, answers, and convenience | SO-1 and SO-2 met, or clear evidence of the gap preventing them |
| Phase 3 (expansion) | Broaden audience and add revenue | Sustained organic growth and a validated revenue model (Section 9) |

The schedule is set by effort and evidence, not a date. Care reminders are explicitly part of the MVP because single-user value outweighs launch speed.

### 3.2 Capability model

| ID | Capability | Phase | Summary |
| --- | --- | --- | --- |
| CAP-01 | Account and profile | MVP | Sign-up, sign-in, display name, avatar, bio, growing zone or region, 18+ confirmation |
| CAP-02 | Greens | MVP | Create a Green (a plant or planting) with plant name, optional nickname, optional grow bed, start date, conditions, and status |
| CAP-03 | Green updates | MVP | Add dated updates with photos and notes; view as a timeline |
| CAP-04 | Green status and outcomes | MVP | Active, dormant, harvested or finished, failed; optional outcome note |
| CAP-05 | Visibility controls | MVP | Per-Green visibility: public, followers only, or private |
| CAP-06 | Care reminders | MVP | Recurring reminders per Green (water, feed, prune, custom), delivered as notifications |
| CAP-07 | Following | MVP | Follow a grower, a specific Green, or both |
| CAP-08 | Feed | MVP | Updates from followed growers and Greens, plus suggestions from comparable conditions |
| CAP-09 | Reactions | MVP | A fixed default set of plant-themed reactions on updates |
| CAP-10 | Comments | MVP | Threaded or flat comments on updates |
| CAP-11 | Sharing and invites | MVP | Share a Green link outside the app; send a personal invite link with referral attribution |
| CAP-12 | Public web pages | MVP | Read-only web page for any shared public Green, plus a showcase page of popular public Greens |
| CAP-13 | Safety basics | MVP | Report content or users, block users, owner moderation tools |
| CAP-14 | Notifications | MVP | Reminders, new followers, reactions, comments; user-controllable |
| CAP-15 | Account data controls | MVP | Export own data; delete account |
| CAP-20 | Search | Phase 2 | Search by plant, grower, zone, and conditions |
| CAP-21 | Q&A posts | Phase 2 | Ask a question attached to a Green; mark helpful answers |
| CAP-22 | Plant identification | Phase 2 | Third-party plant-ID integration when creating a Green |
| CAP-23 | Weather tagging | Phase 2 | Automatic local weather on updates |
| CAP-24 | Groups | Phase 2 | Interest or regional communities |
| CAP-25 | Messaging and chat | Phase 2 or 3 | Direct and group chat with abuse controls |
| CAP-30 | Pro features | Phase 3 | Record-keeping and visibility for professional growers |
| CAP-31 | Web client | Phase 3 | Full read-write web experience |
| CAP-32 | Cannabis Greens | Phase 3 or later | Enabled when legal and store conditions allow (Section 2.4) |
| CAP-33 | Subscription tier | Phase 3 | Paid extras, such as an extended custom reaction set (Section 9) |
| CAP-34 | Under-18 access | Later | Requires child-safety and privacy work first |

### 3.3 Default reactions (provisional)

The MVP ships a small fixed set with distinct meanings rather than a single "like." Proposed set: **Love it**, **Helpful**, **Inspiring**, and **Rooting for you** (encouragement, especially on struggling or failed Greens). Additional custom reactions are reserved for a future subscription tier.

### 3.4 Administrative and operational capabilities (MVP)

- Owner console to review reports, hide or remove content, and suspend accounts.
- Ability to feature or unfeature Greens on the public showcase page.
- Basic operational visibility: sign-ups, active users, error rates, storage use.

### 3.5 Explicit exclusions from the MVP

Direct messages and chat; search; groups; plant identification; weather data; any payments or subscription; web sign-in; content types other than Greens and updates; cannabis Greens; users under 18; users outside the US.

### 3.6 Key dependencies

- Greens (CAP-02) underpin updates, reminders, following a Green, reactions, comments, sharing, and public pages.
- Visibility (CAP-05) must be enforced everywhere a Green can appear: feed, profile, notifications, shared links, and public pages.
- Reminders (CAP-06) and social notifications (CAP-14) share one notification system and one set of user controls.
- Invite links (CAP-11) supply the referral attribution needed to measure SO-2.

### 3.7 Prioritization criteria

When scope must be cut or ordered, prefer the capability that:

1. Adds value for a single grower with no followers.
2. Is needed to measure SO-1 or SO-2.
3. Reduces safety or privacy risk.
4. Can be built and maintained by one person with AI agents.

### 3.8 Changing scope

A capability is added, moved between phases, or removed only by owner decision, recorded in the decision log (Appendix) with its rationale and the evidence behind it.

## 4. User Experience and Interaction Design

The app opens to the user's own garden, makes logging an update nearly effortless (even offline), and keeps a calm, clean visual style so growers' own photos and voices carry the personality.

### 4.1 Design principles

1. **Journal first.** The app opens to My Garden, never to the feed. The product does not use the feed as a hook to maximize time in app.
2. **Effortless capture.** Logging a photo update is the most optimized path in the app.
3. **Calm and clean.** Neutral, uncluttered interface; restrained color and motion; no gamified streaks or attention-seeking badges in the MVP. Personality comes from growers' content.
4. **Works in the garden.** Every capture action works without a network connection.
5. **Private by default where it matters.** Location is never stored precisely; visibility is always visible and easy to change.

### 4.2 Information architecture

| Tab | Purpose | Main contents |
| --- | --- | --- |
| My Garden (home) | The user's own journal | Reminders due today, list of the user's Greens, entry point to each Green's timeline |
| Feed | Updates from others | Followed growers and Greens first, then suggestions from comparable conditions |
| Add | Capture | Quick photo update to an existing Green, or create a new Green |
| Profile | Identity and settings | Public profile, the user's public Greens, followers and following, settings |

### 4.3 Primary journeys

| ID | Journey | Target |
| --- | --- | --- |
| UJ-01 | First run: sign in, confirm 18+, enter ZIP code, create first Green | Complete in under 3 minutes |
| UJ-02 | Log a photo update to an existing Green | 3 taps or fewer from app launch to saved |
| UJ-03 | Respond to a care reminder (mark done, snooze, or log an update) | From the notification, 2 taps or fewer |
| UJ-04 | Browse the feed, react, and comment | Standard social interactions |
| UJ-05 | Share a public Green outside the app | Native share sheet; link opens the public web page |
| UJ-06 | Accept an invite link and join | Invite attribution preserved through app install |
| UJ-07 | Change a Green's visibility | Reachable from the Green screen in one step |

### 4.4 Onboarding

1. Sign in with Apple, Google, or email.
2. Confirm age 18 or older.
3. Enter a US ZIP code. The app derives the growing zone and state, shows them for confirmation, and discards the ZIP code (Section 13).
4. Create a first Green (or skip to explore).
5. Optionally follow suggested growers in comparable conditions.

Permissions (camera, photos, notifications) are requested only at the moment they are first needed, with a one-line explanation, never all at once during onboarding.

### 4.5 Screen states

Every screen shall define its loading, empty, error, and offline states. Empty states teach the next useful action (for example, an empty My Garden prompts creating a first Green). Errors explain what happened and what the user can do, without technical codes.

### 4.6 Offline and degraded connectivity

- Creating Greens, adding updates with photos, and completing reminders shall work offline and be queued.
- Queued items sync automatically when connectivity returns, in the order created, and show a clear pending indicator until synced.
- Previously viewed content (the user's own garden and recently loaded feed items) shall remain readable offline.
- Social actions (reacting, commenting, following) may require a connection in the MVP; if attempted offline, the app says so plainly.

### 4.7 Visual and content style

Calm, clean, and neutral, with photos as the dominant visual element. Interface copy is plain and friendly; light wordplay is limited to small touches such as reaction names. Any reference to the product name stays at wordplay and does not use imagery, quotes, or logos from third-party franchises.

### 4.8 Accessibility and platform integration

- Support screen readers, dynamic text size, dark mode, and reduced motion on both platforms.
- Users can add alt text to photos.
- Follow each platform's native navigation and sharing conventions.

### 4.9 Usability validation

Each primary journey is tested with the owner, the family tester, and at least three invited growers before launch. A journey passes when testers complete it without help within its target.

## 5. Functional Requirements and Business Rules

This section states the observable behavior of every MVP capability as testable requirements, plus the rules and invariants that must hold across them.

### 5.1 Roles

| Role | Description |
| --- | --- |
| Web visitor | Unauthenticated viewer of public web pages (CAP-12); read-only |
| Member | Signed-in adult user |
| Green owner | The member who created a Green; full control of that Green and its updates |
| Follower | A member following a grower or a specific Green |
| Administrator | The product owner (and later, delegated moderators) using the owner console |

### 5.2 Core business rules and invariants

- **BR-01** Every Green has exactly one owner, who cannot be changed in the MVP.
- **BR-02** Every update belongs to exactly one Green and inherits that Green's visibility.
- **BR-03** Visibility is enforced by the server on every read path: app screens, feed, notifications, search indexes, shared links, public web pages, and cached media URLs. A client-side check alone never satisfies a visibility rule.
- **BR-04** Accounts are public in the MVP: any member may follow any other member without approval. Approval-required private accounts are deliberately deferred so early adopters participate in the open.
- **BR-05** Followers-only Greens are visible only to the owner and members who follow the owner or that Green.
- **BR-06** Private Greens are visible only to the owner.
- **BR-07** A blocked user cannot see, follow, react to, or comment on any of the blocker's content, and existing follow relationships in both directions are removed.
- **BR-08** Each update has a grow date (when the event in the garden happened, user-editable and backdatable) and a posted timestamp (when it was created in the app, system-set and immutable). Green timelines order by grow date; feeds and activity history order by posted timestamp.
- **BR-09** Grow dates may not be in the future.
- **BR-10** Media in the MVP is photos only: up to 10 per update.
- **BR-11** Cannabis Greens are prohibited (Section 2.4); enforcement is defined in Section 8.

### 5.3 Green status state model

| From | Allowed transitions |
| --- | --- |
| Active | Dormant, Finished or harvested, Failed |
| Dormant | Active, Finished or harvested, Failed |
| Finished or harvested | Active (for perennials or a new season) |
| Failed | Active (revived) |

Status changes are recorded as timeline entries. Reminders on a Green pause automatically when it leaves Active.

### 5.4 Account and profile (CAP-01)

- **BB-ACCT-001** The system shall allow sign-up and sign-in with Sign in with Apple, Google, or email with verification.
- **BB-ACCT-002** The system shall require confirmation that the user is 18 or older before creating an account, and shall not create the account otherwise.
- **BB-ACCT-003** The system shall derive growing zone and state from a US ZIP code entered during onboarding, and shall not persist the ZIP code.
- **BB-ACCT-004** A member shall be able to edit display name, avatar, bio, and growing zone at any time.
- **BB-ACCT-005** Display names need not be unique; each account shall have a unique, changeable handle.

### 5.5 Greens and updates (CAP-02 to CAP-05)

- **BB-GREEN-001** A member shall be able to create a Green with a plant name, optional nickname, optional grow bed, start date, conditions (environment, container or ground, light level), and visibility.
- **BB-GREEN-002** The default visibility for a new Green shall be public, shown and changeable on the creation screen.
- **BB-GREEN-003** The Green owner shall be able to edit any Green field and change visibility at any time; a visibility change takes effect on all read paths within 60 seconds.
- **BB-UPD-001** A member shall be able to add an update to their own Green with 1 to 10 photos, a note, or both.
- **BB-UPD-002** When photos are imported, the grow date shall default to the earliest capture date in the photo metadata, if present, and otherwise to today.
- **BB-UPD-003** The Green owner shall be able to edit an update's photos, note, and grow date; the posted timestamp shall not change.
- **BB-UPD-004** Backdated updates shall appear in their correct place on the Green timeline but shall not be treated as new for feed ranking beyond their posted timestamp.
- **BB-UPD-005** Updates created offline shall be queued and synced per Section 4.6, without duplication if sync is retried.

### 5.6 Care reminders (CAP-06)

- **BB-REM-001** A Green owner shall be able to create recurring reminders per Green (water, feed, prune, or custom label) with a start date and an interval in days or weeks.
- **BB-REM-002** The system shall deliver a notification when a reminder is due, at a user-chosen time of day in the user's local time zone.
- **BB-REM-003** From a reminder notification or My Garden, the user shall be able to mark it done, snooze it (1 day or a chosen date), or log an update.
- **BB-REM-004** Reminders shall work and fire without a network connection once scheduled on the device.
- **BB-REM-005** Reminders are private to the Green owner and never shown to others.

### 5.7 Following and feed (CAP-07, CAP-08)

- **BB-SOC-001** A member shall be able to follow or unfollow a grower, a specific Green, or both.
- **BB-SOC-002** A Green owner shall be able to remove a follower without notifying them.
- **BB-FEED-001** The feed shall show updates the member is permitted to see from followed growers and Greens, newest posted first.
- **BB-FEED-002** The feed may include clearly labeled suggestions from public Greens in comparable conditions; the ranking rules are defined in Section 7.
- **BB-FEED-003** The feed shall have an end: when the member has seen all new followed content, it says so instead of loading unlimited suggestions.

### 5.8 Reactions and comments (CAP-09, CAP-10)

- **BB-RXN-001** A member who can see an update shall be able to add or remove one reaction of each type from the default set (Section 3.3).
- **BB-CMT-001** Any member may comment on updates in public Greens; only the owner and permitted followers may comment on updates in followers-only Greens.
- **BB-CMT-002** Commenters may edit or delete their own comments; edited comments are marked as edited.
- **BB-CMT-003** The Green owner may delete any comment on their Green and may turn comments off for a Green.
- **BB-CMT-004** Comments are limited to 2,000 characters.

### 5.9 Sharing, invites, and public pages (CAP-11, CAP-12)

- **BB-SHR-001** A member shall be able to share a public Green through the native share sheet as a link.
- **BB-SHR-002** A member shall be able to generate a personal invite link; a user who joins through it is attributed to the inviter, including when the app is installed after following the link.
- **BB-WEB-001** A shared public-Green link shall open a read-only web page showing the Green and its public updates, with a prompt to get the app.
- **BB-WEB-002** A link to a Green that is not public, or no longer exists, shall show a generic unavailable page that does not reveal whether the Green exists.
- **BB-WEB-003** A public showcase web page shall list popular public Greens, using the rules in Section 7.

### 5.10 Safety basics (CAP-13)

- **BB-SAFE-001** A member shall be able to report any Green, update, comment, or account, choosing a reason.
- **BB-SAFE-002** A member shall be able to block and unblock another member (BR-07).
- **BB-SAFE-003** The administrator shall be able to hide or remove content and suspend accounts, with every action recorded in an audit log.

### 5.11 Notifications (CAP-14)

- **BB-NTF-001** The system shall notify members of due reminders, new followers, and reactions and comments on their content.
- **BB-NTF-002** Each notification type shall be independently switchable on or off.
- **BB-NTF-003** Reaction notifications shall be batched (no more than one per update per hour).
- **BB-NTF-004** No notification shall reveal content the recipient is not permitted to see.

### 5.12 Account data controls (CAP-15)

- **BB-DATA-001** A member shall be able to request an export of their profile, Greens, updates (with original photos), comments, and reminders, delivered as a downloadable archive within 72 hours.
- **BB-DATA-002** A member shall be able to delete a Green; it is hidden immediately and permanently erased after 30 days unless restored.
- **BB-DATA-003** A member shall be able to delete their account from within the app; the account and all its content, including comments, are hidden immediately and permanently erased after 30 days unless the user signs back in to restore it.
- **BB-DATA-004** After permanent erasure, the system may retain only de-identified, aggregate records that cannot be linked back to the person (see Section 10). This is disclosed in the privacy policy.

### 5.13 Error handling and conflicts

- **BB-ERR-001** If a sync conflict occurs (the same update edited on two devices), the most recent edit wins and the earlier version is discarded; the user is not shown a merge dialog in the MVP.
- **BB-ERR-002** If a photo upload fails, the update remains queued and retries automatically; the user can see and retry or cancel it.
- **BB-ERR-003** Actions on content deleted by its owner in the meantime fail gracefully with a plain message.

## 6. Content, Identity, and Social Graph

The network is made of members, their optional grow beds, the Greens inside them, and the updates on those Greens, connected by follows, mutes, and blocks; users own everything they post, and it is displayed only while their account is active.

### 6.1 Core objects

| Object | Key attributes | Owner |
| --- | --- | --- |
| Member | Handle, display name, avatar, bio, growing zone, state | Self |
| Grow bed (optional) | Name, location description, environment (indoor, outdoor, greenhouse) | Member |
| Green | Plant (linked species or free text), nickname (optional), grow bed (optional), start date, conditions, status, visibility | Member |
| Update | Grow date, posted timestamp, photos (1–10), note | Green owner |
| Reminder | Green, type, interval, time of day | Green owner (private) |
| Reaction | Member, update, reaction type | Reacting member |
| Comment | Member, update, text, edited flag | Commenting member |
| Follow | Follower, target (member or Green) | Follower |
| Mute / Block | Member, target member | Acting member (private) |

### 6.2 Identity

- One account per person; handles are unique, display names are not (BB-ACCT-005).
- No verified, expert, or creator badges in the MVP. Credibility is shown through documented Greens.
- Impersonation and account-compromise handling are defined in Section 8.

### 6.3 Grow beds

A *grow bed* is an optional container for one or more Greens, such as "Back yard vegetable bed" or "Kitchen window."

- **BB-BED-001** A member shall be able to create, rename, edit, and delete grow beds with a name, a location description, and an environment of indoor, outdoor, or greenhouse.
- **BB-BED-002** A Green belongs to zero or one grow bed and may be moved between beds or removed from a bed at any time.
- **BB-BED-003** A Green in a bed inherits the bed's environment by default; the Green may override it.
- **BB-BED-004** Deleting a grow bed shall not delete its Greens; they become unassigned.
- **BB-BED-005** The location description is free text about the spot (for example, "south fence") and shall never be a street address or map coordinates.
- **BB-BED-006** A bed's visibility is derived from its Greens: it appears to a viewer only if they can see at least one Green in it, and shows only the Greens they may see.
- Beds cannot contain other beds.

### 6.4 Plant naming

- **BB-PLANT-001** When creating a Green, the member shall be offered autocomplete suggestions from the USDA PLANTS database by common or scientific name, and may instead enter free text.
- **BB-PLANT-002** A Green linked to a species stores the species identifier; a free-text Green can be linked to a species later.
- **BB-PLANT-003** A Green may have an optional nickname (for example, "Lemony Snicket") shown alongside, never in place of, the plant name.

### 6.5 Relationships and controls

| Control | Effect | Visible to target? |
| --- | --- | --- |
| Follow (member or Green) | Target's permitted content appears in the follower's feed | Yes (follower list) |
| Remove follower | Ends the follow | No |
| Mute | Target's content and comments are hidden from the muting member everywhere; no other effect | No |
| Block | Full separation per BR-07 | No notification, but the target can no longer view the blocker's content |

### 6.6 Content ownership and licensing

- Members retain ownership of everything they post.
- Members grant Botany Bay a limited license to store, process, and display their content within the app and, for public Greens, on public web pages, **only while their account is active**. The license ends when the account is deleted, deactivated, or the content is removed or made non-public.
- Use of a member's content in Botany Bay marketing requires the member's separate, explicit opt-in, can be withdrawn at any time, and likewise applies **only while their account is active**. Withdrawal or account deletion stops new marketing use; previously printed or broadcast materials are not recalled.
- The terms of service shall state these points in plain language.

### 6.7 Content editing, deletion, and relationship changes

- Editing and deletion follow Section 5 (BB-UPD-003, BB-CMT-002, BB-DATA-002, BB-DATA-003).
- When a Green moves from public to followers-only or private, its public web page, showcase entry, and any marketing eligibility end within 60 seconds (BB-GREEN-003).
- When a follow ends, the former follower loses access to followers-only content immediately.

### 6.8 Future: authenticity of media (Phase 3 or later)

The owner intends to verify that photos are genuine, unaltered captures, while permitting AI-assisted writing in notes and comments. Requirements will be defined in a later revision of Section 8. MVP design should not preclude it: original photo files and their capture metadata are retained server-side (subject to Section 13 privacy rules).

## 7. Discovery, Distribution, and Network Effects

Growers discover each other through comparable conditions and consistent documentation, never raw popularity; the comparison logic is built as extensible scaffolding, and users control whether and how suggestions reach them.

### 7.1 Discovery surfaces (MVP)

| Surface | What appears | Ranking basis |
| --- | --- | --- |
| Feed: following | Updates from followed growers and Greens | Newest posted first (no algorithmic reordering) |
| Feed: suggestions | Clearly labeled public Greens from comparable conditions | Comparability score, then documentation quality |
| Green screen: "Greens like this" | Comparable public Greens for a given Green | Comparability score |
| Onboarding suggestions | Growers to follow | Comparability to the new user's zone and first Green |
| Public showcase (web) | Exemplary public Greens | Documentation quality plus owner curation |

Search is a Phase 2 capability (CAP-20).

### 7.2 Comparability model

Comparability answers: "How much can this grower learn from that Green?" It is computed by a single, versioned scoring component so that factors can be added or reweighted without changing any surface that uses it.

**MVP factors**

| Factor | Comparable when | Notes |
| --- | --- | --- |
| Plant | Same species; partial credit for same genus | Free-text Greens match only on exact normalized name |
| Climate | Same USDA zone, partial credit for one zone apart | Applies fully to outdoor Greens |
| Environment | Same environment (indoor, outdoor, greenhouse) | Inherited from the grow bed unless overridden |

**Controlled environments.** For indoor and greenhouse Greens, climate zone is weighted lower, because the environment changes the effective climate. This is a deliberately simple MVP rule.

**Scaffolding requirements**

- **BB-DISC-001** Comparability shall be computed by one component with a documented interface: inputs are two Greens, output is a score from 0 to 1 plus the factors that contributed.
- **BB-DISC-002** Factors and weights shall be configuration, not hard-coded logic, and each change shall increment a model version recorded with any logged suggestion.
- **BB-DISC-003** Each suggestion shown to a user shall be explainable in one line from its contributing factors (for example, "Same species, zone 5b, outdoor").
- **BB-DISC-004** The data model shall allow future factors to be added without migration of existing Greens.

**Candidate future factors** (not in the MVP): effective climate of controlled environments (for example, a heated Wisconsin greenhouse resembling an outdoor bed in El Paso), heat zones, season timing and frost dates, light level, container versus ground, soil, and grower experience.

### 7.3 Documentation-quality signal

The product rewards consistent, season-long documentation rather than short bursts of attention. A Green's documentation-quality signal considers:

- Span: weeks between first and latest update (8 weeks or more is strong).
- Consistency: how evenly updates are spread across that span.
- Recency: activity within the last 30 days, or a recorded outcome for finished Greens.
- Completeness: plant linked to a species, conditions filled in, outcome recorded when finished or failed.

Reaction and comment counts shall not be a primary ranking factor on any surface.

### 7.4 Public showcase

- **BB-DISC-010** The showcase shall list public Greens ranked by documentation quality, limited to eligible growers (Section 7.6).
- **BB-DISC-011** The administrator shall be able to feature or unfeature any public Green; featured Greens appear first.
- **BB-DISC-012** Finished and failed Greens are eligible; a failed Green with a recorded outcome is valued as highly as a successful one.

### 7.5 User control over suggestions

- **BB-DISC-020** A member shall be able to turn suggestions off entirely, after which the feed shows only followed content.
- **BB-DISC-021** A member should be able to tune suggestions by choosing plants, zones, and environments to include or exclude.
- **BB-DISC-022** A member shall be able to dismiss an individual suggestion ("not interested"), which is not shown again.
- **BB-DISC-023** The feed shall end when followed content is exhausted (BB-FEED-003); suggestions never become an infinite scroll.

### 7.6 Cold start

- The journal provides value with zero followers (Section 1.8), so empty discovery is not a blocker.
- The owner's and family testers' Greens seed the network before launch.
- When too few comparable Greens exist, surfaces show fewer items rather than padding with unrelated content, and say so (for example, "Few growers like you yet. Invite one.").

### 7.7 Spam resistance and eligibility

- **BB-DISC-030** A grower's content becomes eligible for suggestions and the showcase only when their account is at least 14 days old and has at least 3 updates.
- **BB-DISC-031** Content that is under review, reported above a threshold, or from a suspended account is excluded from all discovery surfaces.

### 7.8 Healthy network growth

Network health is measured by the number of growers documenting consistently and by invite-driven joins (SO-1, SO-2), not by total users or time in app. Metrics are defined in Section 14.

## 8. Trust, Safety, and Community Governance

A solo operator keeps the community safe through clear standards, automated photo screening, community reporting with auto-hide, a predictable enforcement ladder, and a full audit trail.

### 8.1 Community standards

Botany Bay is for documenting and discussing growing. The following are prohibited:

| Category | Examples |
| --- | --- |
| Harassment and hate | Targeted insults, threats, slurs, attacks based on protected characteristics |
| Sexual content | Nudity or sexual content of any kind |
| Violence and gore | Graphic violence, animal cruelty |
| Restricted plants | See Section 8.2 |
| Spam and promotion | Promotional posts, repetitive or automated content, link farming |
| Impersonation | Pretending to be another person or organization |
| Deceptive content | Presenting another person's photos as one's own |
| Dangerous misinformation | Advice likely to cause serious harm (for example, misidentifying toxic plants as edible) |
| Illegal activity | Facilitating sale or distribution of illegal goods |

**Self-promotion.** Members may link a shop, channel, or newsletter in their profile bio. Greens, updates, and comments shall not be used for promotion.

### 8.2 Restricted plants policy

| Plant group | MVP status |
| --- | --- |
| Cannabis | Not yet allowed |
| Psilocybin and other controlled fungi | Not yet allowed |
| Other federally controlled plants (for example, opium poppies) | Not allowed |
| Culinary and ornamental mushrooms | Allowed |
| Invasive species | Documenting allowed; offering to share or distribute seeds, cuttings, or plants is not |

**Tone.** All user-facing language about federally restricted plants shall be neutral and factual, and shall indicate that the policy may change, without commenting on the merits of the law.

**User-facing statement (draft):** "Cannabis and certain other federally restricted plants aren't allowed on Botany Bay yet. Laws and app-store rules vary and are still changing, and we expect to revisit this policy as they do."

### 8.3 Reporting

- Members can report any Green, update, comment, or account (BB-SAFE-001) with a reason from the categories above.
- **BB-TS-001** When 3 distinct established accounts (meeting the eligibility rule in BB-DISC-030) report the same item, it shall be hidden automatically pending review.
- **BB-TS-002** Reporters receive an acknowledgement and, when resolved, a short outcome notice.
- **BB-TS-003** Reports by an account against the same target are counted once.

### 8.4 Automated photo screening

- **BB-TS-010** Every uploaded photo shall be scanned by a third-party image-moderation service for nudity, sexual content, and graphic violence before it becomes visible to anyone other than the uploader.
- **BB-TS-011** Photos flagged above the configured threshold shall be held in the review queue and remain visible only to the uploader, who is told the photo is awaiting review.
- **BB-TS-012** Every uploaded photo shall be checked against known child sexual abuse material (CSAM) hash lists. Matches shall be blocked, preserved as required, the account suspended, and reported to NCMEC as required by US law.
- **BB-TS-013** Screening thresholds are configuration, and false-positive and false-negative rates are reviewed monthly.

### 8.5 Moderation workflow

1. Items enter the review queue from automated screening, the auto-hide threshold, or any report of a severe category.
2. The administrator reviews in the owner console, seeing the item, its context, reports, and the account's history.
3. The administrator chooses: no action (restore), remove content, or apply an enforcement step.
4. The decision, reason, and actor are recorded in the audit log.

**Service targets (MVP, solo operator):** severe categories reviewed within 24 hours; all other reports within 72 hours.

### 8.6 Enforcement ladder

| Step | Action |
| --- | --- |
| 1 | Warning, with the content and rule cited |
| 2 | Content removal |
| 3 | 7-day suspension (read-only access) |
| 4 | Permanent ban |

**Severe violations** skip directly to a permanent ban: CSAM or any sexualization of minors, credible threats of violence, coordinated spam or bot networks, and ban evasion.

### 8.7 Appeals

- Any removal, suspension, or ban can be appealed once by email to the owner within 30 days.
- The appeal outcome is recorded in the audit log and communicated to the member.
- CSAM-related actions are not appealable.

### 8.8 Impersonation and account compromise

- Impersonation reports require evidence of the real identity; confirmed impersonating accounts are banned.
- A member who reports their account compromised can lock it via account recovery (Section 13); the administrator can force sign-out of all sessions and revert changes made during the compromise window.

### 8.9 Age restriction

Accounts are 18+ (BB-ACCT-002). Accounts reasonably believed to belong to a minor are suspended pending confirmation.

### 8.10 Moderator access and audit

- **BB-TS-020** Only administrators can access the owner console, using multi-factor authentication.
- **BB-TS-021** Every moderation action records actor, time, target, action, and reason in an append-only audit log retained for at least 2 years.
- **BB-TS-022** Administrators cannot view private Greens except when the Green is the subject of a report or legal obligation, and such access is itself logged.

### 8.11 Transparency

The community standards and restricted plants policy are published in the app and on the web. An annual summary of moderation volume and actions should be published once the community exceeds 1,000 members.

### 8.12 Future

Volunteer or paid moderators, media-authenticity checks (Section 6.8), and moderation of chat (CAP-25) will extend this section.

## 9. Business Model and Economic Sustainability

Botany Bay is ad-free and user-supported first, commerce-supported later: the core journal and community stay free, paid options are added only after real usage is proven, and operating costs stay at or below $50 per month until revenue covers them.

### 9.1 Economic principles

1. **No advertising.** No third-party ad networks, ever, and no selling or sharing user data for advertising. First-party sponsorships are not planned and would require an explicit future owner decision.
2. **The core is free.** Journaling, grow beds, reminders, following, feed, reactions, comments, sharing, and data export are never paywalled.
3. **Charge for extras, not access.** Paid options add delight or convenience on top of the free core.
4. **Commerce is separate from community.** Commercial content never influences feed ranking, suggestions, or the showcase.

### 9.2 Revenue options, in priority order

| Priority | Option | Description | Phase |
| --- | --- | --- | --- |
| 1 | Botany Bay Plus subscription (placeholder name) | Individual subscription, roughly $3–5 per month or about $30 per year | Phase 3, after SO-1 |
| 2 | Print-on-demand yearbooks | A grower's season or a single Green printed as a photo book through a print-on-demand partner; the owner's preferred add-on | Phase 3 |
| 3 | Organization tier | Subscription for garden clubs, community gardens, and extension programs | Phase 3 or later |
| 4 | Tip jar and supporter badge | Voluntary one-time or recurring support for the platform, with an optional supporter badge | Phase 3 |
| 5 | Affiliate offers | Affiliate links for seeds, tools, and supplies in a separate, clearly labeled Shop tab | Later |

### 9.3 Free versus Plus

| Free | Plus |
| --- | --- |
| Unlimited Greens and grow beds, reminders, all social features, export | Extended reaction set |
| Photos (1–10 per update) at standard resolution | Higher-resolution photo storage and extra storage |
| — | Video, when introduced |
| — | Insights (for example, season summaries and comparisons), later |

### 9.4 Rules for specific options

- **Payments.** In-app purchases use Apple and Google billing, enrolled in each store's small-business program (15% commission). Physical goods such as yearbooks may use a direct payment processor where store rules permit.
- **Yearbooks.** Generated only from the member's own content; private Greens are included only if the member selects them.
- **Organization tier.** Must not create a path for users under 18 until CAP-34 is complete; this matters for schools and youth programs.
- **Supporter badge.** Indicates financial support only. It is not an expertise or verification signal and is not used in ranking.
- **Affiliate offers.** Live only in a separate Shop tab, labeled as affiliate links in line with FTC disclosure rules, never inside Greens, feeds, or suggestions, and never tied to user data beyond the click.

### 9.5 Cost model and thresholds

| Threshold | Value |
| --- | --- |
| Pre-revenue monthly operating ceiling | $50 |
| Sustainability target | Monthly revenue ≥ monthly operating cost, sustained for 3 months |
| Review trigger | Costs projected to exceed $40 per month for the next month |

**Main cost drivers:** photo storage and delivery, image screening (Section 8.4), backend hosting and database, push notifications, email, developer program fees ($99 per year Apple; one-time $25 Google), and the domain and web hosting for public pages.

**Cost controls the architecture must support (Section 11):** compress and resize display images; store originals in a low-cost archival tier; cache public pages; keep video out of the MVP; prefer managed services with generous free tiers.

### 9.6 Incentives and trade-offs

| Tension | Resolution |
| --- | --- |
| Revenue versus time-in-app | No ads means no incentive to maximize attention; the feed ends (BB-FEED-003) |
| Retaining original photos versus storage cost | Originals kept in archival storage; display copies optimized |
| Affiliate income versus trust | Isolated Shop tab with disclosure; no effect on ranking |
| Yearbook revenue versus privacy | Member chooses exactly what is printed |

### 9.7 Assumptions to validate

| ID | Assumption |
| --- | --- |
| BA-1 | MVP operating costs fit within $50 per month at the expected early user count |
| BA-2 | Enough engaged growers will pay for Plus or yearbooks to cover costs |
| BA-3 | Season yearbooks are a compelling purchase for Documenters |

## 10. Data Architecture and Information Lifecycle

All data lives in the US, the server is the single source of truth (with an offline queue on the device), originals are archived while display copies are optimized, and every category of data has a defined retention and deletion rule.

### 10.1 Entities and authoritative sources

The conceptual entities are defined in Section 6.1. In addition:

| Data | Authoritative source | Notes |
| --- | --- | --- |
| All member content and relationships | Server database | Device holds a cache and an outbound queue only |
| Photo originals | Server archival storage | Kept for export and future authenticity checks |
| Photo display copies | Server media storage and CDN | Derived from originals; regenerable |
| Plant species list | USDA PLANTS database (public domain) | Imported and refreshed periodically |
| ZIP-to-zone lookup | Public USDA hardiness zone dataset | Used at onboarding; ZIP never stored |
| Analytics events | First-party analytics store | Pseudonymous (Section 10.6) |
| Moderation audit log | Server append-only log | Section 8.10 |

### 10.2 Identifiers and integrity

- **BB-DATA-010** Every record shall have a globally unique, time-ordered identifier generated so that devices can create records offline without collisions (for example, UUIDv7).
- **BB-DATA-011** Offline-created records carry their client-generated ID through sync so that retries never create duplicates (BB-UPD-005).
- **BB-DATA-012** Referential integrity is enforced in the database: updates require an existing Green, Greens reference an existing owner, and a Green references at most one grow bed.
- **BB-DATA-013** All input is validated on the server against the same rules as the client (lengths, allowed values, dates not in the future).

### 10.3 Data classification

| Class | Examples | Handling |
| --- | --- | --- |
| Restricted | Authentication credentials, session tokens, CSAM evidence | Never logged; strongest access controls (Section 13) |
| Personal | Email, sign-in identifiers, private Greens, reminders, blocks, mutes | Access limited to the member and audited administrator access |
| Member content | Public and followers-only Greens, updates, comments | Visibility rules (BR-03) |
| Operational | Application logs, metrics | No personal content; short retention |
| De-identified | Aggregate churn and usage records | Cannot be linked to a person |

### 10.4 Photo storage

- **BB-DATA-020** On upload, the system shall store the original file in a low-cost archival tier and generate display copies at defined sizes.
- **BB-DATA-021** Free members' display copies are capped at standard resolution (for example, 2048 pixels on the long edge); Plus members receive higher-resolution display copies. Originals are kept for everyone.
- **BB-DATA-022** Location metadata (GPS coordinates) shall be stripped from all display copies before they are served; capture date and camera metadata may be kept with the original.
- **BB-DATA-023** Display copies are served through a CDN; URLs for non-public content shall be time-limited and authorized.

### 10.5 Retention and deletion

| Data | Retention |
| --- | --- |
| Active member content | Until the member deletes it or the account |
| Deleted Green or account | Hidden immediately; permanently erased after 30 days (BB-DATA-002, -003) |
| Backups containing erased data | Age out within 30 days of erasure |
| ZIP code | Not stored |
| Application logs | 30 days |
| Moderation audit log | At least 2 years |
| CSAM evidence | As required by law, under restricted access |
| De-identified aggregates | Indefinitely (BB-DATA-004) |
| Analytics events | 13 months, then aggregated or deleted |

### 10.6 Analytics and event data

- **BB-DATA-030** Analytics shall be first-party only: no advertising, attribution, or third-party tracking SDKs in the app.
- **BB-DATA-031** Events are keyed to a pseudonymous analytics ID, never to name, email, or handle.
- **BB-DATA-032** Event definitions are listed in Section 14; adding a new event requires updating that list.
- **BB-DATA-033** A member's analytics events are deleted or de-identified when their account is erased.

### 10.7 Backup and recovery

- **BB-DATA-040** Automated database backups shall run at least daily and be retained for 30 days (recovery point objective: 24 hours).
- **BB-DATA-041** Photo originals shall be stored with provider-level durability and versioning sufficient to recover from accidental deletion for at least 30 days.
- **BB-DATA-042** A full restore to a non-production environment shall be tested at least quarterly and the result recorded.

### 10.8 Export and portability

- **BB-DATA-050** Member export (BB-DATA-001) shall be a ZIP archive containing a documented JSON file of the member's profile, grow beds, Greens, updates, comments, and reminders, plus all original photos, organized by Green.
- **BB-DATA-051** The JSON format shall be versioned and documented so that people and other apps can read it.

### 10.9 Migration and versioning

- **BB-DATA-060** All database schema changes shall be made through versioned, repeatable migration scripts kept in source control.
- **BB-DATA-061** Migrations must be compatible with app versions still in use (older clients keep working until a forced-update threshold; Section 16).

### 10.10 Data residency

All production data, backups, and media for the MVP shall be stored and processed in the United States. Any third-party service that processes member data must commit to US processing or be documented as an exception.

## 11. System Architecture and External Interfaces

Botany Bay is an offline-first React Native (Expo) app syncing with a Supabase backend, with photos in Cloudflare R2 and public web pages on Cloudflare, chosen so one developer with AI agents can build and run it within $50 per month.

### 11.1 Architectural drivers

1. Solo-maintainable with AI coding agents (Section 1.8).
2. Offline capture and sync (Section 4.6).
3. Visibility enforced on the server for every read path (BR-03).
4. Photo-heavy workload at low cost (Section 9.5).
5. US data residency (Section 10.10).

### 11.2 System boundary and components

| Component | Technology | Responsibilities |
| --- | --- | --- |
| Mobile app | React Native with Expo, TypeScript | All member-facing screens, offline cache and outbound queue, local reminder scheduling, photo capture and pre-upload resizing |
| Local database | SQLite on device, synced via PowerSync (or equivalent) | Offline reads of own garden and recent feed; queued writes |
| Backend database and auth | Supabase (Postgres, Auth, row-level security) | System of record; sign-in with Apple, Google, email; visibility enforcement in row-level security policies |
| Server logic | Supabase Edge Functions and scheduled jobs | Multi-step operations (upload completion, export, erasure after 30 days, auto-hide), notification fan-out |
| Media storage | Cloudflare R2 (originals and display copies) with image resizing | Archival originals, display copies, CDN delivery |
| Media pipeline | Cloudflare Worker or Edge Function | Strip GPS, generate display copies, call screening, mark photo visible |
| Image screening | Third-party moderation API (vendor chosen during build) plus a CSAM hash-matching service | Section 8.4 |
| Public web | Cloudflare Workers or Pages | Read-only public Green pages and showcase; reads only public data |
| Push notifications | Expo Notifications to APNs and FCM | Social notifications; reminders are scheduled locally on device |
| Email | Transactional email provider | Verification, export-ready, moderation notices |
| Analytics | First-party product analytics (for example, PostHog, US region, no autocapture of content) | Section 14 |
| Error monitoring | Crash and error reporting service (for example, Sentry) with personal data scrubbing | Diagnostics |
| Owner console | Restricted admin screens (in-app admin mode or a small protected web page) | Moderation, featuring, operations view |
| Source and CI | GitHub, GitHub Actions, Expo EAS Build and Update | Builds, tests, store submission, over-the-air updates |

### 11.3 Key flows

**Posting an update with photos**

1. The app saves the update and photos locally with a client-generated ID and shows it as pending.
2. When online, the app requests a short-lived, authorized upload URL and uploads the original to R2.
3. The media pipeline strips GPS, generates display copies, and submits the photo for screening.
4. If screening passes, the photo is marked visible; otherwise it is held for review (BB-TS-011).
5. The update record syncs to Postgres; followers' feeds and notifications are updated.

**Viewing a shared public Green on the web**

The web page reads only data marked public through a read-only path; non-public or missing Greens show the generic unavailable page (BB-WEB-002). Pages are cached and purged when visibility changes (BB-GREEN-003).

**Invite attribution**

Each invite link carries an invite code. The web landing page preserves the code through install where the platform allows (Android install referrer); otherwise the app offers code entry or detects the code on first launch. Paid deep-link services are not used in the MVP.

### 11.4 Interfaces and API

- **BB-ARCH-001** Clients access data through Supabase's API under row-level security; operations that touch multiple records or need elevated privileges go through Edge Functions only.
- **BB-ARCH-002** Row-level security policies are the single implementation of visibility rules (BR-03, BR-05 to BR-07) and are covered by automated tests (Section 15).
- **BB-ARCH-003** Edge Function endpoints are versioned; a breaking change requires a new version while older app versions are supported (Section 16).
- **BB-ARCH-004** Service keys with elevated privileges are never shipped in the mobile app or public web.

### 11.5 Architecture decisions

| ID | Decision | Rationale |
| --- | --- | --- |
| ADR-001 | React Native with Expo over Flutter | Owner equally familiar with both; React Native has the larger social-app ecosystem, mature offline sync options, managed builds and over-the-air updates through Expo, shares TypeScript with the web pages, and is well supported by AI coding agents |
| ADR-002 | Supabase as backend | Postgres with row-level security enforces visibility in one place; built-in auth for required providers; generous free tier; owner preference |
| ADR-003 | Cloudflare R2 for media | No download (egress) fees, which dominate photo-app costs |
| ADR-004 | Offline-first with local SQLite and sync | Required by Section 4.6 |
| ADR-005 | Reminders scheduled locally on device | Work offline (BB-REM-004) and cost nothing per notification |
| ADR-006 | GitHub and GitHub Actions | Owner preference; integrates with Expo EAS |
| ADR-007 | No paid deep-link service in the MVP | Cost ceiling; acceptable attribution through invite codes |

### 11.6 Constraints on implementation

- Prefer managed services with free or low tiers; any new paid dependency requires checking Section 9.5.
- No advertising, attribution, or tracking SDKs (BB-DATA-030).
- All services processing member data must support US processing (Section 10.10).
- Business rules live in the database (constraints and row-level security) or Edge Functions, never only in the client.

## 12. Quality Attributes and Operational Constraints

These are the measurable targets the MVP must meet; each is verified as described in Section 15.

### 12.1 Performance

| ID | Measure | Target |
| --- | --- | --- |
| QA-PERF-01 | Cold start to My Garden interactive | Under 2 seconds at the 95th percentile on a mid-range device |
| QA-PERF-02 | Feed first page loaded | Under 1.5 seconds at the 95th percentile on a typical 4G connection |
| QA-PERF-03 | Saving an update (local) | Under 300 milliseconds from tap to confirmation, online or offline |
| QA-PERF-04 | Green timeline scroll | Smooth at 60 frames per second on a mid-range device with 100 updates |
| QA-PERF-05 | Public web Green page | Largest content shown in under 2.5 seconds at the 75th percentile |
| QA-PERF-06 | Photo processed and visible after upload (screening passed) | Under 30 seconds at the 95th percentile |

### 12.2 Scalability

| ID | Measure | Target |
| --- | --- | --- |
| QA-SCALE-01 | Members supported without architectural change | 10,000 |
| QA-SCALE-02 | Daily active users supported | 1,000 |
| QA-SCALE-03 | Greens per member | No product limit; at least 500 per member tested |
| QA-SCALE-04 | Updates per Green | At least 1,000 tested |

Growth beyond these figures is treated as a funded scaling project, not an MVP requirement.

### 12.3 Availability, reliability, and resilience

| ID | Measure | Target |
| --- | --- | --- |
| QA-AVAIL-01 | Monthly backend availability | 99.5% (about 3.6 hours of downtime per month), measured by an external uptime check |
| QA-REL-01 | Crash-free sessions | At least 99.5% |
| QA-REL-02 | Queued offline updates eventually synced without loss | 100% (no acknowledged update is ever lost) |
| QA-RES-01 | Backend outage behavior | Capture, reminders, and reading cached content keep working; the app shows a clear offline or degraded notice |
| QA-RES-02 | Third-party failure (screening, email, analytics) | Core journaling unaffected; screening failures hold photos rather than publishing them unscreened |
| QA-RES-03 | Recovery point and time | Data loss at most 24 hours (BB-DATA-040); service restored within 24 hours of a total backend failure |

### 12.4 Consistency

- A member always sees their own changes immediately on the device that made them, and on other devices within 60 seconds of sync.
- Visibility changes take effect on all read paths within 60 seconds (BB-GREEN-003).
- Reaction counts and follower counts may lag by up to 60 seconds.

### 12.5 Efficiency

| ID | Measure | Target |
| --- | --- | --- |
| QA-EFF-01 | Background activity | None except sync when the app is in use or briefly after; no persistent background tracking |
| QA-EFF-02 | Photo uploads on cellular | Member setting to upload only on Wi-Fi |
| QA-EFF-03 | Photo size before upload | Resized on device for display upload, with the original uploaded separately (respecting the Wi-Fi setting) |
| QA-EFF-04 | Monthly operating cost | Within $50 until revenue exists (Section 9.5) |

### 12.6 Compatibility

- iOS 16.4 or later; Android 10 (API level 29) or later.
- Phones in portrait orientation are the primary target; tablets are supported in a phone layout.
- Public web pages support current versions of Safari, Chrome, Firefox, and Edge, including mobile browsers.

### 12.7 Accessibility

- Meet the intent of WCAG 2.2 Level AA for native apps (Section 2.8), verified through automated checks and manual screen-reader testing on both platforms.
- All interactive elements have accessible labels and touch targets of at least 44 by 44 points.
- Text scales to the largest system size without loss of content or function.

### 12.8 Maintainability

- TypeScript in strict mode across app, Edge Functions, and web.
- Automated test coverage of at least 80% for business logic and 100% of visibility (row-level security) rules.
- Every module has a short README describing its purpose and interfaces so AI coding agents and humans can work on it in isolation.
- Errors and crashes are reported with enough context to diagnose without collecting member content.

### 12.9 Portability

The backend uses standard Postgres and S3-compatible storage so it can move to another provider without rewriting the app. Vendor-specific features are isolated behind small interfaces where practical.

### 12.10 Localization

- US English only for the MVP.
- All interface text is stored in translation files, never hard-coded.
- Dates, times, and units follow the device's locale and time zone; growing zones are USDA zones.

## 13. Security, Privacy, and Legal Compliance

The MVP has no passwords to steal, offers optional two-factor protection that only asks for a second step when it matters, collects the minimum personal data, and launches only after attorney review of its legal documents.

### 13.1 Threat model (summary)

| Threat | Primary controls |
| --- | --- |
| Account takeover | Passwordless sign-in, optional two-factor, step-up for sensitive actions, new-device alerts (13.2) |
| Private-content exposure | Row-level security on every read path, signed media URLs, automated visibility tests (BR-03, BB-ARCH-002) |
| Location exposure | ZIP never stored, GPS stripped from photos, beds never hold addresses (BB-ACCT-003, BB-DATA-022, BB-BED-005) |
| Spam and bot accounts | Rate limits, eligibility gates, reporting (Section 7.7, 13.6) |
| Harmful or illegal media | Screening and CSAM hash matching (Section 8.4) |
| Administrator account compromise | Strong multi-factor, audit logging (13.3) |
| Leaked secrets | No elevated keys in clients, secret scanning in GitHub (BB-ARCH-004, 13.7) |
| Third-party service breach | Minimal data shared, US processing, vendor review (13.9) |

### 13.2 Member authentication and two-factor

**Sign-in methods**

- **BB-SEC-001** Members sign in with Sign in with Apple, Google, or email one-time code. The system shall not store member passwords.
- **BB-SEC-002** Email one-time codes are 6 digits, expire after 10 minutes, are single-use, and are rate limited (at most 5 attempts per code and 5 codes per hour per email).

**Optional two-factor (low friction)**

- **BB-SEC-010** Members may enable two-factor using an authenticator app (TOTP) or, where supported, a passkey. It is optional and off by default.
- **BB-SEC-011** When two-factor is enabled, it is required only when signing in on a new device, not on every app open; trusted devices remain signed in.
- **BB-SEC-012** Members enabling two-factor receive single-use recovery codes and are prompted to save them.
- **BB-SEC-013** Apple and Google sign-ins rely on the provider's own two-factor protection; the app explains this in security settings.

**Step-up and alerts (all members)**

- **BB-SEC-020** Sensitive actions require a fresh verification (a new email code, or the second factor if enabled): changing the sign-in email, enabling or disabling two-factor, requesting a data export, and deleting the account.
- **BB-SEC-021** The system shall email the member when their account is signed in on a new device, with a one-tap "This wasn't me" link that signs out all sessions and locks the account pending recovery.
- **BB-SEC-022** Members can view their active sessions and sign out any or all of them.

### 13.3 Administrator authentication

- **BB-SEC-030** Owner console access requires multi-factor authentication with an authenticator app or hardware security key; SMS is not permitted.
- **BB-SEC-031** Administrator sessions expire after 12 hours of inactivity and are logged (Section 8.10).

### 13.4 Authorization and data protection

- Authorization is enforced on the server through row-level security and Edge Functions (BB-ARCH-001, -002).
- All traffic uses TLS 1.2 or higher; all stored data is encrypted at rest by the providers.
- Session tokens on the device are stored in the platform's secure storage (iOS Keychain, Android Keystore).
- Non-public media is served only through short-lived signed URLs (BB-DATA-023).

### 13.5 Privacy by design

| Principle | Implementation |
| --- | --- |
| Collect the minimum | Email or provider ID, handle, display name, optional avatar and bio, zone and state; no phone number, birthday, gender, or precise location |
| Use for stated purposes only | Data used to run the service; no advertising use or data sale (Section 9.1) |
| Member control | Visibility per Green, export, deletion, notification controls, suggestion controls |
| Transparency | Plain-language privacy policy; accurate App Store privacy labels and Google Play data safety form |
| Retention limits | Section 10.5 |

### 13.6 Abuse-resistant operations

- Rate limits on sign-in codes, account creation per device and network, follows, comments, reports, and uploads.
- New accounts are subject to the eligibility gate for discovery (BB-DISC-030).
- Automated signup protections (for example, device attestation through Apple App Attest and Google Play Integrity) should be added if bot sign-ups appear.

### 13.7 Secure development and vulnerability management

- Before launch, complete a self-assessment against OWASP MASVS Level 1 and record the results (Section 15).
- GitHub dependency scanning and secret scanning enabled on all repositories; critical vulnerabilities fixed within 7 days, high within 30.
- No secrets in source code; secrets held in the hosting providers' secret stores.
- A security contact email is published for responsible disclosure.

### 13.8 Incident response

A short incident response plan is maintained alongside this spec and covers: detection, containment, assessment of what data was affected, notification, recovery, and a written review. Data breaches involving personal information are notified to affected members and regulators within the deadlines required by applicable state breach-notification laws (including New York's SHIELD Act).

### 13.9 Third-party services

Each third-party service that processes member data is listed in a vendor register with: data shared, purpose, processing location, retention, and a link to its data processing terms. Services must meet the US residency rule (Section 10.10).

### 13.10 Legal and regulatory obligations

*Not legal advice; to be confirmed by counsel.*

| Area | Obligation |
| --- | --- |
| Operating entity | Product operated through an LLC or similar entity (to be formed) |
| Terms of service and privacy policy | Drafted from this spec, reviewed by a technology or privacy attorney before public launch |
| State privacy laws | Honor access, correction, export, and deletion requests (for example, California CCPA/CPRA and similar state laws) |
| Age | 18+ only; avoids COPPA obligations for the MVP |
| CSAM reporting | Report to NCMEC as required by federal law (Section 8.4) |
| Copyright | Designated DMCA agent registered with the US Copyright Office; notice-and-takedown process |
| App stores | In-app account deletion, privacy labels, sign in with Apple, content moderation and reporting required for user-generated content apps |
| Affiliate links (later) | FTC disclosure (Section 9.4) |
| Breach notification | State laws, including the NY SHIELD Act |

## 14. Analytics, Measurement, and Learning

Success is measured by how many people garden consistently with Botany Bay, checked against guardrails that catch harm, and informed by feedback from early members who are treated as co-founders of the community.

### 14.1 North-star metric

**Consistent growers:** the number of members who logged at least one Green update in each of the last 4 consecutive weeks.

- It measures the behavior the product exists to support, not attention.
- It connects directly to SO-1 (8 consecutive weeks) and SO-2.
- Seasonality: winter will lower it. It is reported alongside the same period in the prior year once a year of data exists, and dormant Greens with a recorded status change count as an update.

### 14.2 Strategic objective tracking

| Objective | Measure |
| --- | --- |
| SO-1 | Members not invited by the owner or family (no owner-network invite chain) with 8 or more consecutive weeks containing an update |
| SO-2 | Members meeting the SO-1 bar whose invite chain leads back to an SO-1 member |

### 14.3 Supporting metrics

| Stage | Metric |
| --- | --- |
| Acquisition | New members per week, by source (invite link, organic, web page) |
| Activation | Percent of new members who create a Green and post 2 or more updates in their first 14 days |
| Engagement | Updates per active member per week; percent of Greens with an update in the last 30 days |
| Retention | Percent of members still posting at week 4 and week 8 |
| Community | Percent of updates receiving at least one comment; follows between comparable growers |
| Referral | Invites sent, invites accepted, invited members who activate |
| Satisfaction | Feedback survey responses (Section 14.5) |

### 14.4 Guardrail metrics

These detect harmful trade-offs. A guardrail moving the wrong way for 2 consecutive weeks triggers owner review.

| Guardrail | Signals |
| --- | --- |
| Safety | Reports per 1,000 updates; blocks per 1,000 members; time to resolve reports versus Section 8.5 targets |
| Well-being and control | Notification opt-out rate; suggestion dismissals and suggestions-off rate |
| Retention health | 8-week retention of activated members |
| Cost | Monthly operating cost per consistent grower; total versus the $50 ceiling |
| Reliability | Crash-free sessions; sync failures (Section 12) |

Time in app is not tracked as a success measure.

### 14.5 Feedback from members

Early members are helping build the foundation of Botany Bay, and requests for feedback must say so. Feedback copy shall be warm, specific, and sincere, making clear that their comments shape the app, never generic "rate us" wording.

- **BB-FB-001** Profile and settings shall include an always-available **Help Botany Bay grow** entry that opens a free-text form with optional screenshot.
- **BB-FB-002** After a member's 4th week with an update, the app shall once show a two-question survey; the member can dismiss it permanently.
- **BB-FB-003** Every submission receives an acknowledgement, and members are told when a change they suggested ships.

**Draft copy (feedback entry):** "You're one of the first people growing here, and that means you're shaping what Botany Bay becomes. What's working? What's missing? What would make this your garden's home? We read every word."

**Draft survey (week 4):**

1. "How disappointed would you be if Botany Bay went away tomorrow?" (Very / Somewhat / Not really)
2. "If you could change one thing about Botany Bay, what would it be?" (free text)

**Draft thank-you:** "Thank you. Your garden is helping this one grow too."

### 14.6 Event definitions

All events follow Section 10.6 (first-party, pseudonymous, no content). Initial set:

| Event | Key properties |
| --- | --- |
| `account_created` | Sign-in method, source (invite, organic, web), invite chain ID |
| `green_created` | Has species link, has bed, environment, visibility |
| `update_posted` | Photo count, backdated (yes/no), created offline (yes/no) |
| `green_status_changed` | From, to |
| `reminder_created` / `reminder_completed` / `reminder_snoozed` | Reminder type |
| `follow_created` | Target type (member or Green), from suggestion (yes/no) |
| `reaction_added` / `comment_posted` | Reaction type |
| `suggestion_shown` / `suggestion_dismissed` | Comparability model version |
| `share_link_created` / `invite_sent` / `invite_accepted` | Channel |
| `report_submitted` / `block_created` / `mute_created` | Reason category |
| `notification_setting_changed` | Type, on or off |
| `feedback_submitted` | Entry point |
| `sync_failed` | Error class |

### 14.7 Experimentation

No A/B tests in the MVP; user numbers are too small to learn from them. Features are released behind feature flags (Section 16) so they can be enabled for testers first and turned off without an app release.

### 14.8 Reporting

- **BB-AN-001** A weekly owner dashboard shall show the north-star metric, SO-1 and SO-2 progress, supporting and guardrail metrics, and operating cost.
- **BB-AN-002** Metric definitions are owned by the owner and documented here; any change is recorded in the decision log.

## 15. Verification, Validation, and Acceptance

Every requirement is proven by a named test, releases are blocked by a short list of non-negotiable failures, and the product is validated in four widening rings of real growers before public launch.

### 15.1 Requirements traceability

- **BB-VER-001** Every automated test shall include the ID of the requirement it verifies in its name (for example, `BB-UPD-005 queued update syncs once after retry`).
- **BB-VER-002** A script in CI shall generate a traceability matrix from test names, listing each requirement in this spec, its tests, and their latest result, and shall flag requirements with no test.
- **BB-VER-003** Requirements verified by inspection or manual test (for example, usability targets) are recorded in a manual verification log with date, tester, and result.

### 15.2 Test levels

| Level | Scope | Tooling (indicative) |
| --- | --- | --- |
| Unit | Business logic, comparability scoring, date rules | Jest |
| Database and security | Every row-level security policy, for every role and visibility combination | pgTAP or equivalent against a local Supabase |
| Integration | Edge Functions, media pipeline, sync, notifications | Local Supabase and service test doubles |
| End-to-end | Primary journeys UJ-01 to UJ-07 on iOS and Android | Maestro or Detox |
| Performance | Section 12.1 targets; load test to QA-SCALE-02 | Load-testing tool against a staging environment |
| Offline and failure | Airplane-mode capture, interrupted uploads, sync retry, provider outages | End-to-end tests with network conditioning |
| Security | OWASP MASVS Level 1 self-assessment; dependency and secret scanning | Checklist plus GitHub scanning |
| Accessibility | Section 12.7 | Platform accessibility checkers plus manual screen-reader passes |
| Abuse cases | Visibility bypass attempts, report and block flows, rate limits, screening holds | Dedicated test suite |
| Usability | Section 4.9 | Moderated sessions with testers |

### 15.3 Devices

One current iPhone and one older mid-range Android phone, plus iOS simulators and Android emulators covering the oldest supported versions (iOS 16.4, Android 10). No paid device farms for the MVP.

### 15.4 Release-blocking conditions

A build shall not be promoted to the next ring or to the stores if any of the following is true:

1. Any visibility or row-level security test fails.
2. Any known defect can lose or duplicate member data.
3. Crash-free sessions are below 99.5% over the previous 7 days of the current ring.
4. A critical or high security finding is open.
5. Any primary journey fails its usability target (Section 4.3).
6. A required app-store element is missing (account deletion, privacy labels, reporting and blocking).
7. Projected operating cost for the next ring exceeds the $50 ceiling without an owner decision.

### 15.5 Defect severity

| Severity | Definition | Release impact |
| --- | --- | --- |
| Critical | Data loss, private-content exposure, security breach, CSAM handling failure | Blocks; fix immediately |
| High | Core journey broken on a supported device; sync failure without recovery | Blocks |
| Medium | Feature degraded with a workaround | Does not block; tracked |
| Low | Cosmetic or minor | Does not block |

### 15.6 Validation rings and beta program

Validation proceeds through four rings. Each ring has a purpose and an exit gate; a ring may be repeated if its gate is not met.

| Ring | Who | Distribution | Purpose | Exit gate |
| --- | --- | --- | --- | --- |
| 0. Alpha | Owner and family tester | TestFlight internal and Google Play internal testing | Daily use; prove the journal works end to end | 4 weeks of daily use with no critical or high defects |
| 1. Closed beta | 20–30 recruited growers (to retain about 10 active), mix of iOS and Android, several zones | TestFlight external testing and Google Play closed testing, by invitation | Prove value to strangers; find defects; test social features with real content | At least 5 testers post updates in 6 of 8 weeks; blockers clear; survey shows real disappointment if the app went away |
| 2. Open beta | Anyone who finds the public link | TestFlight public link and Google Play open testing | Prove acquisition, invite flow, moderation, and cost at a larger, unpredictable scale | 4–8 weeks stable; guardrails healthy; cost within ceiling; moderation keeping to Section 8.5 targets |
| 3. Public launch (v1.0) | Everyone in the US | App Store and Google Play | Begin measuring SO-1 and SO-2 | Section 15.4 clear |

**Recruiting closed-beta testers.** The owner recruits from gardening communities on Reddit, Instagram, Facebook groups, plant forums, and local garden clubs, targeting people who already post their gardens regularly. Over-recruiting is intentional: journaling suits some gardeners and not others, and attrition itself is a finding to learn from.

**Relation to strategic objectives.** Beta rings validate the product; they do not satisfy SO-1. Members recruited by the owner are part of the owner's network, so SO-1 and SO-2 are measured only from members who arrive after public launch (Section 14.2).

### 15.7 Seasonal timing (target plan)

Garden activity is seasonal, so rings are timed to the growing season rather than only to build progress.

| Period | Activity |
| --- | --- |
| Nov 2026 – Feb 2027 | Build MVP core: journal, beds, reminders, offline sync, visibility, safety basics |
| Mar – Apr 2027 | Ring 0 alpha during seed starting and spring cleanup |
| May – Jul 2027 | Ring 1 closed beta across peak growing season |
| Aug – Sep 2027 | Ring 2 open beta during harvest, which also seeds the showcase with complete Greens |
| Oct – Nov 2027 | Ring 3 public launch, ahead of the December 2027 target |

If the build slips, the preferred fallback is to hold the closed beta for the next spring rather than run it in winter, when outdoor gardens are quiet.

### 15.8 Acceptance

The MVP is accepted for public launch when all MVP requirements have passing verification in the traceability matrix, Section 15.4 is clear, the OWASP MASVS Level 1 self-assessment is recorded, the legal documents have attorney review, and the owner signs off in the decision log.

## 16. Delivery, Operations, and Evolution

One owner and Claude Code deliver Botany Bay through three environments, frequent small releases, automated monitoring, and a spec that lives in the repository and changes only through recorded decisions.

### 16.1 Delivery phases and milestones

The phase plan follows the validation rings and seasonal timing in Sections 15.6 and 15.7.

| Milestone | Contents | Target |
| --- | --- | --- |
| M0 Foundations | LLC formed; Apple and Google developer accounts; repository, CI, environments; spec exported to repo | Nov – Dec 2026 |
| M1 Journal core | Accounts, Greens, beds, updates, offline sync, reminders, visibility | Jan – Feb 2027 |
| M2 Social and safety | Following, feed, reactions, comments, sharing, invites, public web, reporting, screening, owner console | Feb – Mar 2027 |
| M3 Alpha (Ring 0) | Owner and family daily use | Mar – Apr 2027 |
| M4 Closed beta (Ring 1) | Recruited growers; discovery and comparability tuning | May – Jul 2027 |
| M5 Open beta (Ring 2) | Public test links; legal review complete | Aug – Sep 2027 |
| M6 Public launch (Ring 3) | Store release v1.0 | Oct – Nov 2027 |

### 16.2 Critical-path dependencies

- **Business entity before store accounts.** Registering the Apple and Google developer accounts as an organization requires the LLC and a free D-U-N-S number, which can take up to 30 days.
- **Google Play testing rule.** New *personal* Google Play accounts must run a closed test with at least 12 testers opted in for 14 continuous days before applying for production access. An organization account is exempt. If a personal account is used, the closed beta must keep at least 12 Android testers opted in continuously, and losing one resets the 14 days.
- **Attorney review** of terms and privacy policy before the open beta (Section 13.10).
- **DMCA agent registration** before the open beta.

### 16.3 Environments

| Environment | Purpose | Data |
| --- | --- | --- |
| Local | Development and automated tests (local Supabase) | Synthetic only |
| Staging | Pre-release verification, performance tests, beta builds' backend during alpha | Synthetic and test accounts |
| Production | Live members | Real data; access per Section 13 |

Staging and production are separate Supabase projects and separate storage buckets. Production data is never copied into staging.

### 16.4 Continuous integration and delivery

- Every pull request runs lint, type checks, unit, database and security (row-level security), and integration tests, plus the traceability report (BB-VER-002). Merges are blocked on failure.
- End-to-end tests run on every release candidate.
- Builds and store submissions use Expo EAS; database migrations deploy through versioned scripts (BB-DATA-060).

### 16.5 Release cadence and versioning

- **Over-the-air updates** for JavaScript-only fixes, after passing CI, within store rules.
- **Store releases** roughly monthly, or sooner for critical fixes.
- **Supported versions:** the current and previous store version. Older versions receive a forced-update prompt.
- Every release has release notes written for members, and a rollback plan.

### 16.6 Configuration and feature flags

- New features ship behind feature flags, enabled for testers before everyone (Section 14.7).
- Flags and thresholds (screening sensitivity, comparability weights, eligibility gates) are configuration, changeable without an app release, with every change logged.

### 16.7 Database migrations and rollback

- Migrations are backward compatible with supported app versions; destructive changes happen in two steps (stop using, then remove in a later release).
- Every migration is tested against a restored copy of the staging database before production.
- A failed release is rolled back by reverting the over-the-air update or halting a staged store rollout; data migrations include a documented reverse path where feasible.

### 16.8 Monitoring, alerting, and incident response

- External uptime checks on the backend and public web; crash and error reporting; cost alerts at the $40 review trigger.
- Alerts go to the owner by push notification and email.
- **Owner availability:** the owner has periods without phone access (workdays, military duty). During those times, automated responses acknowledge member reports and support email, the status of known outages is posted in the app and on the web, and the owner follows up within 24 hours. This aligns with the 24-hour target for severe reports (Section 8.5).
- Incidents follow the plan in Section 13.8 and end with a short written review.

### 16.9 Support

- A support email and the in-app feedback entry (BB-FB-001).
- Automated acknowledgement on receipt; human follow-up within 24 hours.
- A short help page covering sign-in, visibility, export, and deletion.

### 16.10 Capacity and cost management

- Monthly review of usage against Section 12.2 limits and costs against Section 9.5.
- Before any limit is reached at 70%, the owner decides whether to optimize, upgrade a service tier, or gate sign-ups.

### 16.11 App-store distribution

- Apple App Store and Google Play listings with screenshots, accurate privacy labels and data safety form, content rating, and support and privacy URLs.
- Store review requirements for user-generated content apps: reporting, blocking, moderation, published community standards, and in-app account deletion.
- Staged rollouts on Google Play and phased release on the App Store for every update.

### 16.12 Technical debt and maintenance

- Dependencies updated monthly; Expo SDK upgraded at least twice a year.
- Known shortcuts are logged as technical-debt items with an owner decision on when to pay them down.
- Supported OS minimums (Section 12.6) are reviewed annually.

### 16.13 Specification maintenance and change control

- This document is the source of truth. A Markdown export is committed to the repository (for example, `docs/spec.md`) so AI coding agents always work from the current requirements; the export is refreshed whenever this document changes.
- Any change to a requirement, scope, or threshold is made by owner decision and recorded in the decision log with its rationale.
- Requirement IDs are stable and never reused (Document control).

### 16.14 Roadmap governance

After launch, the roadmap is reviewed monthly using member feedback (Section 14.5), metrics and guardrails (Section 14), and the prioritization criteria in Section 3.7.

### 16.15 Retirement and end of life

If Botany Bay is shut down, members receive at least 90 days' notice, export remains available throughout, and all personal data is erased at shutdown according to Section 10.5.

## Appendices

### Appendix A. Glossary

| Term | Meaning |
| --- | --- |
| Green | A single plant or planting documented over time (formerly "grow") |
| Grow bed | Optional named container for one or more Greens, with an environment |
| Update | A dated entry on a Green: photos, note, or both |
| Grow date / posted timestamp | When something happened in the garden / when it was recorded in the app |
| Documenter / Learner / Pro | Personas (Section 2.2) |
| Comparability | How relevant one Green is to another (Section 7.2) |
| Consistent grower | Member with an update in each of the last 4 weeks (north-star metric) |
| Ring | A stage of validation from alpha to public launch (Section 15.6) |
| Row-level security | Database rules that decide which rows each user may read or write |

### Appendix B. Decision log (owner decisions to date)

| ID | Decision | Section |
| --- | --- | --- |
| D-01 | The Green is the core unit of value (named in D-24) | 1.5 |
| D-02 | Serious hobbyists are the primary segment | 1.6 |
| D-03 | iOS and Android, no web client, US only for MVP | 1.6 |
| D-04 | Bootstrapped, self-sustaining product | 1.9 |
| D-05 | Cannabis and controlled fungi not yet allowed; neutral wording | 2.4, 8.2 |
| D-06 | 18+ only for MVP | 2.5 |
| D-07 | Public Green pages and a showcase on the web | 3.2 |
| D-08 | No direct messages in MVP; chat later | 3.5 |
| D-09 | Care reminders in MVP | 3.2 |
| D-10 | App opens to My Garden; calm, clean style | 4.1 |
| D-11 | Offline capture and sync in MVP | 4.6 |
| D-12 | No private accounts in MVP | 5.2 |
| D-13 | Photos only, up to 10 per update; backdating allowed | 5.2, 5.5 |
| D-14 | Grow beds as optional containers; plant nickname | 6.3, 6.4 |
| D-15 | Content displayed and used in marketing only while account active; marketing opt-in | 6.6 |
| D-16 | Ranking rewards consistency, not popularity; failures eligible | 7.3, 7.4 |
| D-17 | No advertising; revenue priority order set | 9.2 |
| D-18 | $50 per month pre-revenue cost ceiling | 9.5 |
| D-19 | React Native with Expo, Supabase, Cloudflare R2, GitHub | 11.5 |
| D-20 | Passwordless sign-in with optional low-friction two-factor | 13.2 |
| D-21 | Operate through an LLC or similar; attorney review before open beta | 13.10 |
| D-22 | North-star metric: consistent growers | 14.1 |
| D-23 | Four validation rings timed to the growing season | 15.6, 15.7 |
| D-24 | "Green" replaces "grow" as the name of the core unit; requirement IDs become BB-GREEN-nnn | 1.5 |
| D-25 | Minimum iOS version is 16.4, the lowest that Expo SDK 58 supports | 12.6, 15.3 |

### Appendix C. Open questions

| ID | Question | Needed by |
| --- | --- | --- |
| Q-01 | Resolved: the core unit is named "Green" (D-24) | Before M2 (interface copy) |
| Q-02 | Image-screening and CSAM-matching vendors | M2 |
| Q-03 | Name for the Plus subscription | Phase 3 |
| Q-04 | Print-on-demand partner for yearbooks | Phase 3 |
| Q-05 | Exact comparability weights | Tuned during M4 |
| Q-06 | Media-authenticity approach (Section 6.8) | Phase 3 or later |

### Appendix D. Risk register (top risks)

| ID | Risk | Likelihood | Impact | Mitigation | Owner |
| --- | --- | --- | --- | --- | --- |
| R-01 | Too few growers adopt journaling | Medium | High | Over-recruit beta; single-user value first; feedback loop | Owner |
| R-02 | Private content exposed by a visibility bug | Low | Critical | Row-level security, 100% visibility test coverage, release blocker | Owner |
| R-03 | Solo capacity insufficient for build and moderation | Medium | High | Narrow MVP scope, automation, managed services, seasonal fallback | Owner |
| R-04 | Costs exceed $50 ceiling | Medium | Medium | Cost alerts, R2 media, compression, review trigger | Owner |
| R-05 | Harmful content during open beta | Medium | High | Screening, auto-hide, enforcement ladder, 24-hour follow-up | Owner |
| R-06 | Store rejection or delays | Medium | Medium | Store requirements checklist, organization accounts, closed testing | Owner |
| R-07 | Data loss in offline sync | Low | Critical | Client IDs, idempotent sync, dedicated tests, release blocker | Owner |
| R-08 | Seasonal timing missed | Medium | Medium | Hold beta for next spring rather than run it in winter | Owner |
