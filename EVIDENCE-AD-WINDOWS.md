# AD & Windows evidence list (for approval; not live)

Built from the imported write-ups. A post counts only when its frontmatter `os` is Windows (taken from the write-up's own header, or the CSV). Machines with no stated OS are left out. Each entry is the first line where the tool or technique appears in that write-up. **These are keyword hits, not proof of use**, so check the line before approving.

## Write-ups used (12)

- Anubis: `content/writeups/machines/anubis/index.md`
- APT: `content/writeups/machines/apt/index.md`
- Bastard: `content/writeups/machines/bastard/index.md`
- Bounty: `content/writeups/machines/bounty/index.md`
- Chatterbox: `content/writeups/machines/chatterbox/index.md`
- Conceal: `content/writeups/machines/conceal/index.md`
- Escape: `content/writeups/machines/escape/index.md`
- Legacy: `content/writeups/machines/legacy/index.md`
- Love: `content/writeups/machines/love/index.md`
- SecNotes: `content/writeups/machines/secnotes/index.md`
- Silo: `content/writeups/machines/silo/index.md`
- Support: `content/writeups/machines/support/index.md`

## Tools and techniques

| Group | Tool / technique | Write-ups | Evidence (file:line) |
|---|---|---|---|
| Enumeration | nmap | 12 | `content/writeups/machines/anubis/index.md:39`, `content/writeups/machines/apt/index.md:34`, `content/writeups/machines/bastard/index.md:22`, `content/writeups/machines/bounty/index.md:22`, `content/writeups/machines/chatterbox/index.md:42`, `content/writeups/machines/conceal/index.md:23`, `content/writeups/machines/escape/index.md:21`, `content/writeups/machines/legacy/index.md:31`, `content/writeups/machines/love/index.md:41`, `content/writeups/machines/secnotes/index.md:22`, `content/writeups/machines/silo/index.md:38`, `content/writeups/machines/support/index.md:21` |
| Enumeration | NetExec / CrackMapExec | 4 | `content/writeups/machines/anubis/index.md:282`, `content/writeups/machines/apt/index.md:269`, `content/writeups/machines/escape/index.md:90`, `content/writeups/machines/support/index.md:134` |
| Enumeration | smbclient / smbmap | 5 | `content/writeups/machines/apt/index.md:122`, `content/writeups/machines/chatterbox/index.md:74`, `content/writeups/machines/escape/index.md:67`, `content/writeups/machines/secnotes/index.md:123`, `content/writeups/machines/support/index.md:54` |
| Enumeration | ldapsearch / LDAP enumeration | 1 | `content/writeups/machines/support/index.md:119` |
| Enumeration | Kerbrute | 1 | `content/writeups/machines/apt/index.md:245` |
| Enumeration | BloodHound / SharpHound | 1 | `content/writeups/machines/support/index.md:145` |
| Credential access | Responder | 3 | `content/writeups/machines/anubis/index.md:253`, `content/writeups/machines/apt/index.md:391`, `content/writeups/machines/escape/index.md:115` |
| Credential access | secretsdump / DCSync | 3 | `content/writeups/machines/apt/index.md:200`, `content/writeups/machines/escape/index.md:270`, `content/writeups/machines/support/index.md:219` |
| Credential access | gMSA | 1 | `content/writeups/machines/support/index.md:266` |
| Credential access | John the Ripper | 4 | `content/writeups/machines/anubis/index.md:266`, `content/writeups/machines/apt/index.md:173`, `content/writeups/machines/escape/index.md:127`, `content/writeups/machines/legacy/index.md:159` |
| Lateral movement | Evil-WinRM | 2 | `content/writeups/machines/apt/index.md:277`, `content/writeups/machines/escape/index.md:154` |
| Lateral movement | Impacket psexec / wmiexec / smbexec | 1 | `content/writeups/machines/support/index.md:236` |
| Lateral movement | Pass-the-hash | 3 | `content/writeups/machines/apt/index.md:446`, `content/writeups/machines/escape/index.md:296`, `content/writeups/machines/support/index.md:246` |
| AD attacks | AD CS (Certipy) | 1 | `content/writeups/machines/escape/index.md:12` |
| AD attacks | RBCD | 1 | `content/writeups/machines/support/index.md:150` |
| Privilege escalation | SeImpersonate / Potato | 4 | `content/writeups/machines/bounty/index.md:214`, `content/writeups/machines/chatterbox/index.md:241`, `content/writeups/machines/conceal/index.md:277`, `content/writeups/machines/silo/index.md:215` |
| Privilege escalation | PowerUp | 1 | `content/writeups/machines/chatterbox/index.md:243` |
| Privilege escalation | AlwaysInstallElevated | 2 | `content/writeups/machines/chatterbox/index.md:245`, `content/writeups/machines/love/index.md:220` |
| Privilege escalation | Unquoted service path | 1 | `content/writeups/machines/chatterbox/index.md:245` |
| Exploits | MS17-010 / EternalBlue | 2 | `content/writeups/machines/chatterbox/index.md:98`, `content/writeups/machines/legacy/index.md:67` |
| Exploits | MS08-067 | 1 | `content/writeups/machines/legacy/index.md:67` |
| Exploits | Metasploit | 3 | `content/writeups/machines/chatterbox/index.md:149`, `content/writeups/machines/conceal/index.md:325`, `content/writeups/machines/love/index.md:268` |

Searched for, no hit: rpcclient, enum4linux, PowerView, Kerberoasting, AS-REP roasting, Mimikatz, GPP cpassword, LAPS, Hashcat, NTLM relay (ntlmrelayx), Silver / golden tickets, Shadow credentials, Rubeus, ADIDNS / dnstool, winPEAS, MSSQL xp_cmdshell.
