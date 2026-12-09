# AD & Windows evidence list (approved 2026-12-09)

Every item here is backed by a write-up body line where the command runs or the technique is carried out: never frontmatter, tags or a tools-list summary. Write-ups used: frontmatter `os` is Windows (plus Breach).

The site shows the 12 to 15 strongest items ("On site: yes"), in the order set in `content/skills.ts`. The rest are evidence-checked but not shown.

| Tool / technique | On site | Write-ups | Evidence (file:line) |
|---|---|---|---|
| nmap | no | 4 | `content/writeups/machines/apt/index.md:34`, `content/writeups/machines/blackfield/index.md:56`, `content/writeups/machines/breach/index.md:41`, `content/writeups/machines/support/index.md:21` |
| NetExec | yes | 5 | `content/writeups/machines/breach/index.md:44`, `content/writeups/machines/escape/index.md:90`, `content/writeups/machines/intelligence/index.md:226`, `content/writeups/machines/support/index.md:134`, `content/writeups/machines/vulncicada/index.md:132` |
| smbclient / smbmap | no | 5 | `content/writeups/machines/apt/index.md:122`, `content/writeups/machines/breach/index.md:71`, `content/writeups/machines/escape/index.md:77`, `content/writeups/machines/secnotes/index.md:129`, `content/writeups/machines/support/index.md:54` |
| ldapsearch | no | 1 | `content/writeups/machines/support/index.md:119` |
| Kerbrute | yes | 3 | `content/writeups/machines/apt/index.md:245`, `content/writeups/machines/blackfield/index.md:165`, `content/writeups/machines/vulncicada/index.md:90` |
| BloodHound | yes | 4 | `content/writeups/machines/blackfield/index.md:230`, `content/writeups/machines/breach/index.md:100`, `content/writeups/machines/intelligence/index.md:274`, `content/writeups/machines/object/index.md:283` |
| PowerView | no | 1 | `content/writeups/machines/object/index.md:316` |
| Responder | yes | 4 | `content/writeups/machines/anubis/index.md:253`, `content/writeups/machines/apt/index.md:396`, `content/writeups/machines/breach/index.md:78`, `content/writeups/machines/intelligence/index.md:337` |
| Kerberoasting | yes | 1 | `content/writeups/machines/breach/index.md:102` |
| AS-REP roasting | yes | 1 | `content/writeups/machines/blackfield/index.md:195` |
| John the Ripper | yes | 6 | `content/writeups/machines/anubis/index.md:266`, `content/writeups/machines/apt/index.md:173`, `content/writeups/machines/blackfield/index.md:209`, `content/writeups/machines/breach/index.md:91`, `content/writeups/machines/escape/index.md:127`, `content/writeups/machines/intelligence/index.md:351` |
| Impacket secretsdump / DCSync | yes | 5 | `content/writeups/machines/apt/index.md:203`, `content/writeups/machines/blackfield/index.md:620`, `content/writeups/machines/escape/index.md:274`, `content/writeups/machines/support/index.md:222`, `content/writeups/machines/vulncicada/index.md:225` |
| gMSA password read | no | 1 | `content/writeups/machines/intelligence/index.md:365` |
| Evil-WinRM | yes | 4 | `content/writeups/machines/apt/index.md:337`, `content/writeups/machines/blackfield/index.md:446`, `content/writeups/machines/escape/index.md:182`, `content/writeups/machines/object/index.md:217` |
| Impacket wmiexec | no | 3 | `content/writeups/machines/intelligence/index.md:400`, `content/writeups/machines/support/index.md:236`, `content/writeups/machines/vulncicada/index.md:243` |
| Pass-the-hash | yes | 4 | `content/writeups/machines/apt/index.md:467`, `content/writeups/machines/blackfield/index.md:446`, `content/writeups/machines/escape/index.md:288`, `content/writeups/machines/vulncicada/index.md:236` |
| NTLM coercion | yes | 2 | `content/writeups/machines/breach/index.md:70`, `content/writeups/machines/vulncicada/index.md:193` |
| AD CS abuse (Certify, Certipy) | yes | 3 | `content/writeups/machines/darkzero/index.md:122`, `content/writeups/machines/escape/index.md:196`, `content/writeups/machines/vulncicada/index.md:179` |
| NTLM relay to AD CS (ESC8) | no | 1 | `content/writeups/machines/vulncicada/index.md:179` |
| Silver tickets | yes | 1 | `content/writeups/machines/breach/index.md:122` |
| RBCD | yes | 1 | `content/writeups/machines/support/index.md:163` |
| Rubeus | no | 1 | `content/writeups/machines/darkzero/index.md:81` |
| ADIDNS record injection (dnstool) | no | 1 | `content/writeups/machines/intelligence/index.md:323` |
| MSSQL xp_cmdshell | yes | 2 | `content/writeups/machines/breach/index.md:140`, `content/writeups/machines/darkzero/index.md:54` |
| SeImpersonate / Potato | yes | 5 | `content/writeups/machines/bounty/index.md:220`, `content/writeups/machines/breach/index.md:152`, `content/writeups/machines/conceal/index.md:277`, `content/writeups/machines/darkzero/index.md:166`, `content/writeups/machines/silo/index.md:215` |
| PowerUp | no | 1 | `content/writeups/machines/chatterbox/index.md:248` |
| AlwaysInstallElevated | no | 1 | `content/writeups/machines/love/index.md:224` |

## Dropped or removed, and why

| Item or hit | Reason |
|---|---|
| AD CS: escape:12 | the post's header line naming AD CS, not its use; replaced with escape:196 (Certify upload, ESC1 section) |
| GPP cpassword | object:317-318 matched '$SecPassword', a PowerShell variable; no GPP |
| Hashcat | breach:160 is a tools-list mention only |
| MS17-010: chatterbox:103 | checked and ruled out (patched, chatterbox:320) |
| Kerberoasting: object:329 | the targeted attempt was abandoned |
| Responder: escape:115 | 'responder (or an equivalent SMB listener)': not clear it was used |
| BloodHound: support:145 | 'BloodHound-style' review, not BloodHound |
| gMSA: support:266 | keyword match in a lessons line |
| SeImpersonate: chatterbox:241 | the post says the privilege was absent |
| AlwaysInstallElevated, unquoted service path: chatterbox:245 | listed as checks PowerUp runs, not findings |
| John: darkzero:21, intelligence:171, legacy:159 | a user named john |
| Summary and tools-list lines (all items) | replaced with the line where the command actually runs |
| MS08-067 | legacy:69-77: scanned as vulnerable, never exploited |
| MS17-010 / EternalBlue (legacy:111) | removed from the site on 2026-12-09 to match the résumé |
| msfvenom (chatterbox:165, conceal:325, jerry:145, love:270) | removed from the site on 2026-12-09 to match the résumé |
