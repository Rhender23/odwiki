---
id: method:dialogue
kind: method
living: false
status: complete
researcher_model: claude-opus-5-5
researched: 2026-12-11
working_definition: "Dialogue, as an OD method, is a facilitated group practice in which participants meet without an agenda or a decision to reach, hold their judgments in suspension, and inquire together into the assumptions and meanings that shape their thinking."
definition_tests: { not_circular: pass, not_defined_by_effects_or_causes: pass, says_what_it_is_not_only_what_it_is_not: pass, not_too_broad: pass, not_too_narrow: pass }
searches:
  - { where: web search, query: "Isaacs 1993 \"Taking flight: Dialogue, collective thinking, and organizational learning\" Organizational Dynamics abstract", note: "Found Isaacs's April 1993 article in The Systems Thinker (opened in full, web page and PDF), the MIT Spectrum profile of William Isaacs (opened), and Bonadona's 2002 review of Isaacs's 1999 book (opened). The Organizational Dynamics article itself was not found in an openable form." }
  - { where: web search, query: "Schein 1993 \"On dialogue, culture, and organizational learning\" MIT working paper dspace", note: "Found an index record with the article's abstract (opened). MIT DSpace hits were other Schein papers." }
  - { where: OpenAlex, query: "works/doi:10.1016/0090-2616(93)90052-3", note: "Confirmed Schein (1993): Organizational Dynamics 22(2), 40-51. No abstract in OpenAlex." }
  - { where: web search, query: "Bohm Factor Garrett 1991 \"Dialogue - A Proposal\" text", note: "Found the full text on infed.org (opened). Bohm's book On Dialogue was not found in an openable form." }
  - { where: web search, query: "critique Bohmian dialogue organizations power naive \"dialogue\" organizational learning critical review article", note: "Opened Oswick et al. (2000) on academia.edu (abstract and closing pages read), Izak (2025) abstract (about dialogic research lenses, not the method; not used), and Cutcher et al. (2020) (about conversation in theorizing; not used)." }
  - { where: web search, query: "Bushe Marshak 2009 \"Revisioning organization development\" dialogic Bohm Isaacs dialogue JABS pdf", note: "Opened Bushe and Marshak (2009) in full. It does not name Bohm, Isaacs, or dialogue as a separate method; it treats dialogue and conversation as a shared aim of dialogic OD." }
sources_read:
  - { id: bohm-1991, tier: primary, read: full-text, note: "David Bohm, Donald Factor, and Peter Garrett, 'Dialogue: A Proposal' (1991), reprinted on infed.org. The proposal by the method's originator and two associates. Advocacy; states the method's aims and format. The original venue is not named on the reprint." }
  - { id: isaacs-1993, tier: primary, read: full-text, note: "William Isaacs, 'Dialogue: The Power of Collective Thinking,' The Systems Thinker 4(3), April 1993 (Pegasus Communications). Practitioner newsletter article by the director of the MIT Dialogue Project; an advocate's account. William Isaacs is not David Isaacs of the World Cafe." }
  - { id: schein-1993, tier: secondary, read: abstract, note: "Edgar H. Schein, 'On Dialogue, Culture, and Organizational Learning,' Organizational Dynamics 22(2), 40-51 (1993), DOI 10.1016/0090-2616(93)90052-3. Abstract read on an index page; bibliographic details from OpenAlex. Schein reports his own experience; favorable." }
  - { id: karagianis-2001, tier: secondary, read: full-text, note: "Liz Karagianis, 'The Art of Dialogue,' MIT Spectrum, an MIT publication; the page sits under a 'winter-2001' issue path, though the visible text gives no date. A promotional profile of Isaacs; used only for his roles and clients." }
  - { id: bonadona-2002, tier: secondary, read: full-text, note: "Yolanda Bonadona, review of William Isaacs, Dialogue and the Art of Thinking Together (Doubleday, 1999), Journal of Organizational Change Management 15(3), 330-332 (2002), DOI 10.1108/jocm.2002.15.3.330.2. Reviewer is an OD consultant; wholly favorable." }
  - { id: oswick-2000, tier: secondary, read: excerpt, critical: true, note: "Cliff Oswick, Peter Anthony, Tom Keenoy, Iain Mangham, and David Grant, 'A Dialogic Analysis of Organizational Learning,' Journal of Management Studies 37(6), 888-901 (2000), DOI 10.1111/1467-6486.00209. Abstract and closing pages read on academia.edu. Peer-reviewed; critical of Senge's account of dialogue, based on 90 hours of recorded dialogue." }
  - { id: bushe-marshak-2009, tier: secondary, read: full-text, note: "Gervase R. Bushe and Robert J. Marshak, 'Revisioning Organization Development: Diagnostic and Dialogic Premises and Patterns of Practice,' Journal of Applied Behavioral Science 45(3), 348-368 (2009). Peer-reviewed; used only for how dialogic OD treats dialogue and conversation." }
claims:
  - { claim: "Bohm, Factor, and Garrett call dialogue a way of exploring the roots of the many crises facing humanity.", source: bohm-1991, location: "opening", excerpt: "Dialogue, as we are choosing to use the word, is a way of exploring the roots of the many crises that face humanity today.", read: full-text }
  - { claim: "They say a dialogue works best with 20 to 40 people seated facing one another in a single circle.", source: bohm-1991, location: "practical section", excerpt: "A Dialogue works best with between twenty and forty people seated facing one another in a single circle.", read: full-text }
  - { claim: "They say about two hours is the best length for a session.", source: bohm-1991, location: "practical section", excerpt: "We have found that about two hours is optimum.", read: full-text }
  - { claim: "They ask for at least a one-week interval between sessions.", source: bohm-1991, location: "practical section", excerpt: "there be at least a one week interval between each succeeding session.", read: full-text }
  - { claim: "Leaders take part like everyone else.", source: bohm-1991, location: "practical section", excerpt: "Leaders are participants just like everybody else", read: full-text }
  - { claim: "At least one, and preferably two, experienced facilitators are essential in the early stages.", source: bohm-1991, location: "practical section", excerpt: "At least one or, preferably two, experienced facilitators are essential", read: full-text }
  - { claim: "They place suspension of thoughts, impulses, and judgments at the heart of dialogue.", source: bohm-1991, location: "Suspension section", excerpt: "Suspension of thoughts, impulses, judgments, etc., lies at the very heart of Dialogue.", read: full-text }
  - { claim: "They say dialogue is not discussion, which tends to point toward a goal.", source: bohm-1991, location: "Dialogue is not discussion", excerpt: "Dialogue is not discussion.", read: full-text }
  - { claim: "They say dialogue is not a new name for T-groups or sensitivity training.", source: bohm-1991, location: "what dialogue is not", excerpt: "Dialogue is not a new name for T-groups or sensitivity training.", read: full-text }
  - { claim: "They say it is not a technique for problem solving or conflict resolution.", source: bohm-1991, location: "what dialogue is not", excerpt: "It is not a technique for problem solving or conflict resolution.", read: full-text }
  - { claim: "They describe the aim as a new kind of coherent, collective intelligence.", source: bohm-1991, location: "body", excerpt: "a new kind of coherent, collective intelligence", read: full-text }
  - { claim: "Isaacs defines dialogue as a sustained collective inquiry into the processes, assumptions, and certainties that structure everyday experience.", source: isaacs-1993, location: "Dia-logos section", excerpt: "Dialogue can be defined as a sustained collective inquiry into the processes, assumptions, and certainties ... that structure everyday experience.", read: full-text }
  - { claim: "Isaacs says the word comes from the Greek roots dia and logos, suggesting meaning flowing through.", source: isaacs-1993, location: "Dia-logos section", excerpt: "The word “dialogue” comes from two Greek roots, dia and logos, suggesting “meaning flowing through.”", read: full-text }
  - { claim: "Isaacs reports that physicist David Bohm compared dialogue to superconductivity.", source: isaacs-1993, location: "Dia-logos section", excerpt: "Physicist David Bohm has compared dialogue to superconductivity.", read: full-text }
  - { claim: "Isaacs defines a container as the sum of a group's assumptions, shared intentions, and beliefs.", source: isaacs-1993, location: "Levels and Stages", excerpt: "A container can be understood as the sum of the assumptions, shared intentions, and beliefs of a group.", read: full-text }
  - { claim: "Isaacs names four stages: instability of the container, instability in the container, inquiry in the container, and creativity in the container.", source: isaacs-1993, location: "Levels and Stages", excerpt: "Instability of the Container ... Instability in the Container ... Inquiry in the Container ... Creativity in the Container", read: full-text }
  - { claim: "Dialogues begin without an agenda, without a leader, and without a task or decision, though a facilitator is essential.", source: isaacs-1993, location: "body", excerpt: "begin without an agenda, without a “leader” (although a facilitator is essential) and without a task or decision to make.", read: full-text }
  - { claim: "Participants are asked to suspend, not suppress, their views and to listen without judgment.", source: isaacs-1993, location: "body", excerpt: "suspend (not suppress) their view and begin to listen without judgment", read: full-text }
  - { claim: "Isaacs says dialogue is not intended to be a problem-solving technique.", source: isaacs-1993, location: "body", excerpt: "Dialogue is not intended to be a problem-solving technique", read: full-text }
  - { claim: "Isaacs reports that labor and management representatives from a steel mill found dramatic shifts.", source: isaacs-1993, location: "The Power of Dialogue", excerpt: "labor and management representatives from a steel mill have discovered dramatic shifts", read: full-text }
  - { claim: "Isaacs said the work was still at an early stage.", source: isaacs-1993, location: "closing", excerpt: "While it is still at an early stage", read: full-text }
  - { claim: "In 1993 Isaacs directed the Dialogue Project, part of the Organizational Learning Center at MIT.", source: isaacs-1993, location: "author note", excerpt: "William Isaacs is the director of The Dialogue Project, which is a part of the Organizational Learning Center at MIT.", read: full-text }
  - { claim: "Karagianis says Isaacs co-founded MIT's Organizational Learning Center in 1990.", source: karagianis-2001, location: "body", excerpt: "co-founded MIT's Organizational Learning Center", read: full-text }
  - { claim: "Karagianis describes Isaacs as a lecturer at the Sloan School of Management.", source: karagianis-2001, location: "body", excerpt: "is now a lecturer at the Sloan School of Management and is director of the Institute's Dialogue Project.", read: full-text }
  - { claim: "Isaacs's consulting work included companies such as Ford, Motorola, Shell, and Hewlett-Packard.", source: karagianis-2001, location: "body", excerpt: "consulting work with companies like Ford, Motorola, Shell, and Hewlett-Packard", read: full-text }
  - { claim: "Isaacs described dialogue as the embrace of different points of view, the art of thinking together.", source: karagianis-2001, location: "opening", excerpt: "It's the embrace of different points of view — literally the art of thinking together,", read: full-text }
  - { claim: "Bonadona reviewed Isaacs's Dialogue and the Art of Thinking Together (Doubleday, 1999).", source: bonadona-2002, location: "header", excerpt: "William Isaacs . . Dialogue and the Art of Thinking Together . New York, NY, USA : Doubleday 1999", read: full-text }
  - { claim: "In Bonadona's summary, suspending means suspending one's opinions and the certainty behind them.", source: bonadona-2002, location: "body", excerpt: "Suspending means suspending our opinions and the certainty that lies behind them.", read: full-text }
  - { claim: "In Bonadona's summary, listening means embracing what is heard and letting go of inner claims.", source: bonadona-2002, location: "body", excerpt: "Listening requires not only hearing words, but also embracing and accepting them, and letting go of our inner claims.", read: full-text }
  - { claim: "In Bonadona's summary, the conditions for dialogue make up what Isaacs calls the container.", source: bonadona-2002, location: "body", excerpt: "These conditions make up what Isaacs calls the 'container' for dialogue.", read: full-text }
  - { claim: "Schein, a group dynamics practitioner and researcher, describes his personal experiences with dialogue.", source: schein-1993, location: "abstract", excerpt: "A leading practitioner/researcher in the field of group dynamics describes his personal experiences with dialogue.", read: abstract }
  - { claim: "Schein holds that dialogue holds great promise for cutting through communication barriers between subcultures.", source: schein-1993, location: "abstract", excerpt: "dialogue holds great promise as a way of cutting through the communication barriers separating subcultures", read: abstract }
  - { claim: "Oswick and colleagues note that dialogue is often seen as the process that bridges individual and organizational learning.", source: oswick-2000, location: "abstract", excerpt: "Dialogue is often seen as the process through which the gap between individual and organizational learning is bridged.", read: excerpt }
  - { claim: "They analyzed transcripts of 90 hours of tape-recorded dialogue.", source: oswick-2000, location: "abstract", excerpt: "Using extracts taken from the transcripts of 90 hours of tape-recorded dialogue", read: excerpt }
  - { claim: "They reject Senge's output-driven, univocal account in favor of a polyphonic perspective.", source: oswick-2000, location: "abstract", excerpt: "Here Senge's output-driven, univocal account is rejected in favour of a polyphonic perspective", read: excerpt }
  - { claim: "They argue that Senge holds an instrumental and output-driven view of dialogue.", source: oswick-2000, location: "p. 900", excerpt: "Senge maintains an instrumental and output-driven perspective on dialogue.", read: excerpt }
  - { claim: "They argue that the convergent pursuit of an uncontested outcome comes at a price.", source: oswick-2000, location: "p. 901", excerpt: "the convergent pursuit of an uncontested outcome", read: excerpt }
  - { claim: "Bushe and Marshak describe dialogic OD as including a search for ways to promote more effective dialogue and conversation.", source: bushe-marshak-2009, location: "p. 360", excerpt: "a search for ways to promote more effective dialogue and conversation", read: full-text }
---

## Scope plan

What it is: a structured conversational practice aimed at shared inquiry and mutual understanding rather than debate or decision; field: OD and group practice. Scope to the OD sense, not philosophy or interfaith dialogue in general.

Aliases: Bohmian dialogue, Bohm dialogue, dialogic inquiry, generative dialogue, the Dialogue Project, dialogue circles.

Leads (unverified): David Bohm, "On Dialogue" (1989 seminar, later book 1996, ed. Nichol); Isaacs, "Dialogue and the Art of Thinking Together" (1999; David Isaacs has a published entry here, but the author of this book is William Isaacs, a different person, so verify); Senge's Fifth Discipline on dialogue (1990); Schein, "On Dialogue, Culture, and Organizational Learning" (1993); Buber's "I and Thou" and Gadamer as philosophical roots; Bushe and Marshak on dialogic OD (see published entries here).

Critique leads: critiques that Bohm dialogue is unstructured or idealistic, and that it ignores power (check Bohm scholarship and critical dialogue studies).

Neighbors: discussion, debate, deliberation, appreciative inquiry, large group methods, dialogic OD.

Queries: Bohm "On Dialogue" catalog; William Isaacs 1993 Organizational Dynamics dialogue; Schein 1993 dialogue; Senge dialogue team learning; dialogue method critique power; Buber dialogue OD roots; Bohm dialogue history MIT Dialogue Project. Use Crossref, OpenAlex, WorldCat, ScienceDirect.

## Definitions compared

- **Bohm, Factor, and Garrett (1991):** "a way of exploring the roots of the many crises that face humanity today" [bohm-1991]. Kind: a way of exploring, in a group. Level: a group of 20 to 40 [bohm-1991]. Essential features: suspension of thoughts, impulses, and judgments; no predetermined goal; not discussion; not problem solving [bohm-1991]. The definition is wide in purpose and says more about aims than form.
- **William Isaacs (1993):** a sustained collective inquiry into the processes, assumptions, and certainties that structure everyday experience [isaacs-1993]. Kind: collective inquiry. Level: a group. Essential features: sustained over time; aimed at assumptions; no agenda, leader, or decision; a facilitator [isaacs-1993]. Dimensions: four stages of the container [isaacs-1993].
- **Isaacs, as quoted by Karagianis:** the embrace of different points of view, the art of thinking together [karagianis-2001]. A short, popular version.
- **Isaacs (1999), as summarized by Bonadona:** a practice resting on listening, respecting, suspending, and voicing, inside a container of conditions [bonadona-2002].
- **Schein (1993), abstract only:** treats dialogue as a way to cut through communication barriers between subcultures [schein-1993]. This frames it by its use in organizations; it is a statement of promise, not a definition.
- **Oswick and colleagues (2000):** note that dialogue is often seen as the bridge between individual and organizational learning [oswick-2000]; they argue for treating it as many-voiced, not as a route to one agreed outcome [oswick-2000].

Working definition: Dialogue, as an OD method, is a facilitated group practice in which participants meet without an agenda or a decision to reach, hold their judgments in suspension, and inquire together into the assumptions and meanings that shape their thinking.

Tests. Not circular: it does not use "dialogue" or "dialogic" to explain itself. Not defined by effects or causes: it leaves out claimed results such as collective intelligence or bridging subcultures. Positive: it names the kind (a facilitated group practice) and its features. Not too broad: it excludes discussion and debate, which point toward a goal [bohm-1991]; problem-solving meetings, which have a task [isaacs-1993]; and T-groups, which Bohm and colleagues set apart [bohm-1991]. Not too narrow: it fits Bohm's proposal and Isaacs's version, and does not fix group size or session length, which differ between them.

## Word history

Isaacs traces the word to two Greek roots, dia and logos, suggesting "meaning flowing through" [isaacs-1993]. Bohm, Factor, and Garrett say they use the word in their own sense [bohm-1991]. The method sense is tied to David Bohm, whom Isaacs cites for comparing dialogue to superconductivity [isaacs-1993]. Aliases in the sources: Bohm's "Dialogue" with a capital D [bohm-1991]; the Dialogue Project at MIT [isaacs-1993]. Not found: no opened source gives the first use of "dialogue" for this method; Bohm's book On Dialogue was not opened.

## Intellectual lineage

The opened sources tie the method to David Bohm, a physicist, and his associates [bohm-1991; isaacs-1993]. Bohm and colleagues set it apart from T-groups and sensitivity training [bohm-1991], which shows the group-training tradition was the nearest comparison they saw. Schein came to it as a group dynamics practitioner and researcher [schein-1993]. Not found: the scope plan's leads on Buber and Gadamer as philosophical roots were not confirmed in any opened source, so they stay out.

## Historical context

Bohm, Factor, and Garrett wrote their proposal in 1991 [bohm-1991]. By April 1993 Isaacs directed the Dialogue Project within MIT's Organizational Learning Center [isaacs-1993]. Karagianis says Isaacs co-founded that center in 1990 [karagianis-2001]. Schein's 1993 article linked dialogue to culture and organizational learning [schein-1993]. Oswick and colleagues note that dialogue is often seen as the bridge between individual and organizational learning [oswick-2000]. The setting, then, was the organizational learning movement at MIT in the early 1990s.

## Development over time

1991: Bohm, Factor, and Garrett's proposal sets out size, seating, session length, and suspension [bohm-1991]. 1993: Isaacs's account of the container and four stages [isaacs-1993]; Schein's article [schein-1993]. 1999: Isaacs's book Dialogue and the Art of Thinking Together (Doubleday), with four practices and the container [bonadona-2002]. 2000: Oswick and colleagues' critique of Senge's account [oswick-2000]. 2009: Bushe and Marshak place dialogue and conversation among the aims of dialogic OD [bushe-marshak-2009]. Bohm's book On Dialogue and Senge's The Fifth Discipline were not opened.

## Scope and boundaries

The method applies to groups. Bohm and colleagues set 20 to 40 people as best [bohm-1991]. It is not for problem solving or conflict resolution, in Bohm's account [bohm-1991], and Isaacs says it is not meant as a problem-solving technique [isaacs-1993]. It is not therapy or a T-group [bohm-1991]. Isaacs reports use with labor and management at a steel mill [isaacs-1993], and Karagianis lists corporate clients [karagianis-2001], so it has been applied within and between organizations.

## Neighboring concepts

Discussion: Bohm and colleagues say dialogue is not discussion, which tends to point toward a goal [bohm-1991]. T-groups and sensitivity training: dialogue is not a new name for them [bohm-1991]. Problem solving and conflict resolution: dialogue is not a technique for either [bohm-1991; isaacs-1993]. Dialogic OD: Bushe and Marshak treat the promotion of dialogue and conversation as an aim of dialogic OD, without naming Bohm's method [bushe-marshak-2009]. Not found: no opened source compares dialogue with deliberation, appreciative inquiry, or the World Cafe.

## Theoretical fit

Isaacs places dialogue within collective thinking and organizational learning [isaacs-1993]. Schein ties it to culture and organizational learning [schein-1993]. Its assumptions, as stated: thought is collective, and suspending judgments lets participants see assumptions they rarely question [bohm-1991; isaacs-1993]. Oswick and colleagues challenge the assumption, which they find in Senge, that dialogue should converge on one outcome [oswick-2000].

## Mechanism, measurement, and practice

Mechanism as claimed by its authors: suspension of thoughts, impulses, and judgments [bohm-1991]; suspending, not suppressing, views and listening without judgment [isaacs-1993]; and a container, the sum of a group's assumptions, shared intentions, and beliefs [isaacs-1993]. Isaacs's four stages move from instability of the container to creativity in the container [isaacs-1993]. Measurement: no instrument was found. Oswick and colleagues studied transcripts of 90 hours of recorded dialogue [oswick-2000]. Practice: Isaacs's consulting clients included Ford, Motorola, Shell, and Hewlett-Packard [karagianis-2001].

## Evidence

Evidence is mostly practitioner accounts. Isaacs reports cases such as a steel mill [isaacs-1993] and said in 1993 that the work was at an early stage [isaacs-1993]. Schein describes his personal experiences [schein-1993]. Oswick and colleagues analyzed 90 hours of recorded dialogue [oswick-2000], but to study how learning happens, not to test outcomes. No controlled or comparative study was found.

## Downstream consequences

The method fed the organizational learning work at MIT [isaacs-1993; karagianis-2001] and Isaacs's consulting with large companies [karagianis-2001]. Bushe and Marshak's dialogic OD counts the promotion of dialogue and conversation among its aims [bushe-marshak-2009]. No opened source traces a direct line from Bohm's method to specific later methods.

## Debates and critiques

Oswick and colleagues reject Senge's output-driven, univocal account in favor of a polyphonic perspective [oswick-2000]. They argue that Senge holds an instrumental view of dialogue and that the convergent pursuit of an uncontested outcome comes at a price [oswick-2000]. The proponents themselves stress limits: it is not a problem-solving technique [isaacs-1993] and needs experienced facilitators early on [bohm-1991]. Not found: no opened source makes the power critique or the "too unstructured" critique listed in the scope plan.

## Open questions

- Year and venue of Bohm's book On Dialogue.
- First use of "dialogue" as the name of this method.
- Founding year of the MIT Dialogue Project.
- Controlled evidence on outcomes.
- How the method differs from deliberation and the World Cafe.
- Ethical issues such as power and voice within dialogue groups.

## Proposed links and relations

- person:david-bohm (planned; Bohm et al. 1991, Isaacs 1993). Originator.
- person:edgar-schein (published; Schein 1993).
- person:peter-senge (planned; Oswick et al. 2000).
- concept:organizational-learning (published; Isaacs 1993, Schein 1993, Oswick et al. 2000).
- concept:dialogic-od (published; Bushe and Marshak 2009).
- method:t-groups (published; Bohm et al. 1991).
- Do not link person:david-isaacs; William Isaacs is a different person.

## Procedure

From Bohm, Factor, and Garrett: 20 to 40 people seated facing one another in one circle [bohm-1991]; sessions of about two hours [bohm-1991]; at least a week between sessions [bohm-1991]; leaders take part as equals [bohm-1991]; one or two experienced facilitators in the early stages [bohm-1991]. From Isaacs: begin without an agenda, a leader, or a decision to make, with a facilitator [isaacs-1993]; ask participants to suspend, not suppress, their views and to listen without judgment [isaacs-1993]. In Bonadona's summary of the 1999 book, the practices include listening and suspending, and the conditions form the container [bonadona-2002].

## Conditions and ethics

Both proponents require a facilitator [bohm-1991; isaacs-1993]. Bohm and colleagues say dialogue is not a T-group or sensitivity training [bohm-1991]. Isaacs says it is not meant as a problem-solving technique [isaacs-1993], so it suits settings without a decision to make. Oswick and colleagues warn that pressing for one agreed outcome comes at a price [oswick-2000]. Not found: no opened source sets out consent or other ethical rules for dialogue groups.
