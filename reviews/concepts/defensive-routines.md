---
id: concept:defensive-routines
round: 2
verdict: fail
reviewed: 2026-12-25
reviewer_model: claude-opus-5-6
entry_hash: a82717fe8e274709
research_hash: 3b2bb2d3421a6aad
checks: { definition: pass, claims: fail, summary: pass, sources: pass, coverage: pass, filler: pass }
claims_checked: 27
claims_failed: 1
---

## Findings

Round 2. One ledger row fails. The entry text itself needs no change. Unchanged rows confirmed in round 1 carry forward; the changed excerpts were checked against freshly opened text.

- **Claims: fail (1 row).** argyris-1991, "In Argyris's consulting-firm case, a team met after a project and laid the fault with others, including clients and managers."
  - The excerpt reads: "The team's own managers were unavailable and poorly prepared. The professionals kept insisting that the fault lay with others." It is printed as one passage, but the source has no such passage. The sentence after "poorly prepared." is "At times, our managers were not up to speed before they walked into the client meetings." The second sentence comes several paragraphs later, on another page.
  - The excerpt also shows nothing about clients, which the claim and the entry both name.
  - The claim is true. The source says "The clients were uncooperative and arrogant." and "The team's own managers were unavailable and poorly prepared."
  - Replace the one row with two:
    - claim "In Argyris's consulting-firm case, a team reviewing a project blamed clients."; excerpt "The clients were uncooperative and arrogant."
    - claim "The same team blamed its own managers."; excerpt "The team's own managers were unavailable and poorly prepared."
  - Leave the next row ("The team repeatedly refused to examine its own role.") as it is. Its excerpt, "The professionals kept insisting that the fault lay with others.", is real text.
- **Definition: pass.** Names the kind (actions and policies), the level (people and units), and the purpose. Not circular.
- **Summary: pass.** 46 words, supported by Yang and Clark. Unchanged.
- **Sources: pass.** All five exist and are described accurately. The new yang-2025 link opens the published article.
- **Coverage: pass.** The Argyris definition is now marked as quoted by Yang and colleagues and dated 1993, which p. 974 supports. The employee silence sentence is now limited to individual-level routines, as p. 981 says.
- **Filler: pass.** None found.

Changed excerpts confirmed as real text:
- clark-2021, p. 37: "It appears that Model I is learned through socialization in childhood and is later reinforced throughout society." This is one continuous sentence as printed.
- yang-2025: the causes of the threat (p. 974), psychological safety (p. 982), job satisfaction (p. 982), and discriminant validity (p. 981).

Note (not a failure):
- argyris-1991 page numbers: this reading placed the managers and clients sentences on p. 6 and "kept insisting" on p. 7. Round 1 read pp. 7 and 8. Check the printed page numbers when fixing the row.

Opened in round 2 (all WebFetch): https://scholar.valpo.edu/cgi/viewcontent.cgi?article=1042&context=mssj ; https://findresearcher.sdu.dk/ws/files/320915047/ijpsm-02-2024-0050en.pdf ; the argyris-1991 PDF at med.uio.no
