# Module 2 - Network Subnetting
## Kinza

Network: 192.168.20.0/24

### 1. Staff - 50 hosts
Network: 192.168.20.0
Mask: 255.255.255.192 (/26)
First Host: 192.168.20.1
Last Host: 192.168.20.62
Broadcast: 192.168.20.63
Gateway: 192.168.20.1
Reason: 50 hosts ka liye /26 liya,is mein 62 hosts ki jagah hoti ha

### 2. Developers - 25 hosts
Network: 192.168.20.64
Mask: 255.255.255.224 (/27)
First Host: 192.168.20.65
Last Host: 192.168.20.94
Broadcast: 192.168.20.95
Gateway: 192.168.20.65
Reason: 25 hosts ke liye /27 liya, is mein 30 hosts ki jagah hoti hai.

### 3. Guests - 10 hosts
Network: 192.168.20.96
Mask: 255.255.255.240 (/28)
First Host: 192.168.20.97
Last Host: 192.168.20.110
Broadcast: 192.168.20.111
Gateway: 192.168.20.97
Reason: 10 hosts ke liye /28 liya, is mein 14 hosts ki jagah hoti hai.
