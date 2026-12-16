---
id: model:situational-leadership
kind: model
living: false
status: complete
researcher_model: claude-opus-5-5
researched: 2026-12-15
searches:
  - { where: web search, query: "Hersey Blanchard \"Life Cycle Theory of Leadership\" Training and Development Journal 1969 pdf td.org", note: "Found the ATD (td.org) PDF of the 1969 article; read in full. Also found the Wikipedia article (read)." }
  - { where: OpenAlex, query: "situational leadership theory (sorted by citations)", note: "Search returned unrelated highly cited works; not used." }
  - { where: OpenAlex, query: "title.search: situational leadership, 1980-2012", note: "Found Graeff (1983, 1997), Vecchio (1987), Thompson and Vecchio (2009), Blanchard, Zigarmi and Nelson (1993), Fernandez and Vecchio (1997). Abstracts for Graeff (1983) and Blanchard et al. (1993) read." }
  - { where: Semantic Scholar API, query: "DOI 10.1016/j.leaqua.2009.06.014 and 10.1037/0021-9010.72.3.444", note: "Abstracts elided by the publishers; Thompson and Vecchio (2009) and Vecchio (1987) not used." }
  - { where: web search, query: "situational leadership theory Hersey Blanchard empirical support review Vecchio Graeff Thompson open access full text", note: "Emerald page for Thompson and Glasø (2018) returned a bot-check page; not opened." }
  - { where: OpenAlex, query: "title.search: situational leadership theory, 1975-2000", note: "Read abstracts of Blank, Green, and Weitzel (1990), Norris and Vecchio (1992), Goodson, McGee, and Cashman (1989), Silverthorne (2000), and Cairns and colleagues (1998)." }
sources_read:
  - { id: hersey-blanchard-1969, tier: primary, read: full-text, note: "Paul Hersey and Kenneth H. Blanchard, Life Cycle Theory of Leadership, Training and Development Journal, May 1969, pp. 26-34. Read in full in the ATD archive PDF. The originating article. The authors were developing a training model and claim validation without giving data." }
  - { id: wikipedia-situational-leadership, tier: tertiary, read: full-text, note: "Wikipedia, Situational leadership theory. Used only for style labels, the later names, and the split between Hersey's and Blanchard's versions. Thin on critique." }
  - { id: graeff-1983, tier: secondary, read: abstract, critical: true, note: "Claude L. Graeff, The Situational Leadership Theory: A Critical View, Academy of Management Review 8(2), 1983, pp. 285-291. Abstract read via OpenAlex. A conceptual critique by a leadership scholar." }
  - { id: blank-green-weitzel-1990, tier: secondary, read: abstract, critical: true, note: "Warren Blank, Stephen G. Green, and John R. Weitzel, A Test of the Situational Leadership Theory, Personnel Psychology 43(3), 1990, pp. 579-597. Abstract read via OpenAlex. Independent empirical test." }
  - { id: norris-vecchio-1992, tier: secondary, read: abstract, note: "William Robert Norris and Robert P. Vecchio, Situational Leadership Theory: A Replication, Group & Organization Management 17(3), 1992, pp. 331-342. Abstract read via OpenAlex. Small sample of 91 nurses." }
  - { id: goodson-mcgee-cashman-1989, tier: secondary, read: abstract, critical: true, note: "Jane R. Goodson, Gail W. McGee, and James F. Cashman, Situational Leadership Theory: A Test of Leadership Prescriptions, Group & Organization Studies 14(4), 1989, pp. 446-461. Abstract read via OpenAlex. Independent test." }
  - { id: silverthorne-2000, tier: secondary, read: abstract, note: "Colin P. Silverthorne, Situational leadership theory in Taiwan: a different culture perspective, Leadership & Organization Development Journal 21(2), 2000, pp. 68-74. Abstract read via OpenAlex. Single company; uses the LEAD instruments." }
  - { id: cairns-1998, tier: secondary, read: abstract, note: "Thomas D. Cairns, John H. Hollenback, Robert Preziosi, and William A. Snow, Technical note: a study of Hersey and Blanchard's situational leadership theory, Leadership & Organization Development Journal 19(2), 1998, pp. 113-116. Abstract read via OpenAlex. Short technical note; single company." }
  - { id: blanchard-zigarmi-nelson-1993, tier: primary, read: abstract, note: "Kenneth H. Blanchard, Drea Zigarmi, and Robert B. Nelson, Situational Leadership After 25 Years: A Retrospective, Journal of Leadership Studies 1(1), 1993, pp. 21-36. Abstract read via OpenAlex. Written by a developer of the model; favorable; notes much research on the revised model was never formally published." }
claims:
  - { claim: "Hersey and Blanchard introduced life cycle theory of leadership in the Training and Development Journal in May 1969.", source: hersey-blanchard-1969, location: "p. 26, title and running head", excerpt: "LIFE CYCLE THEORY OF LEADERSHIP", read: full-text }
  - { claim: "Both authors were in the Department of Management and Organizational Behavior at Ohio University.", source: hersey-blanchard-1969, location: "p. 26, author notes", excerpt: "Department of Management and Organizational Behavior, Ohio University, Athens, Ohio", read: full-text }
  - { claim: "The Ohio State studies treated initiating structure and consideration as separate dimensions plotted on two axes; Hersey and Blanchard label them task and relationships.", source: hersey-blanchard-1969, location: "p. 26", excerpt: "these patterns of leader behavior are separate and distinct dimensions which can be plotted on two separate axes", read: full-text }
  - { claim: "Initiating structure is the leader's behavior in delineating the relationship between leader and group.", source: hersey-blanchard-1969, location: "p. 26", excerpt: "the leader's behavior in delineating the relationship", read: full-text }
  - { claim: "Consideration is behavior indicating friendship, mutual trust, respect, and warmth.", source: hersey-blanchard-1969, location: "p. 26", excerpt: "behavior indicative of friendship, mutual trust, respect, and warmth", read: full-text }
  - { claim: "Blake and Mouton's Managerial Grid placed five leadership styles on concern for production (horizontal axis) and concern for people (vertical axis).", source: hersey-blanchard-1969, location: "p. 27", excerpt: "Concern for production is illustrated on the horizontal axis.", read: full-text }
  - { claim: "Hersey and Blanchard argued that an effectiveness dimension should be added to the two-dimension Ohio State model.", source: hersey-blanchard-1969, location: "p. 28", excerpt: "an 'effectiveness dimension' should be added to the two-dimension Ohio State model", read: full-text }
  - { claim: "Korman's review, cited by Hersey and Blanchard, questioned whether the two Ohio State dimensions had any predictive significance at all.", source: hersey-blanchard-1969, location: "p. 27", excerpt: "we cannot even say whether they have any predictive significance at all", read: full-text }
  - { claim: "The life cycle theory puts its emphasis on the followers.", source: hersey-blanchard-1969, location: "p. 29", excerpt: "The emphasis in the Life Cycle Theory of Leadership will be on the followers.", read: full-text }
  - { claim: "Maturity is defined by relative independence, ability to take responsibility, and achievement motivation.", source: hersey-blanchard-1969, location: "pp. 29-30", excerpt: "defined in Life Cycle Theory by the relative independence", read: full-text }
  - { claim: "Education and experience often influence the components of maturity.", source: hersey-blanchard-1969, location: "p. 30", excerpt: "These components of maturity are often influenced by level of education and amount of experience.", read: full-text }
  - { claim: "The concern is psychological age, not chronological age.", source: hersey-blanchard-1969, location: "p. 30", excerpt: "Our concern is for psychological age, not chronological age.", read: full-text }
  - { claim: "The relationship is curvilinear: as followers mature, behavior moves from high task low relationship, to high task high relationship, to high relationship low task, to low task low relationship.", source: hersey-blanchard-1969, location: "p. 29", excerpt: "a curvilinear relationship rather than a simple linear relationship", read: full-text }
  - { claim: "As a child begins to mature, the parent should give more socio-emotional support.", source: hersey-blanchard-1969, location: "p. 30", excerpt: "As a child begins to mature, it is appropriate for the parent to provide more socio-emotional support", read: full-text }
  - { claim: "Effective teaching of lower-division students is characterized by structured behavior.", source: hersey-blanchard-1969, location: "p. 30", excerpt: "Effective teaching of lower division students (freshmen and sophomores) has been characterized by structured behavior", read: full-text }
  - { claim: "Upper-division and master's students call for more relationship behavior.", source: hersey-blanchard-1969, location: "p. 30", excerpt: "more relationships behavior seems to be appropriate for working with upper division", read: full-text }
  - { claim: "Mature doctoral candidates need very little guidance or support.", source: hersey-blanchard-1969, location: "p. 30", excerpt: "mature Ph.D. candidates, who need very little guidance or socio-emotional support.", read: full-text }
  - { claim: "Citing Likert, the authors say change takes from three to seven years, depending on the size and complexity of the organization.", source: hersey-blanchard-1969, location: "p. 33", excerpt: "it takes from three to seven years, depending on the size and complexity of the organization", read: full-text }
  - { claim: "The authors say such change must be evolutionary, made of gradual developmental changes.", source: hersey-blanchard-1969, location: "p. 34", excerpt: "must be evolutionary — gradual developmental changes", read: full-text }
  - { claim: "The authors say the theory has been validated in college teaching but give no details of that validation.", source: hersey-blanchard-1969, location: "p. 30", excerpt: "In a college setting, the Life Cycle Theory has been validated in studying the teacher-student relationship.", read: full-text }
  - { claim: "Hersey's version uses readiness levels R1 (unable and insecure or unwilling) to R4 (able and confident and willing).", source: wikipedia-situational-leadership, location: "development levels", excerpt: "R1: Unable and Insecure or Unwilling ... R4: Able and Confident and Willing", read: full-text }
  - { claim: "Wikipedia defines the model as the idea that effective leaders adapt their style to each situation.", source: wikipedia-situational-leadership, location: lead, excerpt: "The Situational Leadership Model is the idea that effective leaders adapt their style to each situation.", read: full-text }
  - { claim: "The model was developed while Hersey and Blanchard worked on the textbook Management of Organizational Behavior.", source: wikipedia-situational-leadership, location: "history", excerpt: "while working on the textbook, Management of Organizational Behavior", read: full-text }
  - { claim: "In the mid-1970s the life cycle theory was renamed Situational Leadership.", source: wikipedia-situational-leadership, location: "history", excerpt: "During the mid-1970s, Life Cycle Theory of Leadership was renamed \"Situational Leadership.\"", read: full-text }
  - { claim: "The four styles are S1 telling (high task, low relationship), S2 selling (high, high), S3 participating (low task, high relationship), and S4 delegating (low, low).", source: wikipedia-situational-leadership, location: "leadership styles", excerpt: "S1 Telling (Directing): High task behavior. Low relationship behavior.", read: full-text }
  - { claim: "Hersey and Blanchard each developed slightly divergent versions.", source: wikipedia-situational-leadership, location: "history", excerpt: "Hersey and Blanchard both developed their own slightly divergent versions", read: full-text }
  - { claim: "Blanchard introduced SLII in 1985 in Leadership and the One Minute Manager.", source: wikipedia-situational-leadership, location: "history", excerpt: "In 1985 Blanchard introduced SLII in the book Leadership and the One Minute Manager", read: full-text }
  - { claim: "In 2018 it was agreed that Blanchard's version would be trademarked SLII and Hersey's would remain Situational Leadership.", source: wikipedia-situational-leadership, location: "history", excerpt: "it was agreed that the Blanchard version of the model be trademarked as SLII", read: full-text }
  - { claim: "Blanchard's version uses four development levels combining competence and commitment, from Enthusiastic Beginner (D1) to Self-reliant Achiever (D4).", source: wikipedia-situational-leadership, location: "development levels", excerpt: "Four combinations of competence and commitment make up what we call 'development level.'", read: full-text }
  - { claim: "Graeff argued that theoretical issues undermine the theory's robustness, including ambiguity in applying job-relevant maturity.", source: graeff-1983, location: "abstract", excerpt: "conceptual ambiguity associated with the mechanics of applying the concept of job-relevant maturity", read: abstract }
  - { claim: "Graeff calls the theory a prescriptive model.", source: graeff-1983, location: "abstract", excerpt: "the utility of its prescriptive model", read: abstract }
  - { claim: "Graeff judged these problems to limit the theory's practical use seriously.", source: graeff-1983, location: abstract, excerpt: "seriously limiting its pragmatic utility", read: abstract }
  - { claim: "Blank, Green, and Weitzel tested the theory's underlying assumptions and found them unsupported.", source: blank-green-weitzel-1990, location: abstract, excerpt: "Results of this analysis do not support these assumptions.", read: abstract }
  - { claim: "Blank and colleagues describe the theory as having limited, mixed empirical validation.", source: blank-green-weitzel-1990, location: abstract, excerpt: "has limited, mixed empirical validation.", read: abstract }
  - { claim: "Norris and Vecchio tested the theory with 91 full-time nurses and their supervisors.", source: norris-vecchio-1992, location: abstract, excerpt: "91 full-time nurses and their supervisors provided data", read: abstract }
  - { claim: "The magnitude of their results was not significant.", source: norris-vecchio-1992, location: "abstract", excerpt: "the magnitude of these results was not significant.", read: abstract }
  - { claim: "Goodson, McGee, and Cashman tested the theory's prescriptions; their findings were more consistent with traditional leadership research.", source: goodson-mcgee-cashman-1989, location: "abstract", excerpt: "findings were more consistent with results obtained in traditional research.", read: abstract }
  - { claim: "Silverthorne studied a large construction company in Taiwan.", source: silverthorne-2000, location: abstract, excerpt: "The study was conducted in a large construction company with a broad diversity of managerial responsibilities.", read: abstract }
  - { claim: "Silverthorne concluded the theory applies in Taiwan and that leader adaptability related to productivity measured by absenteeism, turnover, and profitability.", source: silverthorne-2000, location: abstract, excerpt: "directly related to productivity as measured by absenteeism, turnover rates, profitability", read: abstract }
  - { claim: "Cairns and colleagues tested the theory with 151 senior executives in service and manufacturing businesses of a Fortune 100 company.", source: cairns-1998, location: "abstract", excerpt: "151 senior executives within service and manufacturing businesses of a large Fortune 100 company", read: abstract }
  - { claim: "Cairns and colleagues describe the results as empirically contradictory.", source: cairns-1998, location: "abstract", excerpt: "empirically contradictory", read: abstract }
  - { claim: "Cairns and colleagues say the theory remains intuitively appealing.", source: cairns-1998, location: "abstract", excerpt: "remains intuitively appealing", read: abstract }
  - { claim: "Blanchard, Zigarmi, and Nelson report that extensive research on the model was conducted, much of it never formally published.", source: blanchard-zigarmi-nelson-1993, location: abstract, excerpt: "extensive research has been conducted--much of it never before formally published", read: abstract }
working_definition: Situational leadership is a prescriptive leadership model that matches a leader's mix of directive (task) and supportive (relationship) behavior to the readiness of a particular follower or group for a particular task, prescribing one of four styles as that readiness rises or falls.
definition_tests: { not_circular: pass, not_defined_by_effects_or_causes: pass, says_what_it_is_not_only_what_it_is_not: pass, not_too_broad: pass, not_too_narrow: pass }
---

## Scope plan

What it is: a model saying leaders should vary task and relationship behavior to fit followers' readiness or development level. Field: leadership theory used in management training and OD. Aliases: Situational Leadership, Situational Leadership Theory (SLT), life cycle theory of leadership, SLII (Blanchard's later version), tridimensional model. Leads (unverified unless noted): Hersey and Blanchard, "Life Cycle Theory of Leadership" (Training and Development Journal, 1969; a td.org PDF seen in search, not opened); Hersey and Blanchard, "Management of Organizational Behavior" (1969, unverified); Reddin's 3-D model (1967, unverified); Blanchard, Zigarmi, and Zigarmi, "Leadership and the One Minute Manager" (1985, unverified); Center for Leadership Studies (Hersey) and Blanchard Companies pages. Reviews: SAGE encyclopedia entry (seen, not opened). Critical lead: Graeff (1983), Blank, Weitzel, and Green (1990), Vecchio, Thompson and Vecchio (2009), all unverified, plus Fernandez and Vecchio. Neighbors: Fiedler's contingency model, path-goal theory, Ohio State and Michigan studies, Blake and Mouton's Managerial Grid, transformational leadership. Roots to check: Ohio State consideration and initiating structure, Reddin. Queries: Hersey Blanchard 1969 life cycle; Graeff 1983 situational leadership critique; Thompson Vecchio 2009 situational leadership; Blanchard SLII history; Reddin 3-D theory. Use OpenAlex, Crossref, publisher pages. Both authors may be living or deceased; check obituaries and company pages.

## Definitions compared

- **Hersey and Blanchard (hersey-blanchard-1969, p. 29):** life cycle theory, in which the appropriate leader behavior depends on the maturity of followers. Kind: a theory of leader effectiveness. Applies to: a leader and followers (individual or group). Essential features: task and relationship behavior as separate axes; follower maturity as the situational variable; a curvilinear path through four combinations. Stability: changes as followers mature; the leader's style must shift.
- **Wikipedia (wikipedia-situational-leadership):** the idea that effective leaders adapt their style to each situation; four styles S1 to S4 matched to follower readiness (Hersey) or development level (Blanchard). Kind: a model. Applies to: leader-follower pairs.
- **Graeff (graeff-1983):** treats it as a prescriptive theory whose key situational variable, job-relevant maturity, is ambiguous. Kind: a prescriptive theory. 
- **Blank, Green, and Weitzel (blank-green-weitzel-1990):** a theory whose prescriptions rest on the assumption that follower maturity moderates the link between leader behavior and effectiveness. Kind: a testable contingency theory.

All agree on two leader behaviors and a follower variable. They differ on the name of that variable: maturity (1969), readiness (Hersey's later version), development level (Blanchard's SLII).

Tests of the working definition: not circular (it does not use "situational" to define itself; it names task and relationship behavior and follower readiness). Not defined by causes or effects (it names no outcome such as performance; it states what the model prescribes). Positive. Not too broad (the follower-readiness variable and four prescribed styles exclude the Managerial Grid, which favors one best style, and Fiedler-type models that match leaders to situations rather than shifting style). Not too narrow (it covers both Hersey's and Blanchard's versions by using "readiness" generically and covering a follower or a group).

## Word history

The original name was "life cycle theory of leadership" (hersey-blanchard-1969). The life cycle image is of a child maturing: the authors compare the leader's shift to a parent who gives more support and less structure as a child matures (hersey-blanchard-1969, p. 30). "Maturity" meant psychological, not chronological, age (hersey-blanchard-1969, pp. 29-30). The model was renamed Situational Leadership in the mid-1970s (wikipedia-situational-leadership). Blanchard's version became Situational Leadership II, or SLII, introduced in 1985 (wikipedia-situational-leadership). Under a 2018 agreement, "SLII" names Blanchard's version and "Situational Leadership" names Hersey's (wikipedia-situational-leadership). Aliases: Situational Leadership Theory (SLT), life cycle theory, SLII.

## Intellectual lineage

The model grew out of the Ohio State leadership studies, which treated initiating structure (task) and consideration (relationships) as separate dimensions on two axes (hersey-blanchard-1969, p. 26). Blake and Mouton's Managerial Grid placed five styles on concern for production and concern for people (hersey-blanchard-1969, p. 27). Hersey and Blanchard's own tri-dimensional Leader Effectiveness Model added effectiveness as a third dimension (hersey-blanchard-1969, p. 28). Korman's review, which found no clear predictive value for the Ohio State dimensions across situations, set the problem the theory addressed (hersey-blanchard-1969, p. 27). Reddin's 3-D model appears in the article's references (hersey-blanchard-1969).

## Historical context

Hersey and Blanchard were at Ohio University's Department of Management and Organizational Behavior; Hersey had directed its Center for Management Development (hersey-blanchard-1969, p. 26). They published in a training journal, which signals the practitioner audience. The theory emerged while they wrote the textbook Management of Organizational Behavior (wikipedia-situational-leadership). It answered the late-1960s finding that no one leader style was effective across situations (hersey-blanchard-1969, p. 27).

## Development over time

1969: life cycle theory of leadership (hersey-blanchard-1969). Mid-1970s: renamed Situational Leadership (wikipedia-situational-leadership). Late 1970s to early 1980s: the authors develop divergent versions (wikipedia-situational-leadership). 1983: Graeff's critique (graeff-1983). 1985: Blanchard's SLII in Leadership and the One Minute Manager (wikipedia-situational-leadership). 1989-1992: independent tests by Goodson and colleagues, Blank and colleagues, and Norris and Vecchio (goodson-mcgee-cashman-1989; blank-green-weitzel-1990; norris-vecchio-1992). 1993: Blanchard and colleagues' 25-year retrospective (blanchard-zigarmi-nelson-1993). 2000: Silverthorne's test in Taiwan (silverthorne-2000). 2018: trademark agreement (wikipedia-situational-leadership).

## Scope and boundaries

The model applies to a leader's relationship with a follower or a group on a given task (hersey-blanchard-1969). The authors applied it to managers, research and development staff, and college teaching (hersey-blanchard-1969, pp. 30-31). They noted that highly structured jobs, such as assembly lines, give workers little chance to mature (hersey-blanchard-1969, p. 31). It is a model of leader behavior, not of organization-wide change.

## Neighboring concepts

- **Managerial Grid:** Blake and Mouton's two-dimensional model of concern for production and people (hersey-blanchard-1969, p. 27). The Grid favors one best style; situational leadership prescribes different styles for different follower maturity.
- **Ohio State dimensions:** initiating structure and consideration, the source of the task and relationship axes (hersey-blanchard-1969, p. 26).
- **Contingency theories:** Blank and colleagues treat SLT as a theory in which a follower variable moderates leader effectiveness (blank-green-weitzel-1990). No opened source compares it with Fiedler's model.

## Theoretical fit

The model is a contingency theory of leadership: effectiveness depends on matching behavior to the situation, here defined by the follower (hersey-blanchard-1969; blank-green-weitzel-1990). It assumes followers develop and that leaders can and should change their style over time (hersey-blanchard-1969, pp. 29-34). It assumes the relationship between maturity and the best style is curvilinear (hersey-blanchard-1969, pp. 29-30).

## Mechanism, measurement, and practice

Mechanism: the leader diagnoses follower maturity and moves from high task and low relationship behavior, through high task and high relationship, then high relationship and low task, to low task and low relationship as maturity rises (hersey-blanchard-1969, pp. 29-30). Style labels: telling, selling, participating, delegating (wikipedia-situational-leadership). Measurement: Silverthorne used self and other forms of the LEAD instrument (silverthorne-2000). Practice: the authors expected style change to take years and to be gradual (hersey-blanchard-1969, pp. 33-34).

## Evidence

Hersey and Blanchard claimed validation in college teaching but gave no data (hersey-blanchard-1969, p. 30). Independent tests found weak support. Goodson, McGee, and Cashman found the predicted interaction unsupported (goodson-mcgee-cashman-1989). Blank, Green, and Weitzel found the core assumptions unsupported and called validation limited and mixed (blank-green-weitzel-1990). Norris and Vecchio found results in the predicted direction that were not significant (norris-vecchio-1992). Silverthorne found the theory applicable in a Taiwanese company (silverthorne-2000). Cairns and colleagues concluded it remains intuitively appealing (cairns-1998). The developers say much supporting research was never formally published (blanchard-zigarmi-nelson-1993). No meta-analysis was opened.

## Downstream consequences

The model split into two commercial versions, Hersey's Situational Leadership and Blanchard's SLII (wikipedia-situational-leadership). It became a common subject of field tests in nursing, education, and business (norris-vecchio-1992; silverthorne-2000; cairns-1998). It also drew a stream of critical scholarship on contingency prescriptions in leadership (graeff-1983; blank-green-weitzel-1990; goodson-mcgee-cashman-1989). No opened source traces its influence on later leadership models or on OD practice directly.

## Debates and critiques

- **Conceptual ambiguity.** Graeff argued that job-relevant maturity is ambiguous to apply, which seriously limits the theory's practical use (graeff-1983).
- **Weak empirical support.** Blank and colleagues and Goodson and colleagues found the prescriptions unsupported (blank-green-weitzel-1990; goodson-mcgee-cashman-1989); Norris and Vecchio found only nonsignificant directional support (norris-vecchio-1992).
- **Mixed but favorable cases.** Silverthorne found support in Taiwan (silverthorne-2000).
- **Unpublished evidence.** The developers rely partly on research never formally published (blanchard-zigarmi-nelson-1993).

## Open questions

- The content of Graeff's 1997 critical review and Thompson and Vecchio's 2009 test of three versions; abstracts were not available.
- The original contents of Management of Organizational Behavior (1969).

## Proposed links and relations

- related: model:managerial-grid (hersey-blanchard-1969), person:robert-blake and person:jane-mouton (hersey-blanchard-1969), person:rensis-likert (hersey-blanchard-1969 cites his estimate), model:contingency-theory (planned; blank-green-weitzel-1990 treats SLT as contingency).
- family: leadership.
- introduced: 1969 (hersey-blanchard-1969; wikipedia-situational-leadership).
- originators: none; no person entries for Hersey or Blanchard are published or planned.

## Components and dimensions

Two behavior dimensions: task behavior (from initiating structure) and relationship behavior (from consideration) (hersey-blanchard-1969, p. 26). One situational variable: follower maturity, later readiness or development level (hersey-blanchard-1969; wikipedia-situational-leadership). Four styles: S1 telling (high task, low relationship), S2 selling (high task, high relationship), S3 participating (low task, high relationship), S4 delegating (low task, low relationship) (wikipedia-situational-leadership). Blanchard's SLII uses four development levels, D1 to D4, from enthusiastic beginner to self-reliant achiever (wikipedia-situational-leadership).
