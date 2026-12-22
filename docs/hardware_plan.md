# Module 1: Hardware and Operating System Plan
## Our Lab PC

We checked our own laptop using Task Manager and msinfo32.

| Part | What we found |
|---|---|
| Laptop | Dell Latitude E7440 |
| Processor | Intel Core i7-4600U, 2.10 GHz, 2 cores |
| RAM | 8 GB DDR3 |
| Storage | 128 GB Samsung SSD (C drive) and 466 GB HGST HDD (D drive) |
| Motherboard | Dell Inc. (BaseBoard Product was blank in msinfo32) |
| Operating System | Windows 10 Pro |

This laptop is old and has only 8 GB RAM, so it becomes slow when many programs are open together. That is why our new workstation plan has 16 GB RAM and a faster NVMe SSD.

## 1. Workstation for Staff and Developers
Budget: PKR 120,000

| Component | Choice | Reason | Price (PKR) |
|---|---|---|---|
| Processor | AMD Ryzen 5 5600 | 6 cores, fast enough for coding, browsers and office work | 32,000 |
| Motherboard | B550 | Supports the processor and allows future RAM and SSD upgrades | 28,000 |
| RAM | 16 GB DDR4 | Enough for VS Code, browser tabs and Packet Tracer together | 12,000 |
| Storage | 512 GB NVMe SSD | Fast start-up and enough space for projects | 11,000 |
| Power Supply | 550W | Stable power with room for a small graphics card later | 9,000 |
| Case | Mid-tower case | Good air flow and easy to clean and upgrade | 8,000 |
| Keyboard and Mouse | Wired set | Reliable and cheap to replace | 5,000 |
| *Total* |  |  | *105,000* |

Total is PKR 105,000, which is under the PKR 120,000 budget. The remaining amount can be used for a monitor or kept for repairs.

## 2. Server for TechNova
Budget: PKR 300,000

| Component | Choice | Reason | Price (PKR) |
|---|---|---|---|
| Processor | AMD Ryzen 7 5700X | 8 cores for handling website, files and many users together | 48,000 |
| Motherboard | B550 | Stable board with enough storage ports | 30,000 |
| RAM | 32 GB DDR4 | Needed because the server runs services all day | 24,000 |
| Storage | 2 x 1 TB SSD in RAID 1 | Same data on both drives, so work is safe if one drive fails | 36,000 |
| Power Supply | 650W Gold | Better quality because the server stays on for long hours | 16,000 |
| Case | Server tower case | Space for extra drives and better cooling | 12,000 |
| UPS | 1200VA UPS | Protects the server from sudden light failure | 35,000 |
| *Total* |  |  | *201,000* |

Total is PKR 201,000, which is under the PKR 300,000 budget. The remaining amount can be used for backup drives and future upgrades.

## 3. Operating System Choice

For developers we will use Windows 11 with WSL Ubuntu inside it. Developers need Windows for tools like Packet Tracer and Office, and Ubuntu for Linux commands and server work, so both in one laptop saves time. One disadvantage is that WSL uses extra RAM and storage, so the laptop can become slow if many programs are open together.

