# Module 6 - Secure the Office - Evidence

## 1. User Created
- Command: net user opsuser * /add
- Result: opsuser created successfully. Checked with net localgroup Administrators - opsuser NOT in Administrators group. Local Group Memberships: *Users only.
- Screenshot: ../screenshots/module 6-opsuser.png

## 2. Password Policy
- Before: net accounts showed default policy.
- After Command: net accounts /minpwlen:8 /maxpwage:90
- After Result: Minimum password length: 8, Maximum password age: 90 days
- Screenshot: ../screenshots/module 6-password-policy.png

## 3. Firewall Rules
- Most Suspicious IP from Module 5: 203.0.113.45
- Other Suspicious IPs: 198.51.100.23, 192.0.2.77
- Command from block_ips.bat: netsh advfirewall firewall add rule name="Block 203.0.113.45" dir=in action=block remoteip=203.0.113.45
- Port 23 Command: netsh advfirewall firewall add rule name="Block Telnet Port 23" dir=in action=block protocol=TCP localport=23
- Verification: Both rules show Enabled: Yes, Action: Block
- Screenshot: ../screenshots/module 6-firewall.png

## 4. Shared Folder
- Folder: TechNova_Share
- Permissions: BUILTIN\Administrators = FULL, CYBERNEX\opsuser = READ
- Verification: net share TechNova_Share
- Screenshot: ../screenshots/module 6-sharing.png

## 5. Quick Scan
- Command: Start-MpScan -ScanType QuickScan
- Result: Quick Scan completed successfully. QuickScanStartTime: 12/22/2026 4:42:25 AM, QuickScanEndTime: 12/22/2026 4:43:09 AM. AntivirusEnabled: True, RealTimeProtectionEnabled: True. No threats found.
- Verification: Get-MpComputerStatus
- Screenshot: ../screenshots/module 6-scan.png

## Decision / Justification
203.0.113.45 had the highest failed login attempts in Module 5, so it was blocked first. Port 23 (Telnet) is blocked because it sends data without encryption.
