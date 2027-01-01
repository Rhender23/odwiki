---
id: method:role-analysis
kind: method
living: false
status: complete
researcher_model: claude-sonnet-5-6
researched: 2027-01-01
working_definition: "A structured team procedure in which members examine one member's job at a time and agree its purpose, its duties, and what the holder and colleagues expect of one another."
definition_tests: { not_circular: pass, not_defined_by_effects_or_causes: pass, says_what_it_is_not_only_what_it_is_not: pass, not_too_broad: pass, not_too_narrow: pass }
searches:
  - { where: "OpenAlex", query: "\"role analysis technique\"; role analysis technique team development Dayal Thomas", note: "Found Dayal and Thomas 1968, Dayal 1969, Lyons 1993." }
  - { where: "OpenAlex", query: "role clarification intervention team building experiment; team-building meta-analysis", note: "Found Salas 1999 and Klein 2009." }
  - { where: "OpenAlex", query: "role set theory role expectations role ambiguity Kahn", note: "No source tying role analysis to role set writers." }
  - { where: "web search", query: "\"role analysis technique\" organization development steps Dayal Thomas French Bell", note: "Found a University of Minnesota open textbook chapter." }
  - { where: "ERIC", query: "Lyons Assessment Techniques ED426678", note: "Full text read." }
sources_read:
  - { id: dayal-thomas-1968, tier: primary, read: abstract, note: "Dayal and Thomas, Journal of Applied Behavioral Science. The originating account of the technique, by its authors." }
  - { id: dayal-1969, tier: primary, read: abstract, note: "Dayal, California Management Review. A co-developer's account applying the technique to job descriptions." }
  - { id: lyons-1999, tier: secondary, read: full-text, note: "Paul Lyons, ERIC opinion paper ED426678. Practitioner account; evidence is described by the author as anecdotal." }
  - { id: salas-1999, tier: secondary, read: abstract, critical: true, note: "Meta-analysis of team building on performance in Small Group Research. Finds no significant overall effect." }
  - { id: klein-2009, tier: secondary, read: abstract, note: "Later meta-analysis of team building; finds a positive moderate effect." }
  - { id: demeuse-1981, tier: secondary, read: abstract, critical: true, note: "Review of 36 team-building studies; says weak methods preclude firm conclusions." }
  - { id: umn-textbook, tier: tertiary, read: excerpt, note: "Open textbook chapter by Rodriguez and Cavallo, CC BY. Uses \"role analysis\" as another name for role negotiation." }
claims:
  - { claim: "The 1968 paper described organization development in a new company.", source: dayal-thomas-1968, location: "abstract", excerpt: "This paper describes a programme of organizational development in a new company.", read: abstract }
  - { claim: "The authors said no such work had been done with a virtually new organization.", source: dayal-thomas-1968, location: "abstract", excerpt: "no work, to the authors' knowledge, has been done with a virtually new organization.", read: abstract }
  - { claim: "Three problem areas were diagnosed, one being interdependence in the top management team.", source: dayal-thomas-1968, location: "abstract", excerpt: "a group-level problem of developing interdependence within the top management team", read: abstract }
  - { claim: "The concept of organizational role was applied to interdependence, giving the Role Analysis Technique.", source: dayal-thomas-1968, location: "abstract", excerpt: "The behavioural science concept of organizational role was applied to the problem of interdependence in evolving a new method", read: abstract }
  - { claim: "The authors called it a method of group development, the Role Analysis Technique.", source: dayal-thomas-1968, location: "abstract", excerpt: "a new method of group development-The Role Analysis Technique (RAT).", read: abstract }
  - { claim: "The paper also named individual problems of identity, security, and alienation.", source: dayal-thomas-1968, location: "abstract", excerpt: "individual problems of identity, future security, and alienation", read: abstract }
  - { claim: "Dayal said job descriptions lack operating reality.", source: dayal-1969, location: "abstract", excerpt: "job descriptions generally lack the reality of operating terms", read: abstract }
  - { claim: "Dayal said they ignore interdependence and the definition of discretion.", source: dayal-1969, location: "abstract", excerpt: "interdependence and the definition of discretion in performing the assigned task.", read: abstract }
  - { claim: "Dayal helped develop the technique.", source: dayal-1969, location: "abstract", excerpt: "the author helped develop a method termed Role Analysis Technique (RAT).", read: abstract }
  - { claim: "A job is seen as rationale, prescribed and discretionary content, and mutual expectations.", source: dayal-1969, location: "abstract", excerpt: "its rationale, its prescribed and discretionary content, and mutual expectations with other roles in the role space.", read: abstract }
  - { claim: "Lyons also calls it the Role Analysis Transaction.", source: lyons-1999, location: "p. 3", excerpt: "the Role Analysis Technique (or, Transaction)", read: full-text }
  - { claim: "Lyons describes it as a tool for work group effectiveness that clarifies role expectations.", source: lyons-1999, location: "p. 4", excerpt: "The RAT is a tool for improving the effectiveness of a work group. It helps to clarify role expectations", read: full-text }
  - { claim: "Role expectations cover own performance and that of others.", source: lyons-1999, location: "p. 4", excerpt: "expectations members of the work group have for their own performance and for the performances of other group members.", read: full-text }
  - { claim: "Lyons says consensus on role requirements is held to produce better performance.", source: lyons-1999, location: "p. 5", excerpt: "determination of role requirements, by consensus involving all concerned, will ultimately result in more effective and mutually satisfactory performance.", read: full-text }
  - { claim: "Written job descriptions are not necessary.", source: lyons-1999, location: "p. 5", excerpt: "assume that there are written job descriptions and/or job specifications for each job or role, however, this is not necessary", read: full-text }
  - { claim: "A first meeting explores working relationships and the work; job descriptions are shared beforehand if available.", source: lyons-1999, location: "p. 5", excerpt: "We establish a meeting for the work group for the purposes of exploring existing working relationships", read: full-text }
  - { claim: "One member describes what they do and why.", source: lyons-1999, location: "p. 5", excerpt: "one member of the group will describe in detail what he or she does and why.", read: full-text }
  - { claim: "Lyons advises coaching the volunteer and starting with the best-known tasks.", source: lyons-1999, location: "p. 5", excerpt: "One of the things I do to help ease people into (the) dialog early in the activity is to coach the volunteer", read: full-text }
  - { claim: "Discussion continues until participants agree the job is described, and conclusions are written.", source: lyons-1999, location: "p. 5", excerpt: "until the participants agree that they have clearly described the job. All conclusions are written down.", read: full-text }
  - { claim: "The role holder lists expectations of the others.", source: lyons-1999, location: "p. 6", excerpt: "next lists his or her expectations regarding the other members of the work group", read: full-text }
  - { claim: "All members list expectations of the role holder.", source: lyons-1999, location: "p. 6", excerpt: "all group members commence to list their expectations of the role holder.", read: full-text }
  - { claim: "The role holder writes a role profile that is distributed.", source: lyons-1999, location: "p. 6", excerpt: "prepares what is called a role profile. This profile is written and distributed to all group members.", read: full-text }
  - { claim: "A second meeting handles questions and may move to a second role.", source: lyons-1999, location: "p. 6", excerpt: "at a second meeting the group may progress to a second person\\'s role", read: full-text }
  - { claim: "Conflicts often emerge in stages 3 and 4.", source: lyons-1999, location: "p. 6", excerpt: "Conflicts often emerge in stages 3 and 4.", read: full-text }
  - { claim: "If consensus fails, Lyons settles for majority opinion.", source: lyons-1999, location: "p. 6", excerpt: "If consensus is still not possible, we settle for majority opinion and move on.", read: full-text }
  - { claim: "Lyons reports the first role may take two to three hours.", source: lyons-1999, location: "p. 6", excerpt: "full discovery of the first role may take from two to three hours.", read: full-text }
  - { claim: "Lyons used it with professional staff of a residential retirement and health care facility.", source: lyons-1999, location: "pp. 6-7", excerpt: "the professional staff of a large, residential retirement/health care facility in the mid-Atlantic region.", read: full-text }
  - { claim: "Staff there first resisted it as too time consuming.", source: lyons-1999, location: "p. 7", excerpt: "The primary complaint was that the process was too time consuming", read: full-text }
  - { claim: "By the second role, members said they had not understood the scope of others\\' responsibilities.", source: lyons-1999, location: "p. 7", excerpt: "expressing, out loud that they \"hadn\\'t understood completely\" the scope and complexity", read: full-text }
  - { claim: "Lyons says the evidence is anecdotal.", source: lyons-1999, location: "p. 3", excerpt: "I have substantial anecdotal evidence regarding changes in behavior and attitudes resulting from the use of the techniques.", read: full-text }
  - { claim: "Lyons reports use in military, health care, education, and manufacturing.", source: lyons-1999, location: "p. 4", excerpt: "I have used both techniques with success in a variety of organizations (military, health care, education, manufacturing).", read: full-text }
  - { claim: "Lyons suggests it helps with structural change.", source: lyons-1999, location: "p. 11", excerpt: "can be most helpful in conditions of structural change", read: full-text }
  - { claim: "Salas and colleagues found no significant overall effect of team building on performance.", source: salas-1999, location: "abstract", excerpt: "Overall, there was no significant effect of team building on performance.", read: abstract }
  - { claim: "Interventions stressing role clarification were more likely to increase performance.", source: salas-1999, location: "abstract", excerpt: "interventions emphasizing role clarification were more likely to increase performance", read: abstract }
  - { claim: "Klein and colleagues found a positive moderate effect of team building across outcomes.", source: klein-2009, location: "abstract", excerpt: "team building has a positive moderate effect across all team outcomes.", read: abstract }
  - { claim: "Klein and colleagues counted role clarification as one of four components.", source: klein-2009, location: "abstract", excerpt: "four specific team-building components (goal setting, interpersonal relations, problem solving, and role clarification)", read: abstract }
  - { claim: "De Meuse and Liebowitz said weak research methods preclude firm conclusions about team building.", source: demeuse-1981, location: "abstract", excerpt: "a lack of rigor in the research methods used to evaluate it precludes any firm conclusions", read: abstract }
  - { claim: "De Meuse and Liebowitz reviewed 36 studies.", source: demeuse-1981, location: "abstract", excerpt: "Thirty-six published studies of an organization development strategy, team building, were reviewed", read: abstract }
  - { claim: "Role expectations of others are discussed, agreed, and written down.", source: lyons-1999, location: "p. 6", excerpt: "These expectations are discussed, eventually agreed-upon, and then written down.", read: full-text }
  - { claim: "A responsibility chart is a table listing main activities and members' roles.", source: umn-textbook, location: "chapter 9", excerpt: "consists of a table that lists the main activities", read: excerpt }
  - { claim: "A textbook uses role analysis as another name for role negotiation.", source: umn-textbook, location: "chapter 9", excerpt: "Role Negotiation (also called role analysis)", read: excerpt }
  - { claim: "In that textbook, role negotiation promotes dialogue about the tasks of a team.", source: umn-textbook, location: "chapter 9", excerpt: "aims to promote dialogue between members of a team where they discuss the necessary tasks of a team.", read: excerpt }
---

## Scope plan

Topic: a structured team procedure for clarifying one role's purpose, duties, and expectations. Aliases: role analysis technique (RAT), role analysis transaction. Originating leads: Dayal and Thomas 1968. Separate from role negotiation, responsibility charting, job analysis, and role analysis in sociology.

## Definitions compared

Dayal and Thomas call it "a new method of group development" that applies the concept of organizational role to interdependence [dayal-thomas-1968]. Dayal (1969) treats it as a method for analyzing roles, with a job seen as rationale, prescribed and discretionary content, and mutual expectations [dayal-1969]. Lyons calls it a tool for work group effectiveness that clarifies role expectations [lyons-1999]. A textbook uses "role analysis" for role negotiation, a dialogue about team tasks [umn-textbook]. All apply it to a group; the unit examined is one role. Working definition: see frontmatter. It does not use "role analysis" to define itself, names the kind of thing and its features, and excludes negotiation of behavior changes and charting of decisions.

## Word history

The name Role Analysis Technique appears in Dayal and Thomas's 1968 paper, which calls it new [dayal-thomas-1968]. Lyons uses "Role Analysis Transaction" as an alternative [lyons-1999]. Not found: any earlier use of the term in OD sources, in OpenAlex and web searches. A textbook uses the name for role negotiation [umn-textbook].

## Intellectual lineage

The authors drew on the behavioral science concept of organizational role [dayal-thomas-1968]. Not found: an opened source tying the technique to particular role theorists such as Merton or Katz and Kahn; OpenAlex searches for role set theory found none that names the technique, so no lineage beyond the role concept is claimed.

## Historical context

It arose in an organization development program for a new company, where the authors said such work had not been done before [dayal-thomas-1968]. The problems diagnosed were identity and security, interdependence in the top team, and policy and environment [dayal-thomas-1968]. Dayal argued that job descriptions missed how work depends on others [dayal-1969].

## Development over time

The 1968 paper introduced the technique [dayal-thomas-1968]. In 1969 Dayal applied it to job descriptions [dayal-1969]. Lyons wrote on it for teaching in 1993 (record only) and described its steps in a 1999 ERIC paper [lyons-1999]. Team-building reviews treat role clarification as a component of team building [salas-1999] [klein-2009].

## Scope and boundaries

It applies to members of a unit, team, department, or group whose work depends on one another, examining roles one at a time [lyons-1999]. Written job descriptions are not required [lyons-1999]. It is not a job analysis for pay or selection, and no opened source extends it to whole organizations.

## Neighboring concepts

Role negotiation is a neighbor, and one textbook even calls it role analysis [umn-textbook]. Team building is the broader family that includes role clarification [klein-2009]. Responsibility charting is a visual table of activities and responsibilities, which the textbook treats as a support for role negotiation [umn-textbook].

## Theoretical fit

The technique rests on role thinking: a job is defined partly by mutual expectations with other roles [dayal-1969]. Lyons states an assumption that consensus on role requirements leads to more effective and satisfactory work [lyons-1999]. The authors placed it within group development for an organization development program [dayal-thomas-1968].

## Mechanism, measurement, and practice

Members describe a role, trade expectations, and write a role profile [lyons-1999]. Lyons reports that a first role may take two to three hours [lyons-1999]. Not found: a validated measure specific to the technique; searches found only team-building outcome reviews, which group role clarification with other components [salas-1999] [klein-2009].

## Evidence

Direct evidence for the technique is thin: Lyons reports anecdotal evidence [lyons-1999]. For role clarification within team building, Salas and colleagues found it more likely to raise performance, though team building overall had no significant effect [salas-1999]. Klein and colleagues found a positive moderate effect of team building [klein-2009]. De Meuse and Liebowitz judged the research too weak for firm conclusions [demeuse-1981].

## Downstream consequences

Role clarification became one of four components used to analyze team building in later meta-analysis [klein-2009]. The technique is taught as a training activity [lyons-1999]. Not found: a source tracing later methods directly to it, such as responsibility charting, in the searches run.

## Debates and critiques

Team building's effects are disputed: no significant overall performance effect [salas-1999] against a positive moderate effect [klein-2009], with methods criticized early [demeuse-1981]. Terminology also differs, since a textbook folds role negotiation into the name [umn-textbook]. None of these sources tests the technique itself.

## Open questions

The originating paper's full procedure was not read. Controlled tests of the technique itself were not found. Its links to role theorists are not established.

## Proposed links and relations

Related entries are method:team-building, method:role-negotiation (planned), method:responsibility-charting (planned), and concept:organization-development.

## Procedure

Lyons describes these steps [lyons-1999]: a meeting on working relationships and the work; one volunteer describes their job, discussed until agreed and written; the holder lists expectations of others; others list expectations of the holder; the holder writes a role profile, discussed at a later meeting, then another role may be taken up.

## Conditions and ethics

Lyons advises coaching the first volunteer, expects conflict in the expectation stages, and falls back on majority opinion when consensus fails [lyons-1999]. Staff at one site complained it took too long [lyons-1999]. A textbook warns of hidden conflicts in role negotiation; no opened source gives ethics rules for role analysis itself.
