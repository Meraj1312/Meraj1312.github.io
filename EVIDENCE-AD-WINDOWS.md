# AD & Windows evidence list (approved 2026-12-09)

Each item is shown on the site only because a write-up body uses it. The line cited is where the command runs or the technique is carried out, never frontmatter, tags or a tools-list summary. Write-ups: frontmatter `os` is Windows (plus Breach, tagged windows, which has no OS).

| Tool / technique | Write-ups | Evidence (file:line) |
|---|---|---|
| nmap | 4 | `content/writeups/machines/apt/index.md:34`, `content/writeups/machines/blackfield/index.md:56`, `content/writeups/machines/breach/index.md:41`, `content/writeups/machines/support/index.md:21` |
| NetExec | 5 | `content/writeups/machines/breach/index.md:44`, `content/writeups/machines/escape/index.md:90`, `content/writeups/machines/intelligence/index.md:226`, `content/writeups/machines/support/index.md:134`, `content/writeups/machines/vulncicada/index.md:132` |
| smbclient / smbmap | 5 | `content/writeups/machines/apt/index.md:122`, `content/writeups/machines/breach/index.md:71`, `content/writeups/machines/escape/index.md:77`, `content/writeups/machines/secnotes/index.md:129`, `content/writeups/machines/support/index.md:54` |
| ldapsearch | 1 | `content/writeups/machines/support/index.md:119` |
| Kerbrute | 3 | `content/writeups/machines/apt/index.md:245`, `content/writeups/machines/blackfield/index.md:165`, `content/writeups/machines/vulncicada/index.md:90` |
| BloodHound | 4 | `content/writeups/machines/blackfield/index.md:230`, `content/writeups/machines/breach/index.md:100`, `content/writeups/machines/intelligence/index.md:274`, `content/writeups/machines/object/index.md:283` |
| PowerView | 1 | `content/writeups/machines/object/index.md:316` |
| Responder | 4 | `content/writeups/machines/anubis/index.md:253`, `content/writeups/machines/apt/index.md:396`, `content/writeups/machines/breach/index.md:78`, `content/writeups/machines/intelligence/index.md:337` |
| Kerberoasting | 1 | `content/writeups/machines/breach/index.md:102` |
| AS-REP roasting | 1 | `content/writeups/machines/blackfield/index.md:195` |
| John the Ripper | 6 | `content/writeups/machines/anubis/index.md:266`, `content/writeups/machines/apt/index.md:173`, `content/writeups/machines/blackfield/index.md:209`, `content/writeups/machines/breach/index.md:91`, `content/writeups/machines/escape/index.md:127`, `content/writeups/machines/intelligence/index.md:351` |
| Impacket secretsdump / DCSync | 5 | `content/writeups/machines/apt/index.md:203`, `content/writeups/machines/blackfield/index.md:620`, `content/writeups/machines/escape/index.md:274`, `content/writeups/machines/support/index.md:222`, `content/writeups/machines/vulncicada/index.md:225` |
| gMSA password read | 1 | `content/writeups/machines/intelligence/index.md:365` |
| Evil-WinRM | 4 | `content/writeups/machines/apt/index.md:337`, `content/writeups/machines/blackfield/index.md:446`, `content/writeups/machines/escape/index.md:182`, `content/writeups/machines/object/index.md:217` |
| Impacket wmiexec | 3 | `content/writeups/machines/intelligence/index.md:400`, `content/writeups/machines/support/index.md:236`, `content/writeups/machines/vulncicada/index.md:243` |
| Pass-the-hash | 4 | `content/writeups/machines/apt/index.md:467`, `content/writeups/machines/blackfield/index.md:446`, `content/writeups/machines/escape/index.md:288`, `content/writeups/machines/vulncicada/index.md:236` |
| NTLM coercion | 2 | `content/writeups/machines/breach/index.md:70`, `content/writeups/machines/vulncicada/index.md:193` |
| AD CS abuse (Certify, Certipy) | 3 | `content/writeups/machines/darkzero/index.md:122`, `content/writeups/machines/escape/index.md:196`, `content/writeups/machines/vulncicada/index.md:179` |
| NTLM relay to AD CS (ESC8) | 1 | `content/writeups/machines/vulncicada/index.md:179` |
| Silver tickets | 1 | `content/writeups/machines/breach/index.md:122` |
| RBCD | 1 | `content/writeups/machines/support/index.md:163` |
| Rubeus | 1 | `content/writeups/machines/darkzero/index.md:81` |
| ADIDNS record injection (dnstool) | 1 | `content/writeups/machines/intelligence/index.md:323` |
| MSSQL xp_cmdshell | 2 | `content/writeups/machines/breach/index.md:140`, `content/writeups/machines/darkzero/index.md:54` |
| SeImpersonate / Potato | 5 | `content/writeups/machines/bounty/index.md:220`, `content/writeups/machines/breach/index.md:152`, `content/writeups/machines/conceal/index.md:277`, `content/writeups/machines/darkzero/index.md:166`, `content/writeups/machines/silo/index.md:215` |
| PowerUp | 1 | `content/writeups/machines/chatterbox/index.md:248` |
| AlwaysInstallElevated | 1 | `content/writeups/machines/love/index.md:224` |
| MS17-010 / EternalBlue | 1 | `content/writeups/machines/legacy/index.md:111` |
| msfvenom | 4 | `content/writeups/machines/chatterbox/index.md:165`, `content/writeups/machines/conceal/index.md:325`, `content/writeups/machines/jerry/index.md:145`, `content/writeups/machines/love/index.md:270` |

## Dropped, and why

| Item or hit | Reason |
|---|---|
| AD CS: escape:12 | the post's header line naming AD CS, not its use; replaced with escape:196 (Certify upload, ESC1 section) |
| GPP cpassword | object:317-318 matched '$SecPassword', a PowerShell variable; no GPP |
| Hashcat | breach:160 is a tools-list mention only |
| MS08-067 | legacy:69-77: scanned as vulnerable, but the post exploits MS17-010 instead |
| MS17-010: chatterbox:103 | checked and ruled out (patched, chatterbox:320) |
| Kerberoasting: object:329 | the targeted attempt was abandoned |
| Responder: escape:115 | 'responder (or an equivalent SMB listener)': not clear it was used |
| BloodHound: support:145 | 'BloodHound-style' review, not BloodHound |
| gMSA: support:266 | keyword match in a lessons line |
| SeImpersonate: chatterbox:241 | the post says the privilege was absent |
| AlwaysInstallElevated, unquoted service path: chatterbox:245 | listed as checks PowerUp runs, not findings |
| John: darkzero:21, intelligence:171, legacy:159 | a user named john |
| Metasploit | replaced by msfvenom; no Metasploit module is run in these posts |
| Summary and tools-list lines (all items) | replaced with the line where the command actually runs |
