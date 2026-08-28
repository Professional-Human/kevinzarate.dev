---
title: "My Server Killed Itself"
date: 2026-04-27
description: "Fuck... Right after the email project too..."
thumbnail: "/img/2026-04-27/2026-04-16_03-11_cropped.png"
tags: ["General Updates"]
draft: yes
---
![kevinzarate.dev is down](/img/2026-04-27/2026-04-16_03-11.png)
##### God hates me
On the morning of April 12th, 2025, the power flicked for like half a second or something. Not enough to reset the time on the kitchen oven or microwave, but enough for my homelab to reboot. Curiously it never actually came back online. I got a weird ass error to look at though
![UEFI0078: One or more machine check errors occurred in the previous boot. Check the system event log (sel) to identify the source of the machine check error and resolve the issues. ](/img/2026-04-27/Snapchat-1388366278.jpg)
##### Fuck, I don't know what this means
![Diagnostics result](/img/2026-04-27/SGCAM_20260412_141221516.MP.jpg)
##### what
I had to ask ChatGPT and Google Gemini for advice. Now, unless God actually has a personal vendetta against my specific Xeon processors, the odds of two independent CPUs dying at the exact same millisecond are basically zero. I'm going to trust the AI's claim that the real culprit is the motherboard's power delivery. It seems to match my symptoms.
![Diagnostics result](/img/2026-04-27/lifecycle_logs.png)
##### Yeah, I'm gambling that the motherboard is dead.
So Uhhh, yeah that's why the website was offline for two weeks. I'm currently writing the markdown file on my laptop. Once the server powers on I'll have to reinstall Proxmox and set up my debian. I'm not looking forward to any of this, also I bought a UPS off Ebay. Owning one could've prevented this.

What really sucks was this happened 1 day after I set up my email. I orginally tried the mailcow-dockerized container and after fiddling for about an hour making the DNS records and making the webui go through my Traefik container and not the nginx one it came with, I was about to send an email from test@kevinzarate.dev to apple@kevinzarate.dev. Unfortunately my internet service provider blocks ports 25, 143, 465, meaning that I can't actually send emails to addresses on the internet. While googling for cheap hosters with the ports I need I stumbled onto a service called PurelyMail.com. Purelymail is a low-cost hosting service designed for users who own their own domains. It took like 10 minutes to create a trial account, add my domain, and make the nessesary MX, CNAME, and TXT records to point mail to their servers. They have their own webui to send and receive mail, but I downloaded thunderbird, made an app password to bypass 2fa for this, and connected IMAP and SMTP in Thunderbird's settings. It's hella nice, but it's sadly not in my living room. (I hate Comcast). [They are rather privacy focused](https://purelymail.com/privacy) and [their security](https://purelymail.com/docs/security) seems fine. I'd trust them, it's only ten bucks a year unless you're a leech on their resources, but they give a niche service and I love them for it. I would recommended them, and if privacy is a concern, there's always my PGP key anyone can use to encrypt messages. I now got me@kevinzarate.dev and system@kevinzarate.dev for automated stuff.
![Successful Email](/img/2026-04-27/image.png)
##### HELL YEAH, I HAVE EMAIL NOW

## Motherboard Replacement

So as of writng this I have a motherboard replacement coming in on the 22nd. On my laptop typing this fuck ass blog so syncthing has something to copy onto the server whenever it successfully boots. I also discovered the Raid PERC battery was bulging. At this point with so many changes I'll probably rebuild my entire server rack from ground zero again. I do not look forward to this 😭.

 [This guide](https://www.youtube.com/watch?v=A7wDSMiJ06s) on YouTube carried me so hard.
