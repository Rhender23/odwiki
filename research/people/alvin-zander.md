---
id: person:alvin-zander
kind: person
living: true
status: complete
researcher_model: claude-opus-5-5
researched: 2026-12-03
searches:
  - { where: web search, query: "\"Alvin Zander\" obituary group dynamics Michigan", note: "No obituary found. Found the ISR history page and the Deep Blue record of Zander 1979." }
  - { where: web search, query: "\"Alvin Zander\" 1913 OR 1914 died 1998 OR 1999 OR 2000 group dynamics professor emeritus", note: "Found the Forsyth and Kaufman 1997 review of Motives and Goals in Groups and Forsyth and Burnette 2005." }
  - { where: web search, query: "\"Alvin F. Zander\" OR \"Alvin Zander\" psychologist born 1913 died", note: "Found the CiNii authority record (name heading Zander, Alvin Frederick; no dates)." }
  - { where: web search, query: "\"Alvin Zander\" Ann Arbor died professor emeritus psychology group dynamics memoir", note: "Found a University of Michigan Faculty History memoir page; the site refused automated access (robots.txt unreachable) on two tries." }
  - { where: web search, query: "\"Zander, Alvin\" OR \"Alvin F. Zander\" \"1913-\" group dynamics", note: "archive.org catalog of the 1953 Group Dynamics lists \"Alvin Frederick Zander (1913-)\"; catalog data only, full text restricted." }
  - { where: OpenAlex, query: "The Study of Group Behavior During Four Decades", note: "Zander 1979, JABS 15(3):272-282, DOI 10.1177/002188637901500303; no abstract, closed access; not read." }
  - { where: OpenAlex, query: "doi:10.1177/001872677602901005", note: "Zander 1976, Human Relations 29(10); abstract read." }
  - { where: web search, query: "\"Alvin Zander\" died group dynamics University of Michigan professor emeritus", note: "Fix round. Opened the University Record obituaries page in the results (no mention of Zander) and the ISR history page (names him only in the 1948 group). No source confirming his death found." }
  - { where: OpenAlex, query: "Group Dynamics Research and Theory Cartwright Zander (1953-1955)", note: "Found 1953-1954 reviews, including Whyte 1954 in Social Problems." }
sources_read:
  - { id: rcgd-history, tier: secondary, read: full-text, note: "History page of the Research Center for Group Dynamics, University of Michigan. Institutional self-description; reliable for directorship dates." }
  - { id: isr-history, tier: secondary, read: excerpt, note: "ISR history timeline; read the 1948 and 1949 entries. Institutional." }
  - { id: zander-1976, tier: primary, read: abstract, note: "Zander's own article in Human Relations; abstract read via OpenAlex. Primary evidence of his work and his ISR affiliation." }
  - { id: forsyth-kaufman-1997, tier: secondary, read: full-text, note: "Book review in Contemporary Psychology of the 1996 Transaction reprint of Motives and Goals in Groups. Written by group researchers; openly admiring, so its praise is not used as neutral assessment." }
  - { id: forsyth-burnette-2005, tier: secondary, read: full-text, note: "History chapter on group research by Forsyth and Burnette. Scholarly secondary source; cites Zander's work several times." }
  - { id: whyte-1954, tier: secondary, read: excerpt, note: "W. F. Whyte's 1954 review in Social Problems. Only the header with bibliographic details was visible; supports publication facts only." }
claims:
  - { claim: "Zander was one of the colleagues who moved the Research Center for Group Dynamics from MIT to Michigan in 1948.", source: rcgd-history, location: "RCGD Founding", excerpt: "Dorwin Cartwright, Leon Festinger, John R. P. French, Jr., Ronald Lippit, and Alvin Zander", read: full-text }
  - { claim: "The center had been founded at MIT by Kurt Lewin in 1945 and moved to Michigan in 1948.", source: rcgd-history, location: "RCGD Founding", excerpt: "originally established at the Massachusetts Institute of Technology by Kurt Lewin in 1945", read: full-text }
  - { claim: "Zander directed the RCGD from 1959 to 1978.", source: rcgd-history, location: "list of directors", excerpt: "RCGD Director 1959-1978", read: full-text }
  - { claim: "The ISR history names Zander among the group of Lewin's experimental psychologists who came to Michigan in 1948.", source: isr-history, location: "1948 timeline entry, The Research Center for Group Dynamics", excerpt: "Alvin Zander were the next major infusion of talent as they came to Michigan.", read: excerpt }
  - { claim: "In 1949 the RCGD joined the Survey Research Center to form the Institute for Social Research.", source: isr-history, location: "1949 timeline entry, Establishment of ISR", excerpt: "the Research Center for Group Dynamics joined on Feb. 1 to form the Institute for Social Research", read: excerpt }
  - { claim: "Group Dynamics: Research and Theory, edited by Cartwright and Zander, was published by Row, Peterson in 1953.", source: whyte-1954, location: "review header", excerpt: "Edited by Dorwin Cartwright and Alvin Zander. White Plains, New York: Row, Peterson and Company, 1953.", read: excerpt }
  - { claim: "By 1997 Zander was emeritus director of the RCGD and professor emeritus of psychology at Michigan.", source: forsyth-kaufman-1997, location: "p. 1084, author note", excerpt: "Alvin Zander is emeritus director of the Research Center for Group Dynamics", read: full-text }
  - { claim: "Zander also wrote Making Groups Effective, Making Boards Effective, and Effective Social Action by Community Groups.", source: forsyth-kaufman-1997, location: "p. 1084, author note", excerpt: "Zander is author of Making Groups Effective (2nd ed.)", read: full-text }
  - { claim: "Motives and Goals in Groups rests on level-of-aspiration theory.", source: forsyth-kaufman-1997, location: "p. 1084", excerpt: "The work, which is grounded in level-of-aspiration theory,", read: full-text }
  - { claim: "Its premise is that people achieve more with clear goals and feedback on their progress.", source: forsyth-kaufman-1997, location: "p. 1084", excerpt: "People achieve more when they have clear goals in mind and are provided feedback about their progress toward those goals.", read: full-text }
  - { claim: "Zander used experiments to study how members choose goals for their groups, and also studied naturally occurring groups.", source: forsyth-kaufman-1997, location: "p. 1084", excerpt: "Through cautious experimentation he determines how individuals select goals for their groups", read: full-text }
  - { claim: "The reviewers note that later researchers added substantially to the understanding of group performance.", source: forsyth-kaufman-1997, location: "p. 1085", excerpt: "Researchers have added substantially to our understanding of group performance in the years since Motives and Goals in Groups was first published", read: full-text }
  - { claim: "In 1976 Zander gave his affiliation as the Institute for Social Research, University of Michigan.", source: zander-1976, location: "author affiliation (OpenAlex record, raw affiliation string)", excerpt: "Institute for Social Research, University of Michigan, Ann Arbor, Michigan 48106", read: abstract }
  - { claim: "Zander's 1976 article treats removing members and recruiting new ones as central processes in keeping a group going.", source: zander-1976, location: "abstract", excerpt: "The removal of group members and the recruiting of new ones are central processes in the maintenance of a group", read: abstract }
  - { claim: "The 1976 article states its bases for who is expelled and who is initiated as propositions.", source: zander-1976, location: "abstract", excerpt: "Bases for determining who will be expelled and who will be initiated are stated in the form of propositions.", read: abstract }
  - { claim: "Zander reported a 200 percent jump in the publication rate of papers on groups.", source: forsyth-burnette-2005, location: "p. 12", excerpt: "The publication rate of papers dealing with groups jumped by 200% (Zander, 1979).", read: full-text }
  - { claim: "Forsyth and Burnette list Zander's studies of motives and goals in groups among the work of the field.", source: forsyth-burnette-2005, location: "p. 13", excerpt: "Zander's (1971/1996) studies of motives and goals in groups", read: full-text }
  - { claim: "Motives and Goals in Groups appeared in 1971 and again in 1996.", source: forsyth-burnette-2005, location: "p. 13", excerpt: "Zander's (1971/1996) studies of motives and goals in groups", read: full-text }
  - { claim: "Forsyth and Burnette draw on Cartwright and Zander's 1968 edition for the field's historical roots.", source: forsyth-burnette-2005, location: "p. 4", excerpt: "As Cartwright and Zander (1968) suggest in their review of the field's historical roots", read: full-text }
---

## Scope plan

Person: group dynamics researcher at the University of Michigan. Possibly deceased; confirm. (Fix round: not confirmed; treated as living.) Field: social psychology and group dynamics.

Confirmed (ISR history page, https://isr.umich.edu/about/history/, opened): Zander was one of the group that came with the Research Center for Group Dynamics to Michigan in 1948 after working with Kurt Lewin at MIT.

Leads (unverified): Cartwright and Zander (eds.), Group Dynamics: Research and Theory (1953, with later editions); Zander, Motives and Goals in Groups (1971); Zander, Making Groups Effective (1982); Zander, Effective Social Action by Community Groups (1990); Zander's directorship of RCGD; his part in Lewin's group at MIT and Iowa; obituary and Michigan Record items. Verify each against a catalog record.

Aliases: Alvin F. Zander, Alvin Frederick Zander (check middle name).

Neighbors to separate from: Dorwin Cartwright (co-editor), Ronald Lippitt, Leon Festinger, John R. P. French, Kurt Lewin.

Critical sources: reviews of Group Dynamics in the 1950s (the American Sociological Review 1954 volume appeared in search results, unopened).

Living-person check: likely not living. Confirm life dates from a Michigan obituary, Bentley Historical Library finding aid, Library of Congress authority file, or Social Security Death Index-style public records; do not guess.

Queries: "Alvin Zander" group dynamics obituary; "Alvin Zander" Motives and Goals in Groups; Zander Cartwright 1953; "Alvin Zander" Bentley finding aid; "Alvin Zander" Lewin MIT. Use OpenAlex, Crossref, WorldCat, Michigan Record, Bentley.

## Sourced life facts

Not found: no source opened gives Zander's birth date, birthplace, or death date. Searched the University Record, ISR and RCGD pages, OpenAlex, CiNii, and general web search for an obituary. The University of Michigan Faculty History memoir page for "Alvin F. Zander" appeared in search but refused automated access. Catalog headings (archive.org, CiNii) give the name "Alvin Frederick Zander," and archive.org adds "(1913-)", but these are catalog data, not read sources. In 1997 he was described as emeritus director of the RCGD and professor emeritus at Michigan (forsyth-kaufman-1997), so he was alive and retired then. No source read confirms that he has died, so the entry treats him as living under the living-persons policy. No source read states his nationality or calls him a social psychologist; those descriptors were removed.

## Education and training

Not found: no source opened names Zander's degrees, institutions, or years of study. The scope plan's lead that he worked with Lewin at Iowa could not be confirmed. The RCGD history and the ISR history say only that he was among Lewin's colleagues at MIT before the 1948 move to Michigan. The Faculty History memoir, which may list his degrees, could not be opened.

## Career and affiliations

Kurt Lewin founded the Research Center for Group Dynamics (RCGD) at MIT in 1945 (rcgd-history). After Lewin's death in 1947, Zander was one of five colleagues, with Cartwright, Festinger, French, and Lippitt, who moved the center to Michigan in 1948 (rcgd-history). The ISR history names him in that group (isr-history). On February 1, 1949, the RCGD joined the Survey Research Center to form the Institute for Social Research (isr-history). In 1976 he gave his affiliation as the Institute for Social Research, University of Michigan (zander-1976). He directed the RCGD from 1959 to 1978, following Cartwright (rcgd-history). By 1997 he was emeritus director of the RCGD and professor emeritus of psychology at the University of Michigan in Ann Arbor (forsyth-kaufman-1997).

## Teachers, collaborators, and students

Kurt Lewin was the founder of the center in which Zander worked at MIT (rcgd-history). Colleagues in the 1948 move: Dorwin Cartwright, Leon Festinger, John R. P. French Jr., and Ronald Lippitt (rcgd-history). Co-editor: Dorwin Cartwright, on Group Dynamics: Research and Theory, first published by Row, Peterson in 1953 (whyte-1954), with a 1968 edition used by later historians (forsyth-burnette-2005). Students: none named in sources opened. No source opened says he was Lewin's student, so Lewin is treated as a senior colleague, not a teacher.

## Contributions

Group dynamics text: co-editor with Cartwright of Group Dynamics: Research and Theory (Row, Peterson, 1953) (whyte-1954). Forsyth and Burnette rely on its 1968 edition for the roots of group research (forsyth-burnette-2005). Group goals: Motives and Goals in Groups, first published in 1971 and reprinted in 1996, is grounded in level-of-aspiration theory. Its premise is that people achieve more with clear goals and feedback on progress. Zander used careful experiments on how members choose group goals and also studied natural groups (forsyth-kaufman-1997). Membership: his 1976 Human Relations article treats removing and recruiting members as central to group maintenance and states the bases as propositions (zander-1976). Applied books: Making Groups Effective, Making Boards Effective, and Effective Social Action by Community Groups (forsyth-kaufman-1997). History: in 1979 he reported a 200 percent jump in the rate of papers on groups (forsyth-burnette-2005).

## Reception and critique

Forsyth and Kaufman (1997) call Motives and Goals in Groups a classic research monograph and praise it without reservation. Because the review is admiring, its praise is not used as neutral assessment. They do note that researchers have added substantially to the understanding of group performance since the book first appeared (forsyth-kaufman-1997). Forsyth and Burnette list Zander's work on group motives and goals in their history (forsyth-burnette-2005). They report critiques of the group dynamics movement in general (Steiner 1974; McGrath 1997), not of Zander specifically. The 1950s reviews of Group Dynamics (Whyte 1954; Hartford 1953) could not be read beyond their headers.

## Living-person check

No source read confirms Zander's death, so he is treated as living. The latest dated source read describes him in 1997 as emeritus director of the RCGD and professor emeritus of psychology at Michigan (forsyth-kaufman-1997). The entry uses only public professional facts, each sourced: his roles, affiliations, directorship, publications, and how other scholars use his work. It gives no birth year, contact details, family, health, or finances. Nationality and the label "social psychologist" were dropped because no source read states them.

## Open questions

- Birth year and place (archive.org catalog shows "1913-"; unconfirmed by a read source).
- Death year; whether he is living. No obituary was found in a second search. He would be over 110 if born in 1913, but that date is from an unread catalog record. Treated as living until a source settles it.
- Education: degrees and institutions.
- Whether he worked with Lewin at Iowa before MIT.
- Year he joined the Michigan faculty, and his retirement year.
- Honors and awards.

## Proposed links and relations

- affiliations: organization:research-center-for-group-dynamics (rcgd-history), organization:institute-for-social-research (isr-history, zander-1976).
- known_for: concept:group-dynamics (whyte-1954, forsyth-burnette-2005).
- related: person:dorwin-cartwright (whyte-1954).
- Body links: person:kurt-lewin, person:leon-festinger, person:john-r-p-french, person:ronald-lippitt.
