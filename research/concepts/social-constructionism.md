---
id: concept:social-constructionism
kind: concept
living: false
status: complete
researcher_model: claude-opus-5-5
researched: 2026-12-03
working_definition: "Social constructionism is a theoretical orientation in the social sciences holding that what people take as knowledge and reality is produced and kept in place through social interaction and shared language, rather than mirrored from the world, with a social rather than an individual focus."
definition_tests: { not_circular: pass, not_defined_by_effects_or_causes: pass, says_what_it_is_not_only_what_it_is_not: pass, not_too_broad: pass, not_too_narrow: pass }
searches:
  - { where: web search, query: "Gergen 1985 \"social constructionist movement in modern psychology\" American Psychologist pdf", note: "Found the Swarthmore repository record; no open full text." }
  - { where: OpenAlex, query: "works/doi:10.1037/0003-066X.40.3.266", note: "Gergen (1985) abstract read from abstract_inverted_index; record marked closed access." }
  - { where: web search, query: "Berger Luckmann \"The Social Construction of Reality\" 1966 \"treatise in the sociology of knowledge\" introduction pdf", note: "Found a Masaryk University course copy (blocked by a bot check), an OverDrive excerpt (binary, unreadable), and a Project MUSE article historicizing the book (blocked). None read." }
  - { where: web search, query: "archive.org \"socialconstructionofreality\" Berger Luckmann full text djvu", note: "Only catalog records and the same blocked copies. Berger and Luckmann were not read directly." }
  - { where: web search, query: "Stanford Encyclopedia of Philosophy social construction Mallon Berger Luckmann Hacking", note: "Found Mallon, Naturalistic Approaches to Social Construction (SEP); read in full." }
  - { where: web search, query: "Andrews 2012 \"What is social constructionism?\" Grounded Theory Review constructivism distinction Berger Luckmann", note: "Found Andrews (2012); read in full through a SciSpace PDF copy." }
  - { where: web search, query: "Boghossian \"What is social construction?\" Times Literary Supplement pdf nyu", note: "Did not find an open copy. Boghossian is used only as reported by Mallon." }
  - { where: web search, query: "Hacking \"The Social Construction of What?\" 1999 chapter 1 \"need not have existed\" pdf", note: "Found a PDF of the book; read chapters 1 to 3 and the passage on Berger and Luckmann." }
  - { where: web search, query: "Bushe Marshak 2009 \"Revisioning Organization Development\" diagnostic dialogic premises", note: "Found a full-text PDF; read for the OD application of constructionist premises." }
  - { where: OpenAlex, query: "search=Organizational discourse and new organization development practices (2008)", note: "Marshak and Grant (2008) abstract." }
  - { where: OpenAlex, query: "search=Reflections OD or not OD that is the question Oswick", note: "Oswick (2013) abstract; a critique of discourse-based OD by a self-described constructivist." }
sources_read:
  - { id: gergen-1985, tier: primary, read: abstract, note: "Kenneth J. Gergen, American Psychologist 40(3), 266-275 (1985). The article that named and announced the constructionist movement in psychology. Abstract only (closed access). Gergen is the leading advocate of the position, so the abstract is a statement of the case, not a neutral review." }
  - { id: hacking-1999, tier: secondary, read: excerpt, critical: true, note: "Ian Hacking, The Social Construction of What? (Harvard University Press, 1999). Read chapters 1 to 3 in a PDF copy. A philosopher's analysis that is sympathetic in part but critical of loose use of the phrase. Main source for the word history and the constructionism and constructivism terms." }
  - { id: andrews-2012, tier: secondary, read: full-text, note: "Tom Andrews, Grounded Theory Review 11(1), 39-46 (2012). Read in full. Short, open-access methods review; useful for the constructivism contrast and the realism question. Relies on the 1991 reprint of Berger and Luckmann and on Burr; not a major journal." }
  - { id: mallon-sep, tier: tertiary, read: full-text, critical: true, note: "Ron Mallon, Naturalistic Approaches to Social Construction, Stanford Encyclopedia of Philosophy (first published 2008, revised June 5, 2024). Peer-reviewed reference entry. Written from a naturalist position; reports philosophical objections (Boghossian, Kukla) and Searle's alternative." }
  - { id: bushe-marshak-2009, tier: secondary, read: full-text, note: "Bushe and Marshak, JABS 45(3), 348-368 (2009). Read in full. Shows how constructionist premises enter OD as Dialogic OD. Authors advocate the practices they describe." }
  - { id: marshak-grant-2008, tier: secondary, read: abstract, note: "Marshak and Grant, British Journal of Management 19(s1) (2008). Abstract via OpenAlex. Links new OD practices to constructionist premises and discourse studies." }
  - { id: oswick-2013, tier: secondary, read: abstract, critical: true, note: "Cliff Oswick, Journal of Change Management 13(4), 371-381 (2013). Abstract via OpenAlex. A self-described constructivist who criticizes discourse-based OD." }
claims:
  - { claim: "Gergen described social constructionism as treating talk about the world as an artifact of communal interchange, not a reflection or map of the world.", source: gergen-1985, location: "abstract", excerpt: "not as a reflection or map of the world but as an artifact of communal interchange.", read: abstract }
  - { claim: "Gergen said constructionism challenges conventional understanding both of knowledge and of psychological constructs.", source: gergen-1985, location: "abstract", excerpt: "Both as an orientation to knowledge and to the character of psychological constructs,", read: abstract }
  - { claim: "Gergen traced its roots to debates between empiricist and rationalist schools.", source: gergen-1985, location: "abstract", excerpt: "the roots of constructionist thought may be traced to long-standing debates between empiricist and rationalist schools of thought,", read: abstract }
  - { claim: "Gergen said constructionism places knowledge within social interchange.", source: gergen-1985, location: "abstract", excerpt: "and places knowledge within the process of social interchange.", read: abstract }
  - { claim: "Gergen said a developed constructionism invites alternative criteria for evaluating psychological inquiry.", source: gergen-1985, location: "abstract", excerpt: "invites the development of alternative criteria for the evaluation of psychological inquiry.", read: abstract }
  - { claim: "Berger and Luckmann's 1966 book was the first with 'social construction' in its title.", source: hacking-1999, location: "p. 24", excerpt: "The very first book to have 'social construction' in the title was by Peter Berger and Thomas Luckmann (1966).", read: excerpt }
  - { claim: "Their book had roots in phenomenology, especially Alfred Schutz's work of the 1930s.", source: hacking-1999, location: "p. 24", excerpt: "Their book has roots in phenomenology, and especially the 1930s work of the Viennese social theorist Alfred Schutz", read: excerpt }
  - { claim: "Hacking wrote that talk of social construction had become common coin.", source: hacking-1999, location: "p. 2", excerpt: "Talk of social construction has become common coin", read: excerpt }
  - { claim: "Hacking held that a constructionist claim about X says X need not have existed or need not be as it is.", source: hacking-1999, location: "p. 6", excerpt: "X need not have existed, or need not be at all as it is.", read: excerpt }
  - { claim: "Hacking argued that what is constructed is often the classification, not the individual people, as with 'woman refugee'.", source: hacking-1999, location: "p. 10", excerpt: "It is the classification, woman refugee.", read: excerpt }
  - { claim: "Hacking described a looping effect of human kinds.", source: hacking-1999, location: "p. 34", excerpt: "I have called this phenomenon the looping effect of human kinds", read: excerpt }
  - { claim: "Hacking reserved the label constructivism for mathematics.", source: hacking-1999, location: "p. 48", excerpt: "I find it convenient to leave the label constructivism to mathematics.", read: excerpt }
  - { claim: "Hacking noted that many people speak of social constructivism rather than constructionism.", source: hacking-1999, location: "p. 48", excerpt: "many people nowadays speak of social constructivism rather than constructionism.", read: excerpt }
  - { claim: "Hacking used 'constructionalism' for the philosophical projects of Russell, Carnap, Goodman, and Quine.", source: hacking-1999, location: "p. 47", excerpt: "the philosophical projects of Russell, Carnap, Goodman, Quine", read: excerpt }
  - { claim: "Andrews says constructivism holds that each individual mentally constructs the world of experience.", source: andrews-2012, location: "p. 39", excerpt: "Constructivism proposes that each individual mentally constructs the world of experience through cognitive processes.", read: full-text }
  - { claim: "Andrews says social constructionism has a social rather than an individual focus.", source: andrews-2012, location: "p. 39", excerpt: "has a social rather than an individual focus", read: full-text }
  - { claim: "Andrews says social constructionism began as an attempt to come to terms with the nature of reality.", source: andrews-2012, location: "p. 39", excerpt: "Social constructionism originated as an attempt to come to terms with the nature of reality.", read: full-text }
  - { claim: "Berger and Luckmann acknowledged the influence of Mead, Marx, Schutz, and Durkheim.", source: andrews-2012, location: "p. 40", excerpt: "the influence of Mead, Marx, Schutz and Durkheim on their thinking", read: full-text }
  - { claim: "Berger and Luckmann viewed society as both objective and subjective reality.", source: andrews-2012, location: "p. 41", excerpt: "Berger and Luckmann (1991) view society as existing both as objective and subjective reality", read: full-text }
  - { claim: "Social constructionism is sometimes called an anti-realist, relativist stance.", source: andrews-2012, location: "p. 39", excerpt: "essentially an anti-realist, relativist stance", read: full-text }
  - { claim: "Andrews concludes that social constructionism accepts that there is an objective reality.", source: andrews-2012, location: "p. 45", excerpt: "Social constructionism accepts that there is an objective reality", read: full-text }
  - { claim: "Hacking warned that excessive use of a vogue word is tiresome.", source: hacking-1999, location: "p. 3", excerpt: "Excessive use of a vogue word is tiresome, or worse.", read: excerpt }
  - { claim: "Andrews says social constructionism has its origins in sociology.", source: andrews-2012, location: "p. 39", excerpt: "has its origins in sociology", read: full-text }
  - { claim: "Mallon describes constructed things as grounded in, caused, constituted, or controlled by social or cultural factors.", source: mallon-sep, location: "introduction", excerpt: "grounded in, or caused, constituted, or controlled by, social or cultural factors", read: full-text }
  - { claim: "Mallon distinguishes causal construction, in which X causes Y to exist or persist.", source: mallon-sep, location: "section 1.3", excerpt: "causes Y to exist or to persist", read: full-text }
  - { claim: "Mallon distinguishes constitutive construction, in which Y is constituted by or grounded in conceptual or social activity.", source: mallon-sep, location: "section 1.3", excerpt: "constituted by, or grounded in, X's conceptual or social activity", read: full-text }
  - { claim: "Mallon says limiting construction to representations makes the claims cease to be metaphysically provocative.", source: mallon-sep, location: "section 1.2", excerpt: "cease to be particularly metaphysically provocative", read: full-text }
  - { claim: "Mallon reports Boghossian's objection that electrons are by their very concept not made by us.", source: mallon-sep, location: "section 1.3", excerpt: "isn't it part of the very concept of an electron", read: full-text }
  - { claim: "Mallon notes that construction, constructionism, and constructivism are terms in wide use.", source: mallon-sep, location: "introduction", excerpt: "terms in wide use", read: full-text }
  - { claim: "Bushe and Marshak describe newer OD practices as more constructionist than objectivist.", source: bushe-marshak-2009, location: "p. 349", excerpt: "more constructionist than objectivist in orientation", read: full-text }
  - { claim: "In their comparison, Dialogic OD holds that reality is socially constructed.", source: bushe-marshak-2009, location: "p. 357, Table 1", excerpt: "Reality is socially constructed", read: full-text }
  - { claim: "Dialogic OD holds that there are multiple realities.", source: bushe-marshak-2009, location: "p. 357, Table 1", excerpt: "There are multiple realities", read: full-text }
  - { claim: "Diagnostic OD presumes an objective, discernible reality.", source: bushe-marshak-2009, location: "p. 350", excerpt: "presumes the existence of an objective, discernable reality", read: full-text }
  - { claim: "Appreciative inquiry assumes there is no inherently real form of social organizing to be discovered.", source: bushe-marshak-2009, location: "p. 352", excerpt: "appreciative inquiry assumes there is no inherently real form of social organizing to be discovered", read: full-text }
  - { claim: "Marshak and Grant describe new OD practices based more on constructionist, postmodern, and new sciences premises than on the founders' assumptions.", source: marshak-grant-2008, location: "abstract", excerpt: "based more on constructionist, post modern and new sciences premises than the assumptions of the early founders", read: abstract }
  - { claim: "Marshak and Grant say discourse studies from social constructionist and critical perspectives offer ideas for OD.", source: marshak-grant-2008, location: "abstract", excerpt: "studies of organizational discourse based upon social constructionist and critical perspectives offer compelling ideas", read: abstract }
  - { claim: "Oswick, writing as a constructivist, criticized discourse-based OD for marginalizing materiality.", source: oswick-2013, location: "title and abstract", excerpt: "marginalization of materiality in discourse-based OD techniques", read: abstract }
---

## Scope plan

Concept in sociology, psychology, and philosophy of knowledge: what people take as real, including categories, selves, and institutions, is produced and sustained through social interaction. In OD it grounds appreciative inquiry and dialogic approaches. Aliases: social constructivism (often confused), social construction of reality, constructionism, relational constructionism.

Leads (unverified; seen only as titles in search results): Berger and Luckmann, The Social Construction of Reality (1966); Gergen, "The social constructionist movement in modern psychology," American Psychologist, 1985; Gergen, Realities and Relationships (1994); Burr, An Introduction to Social Constructionism (1995); Shotter on conversational realities; Schutz and Mead as sources; Kuhn 1962 as a neighboring source; Cooperrider and Srivastva 1987 for the OD link.

Reviews and critiques: Hacking, The Social Construction of What? (1999); Searle, The Construction of Social Reality (1995); Burr; a recent Berger and Luckmann historicizing article (Muse listing seen, unopened). Critics on realism and relativism: Edwards, Ashmore and Potter 1995, "Death and furniture."

Neighbors: social constructivism (Piaget, Vygotsky), constructivism, postmodernism, interpretivism, symbolic interactionism, narrative approaches.

Roots to check: phenomenological sociology (Schutz), Mead, sociology of knowledge (Mannheim), Wittgenstein.

Queries: "social constructionism" Gergen 1985; Berger Luckmann 1966; Hacking "social construction of what"; "constructionism" "constructivism" distinction; social constructionism organization development. Use OpenAlex, Crossref, Stanford Encyclopedia of Philosophy, APA PsycNet.

## Definitions compared

Gergen (1985), psychology: calls social constructionism a movement and an orientation to knowledge. It treats discourse about the world not as a reflection or map of the world but as an artifact of communal interchange, and places knowledge within social interchange [gergen-1985]. Kind of thing: an orientation or metatheory. Applies to knowledge claims and psychological constructs, so to persons and to science as a social activity. Essential feature: knowledge is made in relationships, not mirrored from the world. Stability: Gergen presents it as developing ("a fully developed constructionism") [gergen-1985].

Andrews (2012), methods review: says it began as an attempt to come to terms with the nature of reality and has a social rather than an individual focus [andrews-2012]. Kind of thing: a stance or theory of knowledge. Applies to society and to individuals' knowledge, via Berger and Luckmann's view of society as both objective and subjective reality [andrews-2012]. Andrews reports that it is often called anti-realist and relativist, but concludes that it makes epistemological claims and accepts an objective reality [andrews-2012].

Hacking (1999), philosophy: does not define the school but analyzes the claim. To say X is socially constructed is to say X need not have existed or need not be as it is; often X is a classification, such as "woman refugee," rather than the people classified [hacking-1999]. Kind of thing: a family of claims. Applies to ideas, classifications, and some objects. Dimensions: the object versus the idea of it; degrees of commitment.

Mallon (SEP), philosophy: things constructed are grounded in, caused, constituted, or controlled by social or cultural factors. He separates causal construction (social activity causes Y to exist or persist) from constitutive construction (Y is grounded in conceptual or social activity), and constructed representations from constructed objects and kinds [mallon-sep]. Kind of thing: a relation between social factors and a target. Applies to representations, human kinds, and social facts.

Bushe and Marshak (2009), OD: do not define the theory but use it as the premise of Dialogic OD: reality is socially constructed, there are multiple realities, and organizations are meaning-making systems [bushe-marshak-2009].

Common ground: all locate the source of what people take as real or known in social processes, especially language and interaction, rather than in a mind-independent world copied by the knower. They differ on scope (knowledge claims only, or objects too) and on realism.

Working definition: "Social constructionism is a theoretical orientation in the social sciences holding that what people take as knowledge and reality is produced and kept in place through social interaction and shared language, rather than mirrored from the world, with a social rather than an individual focus."

Tests. Not circular: it does not use "construct," "constructed," or a synonym to explain itself; "produced and kept in place" restates the causal and constitutive senses Mallon distinguishes in plain words. Not defined by causes or effects: it names the kind of thing (a theoretical orientation) and its central claim, not what led to it or what it leads to in practice (such as Dialogic OD). Positive: it says what the orientation holds; the "rather than" clause only marks boundaries. Not too broad: "social interaction and shared language" excludes constructivism, which places construction in each individual's cognitive processes [andrews-2012], and "rather than mirrored" excludes the objectivist or realist view of knowledge as a map of the world [gergen-1985] [bushe-marshak-2009]. Not too narrow: it covers Berger and Luckmann's sociology of knowledge, Gergen's psychology, Hacking's classifications, and OD's use, and it says "what people take as" so that it fits both strong readings and Andrews's reading that accepts an objective reality.

## Word history

Hacking states that the first book with "social construction" in its title was Peter Berger and Thomas Luckmann's of 1966, The Social Construction of Reality [hacking-1999]; the sections read do not discuss earlier uses. Gergen's 1985 article named a "social constructionist movement" in psychology [gergen-1985]. No source opened says who first used the noun "constructionism" or when. Hacking notes that "social constructionist" came to name a widespread body of tenets and attitudes, that talk of social construction had become common coin, and that excessive use of a vogue word is tiresome [hacking-1999]. On neighboring terms, Hacking reserves "constructivism" for mathematics, uses "constructionalism" for the philosophical projects of Russell, Carnap, Goodman, and Quine, and notes that many people speak of social constructivism rather than constructionism [hacking-1999]. Mallon notes that construction, constructionism, and constructivism are all terms in wide use [mallon-sep]. The term was not borrowed from the natural sciences in the sources read; Hacking traces construction metaphors in philosophy to Kant [hacking-1999].

## Intellectual lineage

Gergen traces constructionist thought to long-standing debates between empiricist and rationalist schools, and says constructionism moves beyond that dualism [gergen-1985]. Hacking says Berger and Luckmann's book has roots in phenomenology, especially the 1930s work of Alfred Schutz, whose own roots were in Husserl and Weber [hacking-1999]. Andrews reports that Berger and Luckmann acknowledged the influence of Mead, Marx, Schutz, and Durkheim, that Mead, an originator of symbolic interactionism, is a common link, and that the approach has its origins in sociology [andrews-2012]. The subtitle of Berger and Luckmann's book, A Treatise in the Sociology of Knowledge, places it in that field [hacking-1999]. The scope plan's other roots (Mannheim, Wittgenstein, Kuhn) were not confirmed in any source opened.

## Historical context

Berger and Luckmann's book appeared in 1966 [hacking-1999]. Gergen's 1985 article in American Psychologist presented constructionism as a movement then challenging conventional psychology's understanding of knowledge [gergen-1985]. By 1999 Hacking could say talk of social construction had become common coin, and he wrote partly in response to its spread in the humanities and to the disputes of the time [hacking-1999]. Mallon places the debates in the "science wars" and "human nature wars" and lists fields such as the philosophy of race, gender, emotion, and psychiatry [mallon-sep]. No source opened gives the institutional setting in which Berger and Luckmann wrote; the Project MUSE article that historicizes the book could not be opened.

## Development over time

The sources read show three phases. First, the sociology of knowledge: Berger and Luckmann (1966), drawing on Schutz, treated society as both objective and subjective reality [hacking-1999] [andrews-2012]. Second, psychology: Gergen (1985) extended constructionism to psychological knowledge and constructs and proposed new criteria for evaluating inquiry [gergen-1985]. Third, philosophical analysis and critique: Hacking (1999) asked what, exactly, is said to be constructed, and Mallon's entry (first published 2008, revised 2024) sorts the claims into causal and constitutive kinds and into representations and objects [hacking-1999] [mallon-sep]. In organization studies, Marshak and Grant (2008) and Bushe and Marshak (2009) describe a set of OD practices built on constructionist premises [marshak-grant-2008] [bushe-marshak-2009].

## Scope and boundaries

Hacking argues that what is constructed is often the classification rather than the people or things classified, using the example of "woman refugee" [hacking-1999]. Mallon separates construction of representations (ideas, theories) from construction of objects and kinds, and notes that if the claims are limited to representations they cease to be metaphysically provocative [mallon-sep]. Andrews argues that constructionism makes epistemological rather than ontological claims and is compatible with disease existing as an independent reality [andrews-2012]. So the concept applies most clearly to knowledge, categories, and social institutions. Whether it applies to physical objects is disputed (see Debates).

## Neighboring concepts

Constructivism: Andrews says constructivism holds that each individual mentally constructs the world of experience through cognitive processes, while social constructionism has a social rather than an individual focus [andrews-2012]. Hacking notes that many people say social constructivism when they mean constructionism, and he reserves constructivism for mathematics [hacking-1999]. Constructionalism: Hacking's term for the logical construction projects of Russell, Carnap, Goodman, and Quine [hacking-1999]. Interpretivism: Andrews says the two share philosophical roots but are distinct [andrews-2012]. Symbolic interactionism: Andrews names Mead, one of its originators, as a link [andrews-2012]. Objectivism: Bushe and Marshak contrast constructionist with objectivist orientations in OD [bushe-marshak-2009]. The scope plan named Piaget and Vygotsky for constructivism; no source opened names them.

## Theoretical fit

Gergen presents constructionism as an orientation to knowledge that moves beyond the empiricist and rationalist traditions and places knowledge in social interchange [gergen-1985]. It sits within interpretive social theory: phenomenology and the sociology of knowledge in Berger and Luckmann's case [hacking-1999], and symbolic interactionism through Mead [andrews-2012]. Its assumptions, as stated in the OD sources, are that reality is socially constructed, there are multiple realities, and truth is immanent in situations rather than discoverable [bushe-marshak-2009]. Mallon shows that naturalist philosophers try to fit some construction claims within a scientific view, while others read constructionism as anti-realist [mallon-sep].

## Mechanism, measurement, and practice

Mechanism: Mallon distinguishes two ways social factors can make something: causal construction, in which social activity causes a thing to exist or persist, and constitutive construction, in which a thing is grounded in conceptual or social activity [mallon-sep]. Hacking adds the looping effect: people classified as a human kind can become aware of the classification and change, which changes the kind [hacking-1999]. Measurement: social constructionism is an orientation, not a variable, and no source opened describes measuring it. Practice in OD: Bushe and Marshak describe Dialogic OD as resting on the premise that reality is socially constructed and that organizations are meaning-making systems, so change comes from changes in meaning making and everyday conversation [bushe-marshak-2009]. They say appreciative inquiry assumes there is no inherently real form of social organizing to be discovered [bushe-marshak-2009]. Marshak and Grant link such practices to organizational discourse studies [marshak-grant-2008].

## Evidence

Not found: no empirical test of social constructionism as such appears in the sources read, and none would be expected, since Gergen presents it as an orientation to knowledge that invites alternative criteria for evaluating psychological inquiry rather than a testable hypothesis [gergen-1985]. Searches of OpenAlex and the web for evaluations focused on its OD applications; those are evidence about methods such as appreciative inquiry, not about the theory, and are left to those entries.

## Downstream consequences

In psychology, Gergen's article announced a movement that he said could furnish a means for understanding the process of science [gergen-1985]. In philosophy, it produced the analytic literature Mallon reviews on social kinds, race, gender, and social ontology [mallon-sep], and Hacking's work on human kinds and looping [hacking-1999]. In organization development, Marshak and Grant describe a new ensemble of practices based more on constructionist, postmodern, and new sciences premises than on the founders' assumptions [marshak-grant-2008], and Bushe and Marshak name this Dialogic OD, contrasted with Diagnostic OD, which presumes an objective, discernible reality [bushe-marshak-2009]. Appreciative inquiry, Open Space, World Café, and Future Search appear among their examples of Dialogic OD [bushe-marshak-2009]. In everyday speech, Hacking notes the phrase became common coin [hacking-1999].

## Debates and critiques

Realism and relativism: Andrews reports that constructionism is often called anti-realist and relativist, but argues it accepts an objective reality and makes only epistemological claims [andrews-2012]. Mallon reports Boghossian's objection that it is part of the very concept of an electron that we did not construct it, and a regress problem for global constructionism attributed to Boghossian and Kukla [mallon-sep]. Mallon also reports Searle's account of social facts as an alternative [mallon-sep]. What is constructed: Hacking argues that many claims run together the idea and the object, and that the phrase is overused [hacking-1999]. In OD: Oswick, writing as a constructivist, faulted discourse-based OD techniques for marginalizing materiality and current OD for neglecting problem-centred diagnosis [oswick-2013]. The scope plan's Edwards, Ashmore, and Potter (1995) and Searle (1995) were not opened directly.

## Open questions

- Who first used the noun "social constructionism," and when.
- Berger and Luckmann's own statement of the thesis; the book itself could not be opened.
- The setting in which Berger and Luckmann wrote (the historicizing Project MUSE article was blocked).
- Burr's (1995) definition, widely cited by Andrews, not opened directly.
- Cooperrider and Srivastva (1987) on the constructionist basis of appreciative inquiry, not opened.
- Whether Mannheim, Wittgenstein, or Kuhn belong in the lineage; no source opened says.

## Proposed links and relations

- originators: none set. Berger and Luckmann and Gergen are central, but no source opened calls either the originator of the concept.
- related: concept:dialogic-od [bushe-marshak-2009]; concept:diagnostic-od [bushe-marshak-2009]; method:appreciative-inquiry [bushe-marshak-2009]; person:kenneth-gergen (planned) [gergen-1985]; person:robert-marshak [marshak-grant-2008]; person:gervase-bushe [bushe-marshak-2009].
