# Linux evidence list (for approval; not live)

Built from the imported write-ups. A post counts only when its frontmatter `os` is Linux (taken from the write-up's own header, or the CSV). Machines with no stated OS are left out. Each entry is the first line where the tool or technique appears in that write-up. **These are keyword hits, not proof of use**, so check the line before approving.

## Write-ups used (17)

- Abducted: `content/writeups/machines/abducted/index.md`
- Armageddon: `content/writeups/machines/armageddon/index.md`
- Bank: `content/writeups/machines/bank/index.md`
- Beep: `content/writeups/machines/beep/index.md`
- Blocky: `content/writeups/machines/blocky/index.md`
- HTB Write-up: Delivery: `content/writeups/machines/delivery/index.md`
- Doctor: `content/writeups/machines/doctor/index.md`
- Frolic: `content/writeups/machines/forlic/index.md`
- FriendZone: `content/writeups/machines/friendzone/index.md`
- Horizontall: `content/writeups/machines/horizontall/index.md`
- Mango: `content/writeups/machines/mango/index.md`
- OpenAdmin: `content/writeups/machines/openadmin/index.md`
- Ophiuchi: `content/writeups/machines/ophiuchi/index.md`
- Orion: `content/writeups/machines/orion/index.md`
- Ten: `content/writeups/machines/ten/index.md`
- Penetration Test Write-up: Bolt CMS 3.7.1 Authenticated RCE: `content/writeups/tryhackme/bolt/index.md`
- CyberHeroes — Write-Up: `content/writeups/tryhackme/cyberheroes/index.md`

## Tools and techniques

| Group | Tool / technique | Write-ups | Evidence (file:line) |
|---|---|---|---|
| Enumeration | nmap | 17 | `content/writeups/machines/abducted/index.md:36`, `content/writeups/machines/armageddon/index.md:22`, `content/writeups/machines/bank/index.md:22`, `content/writeups/machines/beep/index.md:22`, `content/writeups/machines/blocky/index.md:22`, `content/writeups/machines/delivery/index.md:36`, `content/writeups/machines/doctor/index.md:36`, `content/writeups/machines/forlic/index.md:37`, `content/writeups/machines/friendzone/index.md:38`, `content/writeups/machines/horizontall/index.md:21`, `content/writeups/machines/mango/index.md:36`, `content/writeups/machines/openadmin/index.md:21`, `content/writeups/machines/ophiuchi/index.md:23`, `content/writeups/machines/orion/index.md:23`, `content/writeups/machines/ten/index.md:21`, `content/writeups/tryhackme/bolt/index.md:25`, `content/writeups/tryhackme/cyberheroes/index.md:20` |
| Enumeration | RustScan | 9 | `content/writeups/machines/abducted/index.md:26`, `content/writeups/machines/bank/index.md:22`, `content/writeups/machines/beep/index.md:22`, `content/writeups/machines/blocky/index.md:22`, `content/writeups/machines/delivery/index.md:26`, `content/writeups/machines/doctor/index.md:26`, `content/writeups/machines/forlic/index.md:26`, `content/writeups/machines/friendzone/index.md:24`, `content/writeups/machines/mango/index.md:26` |
| Enumeration | Gobuster | 2 | `content/writeups/machines/friendzone/index.md:189`, `content/writeups/machines/ten/index.md:37` |
| Enumeration | feroxbuster | 1 | `content/writeups/machines/forlic/index.md:132` |
| Enumeration | ffuf | 8 | `content/writeups/machines/bank/index.md:93`, `content/writeups/machines/blocky/index.md:100`, `content/writeups/machines/delivery/index.md:59`, `content/writeups/machines/doctor/index.md:60`, `content/writeups/machines/forlic/index.md:94`, `content/writeups/machines/ophiuchi/index.md:44`, `content/writeups/machines/orion/index.md:53`, `content/writeups/machines/ten/index.md:105` |
| Enumeration | smbclient / smbmap | 3 | `content/writeups/machines/abducted/index.md:57`, `content/writeups/machines/forlic/index.md:79`, `content/writeups/machines/friendzone/index.md:128` |
| Enumeration | DNS zone transfer | 2 | `content/writeups/machines/bank/index.md:71`, `content/writeups/machines/friendzone/index.md:67` |
| Web | SQL injection | 2 | `content/writeups/machines/beep/index.md:126`, `content/writeups/machines/mango/index.md:71` |
| Web | NoSQL injection | 1 | `content/writeups/machines/mango/index.md:71` |
| Web | LFI / path traversal | 3 | `content/writeups/machines/beep/index.md:125`, `content/writeups/machines/friendzone/index.md:184`, `content/writeups/machines/ten/index.md:190` |
| Web | SSTI | 1 | `content/writeups/machines/doctor/index.md:96` |
| Web | Command injection | 2 | `content/writeups/machines/abducted/index.md:82`, `content/writeups/machines/openadmin/index.md:49` |
| Web | File upload bypass | 2 | `content/writeups/machines/bank/index.md:137`, `content/writeups/machines/friendzone/index.md:116` |
| Web | Deserialization | 2 | `content/writeups/machines/horizontall/index.md:174`, `content/writeups/machines/ophiuchi/index.md:56` |
| Web | searchsploit / Exploit-DB | 3 | `content/writeups/machines/armageddon/index.md:50`, `content/writeups/machines/beep/index.md:115`, `content/writeups/machines/openadmin/index.md:46` |
| Web | Metasploit | 2 | `content/writeups/machines/armageddon/index.md:57`, `content/writeups/tryhackme/bolt/index.md:62` |
| Credentials | John the Ripper | 4 | `content/writeups/machines/armageddon/index.md:195`, `content/writeups/machines/forlic/index.md:361`, `content/writeups/machines/openadmin/index.md:195`, `content/writeups/machines/orion/index.md:327` |
| Credentials | Hashcat | 1 | `content/writeups/machines/delivery/index.md:235` |
| Credentials | SSH private key reuse | 1 | `content/writeups/machines/openadmin/index.md:195` |
| Privilege escalation | sudo -l | 4 | `content/writeups/machines/armageddon/index.md:236`, `content/writeups/machines/blocky/index.md:180`, `content/writeups/machines/openadmin/index.md:232`, `content/writeups/machines/ophiuchi/index.md:239` |
| Privilege escalation | SUID binaries | 4 | `content/writeups/machines/armageddon/index.md:303`, `content/writeups/machines/bank/index.md:185`, `content/writeups/machines/forlic/index.md:375`, `content/writeups/machines/mango/index.md:508` |
| Privilege escalation | Cron jobs | 2 | `content/writeups/machines/armageddon/index.md:36`, `content/writeups/machines/friendzone/index.md:266` |
| Privilege escalation | pspy | 1 | `content/writeups/machines/friendzone/index.md:260` |
| Privilege escalation | LinPEAS | 1 | `content/writeups/machines/delivery/index.md:171` |
| Privilege escalation | GTFOBins | 3 | `content/writeups/machines/armageddon/index.md:253`, `content/writeups/machines/mango/index.md:536`, `content/writeups/machines/openadmin/index.md:240` |
| Privilege escalation | Docker / LXD group | 1 | `content/writeups/machines/mango/index.md:518` |
| Pivoting | SSH port forwarding | 1 | `content/writeups/machines/openadmin/index.md:156` |
| Pivoting | Chisel | 1 | `content/writeups/machines/horizontall/index.md:141` |

Searched for, no hit: wfuzz, Nikto, enum4linux, SNMP enumeration, NFS shares, sqlmap, XXE, Burp Suite, Hydra, Linux capabilities, PATH hijacking, Kernel exploit.
