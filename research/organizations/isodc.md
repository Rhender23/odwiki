---
id: organization:isodc
kind: organization
living: false
status: complete
researcher_model: claude-opus-5-5
researched: 2026-12-03
searches:
  - { where: isodc.org, query: "About page, History and Policies page (page-1862068), OD Journal page, Code of Ethics page, Officers and Directors page, home page", note: "History and Policies page gives the founding sequence, early board, name change, incorporation, award history, and an officers table through 2026. The directors page shows only images." }
  - { where: web search, query: "\"Organization Development Institute\" Donald Cole Cleveland founded 1968 \"Organization Development Journal\"", note: "Led to Wikipedia mirrors of the Organization Development Journal article; the en.wikipedia.org article was then opened." }
  - { where: web search, query: "\"Organization Development Institute\" Chesterland Ohio Cole \"Information Exchange\" history OD", note: "No independent history of the OD Institute or ISODC found." }
  - { where: web search, query: "uia.org \"International Society for Organization Development and Change\"", note: "No UIA entry for ISODC appeared; only one for a different body, the International Organization Development Association (IODA)." }
  - { where: web search, query: "Gellermann \"OD Institute\" OR \"Organization Development Institute\" code of ethics international registry \"Registered Organization Development Consultant\"", note: "Found the Pacific Northwest OD Network's code of ethics page, which says the OD Institute developed the code." }
  - { where: OpenAlex, query: "sources?search=Organization Development Journal", note: "Request failed at the site; no OpenAlex source record read." }
sources_read:
  - { id: isodc-history, tier: primary, read: full-text, note: "ISODC's own History and Policies page. Gives dates of the transition from the OD Institute, filing, first board and officers, name change, Colorado incorporation, award tables, and officers by year. Self-published and unaudited, but specific and dated." }
  - { id: isodc-about, tier: primary, read: full-text, note: "ISODC's About page: self-description, membership spread, mission goals including the RODC designation, Code of Ethics, and OD Journal. Promotional in tone; claims about global acceptance of the code are the society's own." }
  - { id: isodc-home, tier: primary, read: full-text, note: "ISODC home page: membership categories, annual conference, webinars, 2025 awards. Self-description." }
  - { id: isodc-odj, tier: primary, read: full-text, note: "ISODC's OD Journal page. Very short; states only that the journal is double-blind peer reviewed and independent." }
  - { id: pnodn-ethics, tier: secondary, read: full-text, note: "Pacific Northwest OD Network's code of ethics page. An independent OD network that adopted the OD Institute's code in 2005 and reprints the 1991 22nd revision. Independent of ISODC but not a scholarly history." }
  - { id: wikipedia-odj, tier: tertiary, read: full-text, note: "Wikipedia article on the Organization Development Journal. Short stub resting on ISOD web pages archived in 2013; useful for ISSN and the earlier ISOD name, weak otherwise." }
claims:
  - { claim: "ISODC describes itself as a non-profit professional association providing professional development.", source: isodc-about, location: "Overview", excerpt: "a non-profit professional association dedicated to providing professional development", read: full-text }
  - { claim: "ISODC says its members span six continents and 47 countries.", source: isodc-about, location: "Overview", excerpt: "Our members span 6 continents and 47 countries.", read: full-text }
  - { claim: "ISODC's stated mission is to build OD and change into a highly respected profession.", source: isodc-about, location: "Mission", excerpt: "The mission of the ISODC is to build the field of OD&C into a highly respected profession.", read: full-text }
  - { claim: "One mission goal is recognizing professionals with the Registered Organization Development Consultant (RODC) designation.", source: isodc-about, location: "Mission goals", excerpt: "Recognizing OD&C Professionals with the designation of Registered Organization Development Consultant (RODC)", read: full-text }
  - { claim: "Another goal is updating the international OD and change Code of Ethics, which ISODC says major OD organizations accept and use.", source: isodc-about, location: "Mission goals", excerpt: "Updating the international OD&C Code of Ethics, which is accepted and used by major OD&C organizations in the world.", read: full-text }
  - { claim: "Other goals include identifying strong academic OD programs and connecting with OD organizations worldwide.", source: isodc-about, location: "Mission goals", excerpt: "Identifying those academic institutions which provide excellent OD&C (and closely aligned) programs.", read: full-text }
  - { claim: "The last Information Exchange of the Organization Development Institute took place in Mobile, Alabama, in May 2010.", source: isodc-history, location: "History narrative, opening", excerpt: "In May, 2010, the last Information Exchange of the Organization Development Institute took place in Mobile, Alabama.", read: full-text }
  - { claim: "Members were concerned because of the failing health of Don Cole, president of the OD Institute.", source: isodc-history, location: "History narrative, opening", excerpt: "given the failing health of Dr. Don Cole, President of the O.D, Institute.", read: full-text }
  - { claim: "Within months, Terry Armstrong contacted Cole and bought the Organization Development Journal.", source: isodc-history, location: "History narrative", excerpt: "Within months, Terry Armstrong agreed to contact Cole and purchased the Organization Development Journal (ODJ).", read: full-text }
  - { claim: "On January 19, 2011, attorney Mike Flynn filed Articles of Organization in Downers Grove, Illinois.", source: isodc-history, location: "History narrative", excerpt: "On January 19, 2011, Mike Flynn (attorney) filed Articles of Organization in DOWNERS GROVE, Illinois", read: full-text }
  - { claim: "The articles were filed for the International Society for Organization and Development (ISOD).", source: isodc-history, location: "History narrative", excerpt: "International Society for Organization and Development (ISOD)", read: full-text }
  - { claim: "On January 28, 2011, the first meeting of directors appointed the initial board.", source: isodc-history, location: "History narrative", excerpt: "On January 28, 2011, the initial meeting of Directors was held and appointed the Initial Board of Directors:", read: full-text }
  - { claim: "The initial board was Terry Armstrong, Jeanne Maes, Joanne Preston, Lena Neal, Peter Sorensen, Donald Van Eynde, Kenneth Wall, and Michael Flynn.", source: isodc-history, location: "History narrative, board list", excerpt: "TERRY ARMSTRONG, JEANNE MAES, JOANNE PRESTON, LENA NEAL, PETER SORENSEN, DONALD, VAN EYNDE, KENNETH WALL MICHAEL FLYNN", read: full-text }
  - { claim: "The first officers were Jeanne Maes as president, Kenneth Wall as vice president and treasurer, and Lena Neal as secretary.", source: isodc-history, location: "History narrative, officers", excerpt: "PRESIDENT/DIRECTOR Jeanne D. Maes, VICE PRESIDENT Kenneth L. Wall TREASURER Kenneth L. Wall, SECRETARY Lena Neal", read: full-text }
  - { claim: "Joanne C. Preston was appointed the first editor of the journal under the new society.", source: isodc-history, location: "History narrative", excerpt: "The Initial Editor, ODJ Joanne C. Preston was appointed.", read: full-text }
  - { claim: "The name changed to the International Society for Organization Development and Change on February 7, 2014.", source: isodc-history, location: "Timeline table", excerpt: "Feb 7, 2014 Name changed to International Society for Organization Development and Change", read: full-text }
  - { claim: "The society was incorporated in Colorado on November 22, 2017.", source: isodc-history, location: "Timeline table", excerpt: "Nov 22, 2017 Incorporated in the State of Colorado", read: full-text }
  - { claim: "Donald W. Cole was a psychologist and OD consultant in Cleveland, Ohio.", source: isodc-history, location: "Outstanding O.D. Consultant award table, 1988", excerpt: "Psychologist & O.D. Consultant, Cleveland, Ohio", read: full-text }
  - { claim: "Cole's award entry credits him with founding the OD Institute and professionalizing OD.", source: isodc-history, location: "Outstanding O.D. Consultant award table, 1988", excerpt: "founding of O.D. Institute, professionalizing O.D., applying O.D. to national/international issues", read: full-text }
  - { claim: "William Gellermann's award entry credits him with developing the OD Code of Ethics.", source: isodc-history, location: "Outstanding O.D. Consultant award table, 1984", excerpt: "O.D. Consultant, New York City; developed the O.D. Code of Ethics", read: full-text }
  - { claim: "The society's officers table runs from 2011 to the present.", source: isodc-history, location: "Officers table heading", excerpt: "ISODC Officers 2011-present", read: full-text }
  - { claim: "Joanne Preston is listed as president for 2026.", source: isodc-history, location: "Officers table, 2026 row, President column", excerpt: "Joanne Preston", read: full-text }
  - { claim: "Each year the society's members meet in the United States or abroad to share ideas, network, and develop skills.", source: isodc-home, location: "Conference section", excerpt: "Annually, we come together either in the United States or internationally to share ideas, network,", read: full-text }
  - { claim: "ISODC hosts events and webinars open to anyone interested in OD and change.", source: isodc-home, location: "Events section", excerpt: "ISODC hosts events and webinars throughout the year, which are open to anyone interested in learning about OD and change.", read: full-text }
  - { claim: "The home page lists the winners of the ODSHUCON 2025 awards.", source: isodc-home, location: "Awards section", excerpt: "ODSHUCON 2025 Award Winners", read: full-text }
  - { claim: "ISODC offers corporate, individual, international, student, and Omega Delta Chi memberships.", source: isodc-home, location: "Membership menu", excerpt: "Corporate Membership", read: full-text }
  - { claim: "ISODC describes the OD Journal as independent and double-blind peer reviewed.", source: isodc-odj, location: "Journal page", excerpt: "produces high-quality content through a double-blind peer-review process", read: full-text }
  - { claim: "The Pacific Northwest OD Network adopted the code of ethics developed by the OD Institute in 2005.", source: pnodn-ethics, location: "Introductory note", excerpt: "In 2005, the PNODN Board of Directors adopted the Code of Ethics developed byt the OD Institute.", read: full-text }
  - { claim: "The reprinted international OD code is dated December 1991, the 22nd revision.", source: pnodn-ethics, location: "Code heading", excerpt: "(December, 1991, 22nd Revision)", read: full-text }
  - { claim: "The process that produced the code began in 1981.", source: pnodn-ethics, location: "Code introduction", excerpt: "The process which has produced this statement (currently in its 22nd version) was being in 1981.", read: full-text }
  - { claim: "Wikipedia gives the Organization Development Journal's ISSN as 0889-6402.", source: wikipedia-odj, location: "Infobox", excerpt: "0889-6402", read: full-text }
  - { claim: "Wikipedia gives the journal's publisher as the International Society for Organization Development (ISOD).", source: wikipedia-odj, location: "Infobox, publisher", excerpt: "The International Society for Organization Development (ISOD)", read: full-text }
---

## Scope plan

Organization: ISODC, the International Society for Organization Development and Change, a non-profit professional association for OD and change practitioners. Field: organization development. Aliases: International Society for Organisational Development and Change (British spelling on its site), ISODC, International Society for Organization Development and Change.

From its About page (https://isodc.org/about, opened): non-profit professional association; members in 47 countries on six continents; offers training, webinars, publications, consulting, and certifications; mentions a Code of Ethics. The page gives no founding date or headquarters. A "History and Policies" section and an "Affiliate ODC Groups" page exist but were not seen.

Leads (unverified): UIA Yearbook of International Organizations entry (uia.org listing seen, unopened); founding year, founders and relation to the Organization Development Journal (a Wikipedia mention of the Journal appeared in search, not opened); any link to the earlier International Organization Development Institute or to Academy of Management ODC division history (odc.aom.org listing seen).

Neighbors to separate: Organization Development Network (OD Network), Academy of Management ODC division, International Organization Development Association (IODA), Organization Development Institute.

Critical sources: none found. Check independent descriptions of its accreditation or certification claims.

Queries: ISODC history founded; "International Society for Organization Development and Change" founders; ISODC "Organization Development Journal"; ISODC code of ethics; "ISODC" UIA yearbook. Use isodc.org history page, UIA, archived pages.

## History

ISODC grew out of the Organization Development Institute (ODI). ISODC's history page says the ODI held its last Information Exchange in Mobile, Alabama, in May 2010. Members worried about the ODI and its journal because of the failing health of Don Cole, the ODI's president (isodc-history). The same page's 1988 award entry calls Donald W. Cole a psychologist and OD consultant in Cleveland, Ohio, and credits him with founding the OD Institute (isodc-history). Within months, Terry Armstrong contacted Cole and bought the Organization Development Journal (isodc-history). On January 19, 2011, attorney Mike Flynn filed Articles of Organization in Downers Grove, Illinois, for the "International Society for Organization and Development (ISOD)" (isodc-history). The first meeting of directors on January 28, 2011, appointed a board of Terry Armstrong, Jeanne Maes, Joanne Preston, Lena Neal, Peter Sorensen, Donald Van Eynde, Kenneth Wall, and Michael Flynn. Maes became president, Wall vice president and treasurer, and Neal secretary. Joanne C. Preston was appointed the journal's editor (isodc-history). On February 7, 2014, the name changed to the International Society for Organization Development and Change. The society was incorporated in Colorado on November 22, 2017 (isodc-history). No independent history confirms these dates; all come from the society's own page. The ODI's founding year was not found.

## Programs and work

ISODC calls itself a non-profit professional association for professional development (isodc-about). Its stated mission is to make OD and change a highly respected profession. Its goals include the Registered Organization Development Consultant (RODC) designation, updating an international OD Code of Ethics, continuing the OD Journal, identifying strong academic programs, and connecting with OD groups worldwide (isodc-about). It runs an annual conference in the United States or abroad and webinars open to anyone (isodc-home). Membership types are corporate, individual, international, student, and Omega Delta Chi (isodc-home). It describes the Organization Development Journal as independent and double-blind peer reviewed (isodc-odj). Wikipedia gives the journal's ISSN as 0889-6402 and its publisher as ISOD, the society's earlier name (wikipedia-odj). The society's award table credits William Gellermann with developing the OD Code of Ethics (isodc-history); no page opened says how the code passed from the OD Institute to ISODC. The Pacific Northwest OD Network says it adopted the OD Institute's code in 2005, and reprints the December 1991 22nd revision, whose drafting began in 1981 (pnodn-ethics). The page did not state the code's later history under ISODC.

## People

From isodc-history: Donald W. Cole, founder and president of the OD Institute; Terry Armstrong, who bought the journal and was an early editor (1988-91, from the award tables, not used in the entry because no exact excerpt was recorded); the 2011 board (Armstrong, Maes, Preston, Neal, Sorensen, Van Eynde, Wall, Flynn); first officers Maes, Wall, and Neal; Joanne C. Preston, editor of the journal from 2011. The officers table shows Preston as president in 2025 and 2026, with Kenneth Wall as treasurer in both years. William Gellermann is credited with the OD Code of Ethics. No source opened gives biographies of these people beyond the award entries.

## Influence

Not found: no independent source opened measures ISODC's influence. Searches for an independent history, a UIA entry, and scholarly mentions returned nothing usable. Evidence of reach is indirect. The society says its members span six continents and 47 countries (isodc-about) and that major OD organizations accept and use its code (isodc-about); this is a self-claim. The Pacific Northwest OD Network adopted the OD Institute's code in 2005 (pnodn-ethics). That predates ISODC (organized 2011), so it shows use of the earlier institute's code, not of ISODC's, and is not used as evidence of ISODC's influence. The journal it carries on is listed with an ISSN on Wikipedia (wikipedia-odj).

## Current status

Active. The officers table lists officers for 2025 and 2026, with Joanne Preston as president in 2026 (isodc-history). The home page lists "ODSHUCON 2025 Award Winners"; it does not say what kind of event ODSHUCON is (isodc-home). Headquarters location is not stated on any page opened; filings were made in Illinois (2011) and the society was incorporated in Colorado (2017) (isodc-history).

## Open questions

- Founding year of the Organization Development Institute and its location.
- Founding year of the Organization Development Journal.
- Current headquarters location.
- What the RODC designation requires and how many holders exist.
- Any independent history or assessment of ISODC or its certification claims.

## Proposed links and relations

- related: listing:isodc (the directory listing for the same body), concept:organization-development (isodc-about), concept:od-ethics (isodc-about; pnodn-ethics), organization:od-network and organization:academy-of-management-odc-division as neighboring bodies (scope plan; no source compares them, so not linked in text).
- founders: none set; the 2011 board members have no entries.
