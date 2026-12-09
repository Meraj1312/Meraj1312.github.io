# Linux evidence list (approved 2026-12-09)

Every item here is backed by a write-up body line where the command runs or the technique is carried out: never frontmatter, tags or a tools-list summary. Write-ups used: frontmatter `os` is Linux.

The site shows the 12 to 15 strongest items ("On site: yes"), in the order set in `content/skills.ts`. The rest are evidence-checked but not shown.

| Tool / technique | On site | Write-ups | Evidence (file:line) |
|---|---|---|---|
| nmap | no | 5 | `content/writeups/machines/abducted/index.md:36`, `content/writeups/machines/bank/index.md:35`, `content/writeups/machines/delivery/index.md:36`, `content/writeups/machines/ten/index.md:21`, `content/writeups/machines/sea/index.md:34` |
| RustScan | no | 5 | `content/writeups/machines/abducted/index.md:26`, `content/writeups/machines/bank/index.md:25`, `content/writeups/machines/jarvis/index.md:23`, `content/writeups/machines/magic/index.md:23`, `content/writeups/machines/mango/index.md:26` |
| ffuf | yes | 6 | `content/writeups/machines/bank/index.md:93`, `content/writeups/machines/delivery/index.md:59`, `content/writeups/machines/doctor/index.md:60`, `content/writeups/machines/jarvis/index.md:70`, `content/writeups/machines/sea/index.md:77`, `content/writeups/machines/ten/index.md:105` |
| feroxbuster | yes | 4 | `content/writeups/machines/forlic/index.md:132`, `content/writeups/machines/magic/index.md:150`, `content/writeups/machines/monitored/index.md:66`, `content/writeups/machines/pit/index.md:74` |
| Gobuster | no | 2 | `content/writeups/machines/friendzone/index.md:189`, `content/writeups/machines/ten/index.md:37` |
| smbclient / smbmap | no | 3 | `content/writeups/machines/abducted/index.md:57`, `content/writeups/machines/forlic/index.md:79`, `content/writeups/machines/friendzone/index.md:206` |
| SNMP enumeration (snmpwalk) | no | 2 | `content/writeups/machines/monitored/index.md:44`, `content/writeups/machines/pit/index.md:120` |
| DNS zone transfer | no | 2 | `content/writeups/machines/bank/index.md:71`, `content/writeups/machines/friendzone/index.md:97` |
| SQL injection | yes | 3 | `content/writeups/machines/jarvis/index.md:97`, `content/writeups/machines/magic/index.md:124`, `content/writeups/machines/monitored/index.md:81` |
| sqlmap | no | 1 | `content/writeups/machines/monitored/index.md:88` |
| NoSQL injection | no | 1 | `content/writeups/machines/mango/index.md:73` |
| LFI / path traversal | yes | 3 | `content/writeups/machines/beep/index.md:137`, `content/writeups/machines/friendzone/index.md:236`, `content/writeups/machines/nineveh/index.md:179` |
| SSTI (Jinja2) | no | 1 | `content/writeups/machines/doctor/index.md:104` |
| Command injection | yes | 4 | `content/writeups/machines/abducted/index.md:82`, `content/writeups/machines/jarvis/index.md:347`, `content/writeups/machines/openadmin/index.md:49`, `content/writeups/machines/sea/index.md:386` |
| File upload bypass | yes | 3 | `content/writeups/machines/bank/index.md:139`, `content/writeups/machines/magic/index.md:134`, `content/writeups/machines/pit/index.md:187` |
| Deserialization | yes | 2 | `content/writeups/machines/horizontall/index.md:174`, `content/writeups/machines/ophiuchi/index.md:56` |
| searchsploit / Exploit-DB | no | 4 | `content/writeups/machines/armageddon/index.md:50`, `content/writeups/machines/beep/index.md:118`, `content/writeups/machines/nineveh/index.md:109`, `content/writeups/machines/openadmin/index.md:46` |
| Hydra | no | 1 | `content/writeups/machines/nineveh/index.md:163` |
| John the Ripper | yes | 4 | `content/writeups/machines/armageddon/index.md:198`, `content/writeups/machines/brainfuck/index.md:170`, `content/writeups/machines/openadmin/index.md:199`, `content/writeups/machines/orion/index.md:327` |
| Hashcat | yes | 3 | `content/writeups/machines/delivery/index.md:235`, `content/writeups/machines/jarvis/index.md:189`, `content/writeups/machines/sea/index.md:294` |
| SSH key cracking and reuse | no | 2 | `content/writeups/machines/brainfuck/index.md:162`, `content/writeups/machines/openadmin/index.md:198` |
| sudo -l abuse | yes | 6 | `content/writeups/machines/armageddon/index.md:236`, `content/writeups/machines/blocky/index.md:180`, `content/writeups/machines/jarvis/index.md:269`, `content/writeups/machines/monitored/index.md:131`, `content/writeups/machines/openadmin/index.md:232`, `content/writeups/machines/ophiuchi/index.md:239` |
| SUID binaries | yes | 6 | `content/writeups/machines/bank/index.md:185`, `content/writeups/machines/forlic/index.md:375`, `content/writeups/machines/jarvis/index.md:411`, `content/writeups/machines/magic/index.md:343`, `content/writeups/machines/mango/index.md:508`, `content/writeups/machines/monitored/index.md:176` |
| GTFOBins | yes | 4 | `content/writeups/machines/armageddon/index.md:253`, `content/writeups/machines/jarvis/index.md:432`, `content/writeups/machines/mango/index.md:536`, `content/writeups/machines/openadmin/index.md:240` |
| PATH hijacking | no | 1 | `content/writeups/machines/magic/index.md:385` |
| Cron jobs | yes | 2 | `content/writeups/machines/friendzone/index.md:274`, `content/writeups/machines/nineveh/index.md:240` |
| pspy | no | 1 | `content/writeups/machines/friendzone/index.md:263` |
| LinPEAS | no | 1 | `content/writeups/machines/delivery/index.md:171` |
| SSH port forwarding | yes | 2 | `content/writeups/machines/openadmin/index.md:156`, `content/writeups/machines/sea/index.md:368` |
| Chisel | yes | 2 | `content/writeups/machines/horizontall/index.md:146`, `content/writeups/machines/magic/index.md:245` |

## Dropped or removed, and why

| Item or hit | Reason |
|---|---|
| Burp Suite | sea:458 is a tools-list mention; no step uses it |
| Docker / LXD group | mango:518 is lxc-user-nic in a SUID listing, not LXD abuse |
| SQL injection: beep:126, nineveh:113 | searchsploit result titles, not exploited |
| SQL injection: mango:71 | the classic SQLi attempt failed; the post uses NoSQL injection (kept separately) |
| LFI: magic:122 | heading says 'LFI-less' |
| LFI: ten:190 | keyword match on a .user.txt path, not LFI |
| LFI: jarvis:229 | CVE-2018-12613 named, but the foothold came through SQLi; not counted |
| SUID: armageddon:303, pit:291 | a fix note and a dead end |
| Cron: pit:306 | a SUID listing of /usr/bin/crontab, not a cron job |
| File upload: friendzone:116, friendzone:395 | a decoy upload site and a tools-list line |
| searchsploit: brainfuck:83, pit:187 | the vulnerability is named but no searchsploit/Exploit-DB step |
| SSH keys: monitored:188 | a symlink to root's id_rsa is a different technique |
| Summary and tools-list lines (all items) | replaced with the line where the command actually runs |
| Metasploit (Bolt, tryhackme/bolt:72) | removed from the site on 2026-12-09 to match the résumé |
