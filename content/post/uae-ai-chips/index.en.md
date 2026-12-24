+++
title = "A GPU’s Bizarre Adventure in the Middle East"
slug = "the-other-399"
date = 2026-12-10T20:00:00+08:00
draft = false
atlas = false
image = "respawn-2499.png"
description = "There are over 20 million AI accelerators in circulation worldwide. That’s one for every 400 people on the planet. The only question is… how do we get one into the hands of the other 399?"
+++

I owe this whole rabbit hole to the great Vyacheslav Bulannikov.

On the evening of **October 21**, I was happily tearing around in my **premium OF-40** in *War Thunder*. A score event was winding down, which meant it was time for the inevitable **invasion of the one-vehicle lineups**. Two weeks of grinding had earned everyone an AMV, and now they were everywhere.

Without the Bakhcha-U module, its 100 mm gun takes forever to reload. But between the punch of its missiles and its mobility, the thing can usually take at least one of you down with it. When the AMVs were on the other team, a missile would come flying out of nowhere. When they were on mine, the drivers would die once and leave. I was losing my mind.

![War Thunder 9.3 BR UAE AMV (2K23 Turret Module) Stat Card](images/warthunder_amv_2k23_uae.jpg "One spawn’s all you need, Sensei AMV.")

After getting tilted straight back to the hangar, I pulled up the AMV’s stat card. A Finnish 8×8 chassis with a BMP-3 turret stuck on top. I figured BVVD had run out of ideas and cobbled together some event filler. But hang on. Where had the Finns got hold of a 2K23 turret?

Turns out the Emiratis put the thing together themselves. For every AMV built, a BMP-3 loses its head. *When the buying stops, the beheading can too.*

Now I wanted to know where the Emiratis had got all those BMP-3s in the first place, and how they’d bought them without getting hit with Western sanctions. So I started digging through the UAE’s arms deals and U.S. export control records.

That detour turned up far more than I bargained for.

I came across a final rule issued by the U.S. Commerce Department’s **Bureau of Industry and Security (BIS)**, effective **July 10, 2026**. In one go, Washington had taken the United Arab Emirates out of **Country Groups D:3 and D:4**, both subject to strict nonproliferation controls, and moved it straight into **Country Group A:5**, a club for close strategic partners. For a sense of the company it had been keeping, other countries in Group D include China, Russia, North Korea, Iran, Belarus, and Syria.

That made me sit up. What had Abu Dhabi done to get something approaching ally status under some of America’s most sensitive export controls? And how had it managed to skip so many grades at once? Was the threat from Iran really enough to bring the two countries that much closer?

I kept reading. In **Supplement No. 8 to Part 740**, two entities in the UAE had been given access to certain advanced computing items without an individual export license.

Oh. Now I got it.

*P.S. I meant to write this in late October. Then I procrastinated until mid-November, when everything blew up for Jensen Huang. Then the Megaspeed story broke, Jensen pulled off a comeback… Anyway, it’s December now. The dust has settled (has it?), so it’s probably time to wrap up this little open-source intelligence (OSINT) project of mine.*

## I. Life, uh… Finds a Way

First, the part everyone already knows.

Over the past two years, Washington has kept tightening the restrictions on high-end AI chips going to China. Nvidia’s H100s, H200s and now Blackwell GPUs have become some of the hottest items on the global black market. Leave a big enough gap in demand and prices between two markets and the market will grow its own network of capillaries.

Until recently, the thickest capillary ran through Southeast Asia—especially Singapore and Malaysia.

It’s been two years since investigators quietly started looking into Singapore’s **Megaspeed International**. A filing by federal prosecutors in the Southern District of New York describes the alleged sleight of hand. Shell companies nested inside other shell companies, false end-user declarations, even dummy servers swapped in for the real ones. Prosecutors say billions of dollars’ worth of restricted Nvidia servers made their way to China.

The wider investigation even landed former Supermicro executives in the dock. At congressional hearings, lawmakers tore into Commerce officials and tech executives. You’d think they wanted a GPS tracker on every GPU. Under mounting pressure, Singapore’s police started showing up at companies’ doors in 2025, and the authorities tightened controls on local distribution.

**Water doesn’t just disappear. Plug the gap in the east and it’ll flow west until it finds low ground. Compute isn’t alive, but it, uh… finds a way.**

![Official NVIDIA GB200 NVL72 Liquid-Cooled Rack](images/nvidia_gb200_nvl72_official.jpg "Nvidia’s flagship liquid-cooled GB200 NVL72 rack. One rack packs 72 GPUs and draws 120–140 kW for the IT equipment alone. That’s hard currency in the compute market. Photo by Nvidia.")

Just as all hell was breaking loose in Southeast Asia, I started picking up some very odd signals from the Middle East.

## II. Once Upon a Time in the Middle East

The first clue was tucked away in a particularly mysterious place. The legal disclaimer at the bottom of a website.

Around the 2024 U.S. presidential election, the Trump family threw its weight behind a decentralized finance project called **World Liberty Financial (WLFI)** to raise some cash. The lawyers had built quite a firewall around it. The site went to great lengths to explain that neither Donald Trump nor his family, nor any officer, director or employee of the Trump Organization or `DT Marks LLC`, served as a director, officer or employee of `WLF Holdco LLC` or `World Liberty Financial LLC`.

(You have to hand it to the man. Subtlety has never been his thing. Even the slowest of us can work out who “DT” is. Who else could it be? David Tao? David Tennant?)

The thing about lawyers is that they can spend pages telling you who isn’t responsible for what. **But when it comes to who owns what and who gets paid, they have every reason to get the numbers right. If anyone goes to court over the money, that’s the part everyone will be reading.**

So I scrolled all the way down and read the fine print.

![World Liberty Financial Official Website Legal Disclaimer Screenshot](images/wlfi_disclaimer_original.jpg "The disclosure at the foot of World Liberty Financial’s website. The same text that distances Trump and his family from management roles lists DT Marks DEFI LLC’s roughly 38% stake in the parent company, 22.5 billion WLFI tokens and 75% share of net token sales. It also discloses DT Marks SC LLC’s indirect claim on roughly 38% of the income from USD1 reserves.")

There it was in black and white. Or, in Trump’s preferred color scheme, gold on black.

* **`DT Marks DEFI LLC`**, an entity affiliated with Trump and some of his family members, owns **roughly 38% of the parent company, `WLF Holdco LLC`**, and holds **22.5 billion `$WLFI` tokens**. Under a service agreement it receives **75% of `$WLFI` token sale proceeds** after agreed reserves and operating expenses.
* Just below that, another affiliated entity, **`DT Marks SC LLC`**, has an indirect claim on about **38%** of the interest earned on reserves backing the project’s **USD1** stablecoin.
* Earlier versions of the disclosure also named a Puerto Rican shell company, `AMG`, and **`WC Digital Fi LLC`** in connection with another 7.5 billion tokens and 25% of net protocol revenue. The latter is linked to **Steve Witkoff**, Trump’s special envoy to the Middle East, and his family.

I kept coming back to those two words in the latest disclosure. **“Approximately 38%.”**

The Trumps had roughly **38%** of the parent company. The Witkoffs and the early team had a smaller slice. **If even Trump only had 38%, who owned the other half of the company? Who was the biggest whale in the room?**

Which brings us to an old friend, **Justin Sun**, known to his fans in Chinese crypto circles as *Justin the Harvester*.

Remember, the point was to raise money. Before the election, precious little had come in. To hear the pollsters tell it, Kamala Harris was going to walk it. Who saw all seven swing states going red?

Once the result was in, Sun made quite an entrance. Through his offshore entities **Blue Anthem Limited** and **Black Anthem Limited**, he spent about **$45 million** on billions of tokens and picked up an advisory role. By May 2025 he was on the main stage at TOKEN2049 in Dubai, laughing it up with Eric Trump and Zach Witkoff.

![Justin Sun, Zach Witkoff, and Eric Trump on Stage at TOKEN2049 Dubai, May 2025](images/token2049_justin_sun_eric_trump_witkoff_stage.jpg "TOKEN2049 in Dubai, May 1, 2025. From left, Justin Sun, WLFI’s Zach Witkoff (son of Middle East envoy Steve Witkoff, keeping it very much in the family) and Eric Trump. Four months later, a frozen wallet would put an end to the smiles. Photo by AFP.")

But there was a much bigger deal back in **January 2025**, just days before Trump’s inauguration. According to *The Wall Street Journal* and *ProPublica*, an Abu Dhabi-backed investment vehicle called **Aryam Investment 1** signed a deal to buy **49% of WLFI** for **$500 million**. Of the first $250 million installment, about **$187 million** went directly to Trump family-controlled entities, including `DT Marks DEFI LLC`.

Behind Aryam was **Sheikh Tahnoon bin Zayed Al Nahyan**, the UAE’s national security adviser and deputy ruler of Abu Dhabi. He also heads **G42**, the country’s flagship AI company.

Eight months after the Emirati investor quietly bought nearly half the company, the honeymoon was over. On **September 4, 2025**, just as `$WLFI` began trading, blockchain watchers spotted a wallet linked to Sun sending about 50 million tokens, then worth around $9 million, to HTX. WLFI promptly used the blacklist in its smart contract to freeze roughly **2.9 billion tokens** in Sun’s wallet.

Sun was, to put it mildly, absolutely livid. In 2026 he sued WLFI in the U.S. District Court for the Northern District of California, alleging that the project had buried a blacklist backdoor in its smart contract. And that lawsuit helped bring the big investor into the open.

WLFI’s first disclosure of its corporate citizenship in June 2026 listed only Florida. The judge wasn’t having it and ordered the company to trace the ownership of the LLCs all the way through.

On **August 26, 2026**, WLFI filed an amended disclosure. **The Emirati ownership was now on the public record in a U.S. federal court.** Then came a wonderfully absurd twist. The plaintiffs on Sun’s side were foreign entities, and the newly disclosed Emirati owners on the other side were foreign too. That sank the case’s basis for federal diversity jurisdiction. Sun had to start over in California state court.

You could read the whole thing as crypto gossip. What interested me was that a procedural filing in a federal lawsuit had put the financial ties between Abu Dhabi’s ruling circle and the people shaping Middle East policy in Trump’s White House on the record.

## III. Solo Leveling, UAE Edition

If this were just rich people moving money around, it would make for good dinner conversation. What caught my eye was the document BIS published in the *Federal Register* amending the Export Administration Regulations (EAR).

On **July 10, 2026**, the BIS final rule took effect (`91 FR 43034`). The UAE had skipped several grades at once, and **only the UAE** got the promotion. Neither Saudi Arabia nor Qatar made the cut. Washington took the UAE off **Country Groups D:3 and D:4**, which cover chemical and biological weapons proliferation and missile proliferation respectively, and put it straight into **Country Group A:5**.

Alongside the U.S.–UAE AI cooperation framework launched in May 2025, the new provisions in `Supplement No. 8 to Part 740` of the EAR gave the Emirati government and certain approved entities, including Sheikh Tahnoon’s **G42**, a fast track to advanced computing chips. At the top end of the bilateral framework, the UAE could import **up to 500,000 of Nvidia’s most advanced AI chips a year**.

Congress hit the roof. Commerce can change country groups without a congressional vote, but this time the rule went through without a public comment period. In practice, Congress had been left on the sidelines. Lawmakers led by the House Oversight Committee kept coming back to two questions. Did that $500 million investment in WLFI have anything to do with the easing of export controls? And with G42’s long history of ties to China’s tech sector still fresh in everyone’s mind, **where would the chips actually end up?**

![Sheikh Tahnoon bin Zayed Al Nahyan and President Donald Trump in the Oval Office, March 2025](images/tahnoon_trump_oval_office_2025.jpg "The Oval Office, March 2025. On the left is Sheikh Tahnoon, the UAE’s national security adviser, deputy ruler of Abu Dhabi and head of G42.")

## IV. The Power Bill Doesn’t Lie

By now I had a pretty good idea of what I was looking at. Time to check the numbers. **First things first. Was G42 actually building data centers?**

I went through Abu Dhabi’s construction updates and industry disclosures. **Yes, the data centers exist outside PowerPoint.**

Abu Dhabi’s master plan calls for a **5 GW** UAE–U.S. AI Campus. At the heart of the first phase is **Stargate UAE**, a **1 GW** project being built by G42’s **Khazna Data Centers**, with OpenAI, Oracle, Nvidia, Cisco and SoftBank on board. In **early December**, Khazna announced that the structural, mechanical and electrical work on the first two buildings was complete. Commissioning had begun on the power, high-density liquid cooling and backup systems.

Of course, the Gulf does love a megaproject. God knows how much of the campus will ever get built. How’s MBS getting on with **The Line** next door, by the way?

![Stargate UAE Data Center Under Construction in the Abu Dhabi Desert](images/g42_stargate_uae_official.jpg "Stargate UAE under construction in the Abu Dhabi desert. Construction is very real, but the first two buildings that entered commissioning in early December have a combined capacity of just 200 MW. Photo from G42 via PR Newswire.")

Seems reasonable, right? You build a couple of data centers, you buy some GPUs to put in them.

**Then you put the size of the buildings, the number of chips and the UAE’s entire power supply on the same spreadsheet.**

You can make a balance sheet look prettier with a little statistical magic. A well-written press release can sell you a castle in the sky. **Try that with math and physics.** You can’t bring a rack of high-end GPUs home and plug it into a power strip. You need two things in industrial quantities. **Reliable power. And cooling.**

Here’s what I found in the UAE’s public energy figures for 2025 and 2026.

* **Generating capacity.** The UAE has about **48.3–50 GW** installed nationwide. Natural gas accounts for roughly 74%. The Barakah nuclear plant contributes about **5.56 GW** and solar another **6.45 GW**.
* **Electricity consumption.** The country used **174.5 TWh** in 2025. Heavy industry, broadly defined to include aluminum smelting, oil and gas extraction and petrochemicals, took about **40% (69.8 TWh)**. **Every data center in the UAE put together used just 3 TWh that year, less than 2% of the national total.**
* **Cooling.** Summer temperatures in the Persian Gulf routinely hit 40–50°C. In August 2026 the UAE’s grid hit a record peak load of **33.7 GW**. **Air conditioning and cooling account for about 40% of electricity use over the year. At the summer peak, that share jumps to 60–70%**, and in some office buildings and villas it reaches 80%.

In other words, once summer hits and everyone cranks up the AC, desalination and heavy industry take much of what’s left. I don’t see several spare gigawatts of round-the-clock power just sitting there waiting for someone to plug in a few GPUs.

Then there’s what happened on **March 28, 2026**. It gave us a pretty good look at just how vulnerable the UAE’s industrial power supply can be.

That day, Iranian missiles and drones struck **Emirates Global Aluminium’s (EGA) Al Taweelah complex** in Abu Dhabi’s Khalifa Economic Zone, the UAE’s largest aluminum smelting complex. The smelter, alumina refinery and power plant were evacuated and shut down. EGA estimated that restoring primary aluminum production to full capacity could take **up to 12 months**, with full output expected in the first quarter of 2027. Even if the machinery takes little direct damage, suddenly cutting the power can wreck equipment that’s running at the time.

Why spend so much time on an aluminum smelter? Take a look at its electricity bill.

Aluminum smelting is one of the great power hogs of industrial history. There’s a reason people in the business call aluminum ingots “solid electricity.” **The combined-cycle gas plant serving Al Taweelah alone has about 3.1 GW (3,100 MW) of installed capacity.** It’s connected to Abu Dhabi’s main grid and also supports large-scale seawater desalination.

![Aerial View of Emirates Global Aluminium (EGA) Al Taweelah Complex](images/ega_al_taweelah_smelter_aerial.jpg "EGA’s aerial view of Al Taweelah. Its 3.1 GW power plant accounts for over 6% of the UAE’s installed generating capacity. After the March 2026 strike, EGA estimated that full recovery could take close to a year.")

One factory’s power plant. **More than 6% of the country’s total generating capacity.**

The strike was a double blow. It showed how a hit on a single site could disrupt gigawatt-scale industry for months. And as EGA brings production back in stages, that power hog will be back in line for gigawatts of steady electricity and its share of the industrial gas supply. That leaves the grid with even less room to maneuver.

Now let’s put those numbers next to the Nvidia chips the UAE wants to buy.

I’ll set aside the absurdity of putting hundreds of thousands of GPUs in a data center within range of Iranian missiles. Take a flagship Nvidia rack such as the **GB200 or GB300 NVL72**. It packs 72 GPUs. The IT equipment alone draws **120–140 kW**. Include the CPUs, switches and high-speed interconnects, and that works out to about **1.7–2.0 kW per GPU**.

Now move that rack into the desert at 50°C. Even with state-of-the-art liquid cooling, I’m being fairly optimistic in assuming a **power usage effectiveness (PUE) of 1.3–1.4**. For every kilowatt-hour the IT gear uses, the facility needs another 0.3–0.4 kWh for pumps, chillers and other overhead. That puts the all-in draw at **roughly 2.3–2.7 kW per GPU**. Let’s split the difference and use **2.5 kW**.

You don’t exactly need eagle eyes to spot the gap.

| What we’re comparing | Reported scale | What that means in power or GPUs |
| :--- | :--- | :--- |
| **One year at the import ceiling** | Up to **500,000** high-end chips a year | **≈1.25 GW** of continuous power at full load, or **≈10.95 TWh** a year. That’s **3.6 times** the `3 TWh` all UAE data centers used in 2025. |
| **Two to three years at that rate** | **1–1.5 million** chips | **2.5–3.75 GW** around the clock (**22–33 TWh** a year). Think of building another **Al Taweelah power plant (3.1 GW)** from scratch. |
| **Buildings completed by early December** | The first two Khazna buildings at Stargate UAE, still being commissioned | **200 MW (0.2 GW)**, enough for **80,000–100,000** top-end GPUs at a stretch. |
| **Grid constraints** | **33.7 GW** summer peak, with 60–70% going to cooling, plus the ongoing recovery at EGA’s 3.1 GW complex | Little room for gigawatts of extra load in the near term. New power plants and extra-high-voltage substations take years to build. |

You can leave the conspiracy theories out of this part.

**Just one year’s worth of chips at the 500,000 ceiling would be at least five times what the two newly completed buildings could accommodate.**

That leaves a gap of **roughly 400,000 GPUs** in a single year. Until the grid expands, new generators come online and more buildings go up, where are you going to find enough sockets and chillers for the rest?

## V. How Do We Get GPUs to the Other 399?

Lay all the cards back on the table and a pattern starts to emerge.

On one side you’ve got the exposure of Southeast Asian smuggling networks, with Singapore’s **Megaspeed** front and center. Between U.S. prosecutions, Singapore’s crackdown and Nvidia taking another look at its distributors, the old route keeps getting more expensive and riskier.

On the other, in much the same window, the UAE has jumped straight from **Group D** to **Group A:5**. There are deep financial and political ties in the background, a bilateral deal on the table and access to huge numbers of high-end chips. Yet **the import ceiling dwarfs what the local grid and the newly built data centers can handle today**.

**My hunch? With Southeast Asia’s smuggling speedboats running aground after Megaspeed, it could be the sheikhs’ turn to supply China’s gray market for compute. And hey, it’s hot out there in the desert. A little accelerated depreciation on all that “digital transformation” hardware sounds perfectly reasonable, right?**

**There’s another possibility that’s even harder to police. Call it “compute smuggling.”** The GPUs never have to get on a plane. They can stay plugged in at a data center in the Middle East while customers rent bare-metal servers or cloud computing time through layers of offshore companies to train their models remotely. There’s no bill of lading for customs to find. A rather slicker trick than swapping in dummy servers back in Singapore.

In business and geopolitics, you can shout slogans until you’re blue in the face. In the end, two things call the shots. **The laws of physics and the urge to turn a profit.**

As for whether the UAE really does take over from Singapore, we won’t have to guess for long. Over the next six to twelve months, I’ll be watching a few public records.

If Singapore’s server imports fall, do UAE exports to Hong Kong and mainland China under the same commodity codes suddenly rise in UN Comtrade? Do familiar faces from Southeast Asia turn up behind new AI trading companies in Dubai’s free zones? Do those planned cooling towers and substations actually appear in satellite images of Abu Dhabi? And do Emirati names start cropping up more often in the Commerce Department’s next few updates to the Entity List?

Give it a little time. The numbers will speak for themselves.
