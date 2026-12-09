# Linux evidence list (for review, not live)

Source: your Write-Ups clone. A write-up counts as Linux only where its own text says so: the header OS line, or for 4 boxes the nmap `Service Info: OS: Linux` line. Each cell gives the first line where the tool or technique appears in that write-up. **A match is a keyword hit, not proof that you used it**, so check each line before approving.

## Linux write-ups used

| Write-up | OS source |
|---|---|
| Write-Ups/bank.md | stated |
| Write-Ups/blocky.md | stated |
| Write-Ups/beep.md | stated |
| Write-Ups/orion.md | stated |
| Write-Ups/armageddon.md | stated (CentOS) |
| Write-Ups/horizontall.md | stated |
| Write-Ups/forlic.md | stated |
| Write-Ups/friendzone.md | stated |
| Write-Ups/doctor.md | stated |
| Write-Ups/ophiuchi.md | stated |
| Write-Ups/abducted.md | stated |
| Write-Ups/mango.md | stated |
| Write-Ups/delivery.md | stated |
| Write-Ups/ten.md | stated |
| Write-Ups/openadmin.md | stated |
| Write-Ups/jarvis.md | nmap Service Info |
| Write-Ups/pit.md | nmap Service Info |
| Write-Ups/magic.md | nmap Service Info |
| Write-Ups/sea.md | nmap Service Info |
| Write-Ups/Bolt/README.md | stated |
| Write-Ups/CyberHeroes/README.md | stated |

## Tools and techniques

| Group | Tool / technique | Write-ups (file:line) | Count |
|---|---|---|---|
| Enumeration | nmap | Write-Ups/bank.md:13, Write-Ups/blocky.md:13, Write-Ups/beep.md:13, Write-Ups/orion.md:14, Write-Ups/armageddon.md:13, Write-Ups/horizontall.md:12, Write-Ups/forlic.md:28, Write-Ups/friendzone.md:29, Write-Ups/doctor.md:27, Write-Ups/ophiuchi.md:14, Write-Ups/abducted.md:27, Write-Ups/mango.md:27, Write-Ups/delivery.md:27, Write-Ups/ten.md:12, Write-Ups/openadmin.md:12, Write-Ups/jarvis.md:10, Write-Ups/pit.md:14, Write-Ups/magic.md:24, Write-Ups/sea.md:22, Write-Ups/Bolt/README.md:17, Write-Ups/CyberHeroes/README.md:12 | 21 |
| Enumeration | RustScan | Write-Ups/bank.md:13, Write-Ups/blocky.md:13, Write-Ups/beep.md:13, Write-Ups/forlic.md:17, Write-Ups/friendzone.md:15, Write-Ups/doctor.md:17, Write-Ups/abducted.md:17, Write-Ups/mango.md:17, Write-Ups/delivery.md:17, Write-Ups/jarvis.md:10, Write-Ups/magic.md:10 | 11 |
| Enumeration | Gobuster | Write-Ups/friendzone.md:180, Write-Ups/ten.md:28 | 2 |
| Enumeration | feroxbuster | Write-Ups/forlic.md:123, Write-Ups/pit.md:65, Write-Ups/magic.md:135 | 3 |
| Enumeration | ffuf | Write-Ups/bank.md:84, Write-Ups/blocky.md:91, Write-Ups/orion.md:44, Write-Ups/forlic.md:85, Write-Ups/doctor.md:51, Write-Ups/ophiuchi.md:35, Write-Ups/delivery.md:50, Write-Ups/ten.md:96, Write-Ups/jarvis.md:57, Write-Ups/magic.md:71, Write-Ups/sea.md:68 | 11 |
| Enumeration | smbclient / smbmap | Write-Ups/forlic.md:70, Write-Ups/friendzone.md:119, Write-Ups/abducted.md:48 | 3 |
| Enumeration | SNMP (snmpwalk) | Write-Ups/pit.md:50 | 1 |
| Enumeration | DNS zone transfer (dig axfr) | Write-Ups/bank.md:62, Write-Ups/friendzone.md:58 | 2 |
| Web | SQL injection | Write-Ups/beep.md:117, Write-Ups/mango.md:62, Write-Ups/jarvis.md:88, Write-Ups/magic.md:113 | 4 |
| Web | LFI / path traversal | Write-Ups/beep.md:116, Write-Ups/friendzone.md:175, Write-Ups/ten.md:181, Write-Ups/jarvis.md:220, Write-Ups/magic.md:113 | 5 |
| Web | SSTI | Write-Ups/doctor.md:87 | 1 |
| Web | Command injection | Write-Ups/abducted.md:73, Write-Ups/openadmin.md:40, Write-Ups/jarvis.md:255, Write-Ups/sea.md:16 | 4 |
| Web | File upload bypass | Write-Ups/bank.md:128, Write-Ups/friendzone.md:107, Write-Ups/pit.md:178, Write-Ups/magic.md:125 | 4 |
| Web | Deserialization | Write-Ups/horizontall.md:165, Write-Ups/ophiuchi.md:47 | 2 |
| Web | NoSQL injection | Write-Ups/mango.md:62 | 1 |
| Web | Burp Suite | Write-Ups/sea.md:449 | 1 |
| Web | searchsploit / public exploit | Write-Ups/beep.md:106, Write-Ups/armageddon.md:41, Write-Ups/openadmin.md:37, Write-Ups/jarvis.md:228, Write-Ups/pit.md:178 | 5 |
| Web | Metasploit | Write-Ups/armageddon.md:48, Write-Ups/Bolt/README.md:54 | 2 |
| Credentials | John the Ripper | Write-Ups/orion.md:318, Write-Ups/armageddon.md:186, Write-Ups/forlic.md:352, Write-Ups/openadmin.md:186 | 4 |
| Credentials | Hashcat | Write-Ups/delivery.md:226, Write-Ups/jarvis.md:176, Write-Ups/sea.md:281 | 3 |
| Credentials | SSH key reuse / id_rsa | Write-Ups/openadmin.md:186 | 1 |
| Privilege escalation | sudo -l | Write-Ups/blocky.md:171, Write-Ups/armageddon.md:227, Write-Ups/ophiuchi.md:230, Write-Ups/openadmin.md:223, Write-Ups/jarvis.md:260 | 5 |
| Privilege escalation | SUID binaries | Write-Ups/bank.md:176, Write-Ups/armageddon.md:294, Write-Ups/forlic.md:366, Write-Ups/mango.md:499, Write-Ups/jarvis.md:400, Write-Ups/pit.md:282, Write-Ups/magic.md:332 | 7 |
| Privilege escalation | Cron jobs | Write-Ups/armageddon.md:27, Write-Ups/friendzone.md:257, Write-Ups/pit.md:297 | 3 |
| Privilege escalation | pspy | Write-Ups/friendzone.md:251 | 1 |
| Privilege escalation | LinPEAS | Write-Ups/delivery.md:162 | 1 |
| Privilege escalation | PATH hijacking | Write-Ups/magic.md:332 | 1 |
| Privilege escalation | GTFOBins | Write-Ups/armageddon.md:244, Write-Ups/mango.md:527, Write-Ups/openadmin.md:231, Write-Ups/jarvis.md:423 | 4 |
| Privilege escalation | Docker / LXD group | Write-Ups/mango.md:509 | 1 |
| Pivoting | SSH port forwarding | Write-Ups/openadmin.md:147, Write-Ups/sea.md:354 | 2 |
| Pivoting | Chisel | Write-Ups/horizontall.md:132, Write-Ups/magic.md:204 | 2 |

Searched for but not found: dirsearch, wfuzz, Nikto, enum4linux, sqlmap, XXE, Hydra, Linux capabilities (getcap), Kernel exploit, Writable /etc/passwd.
