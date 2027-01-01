# Content plan

The working queue for the OD Wiki: the full Organization Development universe, about 1,100 entries. Target: complete by summer 2027.

## How runs choose what to build

Runs do not choose by hand. `npm run workflow -- pick` applies the order below and returns the batch (see `docs/workflow.md`).

1. Run `npm run links`. Build every **most-wanted page** in `docs/link-report.md` first: pages that published entries already point to. Ties are ranked by position in this plan, so fundamentals come first. Clear this list before anything else.
2. Then build **Phase 0: Core**, top to bottom. Keep new links to unbuilt pages to the ones that genuinely matter: each becomes a page the next run must build.
3. Fill the rest of the batch from the phases below, top to bottom.
4. Publish what can be sourced and record the rest as gaps (CLAUDE.md, hard rule 9). Skip an item only if it cannot be sourced to standard. List it under "Skipped" with the reason.
5. An item may be renamed (better slug or title) if sources show a more accurate name. Update its ID everywhere it appears in this file.
6. If research reveals an important person, concept, method, model, study, work, organization, or program missing from this plan, add it to the most fitting phase. Organization Development only.
7. When fewer than 60 items remain unbuilt, run the expansion steps at the bottom before writing entries.
8. Items marked * are living people: public professional facts only, every fact sourced.

## Linking rules

- Link the first mention of every subject that has a published or planned entry: `[[type:slug]]` or `[[type:slug|label]]`.
- Linking to a planned entry is encouraged. It shows as plain text until that page is published, then becomes a live link automatically, and it raises that page's priority.
- Fill relation fields (influenced_by, studied_with, originators, founders, authors, researchers, related) whenever a source supports the connection.
- After writing, run `npm run links` and fix every unlinked mention involving the new entries, in both directions, except in locked entries.

## Built

- concept:organization-development
- person:kurt-lewin
- concept:action-research
- method:force-field-analysis
- model:lewins-change-model
- method:t-groups
- organization:ntl-institute
- person:edgar-schein
- model:schein-culture-model
- method:appreciative-inquiry
- person:ronald-lippitt
- person:leland-bradford
- person:kenneth-benne
- person:douglas-mcgregor
- person:chris-argyris
- person:eric-trist
- person:richard-beckhard
- organization:tavistock-institute
- organization:research-center-for-group-dynamics
- concept:sociotechnical-systems
- concept:double-loop-learning
- model:theory-x-and-theory-y
- model:congruence-model
- model:burke-litwin-model
- model:six-box-model
- method:survey-feedback
- method:process-consultation
- method:future-search
- method:open-space-technology
- method:world-cafe
- study:hawthorne-studies
- study:harwood-studies
- study:longwall-coal-mining-study
- study:leadership-climates-experiments
- concept:psychological-safety
- concept:dialogic-od
- model:tuckman-stages
- model:johari-window
- model:kotter-eight-steps
- model:competing-values-framework
- listing:aom-odc-division
- listing:isodc
- listing:cbodn
- concept:group-dynamics
- concept:resistance-to-change
- concept:participation
- concept:organizational-culture
- concept:organizational-learning
- concept:feedback
- concept:human-relations-movement
- concept:diagnostic-od
- person:rensis-likert
- person:warren-bennis
- person:elton-mayo
- person:floyd-mann
- person:john-r-p-french
- person:alfred-marrow
- person:ralph-white
- person:alvin-zander
- person:dorwin-cartwright
- person:gervase-bushe
- person:harrison-owen
- person:herbert-shepard
- person:juanita-brown
- person:marvin-weisbord
- person:robert-marshak
- person:sandra-janoff
- concept:autonomous-work-groups
- concept:field-theory
- concept:learning-organization
- concept:organizational-diagnosis
- concept:organizational-effectiveness
- concept:social-constructionism
- organization:institute-for-social-research
- organization:isodc
- organization:survey-research-center
- person:donald-schon
- model:likert-four-systems
- person:bruce-tuckman
- person:david-isaacs
- person:jane-mouton
- person:leon-festinger
- person:robert-blake
- person:robert-quinn
- person:stanley-seashore
- concept:diagnostic-vs-dialogic-od
- concept:gestalt-psychology
- concept:industrial-democracy
- concept:od-ethics
- concept:open-systems
- concept:organizational-climate
- organization:gestalt-institute-of-cleveland
- work:dialogic-organization-development
- concept:organizational-health
- method:large-group-interventions
- person:fred-emery
- person:fritz-perls
- person:kim-cameron
- concept:cybernetics
- concept:general-systems-theory
- concept:quality-of-work-life
- concept:systems-thinking
- concept:turbulent-environments
- concept:use-of-self
- model:five-disciplines
- model:managerial-grid
- method:dialogue
- method:search-conference
- study:esso-od-programs
- study:national-training-laboratory-bethel-1947
- study:volvo-uddevalla
- work:revisioning-organization-development
- work:the-managerial-grid
- person:edwin-nevis
- model:open-systems-model
- model:punctuated-equilibrium
- model:situational-leadership
- method:appreciative-inquiry-summit
- method:self-managing-teams
- method:whole-scale-change
- work:field-theory-in-social-science
- work:the-causal-texture-of-organizational-environments
- work:the-social-psychology-of-organizations
- person:einar-thorsrud
- person:laura-perls
- person:ludwig-von-bertalanffy
- person:peter-senge
- concept:here-and-now
- method:gestalt-od-practice
- method:participative-design
- organization:esalen-institute
- study:norwegian-industrial-democracy-project
- work:the-fifth-discipline
- person:abraham-maslow
- person:david-bohm
- person:david-cooperrider
- person:j-richard-hackman
- concept:planned-change
- model:beckhard-harris-change-formula
- model:contingency-theory
- model:hackman-team-effectiveness
- model:job-characteristics-model
- method:job-enrichment
- method:real-time-strategic-change
- organization:od-network
- organization:society-for-organizational-learning
- study:ahmedabad-textile-experiments
- work:frontiers-in-group-dynamics
- work:future-search
- work:open-space-technology-a-users-guide
- work:organizational-learning-a-theory-of-action-perspective
- work:productive-workplaces
- work:resolving-social-conflicts
- person:charles-seashore
- person:edith-whitfield-seashore
- person:edward-lawler
- person:frederick-herzberg
- person:frederick-taylor
- person:george-litwin
- person:jay-lorsch
- person:john-dewey
- person:kathleen-dannemiller
- person:michael-tushman
- person:paul-lawrence
- person:robert-jacobs
- person:suresh-srivastva
- person:w-warner-burke
- model:herzberg-two-factor
- model:maslow-hierarchy
- work:action-research-and-minority-problems
- work:organization-and-environment
- work:the-reflective-practitioner
- work:unfreezing-change-as-three-steps
- person:amy-edmondson
- person:carl-rogers
- person:clayton-alderfer
- person:diana-whitney
- person:gregory-bateson
- person:john-kotter
- person:kenneth-gergen
- person:michael-beer
- person:norbert-wiener
- person:peter-vaill
- person:reuben-harris
- person:richard-walton
- person:thomas-cummings
- concept:change-agent
- concept:client-system
- concept:critiques-of-appreciative-inquiry
- concept:laboratory-training
- concept:od-and-power
- model:kolb-learning-cycle
- person:martin-buber
- concept:organization-design
- method:team-building
- method:intergroup-conflict-resolution
- method:confrontation-meeting
- person:jack-gibb
- person:eric-miller
- person:robert-tannenbaum
- person:sheldon-davis
- person:elliott-jaques
- person:isabel-menzies-lyth
- method:action-learning
- model:lippitt-watson-westley-phases
- person:wilfred-bion
- person:mary-parker-follett
- study:rushton-mining-experiment
- person:david-kolb
- concept:intervention
- concept:entry-and-contracting
- concept:od-values
- concept:process-vs-content
- organization:taos-institute
- concept:single-loop-learning
- person:a-k-rice
- concept:basic-assumption-groups
- concept:espoused-theory-and-theory-in-use
- concept:group-relations
- concept:social-defenses
- concept:functional-roles-in-groups
- concept:internal-and-external-consulting
- concept:od-competencies
- person:morton-deutsch
- study:general-motors-tarrytown
- concept:defensive-routines
- person:alex-bavelas
- organization:a-k-rice-institute
- model:organizational-transitions-model
- model:adkar
- organization:human-systems-dynamics-institute
- concept:action-science
- concept:high-performance-work-systems
- organization:academy-of-management-odc-division
- organization:center-for-creative-leadership
- organization:grubb-institute
- organization:roffey-park
- model:bridges-transition-model
- concept:integration-of-individual-and-organization
- model:change-curve
- model:greiner-growth-model
- model:galbraith-star-model
- model:mckinsey-7s
- model:leavitt-diamond
- model:tpc-framework
- model:denison-culture-model
- model:bases-of-social-power
- model:complex-responsive-processes
- model:cultural-web
- model:cynefin
- model:firo
- model:generativity
- model:gibb-trust-model
- model:hofstede-cultural-dimensions
- model:immunity-to-change
- model:ladder-of-inference
- model:model-i-and-model-ii
- model:mintzberg-configurations
- model:requisite-organization
- model:stacey-matrix
- model:tannenbaum-schmidt-continuum
- model:theory-u
- method:360-degree-feedback
- method:after-action-review
- method:art-of-hosting
- method:communities-of-practice
- person:dave-snowden
- person:geert-hofstede
- person:glenda-eoyang
- person:henry-mintzberg
- person:jay-galbraith
- person:larry-greiner
- person:melanie-klein
- person:noel-tichy
- person:otto-scharmer
- person:ralph-stacey
- person:reg-revans
- person:robert-kegan
- person:wendell-french
- person:william-bridges
- person:william-torbert
- method:role-analysis
- method:role-negotiation
- study:glacier-metal-project
- study:trw-systems-od
- work:functional-roles-of-group-members

## Phase 10: Directory

Approved by the owner on December 3, 2026. Free listings of current OD conferences, networks, firms, and practitioners (type `listing`, folder `content/directory/`). Rules:

- Listing is free. Never charge to be listed.
- Each listing rests on the organization's own public page, read on the date in `last_checked`. Never list from memory or from a third-party roundup alone.
- State dates as "as of" the check date. Record anything the public page does not say (founding year, next event, location) as a gap.
- Set `listing_status: active` only when a current page shows current activity. Otherwise use `unknown` and add a gap.
- Practitioners follow the living-persons policy: public professional facts only. Never scrape a site that forbids it (LinkedIn, for example).
- Re-check every listing at least every six months and update `last_checked`.

Networks and conferences: listing:od-network, listing:ntl-institute-programs, listing:atd-orgdev-conference, listing:minnesota-od-network, listing:omaha-od-network

Firms and consultancies: add OD and change consultancies once their own site confirms each is active.

Programs: degree and certificate programs are built as `program` entries (Phase 7), checked against each school's own catalog.

## Skipped

(none yet)

## Phase 0: Core

The most fundamental, most connected pages, in priority order. Build these first, top to bottom.


## Phase 1: Founders and foundations


## Phase 2: Models


## Phase 3: Methods

, method:team-charter, method:third-party-peacemaking, method:organization-mirror, method:conference-model, method:technology-of-participation, method:liberating-structures, method:sociotechnical-redesign, method:sensing-interviews, method:focus-groups, method:executive-coaching, method:responsibility-charting, method:organizational-network-analysis, method:merger-integration, method:culture-change, method:strategic-planning, method:fishbowl, method:narrative-practice
## Phase 4: Landmark studies

study:food-habits-studies, study:connecticut-workshop-1946, study:detroit-edison-survey-feedback, study:weldon-study, study:nursing-social-defense-study, study:topeka-pet-food-plant, study:volvo-kalmar, study:robbers-cave-experiment, study:project-aristotle

## Phase 5: Defining works

, work:overcoming-resistance-to-change, work:the-human-side-of-enterprise, work:personality-and-organization, work:new-patterns-of-management, work:the-human-organization, work:organization-development-strategies-and-models, work:organization-development-its-nature-origins-and-prospects, work:process-consultation, work:t-group-theory-and-laboratory-method, work:the-planning-of-change, work:the-dynamics-of-planned-change, work:organization-development-french-and-bell, work:organizational-transitions, work:flawless-consulting, work:organizational-culture-and-leadership, work:organizational-diagnosis-workbook, work:appreciative-inquiry-in-organizational-life, work:appreciative-inquiry-a-positive-revolution-in-change, work:organization-development-and-change, work:organization-change-theory-and-practice, work:the-practical-theorist, work:humble-inquiry, work:helping, work:coercive-persuasion, work:competing-by-design, work:experiences-in-groups, work:longwall-method-of-coal-getting
## Phase 6: Builders (1965 to 2000)

, person:cecil-bell, person:peter-block*, person:david-nadler, person:christopher-worley*, person:geoffrey-bellman, person:roger-harrison, person:ralph-kilmann*, person:william-pasmore*, person:david-bowers, person:lester-coch, person:ronald-fry*, person:frank-barrett*, person:albert-cherns, person:hugh-murray

## Phase 7: Programs

program:pepperdine-msod, program:american-university-msod, program:bowling-green-modc, program:bowling-green-dodc, program:george-mason-odkm, program:roosevelt-maod, program:usf-msod, program:penn-organizational-dynamics, program:case-western-organizational-behavior-phd, program:columbia-tc-social-organizational-psychology, program:benedictine-phd-od, program:fielding-phd-od-change, program:sacred-heart-phd-odce, program:western-michigan-phd-ocl, program:hult-doctorate-organizational-change, program:sonoma-state-ma-od, program:webster-ma-odc, program:cabrini-phd-odc, program:ntl-certificate-programs, program:schulich-masters-certificate-odc

## Phase 8: Adjacent figures

, person:daryl-conner*, person:patricia-shaw*, person:allan-church*, person:peter-schein*, person:paulo-freire, person:jacob-moreno, person:max-weber, person:muzafer-sherif

## Phase 9: History, debates, and practice

concept:history-of-organization-development, concept:od-and-change-management, concept:future-of-od-debate, concept:evidence-based-od, concept:critiques-of-t-groups, concept:origin-of-the-term-organization-development, concept:od-in-healthcare, concept:od-in-government, concept:od-in-nonprofits, concept:od-in-education, concept:od-in-technology-companies, concept:od-and-agile, concept:od-and-human-resources, concept:od-and-learning-and-development, concept:od-and-industrial-organizational-psychology, concept:od-careers, concept:od-certifications, concept:od-journals, concept:od-conferences, concept:global-od

## Phase 11: Case studies (owner direction, December 7, 2026)

Expand case studies in two ways.

1. **Landmark cases as entries.** Documented OD interventions, field experiments, and projects, built as `study` entries after Phase 4, which already lists 14. A case entry states the setting, the intervention, what was measured, what happened, and what critics say, all from sources read. Candidates below are topic names only; each must be confirmed to exist and be sourced before it is built.
2. **Cases and outcomes on method and model pages.** Each method and model entry gets a short "Cases and outcomes" section that lists documented uses, each citing a study entry or a source read. Add the section when an entry is built or reworked, never as a separate sweep over published pages.

Candidates: study:lordstown-assembly-plant, study:scanlon-plan-cases, study:quality-of-working-life-programs, study:menninger-foundation-od-projects, study:sears-change-program, study:procter-and-gamble-work-systems

## Expansion steps (when fewer than 60 items remain)

1. Add every subject that published entries name or link to but that has no entry and is not planned.
2. Add faculty and notable graduates of OD programs with documented public contributions (living-person rules apply).
3. Add award recipients from the OD Network and the Academy of Management ODC Division, and editors of OD journals.
4. Add concepts that appear in at least two standard OD textbooks.
5. Add classic books and papers cited three or more times across published entries.
