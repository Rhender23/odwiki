---
id: model:managerial-grid
kind: model
living: false
status: complete
researcher_model: claude-opus-5-5
researched: 2026-12-11
searches:
  - { where: web search, query: "\"The Managerial Grid in Three Dimensions\" Blake Mouton Training and Development Journal 1967", note: "Found the ATD archive PDF of the 1967 article (read in full), the ERIC record of the 1964 book (abstract read), and the SAGE Encyclopedia of Management Theory entry (excerpt read)." }
  - { where: web search, query: "\"The managerial grid\" \"key orientations for achieving production through people\" Blake Mouton Gulf 1964 catalog", note: "Found the Texas A&M catalog record (Houston, Gulf, 1964, xii, 340 pages) and the ERIC record. Catalog records prove only publication facts and are not listed as sources read." }
  - { where: web search, query: "Cai Fink Walker \"Robert R. Blake, With Recognition of Jane S. Mouton\" Negotiation and Conflict Management Research", note: "Found the open NCMR article; read in full through several targeted reads." }
  - { where: web search, query: "Burke \"Blake, Robert R., and Jane S. Mouton: Concern for People and Production\" Palgrave Handbook of Organizational Change Thinkers", note: "Found the RePEc page with the chapter abstract (read)." }
  - { where: web search, query: "Blake Mouton \"Why the OD Movement Is Stuck\" Training and Development Journal 1979", note: "Found the ATD archive PDF; read in full for the Grid OD phases and the Exxon sites." }
  - { where: web search, query: "\"Breakthrough in Organization Development\" Blake Mouton Barnes Greiner Harvard Business Review 1964", note: "No open copy or abstract of the 1964 HBR article was found. Found the 1968 California Management Review sequel (abstract read)." }
  - { where: Crossref, query: "Breakthrough in Organization Development Harvard Business Review 1964 Blake", note: "No record of the 1964 HBR article. Returned the 1968 CMR sequel, DOI 10.2307/41164162." }
  - { where: OpenAlex, query: "managerial grid predictor conflict resolution managerial effectiveness", note: "Found Bernardin and Alvares (1976), ASQ 21(1), DOI 10.2307/2391879. In the fix round the abstract could not be reopened (reviewer fetch blocked; scilit record shows no abstract; no other copy found), so the source is not used and its findings are a gap." }
  - { where: OpenAlex, query: "great hi-hi leader behavior myth", note: "Found Larson, Hunt, and Osborn (1976) and the 1975 proceedings version; abstracts read. They test Ohio State high-high combinations and do not name the Grid, so they are not cited." }
  - { where: web search, query: "\"The new managerial grid\" Blake Mouton 1978 Gulf catalog record", note: "A UiTM catalog record gives The New Managerial Grid (Gulf, 1978, ix, 329 pages) as an edition of the 1964 work. Catalog only; not a source read." }
  - { where: web search, query: "\"Leadership dilemmas--grid solutions\" Blake McCanse 1991 Gulf", note: "A UniSZA catalog record gives Blake and Anne Adams McCanse, Leadership Dilemmas—Grid Solutions (Gulf, 1991). Catalog only; no source read says it renamed the model." }
  - { where: Open Library, query: "the managerial grid blake mouton", note: "Request was blocked for permission and not retried." }
  - { where: Wikipedia, query: "Managerial_grid_model", note: "Opened. Its claims about added styles are tagged citation needed and it does not cover critiques; not used." }
sources_read:
  - { id: blake-mouton-1967, tier: primary, read: full-text, note: "Robert R. Blake and Jane S. Mouton, The Managerial Grid in Three Dimensions, Training and Development Journal, January 1967, pp. 2-5. Read in full from the ATD archive PDF. The originators' own account; promotes the 9,9 style. Adds the third dimension." }
  - { id: eric-managerial-grid, tier: tertiary, read: abstract, note: "ERIC record ED023049 for The Managerial Grid: Key Orientations for Achieving Production through People (Gulf Publishing). Abstract read. An abstractor's summary of the book, entered in January 1968; gives 351 pages, which differs from the Texas A&M catalog's 340. Neutral in tone; reports the book's claims without testing them." }
  - { id: blake-mouton-1979, tier: primary, read: full-text, note: "Blake and Mouton, Why the OD Movement Is 'Stuck' and How to Break It Loose, Training and Development Journal, September 1979, pp. 12-20. Read in full. Self-interested first-hand account that argues for Grid OD; used only for the authors' own description of the Grid OD phases and sites." }
  - { id: cai-fink-walker-2021, tier: secondary, read: full-text, critical: true, note: "Deborah Cai, Edward Fink, and Cameron Walker, Negotiation and Conflict Management Research 14(1), 51-59 (2021). Read in full. A tribute in a series on conflict-management pioneers, sympathetic in tone, but it reports Malloy's (1998) criticism of the Grid evidence." }
  - { id: burke-2021, tier: secondary, read: abstract, critical: true, note: "W. Warner Burke, chapter in The Palgrave Handbook of Organizational Change Thinkers, 2nd ed. (2021), pp. 213-222. Abstract read on RePEc. Burke is a senior OD scholar; the abstract weighs the Grid against situational models." }
  - { id: andersen-2013, tier: tertiary, read: excerpt, note: "Jon Aarum Andersen, Managerial Grid, Encyclopedia of Management Theory (SAGE, 2013), pp. 475-477. Only the opening of the entry was visible. A neutral reference entry." }
  - { id: zand-2009, tier: secondary, read: full-text, note: "Dale E. Zand, Organization Development and Change: A Reflection on Where We Came From (revised 2009; first in the ODC Newsletter, Winter 2002). Read in full. A participant's memoir, not a scholarly history." }
  - { id: loftin-et-al-1968, tier: primary, read: abstract, note: "Blake, Mouton, Sloma, and Loftin, A Second Breakthrough in Organization Development, California Management Review 11(2), 73-78 (1968). Abstract read on the CMR site; bibliographic data from Crossref. The authors' own report on a Grid OD site." }
  - { id: larson-hunt-osborn-1976, tier: secondary, read: abstract, critical: true, note: "Larson, Hunt, and Osborn, The Great Hi-Hi Leader Behavior Myth, Academy of Management Journal 19(4), 628-641 (1976), DOI 10.2307/255796. Abstract read (cut off in OpenAlex); the 1975 proceedings abstract was also read. Tests Ohio State high-high combinations; the abstracts do not mention the Grid, so it is background only and not cited." }
claims:
  - { claim: "The ERIC abstract says the Grid places concern for production on the horizontal axis and concern for people on the vertical axis.", source: eric-managerial-grid, location: abstract, excerpt: "The Managerial Grid arranges a concern for production on the horizontal axis and a concern for people on the vertical axis", read: abstract }
  - { claim: "Blake and Mouton give the Grid's horizontal dimension as concern for production.", source: blake-mouton-1967, location: p. 4, excerpt: "The Managerial Grid's horizontal dimension is concern for production.", read: full-text }
  - { claim: "The vertical axis is concern for people, running from a low of 1.", source: blake-mouton-1967, location: p. 4, excerpt: "The vertical axis is concern for people, ranging from a low of 1,", read: full-text }
  - { claim: "Each scale runs from 1, very low concern, through 5, an intermediate amount.", source: blake-mouton-1967, location: p. 4, excerpt: "It ranges from 1, a very low concern, through 5, an intermediate amount of concern", read: full-text }
  - { claim: "Blake and Mouton used a 9-point scale.", source: burke-2021, location: abstract, excerpt: "Using a 9-point scale, Blake and Mouton argued further", read: abstract }
  - { claim: "1,1 shows minimum concern for production and for people.", source: eric-managerial-grid, location: abstract, excerpt: "1,1 shows minimum concern for production and people;", read: abstract }
  - { claim: "9,1 shows major production emphasis and minimum human considerations.", source: eric-managerial-grid, location: abstract, excerpt: "9,1 shows major production emphasis and minimum human considerations;", read: abstract }
  - { claim: "1,9 shows maximum concern for friendly working conditions and minimum production emphasis.", source: eric-managerial-grid, location: abstract, excerpt: "1,9 shows maximum concern for friendly working conditions and minimum production emphasis;", read: abstract }
  - { claim: "5,5 shows adequate production and satisfactory morale, and 9,9 shows major concern for both people and production.", source: eric-managerial-grid, location: abstract, excerpt: "5,5 shows adequate production and satisfactory morale; and 9,9 shows major concern for people and production.", read: abstract }
  - { claim: "Managers high on both concerns use a team style.", source: cai-fink-walker-2021, location: opening section, excerpt: "use a team style", read: full-text }
  - { claim: "Managers high on concern for people and low on production use a country club style.", source: cai-fink-walker-2021, location: opening section, excerpt: "use a country club style", read: full-text }
  - { claim: "Managers high on production and low on people use a produce-or-perish, or task, style.", source: cai-fink-walker-2021, location: opening section, excerpt: "use a produce-or-perish–or task–style", read: full-text }
  - { claim: "The style low on both concerns is called impoverished.", source: cai-fink-walker-2021, location: opening section, excerpt: "referred to as impoverished.", read: full-text }
  - { claim: "The middle style is a middle-of-the-road, or compromise, style.", source: cai-fink-walker-2021, location: opening section, excerpt: "a middle-of-the-road approach, or compromise style.", read: full-text }
  - { claim: "Blake and Mouton wrote that the 9,9 relationship is the universal value.", source: blake-mouton-1967, location: p. 2, excerpt: "The 9,9 relationship shown in the Grid constitutes the universal value.", read: full-text }
  - { claim: "Blake and Mouton called 9,9 the soundest basis for a human relationship in the context of production.", source: blake-mouton-1967, location: p. 2, excerpt: "9,9 is the soundest basis for a human relationship in the context of production.", read: full-text }
  - { claim: "Blake and Mouton argued that 9,9 was more useful, more preferred by managers, and more effective.", source: cai-fink-walker-2021, location: section Beyond the Grid, excerpt: "the 9,9 approach to leadership was more useful, more preferred by managers, and more effective.", read: full-text }
  - { claim: "Burke writes that Blake and Mouton held there was one best way to lead and manage.", source: burke-2021, location: abstract, excerpt: "they took the position that there was one best way to lead and mange", read: abstract }
  - { claim: "Burke describes 5,5 as their second-best, compromising style.", source: burke-2021, location: abstract, excerpt: "in the middle of the Grid 5,5 was a second-best, compromising style", read: abstract }
  - { claim: "The ERIC abstract reports the book's claim that most American managers are 5,5, while the ideal 9,9 encourages teamwork and mutual respect.", source: eric-managerial-grid, location: abstract, excerpt: "Most American managers are 5,5, but the ideal, the 9,9 Management, encourages teamwork and mutual respect,", read: abstract }
  - { claim: "Blake and Mouton wrote that each managerial style is found to some degree in every person.", source: blake-mouton-1967, location: p. 4, excerpt: "Each managerial style is found to some degree in every person.", read: full-text }
  - { claim: "The third dimension of the Grid is the thickness or depth of a style.", source: blake-mouton-1967, location: p. 4, excerpt: "The third dimension of the Managerial Grid represented is the thickness or depth of a given style.", read: full-text }
  - { claim: "Thickness concerns how long a style is maintained in a given situation.", source: blake-mouton-1967, location: p. 4, excerpt: "It deals with how long a managerial style is maintained in any given situation of interaction", read: full-text }
  - { claim: "A thin style is easily changed under pressure; a thick one withstands pressure.", source: blake-mouton-1967, location: p. 5, excerpt: "A thin theory is easily changed under pressure. A thick theory withstands pressure.", read: full-text }
  - { claim: "A person may hold a 5,5 approach and later shift to a 9,1 strategy.", source: blake-mouton-1967, location: p. 4, excerpt: "A person may hold on to a 5,5 approach until eventually he shifts and adopts a 9,1 strategy", read: full-text }
  - { claim: "Andersen writes that Blake and Mouton rejected the idea that leadership style is based in personality.", source: andersen-2013, location: opening of entry, excerpt: "Blake and Mouton rejected the notion that leadership style has its basis in personality.", read: excerpt }
  - { claim: "Andersen calls leadership style the behavior or behavioral pattern of leaders.", source: andersen-2013, location: opening of entry, excerpt: "Leadership style denotes the behavior or behavioral pattern of leaders.", read: excerpt }
  - { claim: "Andersen says the Grid's dimensions are the same as those of the Ohio State Leadership Studies.", source: andersen-2013, location: opening of entry, excerpt: "These dimensions are the same as those used by the Ohio State Leadership Studies", read: excerpt }
  - { claim: "Andersen also links them to the employee-centered and production-centered dimensions of the Michigan studies.", source: andersen-2013, location: opening of entry, excerpt: "the dimensions of “employee-centered” and “production-centered” from the Michigan Studies.", read: excerpt }
  - { claim: "Cai, Fink, and Walker name Kurt Lewin's work on participative over autocratic leadership as an early influence on the Grid.", source: cai-fink-walker-2021, location: opening section, excerpt: "Some of the earliest work that influenced the development of Blake and Mouton’s Grid", read: full-text }
  - { claim: "They also cite the Ohio State studies of the 1940s, which sought to identify the behaviors leaders use.", source: cai-fink-walker-2021, location: opening section, excerpt: "A series of studies at Ohio State University in the 1940s set out to identify behaviors that leaders use.", read: full-text }
  - { claim: "They cite Michigan studies of the 1950s that identified employee and production orientations.", source: cai-fink-walker-2021, location: opening section, excerpt: "identified two leadership styles based on the whether a leader had an employee orientation", read: full-text }
  - { claim: "Cai, Fink, and Walker write that the Grid set out to show the advantages of Theory Y.", source: cai-fink-walker-2021, location: opening section, excerpt: "set out to demonstrate the advantages of Theory Y as a leadership style.", read: full-text }
  - { claim: "Blake and Mouton worked together as organizational consultants at Standard Oil, where they developed what became the Grid.", source: cai-fink-walker-2021, location: section Jane Srygley Mouton, excerpt: "Blake and Mouton worked together as organizational consultants at Standard Oil.", read: full-text }
  - { claim: "The original model was published in 1964.", source: cai-fink-walker-2021, location: opening section, excerpt: "This original model was published in 1964.", read: full-text }
  - { claim: "Andersen dates Blake and Mouton's first book on the theory to 1964.", source: andersen-2013, location: opening of entry, excerpt: "Blake and Mouton’s first book on their theory appeared in 1964.", read: excerpt }
  - { claim: "Burke notes that their work drew on field research, especially at Humble Oil near Houston.", source: burke-2021, location: abstract, excerpt: "field research especially at Humble Oil in the Houston area", read: abstract }
  - { claim: "Zand recalls that Blake and Herb Shepard began experimenting with instrumented T-groups.", source: zand-2009, location: section on early OD, excerpt: "Bob Blake and Herb Shepard began experimenting with \"instrumented\" T-groups.", read: full-text }
  - { claim: "Zand writes that Blake and Mouton refined the instrumented approach and developed the Grid as a framework for OD.", source: zand-2009, location: section on early OD, excerpt: "Bob Blake and Jane Mouton (1964) refined the instrumented approach and developed their managerial grid framework for OD.", read: full-text }
  - { claim: "Zand describes the Grid as based on two dimensions of leadership behavior, concern for people and concern for task.", source: zand-2009, location: section on early OD, excerpt: "was based on two-dimensions of leadership behavior – concern for people and concern for task.", read: full-text }
  - { claim: "Burke writes that the five-day Grid Seminar became popular worldwide in the 1960s.", source: burke-2021, location: abstract, excerpt: "Blake and Mouton’s 5-day Grid Seminar in the 1960s became popular worldwide.", read: abstract }
  - { claim: "In 1967 Blake and Mouton described the Grid as a basis for management development.", source: blake-mouton-1967, location: p. 2, excerpt: "is being used as a basis for management development", read: full-text }
  - { claim: "They placed it within a six-phase approach to Grid Organization Development.", source: blake-mouton-1967, location: p. 2, excerpt: "Used in the context of the six-phase approach to Grid Organization Development", read: full-text }
  - { claim: "The ERIC abstract lists the long-term effort toward 9,9: Grid seminar training, team development, intergroup relationships, improvement goals, goal attainment, and stabilization.", source: eric-managerial-grid, location: abstract, excerpt: "To approach a 9,9 goal, a long term effort should be made with Managerial Grid Laboratory-Seminar training,", read: abstract }
  - { claim: "The later steps listed are team development, horizontal and vertical relationships, improvement goals, goal attainment, and stabilization.", source: eric-managerial-grid, location: abstract, excerpt: "team development, horizontal and vertical organizational relationships, organizational improvement goals,", read: abstract }
  - { claim: "Blake and Mouton described Phase 4 as an ideal strategic model meant to help management regain or establish control.", source: blake-mouton-1979, location: pp. 14-17, excerpt: "aiding management to regain control, or even to establish it for the first time.", read: full-text }
  - { claim: "The ERIC abstract reports the book's study of 716 members of one organization, in which career accomplishment was related to managerial style.", source: eric-managerial-grid, location: abstract, excerpt: "A study of 716 members of one organization showed that career accomplishment is consistently related to managerial style;", read: abstract }
  - { claim: "In that study, greater career accomplishment went with the 9,9 and 9,1 approaches.", source: eric-managerial-grid, location: abstract, excerpt: "the greater a career accomplishment, the more likely that the approach is 9,9 and 9,1.", read: abstract }
  - { claim: "The book reports an experiment, in its fifth year, in an industrial plant of 2,400 that made considerable gains.", source: eric-managerial-grid, location: abstract, excerpt: "An experiment now in its fifth year in an industrial plant of 2,400 implemented these suggestions", read: abstract }
  - { claim: "Blake, Mouton, and colleagues reported a second Grid OD site in 1968, a plant they called Sigma Corp.", source: loftin-et-al-1968, location: abstract, excerpt: "The plant moving toward the modern assumption is referred to here as the Sigma Corp.", read: abstract }
  - { claim: "The 1968 abstract describes Grid Organization Development as a new approach to management development.", source: loftin-et-al-1968, location: abstract, excerpt: "pioneered a new approach, Grid Organization Development, to management development", read: abstract }
  - { claim: "In 1970 Blake and Mouton proposed the Conflict Grid.", source: cai-fink-walker-2021, location: opening section, excerpt: "In 1970, Blake and Mouton proposed the Conflict Grid, which is often overlooked.", read: full-text }
  - { claim: "A much later version by McKee and Carlson (1999) added two styles.", source: cai-fink-walker-2021, location: footnote 1, excerpt: "A much later version (McKee & Carlson, 1999) of the Managerial Leadership Grid added two managerial leadership styles.", read: full-text }
  - { claim: "Andersen writes that the Grid has been applied worldwide to private, public, and voluntary organizations.", source: andersen-2013, location: opening of entry, excerpt: "The grid theory has been applied all over the world, to private, public, and voluntary organizations.", read: excerpt }
  - { claim: "Cai, Fink, and Walker cite Malloy (1998), who wrote that the Grid has not been extensively or rigorously tested.", source: cai-fink-walker-2021, location: opening section, excerpt: "it has not been extensively or rigorously tested.", read: full-text }
  - { claim: "In the passage they quote, Malloy describes an early Grid study that ran for 12 months without a control group.", source: cai-fink-walker-2021, location: "opening section, Malloy quotation", excerpt: "This was a longitudinal study over 12 months, but without a control group.", read: full-text }
  - { claim: "Malloy also notes that the assessments were made after the study and compared with retrospective perceptions.", source: cai-fink-walker-2021, location: "opening section, Malloy quotation", excerpt: "the assessments were made after the study and compared with respondents' retrospective perceptions.", read: full-text }
  - { claim: "Burke writes that situational models, best represented by Hersey and Blanchard's, challenged the one-best-way view.", source: burke-2021, location: abstract, excerpt: "situational leadership models best represented by Hersey and Blanchard’s model.", read: abstract }
  - { claim: "Burke writes that Blake and Mouton eventually lost the popularity war.", source: burke-2021, location: abstract, excerpt: "they eventually lost the popularity war.", read: abstract }
  - { claim: "Blake and Mouton rejected situationalism, arguing that it ignores principles of behavioral science.", source: cai-fink-walker-2021, location: section Beyond the Grid, excerpt: "refuted situationalism as an approach to leadership, arguing that it ignores principles of behavioral science.", read: full-text }
  - { claim: "A style is written as a pair of numbers, such as 9,1.", source: eric-managerial-grid, location: abstract, excerpt: "9,1 shows major production emphasis and minimum human considerations;", read: abstract }
  - { claim: "Cai, Fink, and Walker list the 1964 book as The Managerial Grid, Houston, Gulf Publishing.", source: cai-fink-walker-2021, location: references, excerpt: "Blake, R. R., & Mouton, J. S. (1964). The managerial grid. Houston, TX: Gulf Publishing.", read: full-text }
  - { claim: "The Conflict Grid used a 1 to 9 scale on each axis.", source: cai-fink-walker-2021, location: opening section, excerpt: "the conflict grid used a 1 to 9 scale (1 = low, 9 = high) on each axis.", read: full-text }
  - { claim: "In Blake and Mouton's own account, early seminars took place at Exxon in Baton Rouge in the 1950s.", source: blake-mouton-1979, location: p. 12, excerpt: "the Exxon Baton Rouge seminars in the Fifties", read: full-text }
  - { claim: "A later experiment took place at the Exxon refinery in Baytown, Texas.", source: blake-mouton-1979, location: p. 14, excerpt: "The third experiment at the Exxon refinery in Baytown, Texas immediately followed the second.", read: full-text }
  - { claim: "At Baytown they built a learning environment centered on Grid theory.", source: blake-mouton-1979, location: p. 14, excerpt: "a theory-based behavior learning environment, centered on Grid theory.", read: full-text }
working_definition: "The Managerial Grid is a model of managerial style, applied to the individual manager, that places a manager's approach on two nine-point scales, concern for production and concern for people, and names the styles at their main combinations, from 1,1 to 9,9."
definition_tests: { not_circular: pass, not_defined_by_effects_or_causes: pass, says_what_it_is_not_only_what_it_is_not: pass, not_too_broad: pass, not_too_narrow: pass }
---

## Scope plan

What it is: Blake and Mouton's two-axis model rating leaders on concern for production and concern for people, with a "9,9" style as the ideal; field: leadership and OD training. Confirm the exact axes and labels from a primary source.

Aliases: Managerial Grid, Leadership Grid, Blake-Mouton grid, grid OD, 9,9 management.

Leads (unverified): Blake and Mouton, "The Managerial Grid" (Gulf Publishing, 1964), with later revisions as the "Leadership Grid" (Blake and McCanse 1991); Blake, Mouton, Barnes, and Greiner, "Breakthrough in Organization Development," Harvard Business Review, 1964; "Building a Dynamic Corporation Through Grid Organization Development" (1969). Critique leads: Bernardin and Alvares 1976, Larson, Hunt, and Osborn 1976, and Yukl's reviews (all unverified); Nystrom 1978. Ohio State leadership studies and Michigan studies as roots.

Neighbors: Ohio State initiating structure and consideration, Fiedler contingency, Hersey-Blanchard situational leadership, Likert's systems.

Roots to check: Ohio State and Michigan leader behavior studies, and the Esso work (see study entry).

Queries: Blake Mouton 1964 Managerial Grid catalog record; "Breakthrough in Organization Development" 1964; Blake McCanse 1991 Leadership Grid; Yukl leadership behavior review grid; Bernardin Alvares 1976 grid test; Grid OD evaluation studies. Use Crossref, OpenAlex, HBR archive, WorldCat.

## Definitions compared

- **Blake and Mouton (1967).** A grid on which a manager's style is located by two concerns: concern for production on the horizontal axis and concern for people on the vertical axis, each scaled from 1 (very low) [blake-mouton-1967]. Kind of thing: a framework of managerial styles that "appears to define dilemmas of management." Applies to the individual manager. Essential features: two concerns, a 1-9 scale, named positions, and 9,9 as the "universal value." Dimensions: two, plus a third, thickness (how long a style holds under pressure). Stability: not fixed; every style is found to some degree in every person, and a person may shift from one style to another under pressure.
- **ERIC abstract of the 1964 book.** The Grid "arranges" the two concerns on two axes and defines 1,1, 9,1, 1,9, 5,5, and 9,9 [eric-managerial-grid]. Kind: an arrangement or map. Level: managers. Features: five anchor styles, with 9,9 as the ideal.
- **Andersen (2013).** "A framework for understanding and executing effective leadership," in which leadership style means the behavior or behavioral pattern of leaders; Blake and Mouton rejected a personality basis for style [andersen-2013]. Kind: a framework. Level: leaders. Features: behavior, not personality; two dimensions.
- **Zand (2009).** A framework for OD based on two dimensions of leadership behavior, concern for people and concern for task [zand-2009]. Kind: an OD framework. Note the wording "task" for "production."
- **Cai, Fink, and Walker (2021).** A way of classifying managers by high or low concern for employees and for production, yielding five styles [cai-fink-walker-2021]. They also call it the Managerial Leadership Grid.
- **Burke (2021).** Rates a manager's concern for production and for people on a 9-point scale, and holds that 9,9 is the best style [burke-2021].

All sources agree on the two concerns and the named positions. They differ in what they call it (a framework, a grid, a model), in whether "production" or "task" is the second concern, and in how much weight they give the normative 9,9 claim.

Working definition: "The Managerial Grid is a model of managerial style, applied to the individual manager, that places a manager's approach on two nine-point scales, concern for production and concern for people, and names the styles at their main combinations, from 1,1 to 9,9."

Tests. Not circular: the definition does not use "grid" to explain the grid; it describes the scales and styles. Not defined by causes or effects: it says what the model contains, not what it produces or where it came from. Positive: it says what the model is. Not too broad: the named concerns, the 1-9 scales, and the named styles exclude Likert's systems (organization-level types), Fiedler's contingency model (situation-dependent), and Ohio State behavior scales (which do not name 9,9 positions). Not too narrow: it covers the 1964 version and the later versions that keep the two concerns, including the added third dimension, which describes a property of a style on the same grid.

## Word history

Not found: no opened source says who first used the word "grid" for the model or explains the choice of word. Searched the 1967 article, the ERIC abstract, Cai, Fink, and Walker, Burke's abstract, and Andersen's entry. The opened sources show the name in use by 1964: the book title The Managerial Grid (Gulf Publishing, 1964) appears in the reference lists of Blake and Mouton (1967) and Cai, Fink, and Walker (2021). Cai, Fink, and Walker also use "Managerial Leadership Grid." Andersen uses "the managerial, or leadership, grid." Blake and Mouton coined related names: Grid Organization Development (1967, 1968) and the Conflict Grid (1970, per Cai, Fink, and Walker). The name "Leadership Grid" appears in the title of a 1991 book by Blake and Anne Adams McCanse per a catalog record, but no opened source says when or why the model was renamed.

## Intellectual lineage

Cai, Fink, and Walker trace the Grid to earlier leadership research. They name Kurt Lewin's work in the 1930s and 1940s on participative over autocratic leadership; the Ohio State studies of the 1940s, which set out to identify the behaviors leaders use; and the University of Michigan studies of the 1950s, which identified employee and production orientations [cai-fink-walker-2021]. They also write that the Grid set out to show the advantages of McGregor's Theory Y. Andersen states that the Grid's dimensions are the same as those of the Ohio State Leadership Studies and links them to the Michigan employee-centered and production-centered dimensions [andersen-2013]. Zand places the Grid in the line of laboratory training: Blake and Herb Shepard experimented with instrumented T-groups, and Blake and Mouton refined that instrumented approach into the Grid [zand-2009].

## Historical context

The Grid came out of consulting in the oil industry in the 1950s and early 1960s. Cai, Fink, and Walker write that Blake and Mouton worked together as organizational consultants at Standard Oil, where they developed what became the Grid, and that they formed the firm that became Grid International in 1961 [cai-fink-walker-2021]. Burke's abstract says their work drew on field research, especially at Humble Oil near Houston [burke-2021]. Blake and Mouton's own 1979 account describes leadership seminars at Exxon sites (Baton Rouge, Bayway, Baytown) and says Grid theory was introduced at Baytown [blake-mouton-1979]. Zand ties the Grid to the instrumented T-group experiments of Blake and Shepard [zand-2009]. The original model was published in 1964 [cai-fink-walker-2021] [andersen-2013].

## Development over time

- 1964: The Managerial Grid (Gulf Publishing, Houston) sets out the two concerns and five styles [eric-managerial-grid] [cai-fink-walker-2021].
- 1967: Blake and Mouton add a third dimension, thickness or depth, meaning how long a style holds under pressure [blake-mouton-1967]. They describe the Grid as used in a six-phase approach to Grid Organization Development.
- 1968: A second Grid OD site, "Sigma Corp.," is reported in California Management Review [loftin-et-al-1968].
- 1970: The Conflict Grid applies the same 1-9 scaling to conflict [cai-fink-walker-2021].
- 1979: Blake and Mouton describe the later Grid OD phases, including Phase 4, an ideal strategic model [blake-mouton-1979].
- 1999: A version by McKee and Carlson adds two more styles [cai-fink-walker-2021].
Catalog records (not counted as sources read) show The New Managerial Grid (1978) and Leadership Dilemmas—Grid Solutions (Blake and McCanse, 1991).

## Scope and boundaries

The Grid describes the style of an individual manager. Andersen notes that Blake and Mouton treated style as behavior, not personality [andersen-2013]. The 1967 article says every style is present to some degree in every person and that a person may shift styles, so the Grid locates a dominant approach rather than a fixed trait [blake-mouton-1967]. The model was also used at the organization level through Grid OD, a multi-phase program for whole organizations [blake-mouton-1967] [eric-managerial-grid]. Andersen reports applications in private, public, and voluntary organizations worldwide [andersen-2013]. It does not, in its authors' view, vary its ideal by situation: Blake and Mouton held 9,9 to be the universal value [blake-mouton-1967].

## Neighboring concepts

- **Ohio State leader behavior dimensions.** Andersen says the Grid's dimensions are the same as those of the Ohio State studies [andersen-2013]. The difference in the opened sources is the Grid's named positions and its 9,9 ideal.
- **Michigan employee and production orientations.** Cai, Fink, and Walker and Andersen link the Grid to these [cai-fink-walker-2021] [andersen-2013]. The Michigan work identified two styles; the Grid crosses two concerns.
- **Theory X and Theory Y.** Cai, Fink, and Walker write that the Grid set out to show the advantages of Theory Y [cai-fink-walker-2021].
- **Situational leadership.** Burke contrasts the Grid's one best way with situational models, best represented by Hersey and Blanchard's [burke-2021]. Blake and Mouton rejected situationalism [cai-fink-walker-2021].
- **Conflict Grid.** A separate grid by the same authors, for conflict rather than managerial style [cai-fink-walker-2021].
- **Likert's four systems.** Not compared in any opened source.

## Theoretical fit

The Grid belongs to behavioral leadership theory: Andersen notes that Blake and Mouton treated style as behavior and rejected a personality basis for it [andersen-2013]. It carries a normative assumption, that one style (9,9) is best everywhere; Blake and Mouton called 9,9 the universal value [blake-mouton-1967], and Burke calls this the one-best-way position [burke-2021]. Its human relations roots show in the link to Theory Y [cai-fink-walker-2021]. In OD it fits laboratory training, as an instrumented successor to the T-group [zand-2009].

## Mechanism, measurement, and practice

The Grid is taught and used through the Grid Seminar. Burke writes that the five-day Grid Seminar became popular worldwide in the 1960s [burke-2021]. Blake and Mouton described the Grid as a basis for management development, used within a six-phase approach to Grid Organization Development [blake-mouton-1967]. The ERIC abstract lists the long-term effort toward 9,9: seminar training, team development, horizontal and vertical relationships, improvement goals, goal attainment, and stabilization [eric-managerial-grid]. Blake and Mouton later described Phase 4 as an ideal strategic model meant to help management regain or establish control [blake-mouton-1979]. Measurement: a manager's position on the Grid is described with two numbers, such as 9,1 [eric-managerial-grid]. No opened source describes the instrument used to place managers or its reliability.

## Evidence

The originators' evidence: the ERIC abstract reports the book's study of 716 members of one organization, in which greater career accomplishment went with the 9,9 and 9,1 approaches, and an experiment in its fifth year in a plant of 2,400 that made considerable gains [eric-managerial-grid]. The 1968 CMR article reports a second Grid OD site [loftin-et-al-1968]. Independent evidence: Bernardin and Alvares (1976) appear to test Grid hypotheses, but no abstract or text could be opened in the fix round, so their findings are not used. Cai, Fink, and Walker cite Malloy (1998), who wrote that the Grid has not been extensively or rigorously tested and that a 1963 study had no control group and used retrospective assessments [cai-fink-walker-2021]. No meta-analysis of the Grid was found. Larson, Hunt, and Osborn tested high-high combinations of Ohio State dimensions, but their abstracts do not mention the Grid, so they are not used.

## Downstream consequences

The Grid led to Grid Organization Development, a six-phase program [blake-mouton-1967] [loftin-et-al-1968]. Blake and Mouton carried the same 1-9 scaling to conflict in the 1970 Conflict Grid [cai-fink-walker-2021]. A 1999 version by McKee and Carlson added two styles [cai-fink-walker-2021]. Burke reports that the Grid Seminar spread worldwide in the 1960s [burke-2021], and Andersen that the model has been applied worldwide [andersen-2013]. No opened source documents its spread into everyday language.

## Debates and critiques

- **One best way versus situational leadership.** Burke writes that Blake and Mouton held there was one best way, that situational models challenged this, and that Blake and Mouton eventually lost the popularity war [burke-2021]. Blake and Mouton rejected situationalism as ignoring behavioral science principles [cai-fink-walker-2021].
- **Weak empirical support.** Malloy, as quoted by Cai, Fink, and Walker, found the Grid not extensively or rigorously tested and noted retrospective measures and no control group [cai-fink-walker-2021].
- **Self-reported results.** The main reports of Grid OD results come from Blake, Mouton, and colleagues [eric-managerial-grid] [loftin-et-al-1968] [blake-mouton-1979].

## Open questions

- Independent empirical tests of the Grid, including the findings of Bernardin and Alvares (1976), whose abstract could not be opened.
- Who chose the word "grid" and when the model was first called the Leadership Grid.
- Contents and changes of The New Managerial Grid (1978), Managerial Grid III (1985), and Leadership Dilemmas—Grid Solutions (1991); only catalog records were seen.
- The two styles added in later versions (paternalistic and opportunistic in Wikipedia, without sources).
- The instrument used to place managers on the Grid and its reliability and validity.
- The full text of Blake, Mouton, Barnes, and Greiner (1964), Harvard Business Review.
- Yukl's and other reviews of the high-high hypothesis as applied to the Grid.

## Proposed links and relations

- originators: person:robert-blake, person:jane-mouton [cai-fink-walker-2021] [burke-2021].
- introduced: 1964 [cai-fink-walker-2021] [andersen-2013].
- family: leadership.
- related: work:the-managerial-grid, study:esso-od-programs, model:theory-x-and-theory-y [cai-fink-walker-2021], method:t-groups [zand-2009], model:situational-leadership (planned) [burke-2021], concept:organization-development, person:herbert-shepard [zand-2009].

## Components and dimensions

- **Concern for production** (horizontal axis), scaled 1 to 9 [blake-mouton-1967] [burke-2021].
- **Concern for people** (vertical axis), scaled 1 to 9 [blake-mouton-1967].
- **Five main styles** [eric-managerial-grid] [cai-fink-walker-2021]: 1,1 (impoverished: minimum concern for both); 9,1 (produce-or-perish or task: major production emphasis, minimum human considerations); 1,9 (country club: maximum concern for friendly working conditions, minimum production emphasis); 5,5 (middle-of-the-road or compromise: adequate production and satisfactory morale); 9,9 (team: major concern for both).
- **Thickness or depth** (third dimension, 1967): how long a style is maintained under pressure; thin styles change easily, thick ones withstand pressure [blake-mouton-1967].
- **Later additions:** two styles added in a 1999 version by McKee and Carlson [cai-fink-walker-2021]; names not confirmed from an opened source.
