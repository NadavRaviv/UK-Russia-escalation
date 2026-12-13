# UK–Russia escalation timeline, Feb–Dec 2026

An open-source-intelligence audit of 72 dated events on the British–Russian thread, presented as a single self-contained HTML page in English and Hebrew.

The page exists to test a hypothesis, not to assert it: that British military involvement in Ukraine — in particular concealed drone strikes on Russian territory — forms part of an undisclosed shift in defence posture. Everything below is written so a reader can check that hypothesis against the record and find it wanting if it deserves to be.

## Design skills (Hallmark + motion)

**[Hallmark](https://github.com/Nutlope/hallmark)** is the default design skill for this repo (layout, typography, anti-slop UI). Cursor loads it via `.cursor/rules/hallmark-design.mdc`. UK–Russia pages share tokens in `uk-russia-tokens.css`.

Install or refresh Hallmark:

```bash
npx skills add nutlope/hallmark
```

Use the same command in **other repositories** where you want Hallmark; copy `.cursor/rules/hallmark-design.mdc` (or adapt it) so agents always read `.agents/skills/hallmark/SKILL.md` before UI work.

This repo also includes [Emil Kowalski’s agent skills](https://github.com/emilkowalski/skills) under `.agents/skills/` (design engineering, `animate`, animation review). Refresh them with:

```bash
npx skills@latest add emilkowalski/skills
```

## Running it

Open `uk-russia-merged-timeline.html` in a browser. There is no build step and no dependency beyond Google Fonts, loaded from a CDN — so the page needs network access for its typefaces, and every visitor makes a request to Google. Self-host the fonts or swap in a system stack if that matters for your deployment.

## Netlify deploy

`netlify.toml` publishes the repo root (static HTML, no build). Link once, then deploy:

```bash
npx netlify login
npx netlify link --git-remote-url https://github.com/NadavRaviv/UK-Russia-escalation
npx netlify deploy --prod
```

**GitHub Actions:** add repository secrets `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID`, then pushes to `main` run `.github/workflows/netlify.yml` (same static publish as `netlify.toml`). The workflow writes the **production URL** to the job summary.

If the site is connected to Git in the Netlify dashboard, pushes to `main` can also trigger automatic production deploys without the workflow.

## GitHub Pages deploy

Pushes to `main` run `.github/workflows/pages.yml` and publish the static site (includes `uk-russia-tokens.css`).

**One-time setup (repo owner):** GitHub → **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Live URL after the first successful run: **https://nadavraviv.github.io/UK-Russia-escalation/**

If the workflow fails with a Pages permission error, re-enable Pages in Settings and ensure Actions is allowed to deploy to the `github-pages` environment.

## What is on the page

**72 events**, 1 February to 12 December 2026. 29 Russian, 41 British or western, 2 third-party (both American). 45 distinct source domains; 26 rows carry two sources; 3 rows carry three; 2 rows carry four; 1 row carries none.

Three encodings, deliberately kept separate:

| Encoding | Carries | Values |
|---|---|---|
| Flag in the marker | Who acted | Union flag, Russian tricolour, Stars and Stripes |
| Ring colour | Whether Britain is the named object | red (61 rows), green (11 rows) |
| Band card | How directly Britain is named | four levels, 17 / 37 / 10 / 8 rows |

Reading two of them as one thing is the main way to misread the page.

## The colour rule

**Red — direct link.** The event names Britain, or acts against British ships, staff, territory or equipment.

**Green — no direct link.** The documented driver lies elsewhere: Ukraine broadly, NATO, Washington, or a domestic British matter. Any British connection is inferred rather than stated.

This is a test about the *target* of a signal, not its *direction*. A Russian statement that de-escalates still codes red if it is about Britain — the 1 September row, where Moscow calls the ambassador's departure routine, is exactly that case. **The red count is not an escalation score.**

Two earlier timelines fed this one and graded on different definitions. The British-side set coded for a link to the escalation thesis; the Russian-side set coded for whether a signal named Britain. Those are different questions, and only the second can be checked against a source rather than against a hypothesis. The merged set applies the second rule throughout. No row changed grade under it.

## The bands

The one axis here that is a judgement rather than a fact on the record. The test is how explicitly Britain is the object of a signal — *not* how alarming the content is. The top band adds a second cut: the named object sits under a strike threat or a concealed act.

1. **Britain not named** (17 rows, 1 Feb – 2 Dec) — background, structural, or deliberately concealed. The 27 July decree (No. 526, in force 1 August) and the 28 September decree sit here: each raises an authorised ceiling on the Russian armed forces, and neither names Britain. The 14 July risk register and resilience report, the 22 October Be Ready launch and the 7 November Black Sky disclosure sit here too: each is British civil preparedness, and none names a British object under a strike threat. The 2 December sanctions bulletin sits here too: the UK designates 1 individual and 16 entities under the Russia regime (IDs RUS3812 to RUS3828). The bulletin lists names and IDs only, and it names no British object.
2. **Britain named, routine** (37 rows, 12 Feb – 10 Dec) — diplomatic and naval friction inside ordinary statecraft. Notified gunnery and diplomat rows stay here. So do the two 16 September British military-leadership statements, and the 26 September report of drone sightings over nuclear sites. That row names Britain and treats the sightings as surveillance friction: no strike target is declared, and the Russia link is an expert's view, not an official attribution. The 1 October sanctions package sits here as well: it names Russia, and the act is a legal measure rather than a strike threat. The 14 October sortie sits here too: an unarmed RAF Protector RG1 flew its first operational sorties in UK airspace, tracking Russian warships in the Channel alongside Royal Navy ships and helicopters. The MoD disclosed the flights on 31 October; the row sits on 14 October, the only dated Protector sortie cited in a parliamentary answer. No strike target is named. The 22 October monitoring sits here too: an MQ-9 Reaper from RAF Waddington and HMS Tyne watched the naval tanker Valentin Rykov and the destroyer Neustrashimy near the Neart na Gaoithe and Galloper wind farms, and the MoD played down any interference with infrastructure. The same day sits the cable-powers paper: orders to telecoms firms and entry to landing stations, proposed because of fears of Russian interference, and still a legal measure rather than a strike threat. The unconfirmed 25 August Telegraph report sits here as well: it names Britain and a Russia threat, and the claimed act is an instruction to accelerate home-defence planning, not a named strike target. The 30 October row sits here as well: Russia's Ministry of Defence weekly summary names two British Storm Shadow missiles as intercepted, states no consequence, and names no British object under a strike threat. No date or location is given for those intercepts, and the claim is unverified. The 10 November signing sits here too: the UK and its nine JEF partners signed the Royal Navy-led Northern Navies Initiative aboard HMS Prince of Wales in Oslo. The official text does not name Russia; it says the first phase of Atlantic Net will detect hostile underwater activity. Portsmouth News and the Financial Times supply the Russia framing. The act is planning and training, not a strike threat. The 12 November package sits here too: the Foreign Office and No 10 make 20 new designations and one variation under the Russia sanctions regulations, covering nine entities and eleven ships, with asset freezes, trust-services and director bans, and port bans with detention powers for the ships. No 10 says the UK is the first country to sanction all ten of Russia's biggest oil producers. The announcement is made as the Prime Minister arrives at the European Political Community summit in Dublin. The act is a legal measure, not a strike threat. The military-aid rows of 12 February, 24 February, 27 March, 15 April, 5 June, 18 June, 8 September, 17 November, 21 November, 24 November and 7 December sit here too: each names Russia, and none names a British object under a strike threat. The 26 November letters sit here too: the MoD writes to about 100,000 strategic reservists asking them to update contact, job and skills details and offering voluntary training. It is not a call-up, and it names no British object under a strike threat. The 7 April, 13 July and 23 July rows sit here too. On 7 April the NCSC exposes GRU Unit 26165 for a router and DNS campaign running since 2024, and names no confirmed UK victim. On 13 July the NCSC and allies warn on FSB Centre 16, and the UK and EU issue their first joint cyber-sanctions package and attribute the failed December 2025 attack on Poland’s energy grid. On 23 July the NCSC and partners expose LAUNDRY BEAR’s zero-click phishing of Zimbra, with no confirmed UK victim stated. Each names Russia. Each is an exposure or a legal measure, not a strike threat. The 3 December row sits here too: Portsmouth News, reporting The Times on 2 December, says HMS Tyne, HMS Severn and HMS Mersey have been affected by GPS jamming this year while monitoring Russian warships. Lieutenant Commander Sam Fields, commanding HMS Tyne, said that is what they think, and that it is for other people to decide on the source. He would not say whether it came from a particular vessel. The article does not date individual jamming incidents, and the UK government has not officially attributed the jamming to Russia. Britain is named, and no strike target is named. The 4 December row sits here too: the Ministry of Defence announces on 3 December that Norway has chosen UK-built AW101-600 helicopters to operate alongside the British-made Type 26 frigates the UK will supply under the £10 billion deal announced last year. They will be built at Leonardo in Yeovil and will support 2,000 jobs in South-West England. GOV.UK says the choice strengthens the two countries' ability to hunt Russian submarines and deter Russia in the High North and North Atlantic. It was announced as Defence Secretary Wes Streeting met Norwegian Defence Minister Tore O. Sandvik at Lunna House in Shetland on the first anniversary of the Lunna House Agreement. A procurement decision. The tracker dates the row 4 December. Britain is named, and no strike target is named. The 7 December row sits here too: Prime Minister Andy Burnham announces a “significant package” of new Storm Shadow long-range missiles for Ukraine, with deliveries starting in January 2027. He announces it at the International Crimea Platform parliamentary summit in London, the day he meets President Zelenskyy in Downing Street. In the Commons, Defence Secretary Wes Streeting calls it a “direct response to Putin’s attempts to divide and deter Ukraine’s allies” and says the number of missiles will not be disclosed. The UK has supplied Storm Shadow since 2023. Britain is named, and no strike target is named. The 8 December row sits here too: OFSI (HM Treasury) fines the Russell School Trust, which runs Royal Russell School in Croydon, £140,000 for breaching Russia sanctions. The school took 10 payments totalling £192,039.87 between 17 June 2020 and 24 April 2024, understood to be fees for the children of Dmitrii Ovsiannikov, a UK-designated former governor of Sevastopol who was jailed for sanctions breaches. A family member paid the fees. The penalty was imposed on 17 November and published on 8 December, when Chancellor John Healey announced it at Treasury questions. The school settled, and the fine was discounted for cooperation, but it disputes OFSI's interpretation. A legal measure, not a strike threat. Britain is named, and no strike target is named. The 10 December row sits here too: UK authorities are seeking crypto wallet and account freezing orders against £2.35 million ($3.1 million) in cryptoassets suspected of helping Russian criminals evade sanctions and fund the war in Ukraine. Bloomberg reported it on 10 December, via Mint. The assets were identified through Operation Ironledger, a four-day operation at the Treasury in May coordinated by the National Crime Agency, OFSI and the Metropolitan Police through the Crypto Cash Fusion Cell, which traced more than 100 suspicious crypto transactions, including exchanges linked to the sanctioned A7 network. The freezing orders are being sought and have not yet been confirmed as granted. A legal measure, not a strike threat. Britain is named, and no strike target is named.
3. **A consequence is stated** (10 rows, 16 Jul – 12 Dec) — Britain is warned it will pay, nothing specific named as at risk. The 29 September post from the London embassy sits here: any British or NATO military action against Russian territory would be met with "all means... including nuclear weapons," and no British object is named. The 16 July Gripen funding and the 18 November long-range strike drones sit here as well: each states what the weapons are for — ground strikes from the jets, and hits on military production sites far behind the front — and neither names a British object. The 12 December row sits here too: The Sunday Times, with INPACT (All Eyes on Wagner) and Dossier Center, published reporting on over 400 leaked “Politology Files”. The files show Politology — linked by the investigation to Russia’s SVR foreign intelligence service — running an “Anti-British Campaign” in Kenya aimed at BATUK (British Army Training Unit Kenya) and the renewal of the UK–Kenya Defence Cooperation Agreement, active from at least August 2025. Methods documented include forgeries (a fake Kenya Horn Hub sex-tourism site, manufactured WhatsApp screenshots of British soldiers, doctored Epstein files), paid social media accounts (16 X accounts, 1,000+ posts, 6M+ views), lobbying Kenyan MPs, close to $20,000 to arrange and promote a picket at an Agnes Wanjiru court hearing, and $900 for an anti-BATUK mural near Uhuru Park in Nairobi. Attribution comes from leaked documents analysed by journalists rather than the UK government: there is no UK government response or attribution. Several Kenyans named in the investigation deny payment or coordination.
4. **A specific object, hostile or concealed** (8 rows, 9 Apr – 1 Dec) — a particular British thing is named as the object (a factory, a military site, a stretch of UK water, or a named person) and the act is a strike threat or concealment. The set is the 9 April submarine operation, the 25 August factory remark, the 27 August military-targets warning, Putin's 2 September refusal to rule British sites out, the 6 September AIS handshake, the 10 September Swindon sabotage charge, and the 13 September strike that Johnson's diplomatic train had just left. The 1 December row sits here too: fragments from an overnight Russian attack on Kyiv hit the British Ambassador's Residence. The damage was minor, no staff were hurt, the residence is in Ukraine rather than on British soil, and it was not named in advance as a target.

The consequence of defining bands this way: an unannounced Russian nuclear exercise and an unannounced CIA trip to Moscow both sit in band 1, because neither names Britain, though both are more alarming than a diplomat expulsion in band 2. That is the rule working as intended, not a misfiling.

Note also that bands 2, 3 and 4 are entirely red and band 1 holds all eleven green rows, plus six red ones. The band axis and the colour axis are measuring closely related things, so the bands add less independent information than four separate cards imply.

## The domains

A separate judgement from the bands: what kind of object is in play. Six cards. The test is the main subject of the row. A price tag on a weapons transfer, or a sanctions motive attached to an act at sea, stays on the card for that act.

1. **War infra** (24 rows, 5 Feb – 7 Dec) — offline army systems and the plants that make them. 5 Russian, 18 British, 1 American. UK weapons, munitions and military-training transfers to Ukraine sit on this card, because they raise Britain’s contribution against Russia. Two earlier packages stayed here: 15 April (at least 120,000 drones; the £752 million sum belongs to 18 June, not to that announcement) and 24 August (Storm Shadow); 27 July (Stone Cloak jammer IP) and 3 December (GPS jamming of Royal Navy patrol ships) moved to Cyber & digital infra so this card stays physical/offline war infrastructure. Added from GOV.UK releases: 12 February (over £500 million in air defence, including 1,000 Lightweight Multirole Missiles and Rapid Ranger production), 24 February (helicopter-instructor training and military medical mentoring; the same day’s energy grant and humanitarian cash are not on the row), 27 March (a further £100 million for air defence), 5 June (Operation Interflex’s move to specialist training), 18 June (£752 million: 150,000 Ukrainian-produced drones and more than 350 air-defence missiles and radars), 16 July (€300 million toward 16 Gripen E jets by 2029), 8 September (£100 million for Patriot missiles, plus tens of thousands of artillery rounds), 17 November (£240 million: more than 1,000 short-range missiles and more than a dozen radars), 18 November (£260 million: more than 1,000 long-range strike drones, some beyond 1,000 km), and 21 November (agreements to produce Ukrainian-designed strike drones in Britain for Ukraine’s armed forces, and to let Ukraine set up its own production sites in Britain; no new money, quantities, sites, firms or start dates), and 24 November (more RapidRanger air-defence launchers, made by Thales in Belfast, with no number or value given). The 26 November letters sit on this card too: signed by the three service chiefs, they go to about 100,000 strategic reservists in the Army, Navy and RAF, ask for updated contact, job and skills details, and offer voluntary training. It is not a call-up. The sources are The Times and The Telegraph. The 4 December row sits on this card too: Norway has chosen UK-built AW101-600 helicopters to hunt Russian submarines, to be built at Leonardo in Yeovil and to operate alongside the British-made Type 26 frigates the UK will supply. The source is GOV.UK. The announcement is 3 December; the tracker dates the row 4 December. The 7 December row sits on this card too: the UK sends Ukraine a new package of Storm Shadow long-range missiles, with deliveries starting in January 2027. The number of missiles is not disclosed. The UK has supplied Storm Shadow since 2023. The sources are GOV.UK, the BBC and the Guardian.
2. **War zones** (18 rows, 17 Feb – 1 Dec) — military geography: a front, a base, a stretch of water. 13 Russian, 4 British, 1 American. The 6 September AIS handshake stays here: the logged act is the identity swap off the British Isles. The 14 October Protector sortie stays here too: the logged act is surveillance of Russian warships in the Channel, and no civil site is the object. The 30 October Storm Shadow intercept claim stays here too: the logged act is an air-defence tally in the war, and no place is named. The 10 November Northern Navies Initiative stays here too: the logged act is a naval agreement across the North Atlantic, High North and Baltic, and no civil site is the object. The 1 December row sits here too: fragments from a Russian attack on Kyiv hit the British Ambassador's Residence. The logged act is a strike in the war.
3. **Civil infra** (6 rows, ~1 Feb – 7 Nov) — physical civilian systems: airports, courts, energy plants, wind farms and emergency radio. 2 Russian, 4 British. The February refinery strikes and their 15 August disclosure, the NATS outage, the Swindon court case, the 22 October wind-farm monitoring and the 7 November Black Sky radio plan sit here. The 7 April router-and-DNS advisory, the 23 July Zimbra advisory and the 22 October telecoms cable-powers paper moved to Cyber & digital infra.
4. **Civil zone** (12 rows, 30 Mar – 22 Oct) — cities and diplomatic space. 7 Russian, 5 British. The 14 July risk register and resilience report, the unconfirmed 25 August home-defence report and the 22 October Be Ready launch sit here. No strike on London buildings is in this set.
5. **Money & sanctions** (6 rows, 13 Jul – 10 Dec) — sanctions packages, asset freezes, designations, enforcement, and other financial measures between Britain and Russia. The 1 October row is the Foreign Office package of 31 measures. The 12 November row is 20 new designations and one variation: nine entities, including Russian oil and energy producers and three UAE traders, and eleven ships, with asset freezes, trust-services and director bans, and port bans with detention powers. The 13 July row stays here because the headline act is the UK and EU’s first joint cyber-sanctions package: 24 individuals and entities, published with the FSB Centre 16 advisory and the attribution of the failed December 2025 attack on Poland’s energy grid. The 2 December row designates 1 individual and 16 entities (IDs RUS3812 to RUS3828). The bulletin lists names and IDs only: the entities named in it include Bureau 1440 and its subsidiary FAB Rassvet, Gazprom Space Systems, Vremya-Ch, 5S Group, Geofizika Cosmos, Uralredmet and Maison du Commerce du Togo, and the individual is Maksim Filchenkov (RUS3815). The 8 December row is an OFSI monetary penalty: £140,000 on the Russell School Trust, which runs Royal Russell School in Croydon, for breaching Russia sanctions. The school took 10 payments totalling £192,039.87 between 17 June 2020 and 24 April 2024, understood to be fees for the children of Dmitrii Ovsiannikov, a UK-designated former governor of Sevastopol who was jailed for sanctions breaches. A family member paid the fees. The penalty was imposed on 17 November and published on 8 December, when Chancellor John Healey announced it at Treasury questions. The school settled, and the fine was discounted for cooperation, but it disputes OFSI's interpretation. The sources are GOV.UK and the Guardian. The 10 December row is freezing orders being sought, not yet confirmed as granted, against £2.35 million ($3.1 million) in cryptoassets suspected of helping Russian criminals evade sanctions and fund the war in Ukraine. The assets were identified through Operation Ironledger, a four-day operation at the Treasury in May coordinated by the National Crime Agency, OFSI and the Metropolitan Police through the Crypto Cash Fusion Cell, which traced more than 100 suspicious crypto transactions, including exchanges linked to the sanctioned A7 network. Bloomberg reported it on 10 December. The source is Mint. 6 British.
6. **Cyber & digital infra** (6 rows, 7 Apr – 12 Dec) — cyber campaigns, electronic warfare, and digital or telecoms infrastructure, both military and civilian. 2 Russian, 4 British. Two rows moved from War infra: 27 July (Stone Cloak EW jammer IP transfer and Project Brakestop telemetry) and 3 December (GPS jamming of HMS Tyne, HMS Severn and HMS Mersey while monitoring Russian warships). Three rows moved from Civil infra: 7 April (NCSC exposure of GRU Unit 26165 hijacking routers and DNS), 23 July (NCSC and partners exposing LAUNDRY BEAR’s zero-click phishing of Zimbra), and 22 October (proposed emergency powers over undersea telecoms cables and landing stations, excluding energy pipelines). The 12 December row sits here too: The Sunday Times, with INPACT (All Eyes on Wagner) and Dossier Center, published reporting on over 400 leaked “Politology Files”. The files show Politology — linked by the investigation to Russia’s SVR foreign intelligence service — running an “Anti-British Campaign” in Kenya aimed at BATUK (British Army Training Unit Kenya) and the renewal of the UK–Kenya Defence Cooperation Agreement, active from at least August 2025. Methods documented include forgeries (a fake Kenya Horn Hub sex-tourism site, manufactured WhatsApp screenshots of British soldiers, doctored Epstein files), paid social media accounts (16 X accounts, 1,000+ posts, 6M+ views), lobbying Kenyan MPs, close to $20,000 to arrange and promote a picket at an Agnes Wanjiru court hearing, and $900 for an anti-BATUK mural near Uhuru Park in Nairobi. Attribution comes from leaked documents analysed by journalists rather than the UK government: there is no UK government response or attribution. Several Kenyans named in the investigation deny payment or coordination. The sources are The Sunday Times and All Eyes on Wagner.

## Sourcing standard

- **Verifiability over completeness.** Claims that could not be confirmed were dropped rather than kept with a caveat.
- **Primary over syndicated** where both exist. Several rows carry two sources because a better original was found later.
- **State media is labelled as such** (TASS).
- **Second-hand reporting is labelled as such** (FITSNews).
- **One row has no source.** The 6 August UK–Ukraine defence talks are marked as unsourced rather than attached to something adjacent.

### Dropped candidates

- A reported North Korean missile strike on Kyiv, 19–20 August 2026 — single outlet, second hand.
- A GRU-signature explosive drone found near a Ukrainian cargo aircraft in Germany, 27 August 2026 — single outlet, second hand.
- A Telegraph report of 8 August 2026 — could not be confirmed.
- A Russian munition detonating on Polish territory, 29 July 2026 — removed as not relevant to the British thread. Its removal cost the set one of its stronger green examples, which is worth knowing when reading how thin the green side now looks.
- 15 July 2026, first deliveries of British-made artillery barrels under a £61 million contract for 150 barrels. The contract was announced by President Zelenskyy last year, before this window. Not added; needs a check on whether a delivery milestone of an earlier contract belongs here. Source: [GOV.UK](https://www.gov.uk/government/news/first-british-made-artillery-barrels-delivered-to-ukraine).
- 28 October 2026, £500 million for winter air defence inside a £10 billion economic and military package. No weapon is named. The sum is itemised on 17 November (£240 million) and 18 November (£260 million), so a separate row would count it twice. Source: [GOV.UK](https://www.gov.uk/government/news/uk-boosts-support-to-ukraine-with-10-billion-package).
- 13 July 2026, UK participation in the €90 billion Ukraine Support Loan so that UK defence firms can bid for contracts. Financing access, not a weapons package. Source: the [UK support to Ukraine factsheet](https://www.gov.uk/government/publications/uk-support-to-ukraine-factsheet/uk-support-to-ukraine-factsheet).
- 17 December 2025, a £600 million air-defence package including counter-drone turrets, RAVEN and GRAVEHAWK. Before 1 February 2026.
- 17 November 2026, a Letter of Intent with Sweden and Ukraine on Gripen jets. It commits to a principle and follows the 16 July €300 million package, so it is not a second row.

### Unresolved date conflicts

Kept visible rather than silently resolved:

- Fedorov's remark on British factories: CBS dates it 25 August, the Independent to around the 24th. On the earlier dating it falls the same day as the Kyiv announcement rather than after it, which weakens any sequential reading.
- The CIA trip to Moscow: the Guardian says Tuesday, other outlets Wednesday.
- The embassy warning: logged 17 August, carried by Reuters on the 18th.
- The Sarmat launch: Defense News 12 May, GlobalSecurity 13 May.

## Known limits

**Interval compression is partly an artefact of observation.** Mean gap between events is 7.0 days from February to 15 August and 3.0 days after. Some of that is real, but early rows are month-level estimates and structural events reported once, while late rows are discrete statements logged the day they were made. Attention rose after 15 August and the observation rate rose with it. Any timeline built from news crowds at its own end.

**Three rows carry approximate dates**, marked `~`. Intervals touching them are approximate too.

**Three rows are dated to disclosure rather than to the act.** The submarine operation ran over a month before 9 April and sits on the day Britain revealed it. The drone strikes run the other way — dated to February, with the August disclosure logged as a separate row. They cannot be compared without that in mind. The 7 November Black Sky row sits on the BBC report of a plan that already existed.

**Two rows rest on anonymous sourcing** from a single originating outlet. One is 26 August, Kremlin sources via Bloomberg. The other is 25 August, the Telegraph report that the Cabinet Office was told to accelerate home defence. That row is marked unconfirmed in both languages. The 14 July implementation report had already committed, on the record, to accelerating the programme, updating war books, and a national exercise in 2027; the Telegraph row is what that paper adds on top.

**Adjacency is not causation.** The gap badges measure elapsed time between logged events. They do not claim one caused the next.

**Absence is absence from the reporting.** The April drone package and the July jammer transfer drew no logged Russian response. That may mean no response occurred, or that none was captured.

**Live timestamps drift.** Relative times are computed from the visitor's browser clock, which suits a working document checked daily but not a fixed published artefact. Pin a reference date instead of `new Date()` if this is going up as a snapshot.

**The Union flag is simplified** at 18px — the diagonal counterchange is not rendered.

## Editing

Everything is in the one file. Events live in the `EVENTS` array; each row carries `date`, optional `approx`, `side` (`uk` / `ru` / `ot`), `rag` (`r` / `g`), `band` (1–4), `domain` (1–6), a `sources` array, and `en` / `he` objects holding `label`, `short`, `title` and `why`.

Statistics in the summary panel — mean gaps, counts, side split, band totals — are **hard-coded strings**, not computed. Adding or removing a row means recomputing them by hand or they will quietly go wrong.

## Provenance

Built with Claude (Anthropic). The flag graphics are original SVG renderings of public-domain designs. Quotations from news sources are short fragments under fair-dealing; the substance of every row is paraphrased, and the links go to the originals.

## Redesign options

`redesign-options/` holds five static, mobile-first redesign prototypes with Unsplash photography. Open `redesign-options/index.html` to compare them. They read the same 72 events through `redesign-options/options-data.js`, which is generated from the live page: run `node redesign-options/build-data.mjs` after editing `EVENTS` or the translations. The live tracker is unchanged.
