const days = [
  {
    number: "Departure",
    date: "Thu · 26 Nov",
    title: "The journey begins",
    category: "transit",
    lede: "Keep tonight simple: a calm airport arrival, an easy check-in and as much rest as possible before boarding.",
    events: [
      ["7:30 PM", "Leave for KLIA", "Allow extra time for the baby, luggage and a feeding stop. Check your airline's check-in cutoff and do not cut it fine.", "Travel"],
      ["9:00 PM", "Arrive at KLIA & check in", "For an overnight flight, check in early, clear security, refill water and change the baby before heading to the gate.", "Baby reset"]
    ],
    tip: "Pack one complete baby change, milk/feed supplies and adult essentials in a small pouch that stays under the seat."
  },
  {
    number: "Day 01",
    date: "Fri · 27 Nov",
    title: "Touchdown, Tokyo",
    category: "transit",
    lede: "Arrival day has only one goal: reach your stay comfortably. Dinner stays flexible depending on everyone’s energy.",
    events: [
      ["12:15–5:40 AM", "Flight Kuala Lumpur → Shanghai", "Example overnight connection via Shanghai Pudong. Keep a fresh nappy and one feed ready for descent.", "Flight"],
      ["5:40–9:10 AM", "Shanghai transit", "A comfortable connection of about 3 hours, with bags checked through to Narita if your ticket allows. Change, feed and let the baby stretch near the gate.", "Reset"],
      ["9:10 AM–12:50 PM", "Flight Shanghai → Narita", "Lands at Narita around midday. Tokyo is 1 hour ahead of Kuala Lumpur.", "Flight"],
      ["12:50–2:20 PM", "Immigration, luggage & Suica", "Open the Visit Japan Web QR code prepared before departure, then collect bags. Use digital Suica if your phone supports it; otherwise buy a physical IC card. Allow 90 minutes.", "Airport", [{ label: "Prepare arrival QR", url: "https://services.digital.go.jp/en/visit-japan-web/" }]],
      ["2:20–3:30 PM", "Private van to your Tokyo stay", "For a larger group with luggage, a pre-booked private van is the easiest door-to-door option: no trains or walking on arrival. Most operators track your flight and include some free waiting time. Confirm the meeting point and a rear-facing baby seat in writing beforehand.", "Book ahead"],
      ["4:30 PM", "Arrive at your stay", "Follow the host's key or lockbox instructions. Maghrib starts at about 4:30 PM: pray it on arrival, and jamak it with Isyak after 6:00 PM if you prefer.", "Door-to-door"],
      ["5:00–6:30 PM", "Check in, feed & rest", "Unpack only the first-night essentials and let the baby settle.", "Rest"],
      ["6:45–8:00 PM", "Dinner at Halal Karemen King", "Halal wagyu ramen in Kanda/Akihabara. If everyone is tired, switch to a closer halal dinner or delivery.", "Halal"],
      ["8:30 PM", "Convenience-store breakfast", "Pick up water, fruit, yoghurt, bread and easy snacks near your stay.", "Flexible"]
    ],
    tip: "Best arrival choice: private door-to-door transfer for a larger group, but ask in writing whether an age-appropriate baby seat is provided. Otherwise the Skyliner or Narita Express plus a taxi is much cheaper."
  },
  {
    number: "Day 02",
    date: "Sat · 28 Nov",
    title: "A gentle Ginza day",
    category: "tokyo",
    lede: "Ginza works well with a stroller: wide pavements, department-store lifts, nursing rooms and plenty of indoor breaks.",
    events: [
      ["8:30 AM", "Breakfast at your stay", "Eat before leaving and pack one feed plus a full baby change.", "Easy start"],
      ["9:15 AM", "Train to Ginza", "Ginza, Hibiya and Yurakucho stations all work. Use station lifts even if the route is slightly longer.", "Transit"],
      ["10:00 AM–12:30 PM", "Ginza stroll", "Walk Chuo-dori and browse the department stores at your own pace. On weekend afternoons the street may be closed to traffic.", "Stroller-friendly"],
      ["1:00 PM", "Lunch at Tendon Itsuki", "Ginza INZ 1, 2F. It can queue and does not usually take reservations, so one adult can line up while the other settles the baby.", "Halal"],
      ["2:00 PM", "Prayer at Matsuya Ginza", "Rooftop prayer room with wudu facilities. Reconfirm same-day access and department-store hours.", "Prayer"],
      ["2:30–3:00 PM", "Feed & nappy reset", "Use Matsuya or another department store’s family facilities before continuing.", "Baby reset"],
      ["3:00–5:30 PM", "Free time & coffee", "Pick one or two places to browse, then pause at a café. One adult can explore while the other takes a quiet stroller loop.", "Indoor"],
      ["5:30–6:30 PM", "Unscheduled rest window", "Sit, feed or return early. This buffer protects the evening.", "Rest"],
      ["6:30 PM", "Easy dinner & head back", "Gyumon Ginza is nearby for halal wagyu (reserve ahead), or keep it simple and call it a day early if the baby is overstimulated.", "Home"]
    ],
    tip: "Ginza’s pedestrian paradise may operate on weekend afternoons, but crossings can still be crowded. Department stores are your best base for lifts and baby rooms."
  },
  {
    number: "Day 03",
    date: "Sun · 29 Nov",
    title: "Flea market & Asakusa",
    category: "tokyo",
    lede: "An early outdoor flea market at Ohi Racecourse, then old Tokyo in Asakusa: Sensoji, Nakamise-dori and the temple at sunset. Confirm the market is running before you leave, as it can be cancelled in rain.",
    events: [
      ["8:00 AM", "Split up for the morning", "The market is a long trip from most of Tokyo, so it can work well to split up: whoever is keen goes early, and the baby and a carer sleep in and join at lunch. Bring cash and warm layers.", "Early start"],
      ["9:30–11:30 AM", "Ohi Racecourse Flea Market", "One of Tokyo's biggest flea markets, at Oi Keibajo-mae Station (Tokyo Monorail). It is outdoors and cash-heavy. Use the carrier on the crowded rows. Check the organiser's page the night before for the date, hours (about 8:45 AM–2:15 PM) and any rain cancellation.", "Flea market", [{ label: "Ohi flea market info", url: "https://tokyocheapo.com/events/ohi-racecourse-flea-market/" }]],
      ["11:30 AM–12:15 PM", "Everyone heads to Asakusa", "From the market: monorail to Hamamatsucho, walk to Daimon, then the Toei Asakusa Line straight to Asakusa, about 45 minutes. Share live locations and meet at the restaurant.", "Transit"],
      ["12:15–1:30 PM", "Lunch at Shunpudou, then Zohor + Asar (jamak)", "Halal Wagyu Ramen & Beef Cutlet Shunpudou, 2-6-11 Asakusa, near Nakamise-dori. Listed as no pork and no alcohol, with a prayer space (mat and wudu sink): ask staff to show you, and pray Zohor then Asar together (jamak taqdim). Arrive by 12:30 to beat the Sunday queue, and reconfirm hours.", "Halal · Prayer", [{ label: "Shunpudou in Maps", url: "https://www.google.com/maps/search/?api=1&query=Shunpudou+Halal+Wagyu+Ramen+2-6-11+Asakusa+Taito+Tokyo" }]],
      ["1:30–3:00 PM", "Kaminarimon, Nakamise-dori & Sensoji", "Walk under the giant lantern gate, along the snack street to the main hall and pagoda. Free entry; omikuji fortunes are about ¥100. Very crowded on Sundays, so use the carrier. Check snack ingredients for halal.", "Sight"],
      ["3:00–4:15 PM", "Choose one: Sumida River & Skytree view, or Kappabashi", "Walk to the riverside for the Tokyo Skytree view, or about 15 minutes to Kappabashi for kitchenware and plastic food models (many shops close on Sundays). Or simply rest in a café.", "Flexible"],
      ["4:30 PM", "Sensoji at dusk & Maghrib", "The temple is lit up after sunset and quieter. Pray Maghrib on time in a quiet corner, or later with Isyak (jamak).", "Prayer"],
      ["5:00–6:15 PM", "Dinner at Asakusa Sushi Ken", "Halal-certified sushi at 2-11-4 Asakusa, about 1 minute from Asakusa Station Exit A1. Sunday hours vary between listings, so call ahead about a table for a group with a baby. Alcohol is served to other diners. Backup: Naritaya (halal ramen) near Sensoji.", "Halal", [{ label: "Sushi Ken in Maps", url: "https://www.google.com/maps/search/?api=1&query=Asakusa+Sushi+Ken+2-11-4+Asakusa+Taito+Tokyo" }]],
      ["6:30 PM", "Head home", "If the baby is tired, skip dinner and go back earlier.", "Home"]
    ],
    tip: "If the flea market is cancelled, everyone has a slow morning and meets in Asakusa for lunch. Bring cash for the market, and dress warmly as it is outdoors."
  },
  {
    number: "Day 04",
    date: "Mon · 30 Nov",
    title: "Harajuku & Shibuya",
    category: "tokyo",
    lede: "Leave after the morning rush, start at Meiji Jingu, stroll down through Harajuku to Shibuya, then halal lunch, prayer and Shibuya Sky at sunset.",
    events: [
      ["10:30 AM", "Train to Harajuku", "Late start, after the weekday rush. Head for Harajuku (JR) or Meiji-jingumae (Chiyoda and Fukutoshin lines).", "Transit"],
      ["11:00 AM–12:00 PM", "Meiji Jingu", "A calm forest shrine right next to Harajuku Station. The approach is long gravel, so the carrier is smoother than the stroller.", "Sight"],
      ["12:00–1:10 PM", "Omotesando & Cat Street to Shibuya", "Walk down Omotesando and the quieter Cat Street towards Shibuya. Family breaks: Kiddy Land (toys, Sanrio, Ghibli) on Omotesando, the free rooftop terrace at Tokyu Plaza Omotesando, or the rooftop park at Miyashita Park at the Shibuya end.", "Stroll"],
      ["1:20–2:00 PM", "Lunch at Master Chicken", "Halal-certified casual lunch at 33-10 Udagawacho, B1F. Access may be awkward with a stroller.", "Halal"],
      ["2:10–3:00 PM", "Prayer, feed & indoor rest", "Taxi about 10 minutes to Tokyo Camii for Zohor + Asar (jamak), or use a suitable prayer space or family facility nearby. Keep this block protected.", "Reset"],
      ["3:00–3:20 PM", "Shibuya Crossing & Hachiko", "View once from street level; there is no need to repeat the crossing with a stroller.", "Icon"],
      ["3:30–5:00 PM", "Shibuya Sky", "Book a timed entry around sunset. Outdoor areas can close in bad weather; strollers must be stored, so bring the carrier.", "Book ahead", [{ label: "Book official ticket", url: "https://www.shibuya-scramble-square.com/sky/ticket/" }]],
      ["5:00–5:30 PM", "Ginza Line to Ginza (optional)", "Tokyo Metro Ginza Line straight from Shibuya to Ginza, about 16 minutes, no change. Shibuya Parco (Pokémon Center, Nintendo Tokyo) is an indoor alternative if it rains.", "Transit"],
      ["5:30–7:00 PM", "Dinner at Gyumon Ginza", "Halal wagyu yakiniku at 6-12-1 Ginza, B1F. Reserve ahead, and check whether the basement entrance has lift access. Reconfirm hours and payment.", "Halal", [{ label: "Gyumon in Maps", url: "https://www.google.com/maps/search/?api=1&query=Halal+Gyumon+Ginza+6-12-1+Ginza+Chuo+Tokyo" }]],
      ["7:30 PM", "Train home & send the luggage", "After 7:30 the trains are calmer. Tonight, forward the big suitcases to your Kyoto stay with Yamato from a convenience store, keeping overnight bags for Fuji.", "Home"]
    ],
    tip: "Yamato from a 7-Eleven takes cases up to size 160 (length + width + height ≤ 160 cm, ≤ 25 kg), and a night drop-off is usually collected the next day. Ask for delivery on the evening you arrive in Kyoto, and send the tracking number to your host."
  },
  {
    number: "Day 05",
    date: "Tue · 1 Dec",
    title: "Tokyo to Fuji",
    category: "fuji",
    lede: "Take the highway bus from Tokyo Station to Kawaguchiko, collect the car after lunch, then keep the first afternoon light and local.",
    events: [
      ["7:45 AM", "Check out & travel to Tokyo Station", "It is weekday rush hour, so use the lifts and leave plenty of time. Carry only overnight bags, because the big suitcases are forwarded to Kyoto by Yamato.", "Travel"],
      ["9:20–9:50 AM", "Find the highway bus terminal", "The JR Bus Expressway Bus Terminal is on the Yaesu south side. Reviewers say it is hard to find, so arrive 30 minutes early with your ticket on your phone.", "Early arrival"],
      ["9:50–11:50 AM", "Highway bus to Kawaguchiko", "About 2 hours with reserved seats. Bags go in the lower hold. Traffic can add time, so keep the baby feed ready.", "Book ahead"],
      ["11:50 AM–12:30 PM", "Lunch near the station", "The Lawson is right outside Kawaguchiko Station. Eat nearby, and ask your host about early bag drop before check-in.", "Reset"],
      ["12:30–1:15 PM", "Collect rental car", "Toyota Rent a Car Fujikawaguchiko Shop is a 7-minute walk from the station. A one-way rental to Mishima avoids backtracking. Every driver needs their passport, an International Driving Permit and their home licence, and must be registered at the counter before signing. Reserve an infant seat with the car, and consider the extra protection package.", "Child seat required", [{ label: "Reserve Toyota car", url: "https://rent.toyota.co.jp/eng/reservation/index01.aspx" }, { label: "First-time rental guide", url: "https://rent.toyota.co.jp/eng/guide/" }]],
      ["1:30–2:15 PM", "Lawson Kawaguchiko photo stop", "Use the official viewing area and respect barriers. If crowded, skip it—there are better lake views ahead.", "Quick stop"],
      ["2:30–4:00 PM", "Lake Kawaguchi & Oishi Park", "Flat lakeside paths, café, toilets and an easy Fuji view make this ideal for the first afternoon.", "Stroller-friendly"],
      ["4:00–4:45 PM", "The Park Café / warm drink", "Feed the baby and warm up before sunset temperatures drop.", "Warm-up"],
      ["5:00 PM", "Check in & quiet evening", "Dinner near the accommodation, bath, early sleep.", "Rest"]
    ],
    tip: "Children under six must use an appropriate child seat in Japan. Add the correct rear-facing infant seat during the car reservation—not at pickup."
  },
  {
    number: "Day 06",
    date: "Wed · 2 Dec",
    title: "Fuji morning, Kyoto evening",
    category: "fuji",
    lede: "A slow morning, coffee and a quick Fuji photo at Lawson Kawaguchiko, drive to Mishima, return the car by 12:30 and take the 1:46 PM Hikari to Kyoto.",
    events: [
      ["Morning", "Sleep in, slow breakfast & pack", "Honcho Street and Chureito Pagoda (about 400 steps, long queues) are optional; skip them if you already have your Fuji photos. Pack the overnight bags and load the car.", "Easy"],
      ["9:15 AM", "Check out", "Checkout is usually by 10:00. Check that nothing is left behind.", "Checkout"],
      ["9:30–9:50 AM", "Lawson Kawaguchiko: coffee & Fuji photo", "Grab a coffee and take the Fuji-behind-Lawson photo from the pavement or designated spot. It is a customer car park and gets busy, so keep it quick and never stop on the road; the driver can stay with the car.", "Quick stop"],
      ["10:30 AM–12:00 PM", "Drive to Mishima", "About 1 hr 15 min–1 hr 30 min. Insert the ETC card before leaving; tolls are paid at the return counter. Check the weather and roads first; winter tyres are worth it in December. Refuel near the Toyota Mishima shop before returning.", "Drive"],
      ["12:30 PM", "Return the car at Mishima", "Toyota Mishima Shinkansen Ext. shop. Aim to return it by about 12:00 to keep a buffer for the 1:46 PM train. Allow time for inspection and repacking.", "Car return"],
      ["12:30–1:30 PM", "Walk to Mishima Station & buffer", "The Toyota shop is on the Shinkansen (north) side, a few minutes from the station. Lunch is in Kyoto, so grab snacks and drinks for the train and be at the platform by about 1:30.", "Buffer"],
      ["1:46–3:37 PM", "Hikari Mishima → Kyoto", "About 1 h 51 min. Reserve seats in an ordinary car, and pick seats at the end of the car for the stroller and luggage space.", "Book ahead", [{ label: "Check trains", url: "https://smart-ex.jp/en/" }]],
      ["3:40–4:00 PM", "Zohor + Asar (jamak) at Kyoto Tower", "Asar ends at Maghrib (about 4:45 PM), so pray first. The Kyoto Tower prayer space is about 2 minutes on foot from the Central Exit, opposite the station. Pray Zohor then Asar together (jamak ta'khir).", "Prayer"],
      ["4:00–5:00 PM", "Late lunch near Kyoto Station", "Halal options: Gyumon Kyoto Station (halal wagyu ramen & gyukatsu), 5W Kyoto Station (halal wagyu burgers, Hachijo side), or Café Le Temps at Hotel Granvia, right at the Central Gate with certified halal menus, easiest with suitcases. Reconfirm hours.", "Halal", [{ label: "Gyumon Kyoto Station", url: "https://autoreserve.com/en/restaurants/zetJB2rN9o7h5EJHMzry" }, { label: "5W Kyoto Station", url: "https://www.tablecheck.com/5wkyotostation" }]],
      ["5:00–5:45 PM", "Kyoto Station → your stay", "Follow your host's route rather than Google Maps for the last walk, as hosts know the easiest entrance. Taxis from the Kyoto Station rank are worth it if it is cold, raining or everyone is tired.", "Flexible"],
      ["5:45 PM", "Kyoto check-in", "If you forwarded luggage with Yamato and find a missed-delivery slip (不在票), request redelivery for this evening.", "Check-in"],
      ["7:00 PM", "Light dinner & early night", "After the late lunch, keep dinner light. Pray Maghrib and Isyak together (jamak). Tomorrow starts early for the Bamboo Grove.", "Rest"]
    ],
    tip: "Plan: one-way car to Mishima, then the 1:46 PM Hikari. If the drive runs late, take the next Hikari; buy a changeable ticket. Fall back to the Fujikyu highway bus if the weather or roads look bad."
  },
  {
    number: "Day 07",
    date: "Thu · 3 Dec",
    title: "Arashiyama bamboo & Fushimi Inari",
    category: "kyoto",
    lede: "Bamboo Grove first while it is still quiet, Togetsukyo and halal lunch with a prayer room in Arashiyama, then Fushimi Inari's torii gates in the afternoon, and an evening walk through Higashiyama with halal dinner in Gion.",
    events: [
      ["Before 7:45 AM", "Subuh & breakfast", "Kyoto Subuh is about 5:30 AM. Pack the carrier, a feed and warm layers.", "Easy start"],
      ["7:45–9:00 AM", "Train to Arashiyama", "Head for Saga-Arashiyama (嵯峨嵐山) on the JR Sagano Line, via Kyoto Station or Nijo. Expect packed subway trains in the 8 AM commuter rush.", "Train"],
      ["9:00–9:50 AM", "Arashiyama Bamboo Grove (竹林の小径)", "Arrive by about 9:15, ahead of the main crowds (from about 9:30–10:00). Go straight in and take photos at the far end towards Okochi Sanso, which is quieter; point the camera upward for people-free shots. The main path is paved. Optional: Okochi Sanso (about ¥1,000, includes matcha and a sweet) is much calmer.", "Bamboo"],
      ["10:00–11:00 AM", "Togetsukyo Bridge, riverside & matcha", "Coffee and matcha: % Arabica Kyoto Arashiyama by the river (expect a short queue), and matcha lattes and soft-serve along the main street. Drinks are usually fine; check sweets for ゼラチン and 洋酒. The riverside upstream is calmer than the bridge.", "Coffee & matcha"],
      ["11:00–11:20 AM", "Kimono Forest", "The colourful pillars at Randen Arashiyama station, a quick flat stop.", "Easy"],
      ["11:30 AM–1:00 PM", "Lunch at Yoshiya Arashiyama & baby rest", "Halal-certified options plus a prayer room and wudu facilities: pray Zohor and Asar together (jamak). Take your time: it is the baby's main rest and feed of the day. Reserve and reconfirm ahead.", "Halal + prayer"],
      ["1:15–2:00 PM", "Train to Fushimi Inari", "JR Sagano Line from Saga-Arashiyama to Kyoto (about 15 minutes), then the JR Nara Line to Inari (稲荷), 2 stops. Inari Station is right in front of the shrine gate.", "Train"],
      ["2:00–3:30 PM", "Fushimi Inari Taisha (伏見稲荷大社)", "Free. The lower gates are crowded in the afternoon, but it thins out quickly once you climb: walk the Senbon Torii and go as far as everyone likes (the Yotsutsuji viewpoint is about 30–40 minutes up). Steps all the way: carrier only. Light fades around 4:30.", "Torii gates"],
      ["3:45–5:15 PM", "Back to your stay & rest", "Feed the baby and warm up. Pray Maghrib (about 4:45). Take taxis if everyone is tired.", "Rest"],
      ["5:30–7:00 PM", "Higashiyama evening walk", "Calmer after the day crowds, with lanterns on. Route: Gion Shirakawa canal (白川), Hanami-koji (花見小路), Yasaka Shrine (八坂神社), the stone lanes of Ishibe-koji and Nene-no-michi, then Yasaka Pagoda (八坂の塔) and Ninenzaka/Sannenzaka (二年坂・三年坂). Shops close around 5–6 PM, but the streets are prettiest at dusk. Slopes and steps: carrier rather than stroller. Matcha stops: Starbucks Kyoto Ninenzaka Yasaka Chaya in a 100-year-old townhouse, and Gion Tsujiri.", "Old Kyoto & matcha"],
      ["7:00–8:00 PM", "Dinner at Halal Wagyu Ramen Shinjuku-tei Gion", "Halal-certified with a prayer room and wudu area: pray Isyak there. Reserve on TableCheck and reconfirm hours.", "Halal + prayer", [{ label: "Shinjuku-tei Gion booking", url: "https://www.tablecheck.com/shinjukutei-gionkyoto" }]],
      ["8:00–8:30 PM", "Home & pack for Osaka", "Keihan Line or taxis back. Pack tonight for tomorrow's move.", "Home"]
    ],
    tip: "Order chosen for crowds: the Bamboo Grove is best early, while at Fushimi Inari you escape the crowds by climbing. No car needed today; every leg is a short train ride."
  },
  {
    number: "Day 08",
    date: "Fri · 4 Dec",
    title: "Kyoto to Osaka",
    category: "transit",
    lede: "A short train to Osaka, an early luggage drop if your host allows it, halal lunch, then the Shinsaibashi arcade and Dotonbori before check-in.",
    events: [
      ["8:00 AM", "Slow breakfast & final pack", "Repack feeds, nappies and one change of clothes in the day bag. Follow your host's check-out instructions for the key.", "Easy start"],
      ["9:30 AM", "Check out & taxi to the station", "Leave after the morning commuter rush. Book a taxi or Uber ahead for a group with luggage.", "Taxi"],
      ["~10:00 AM", "JR Special Rapid to Osaka", "新快速 towards 大阪, about 30–40 minutes, no reservation; tap in with Suica. Ride to JR Osaka Station rather than Shin-Osaka for an easier taxi on to most parts of the city.", "Train"],
      ["~11:30 AM", "Taxis to your Osaka stay", "From the South Exit (南口) taxi rank. Show drivers the address in Japanese (keep it in the Cards page).", "Taxi"],
      ["12:00 PM", "Drop the luggage", "Many hosts allow an early bag drop before the 3–4 PM check-in; ask a few days ahead. Keep passports, valuables and baby essentials with you.", "Luggage"],
      ["12:30–2:00 PM", "Lunch at Halal Ramen Naniwaya, Zohor + Asar (jamak)", "2-7-22 Nishi-Shinsaibashi (Amerikamura area), certified halal ramen plus a wagyu yakiniku rice bowl, with a prayer space for customers. Weekday lunch is about 12:00–15:00.", "Halal + prayer"],
      ["2:00–3:30 PM", "Shinsaibashi-suji (心斎橋筋)", "The covered arcade, about 600 m and rain-proof. Walk it south at an easy pace with breaks. Bring passports if you plan tax-free purchases.", "Arcade"],
      ["3:30–4:15 PM", "Dotonbori", "The canal, the Glico sign and the neon at the south end of the arcade. Crowded and loud: use the carrier, and agree a meeting point in case you get separated.", "Sight"],
      ["4:30 PM", "Osaka check-in", "If your stay uses a lockbox, message the host for the code before arriving. Feed the baby and rest.", "Check-in"],
      ["6:30 PM", "Simple dinner & early night", "Easy food near your stay. Pray Maghrib + Isyak together (jamak).", "Rest"]
    ],
    tip: "Check-out and check-in are several hours apart, so the luggage plan is the whole day. Sort it with both hosts before leaving Kyoto."
  },
  {
    number: "Day 09",
    date: "Sat · 5 Dec",
    title: "Osaka Castle & Umeda",
    category: "osaka",
    lede: "An easier day: Osaka Castle in the morning, then indoor Umeda with lifts everywhere, and home early.",
    events: [
      ["9:00 AM", "Sleep in & slow breakfast", "Rest legs after yesterday.", "Easy start"],
      ["10:30 AM", "JR Loop Line to Osakajokoen", "Get off at Osakajokoen (大阪城公園) on Suica. Check the lift.", "Train"],
      ["11:00 AM–12:30 PM", "Osaka Castle", "Walk the grounds and the great stone walls to the main keep. Going inside (museum and top-floor view) is about ¥600 and usually queues, so optional. Paths are long but stroller-friendly; take a taxi between gates if legs are tired.", "Main sight"],
      ["12:45–1:00 PM", "JR Loop Line to Osaka Station (Umeda)", "About 10 minutes.", "Train"],
      ["1:00–2:15 PM", "Halal lunch, Zohor + Asar (jamak)", "Pick a halal restaurant with prayer space in Umeda on Halal Gourmet Japan and reconfirm hours.", "Halal + prayer"],
      ["2:15–4:30 PM", "Umeda, indoors", "Nintendo Osaka and Pokémon Center (Daimaru Umeda 13F), plus Grand Front Osaka, LUCUA or Hankyu if anyone has energy. Lifts everywhere; plan sit-down breaks.", "Indoor"],
      ["5:00 PM", "Home", "Pray Maghrib (about 4:45) in Umeda or at your stay. Easy dinner, Maghrib + Isyak (jamak).", "Train"]
    ],
    tip: "If everyone is still tired, skip Umeda and come home after the castle."
  },
  {
    number: "Day 10",
    date: "Sun · 6 Dec",
    title: "Aquarium & packing",
    category: "osaka",
    lede: "Last full day, and tomorrow starts around 5 AM. One easy indoor outing, then home early to pack.",
    events: [
      ["9:00 AM", "Slow breakfast", "Last full day. Decide from sleep and weather.", "Easy start"],
      ["10:00 AM–12:30 PM", "Osaka Aquarium Kaiyukan", "One of the world's largest aquariums, at Osakako Station (Chuo Line). Indoor, dim and calm, with ramps and lifts throughout, so it suits a stroller and a baby. Buy timed tickets online to skip the queue.", "Indoor"],
      ["12:30–1:30 PM", "Halal lunch, Zohor + Asar (jamak)", "Check Halal Gourmet Japan for options near Osakako or back in the city, and reconfirm hours.", "Halal + prayer"],
      ["2:00 PM", "Home", "Or pick a favourite from the Places list if everyone still has energy.", "Train"],
      ["3:00–8:30 PM", "Pack & set out clothes", "Pack everything tonight. Keep passports, tax-free receipts, feeds, nappies and one change of clothes in the cabin bag, and charge phones. Keep your messaging app on for the transfer driver. Easy dinner, Maghrib + Isyak (jamak). Be asleep by 9:00 PM.", "Departure prep"]
    ],
    tip: "Book the early-morning transfer or taxis to Shin-Osaka a day or two ahead, and confirm the night before. A private transfer with a commercial (green-plate) vehicle fits a larger group with luggage."
  },
  {
    number: "Day 11",
    date: "Mon · 7 Dec",
    title: "Osaka to Tokyo to home",
    category: "transit",
    lede: "Early transfer to Shin-Osaka, a Nozomi to Tokyo, the Narita Express, then an early-afternoon flight. Reserve both trains ahead, and you reach Narita before 11 AM.",
    events: [
      ["4:15 AM", "Wake up", "Feed the baby, dress and do a last check of the room. Follow your host's key and lockbox instructions.", "Early start"],
      ["5:00 AM", "Transfer to Shin-Osaka", "Pre-booked private transfer or taxis, about 20–25 minutes. Take everything, since the next bag drop is at Narita.", "Book ahead"],
      ["5:30–6:20 AM", "Subuh prayer at Shin-Osaka", "Osaka Subuh begins at about 5:25 AM. Pray at Shin-Osaka Station in a quiet corner with a portable mat, then head to the Shinkansen gates by about 6:15.", "Prayer"],
      ["6:33–8:57 AM", "Nozomi Shin-Osaka → Tokyo", "Reserved ordinary-car seats, about 2 h 24 min. Feed the baby on the train.", "Book ahead"],
      ["9:00–10:03 AM", "Tokyo Station → Narita Express", "About an hour to transfer. Use the lifts to the Narita Express platform. Some online tickets need exchanging at a JR East machine, so allow 10 minutes.", "Book ahead"],
      ["10:54–11:15 AM", "Narita check-in & bag drop", "The train reaches Narita Terminal 2 before 11 AM, leaving plenty of time for an early-afternoon flight. Ask for bags tagged through to your final airport and for all boarding passes. Do the tax-free departure steps first if you bought tax-free goods.", "Check-in"],
      ["11:15 AM–12:45 PM", "Zohor + Asar (jamak), feed & nappy", "Use the airport prayer room after bag drop. Tokyo Zohor is about 11:30 AM, so pray Zohor then Asar together (jamak taqdim) before boarding.", "Prayer + reset"],
      ["1:50–4:30 PM", "Flight Tokyo → Shanghai", "Asar is already done with the jamak, so just rest and feed the baby.", "Flight"],
      ["Evening", "Shanghai transit", "Avoid very short connections with a baby; aim for at least 90 minutes. On a long layover, stay airside if bags are tagged through, find a quiet spot near the gate, and pray Maghrib + Isyak together (jamak).", "Transit"],
      ["Overnight", "Flight Shanghai → KLIA", "Pray Subuh at the KLIA surau after landing if it is still before sunrise.", "Flight"]
    ],
    tip: "If the Shinkansen runs late, the Narita Express is the next thing to slip. A later Narita Express usually leaves about 30 minutes after. Ask Narita check-in to tag bags through to your final airport."
  }
];

const photo = id => `https://unsplash.com/photos/${id}/download?force=true&w=1200`;

const dayImages = [
  { id: "5tQvtADmmyg", alt: "Interior architecture at Kuala Lumpur International Airport", label: "KLIA · the journey begins" },
  { id: "8Tlrh8aPFw0", alt: "Shinjuku streets illuminated at night", label: "Shinjuku · first night" },
  { id: "DcklCt6hau8", alt: "Ginza avenue with pedestrians and city traffic", label: "Ginza · a gentle day" },
  { id: "Fy3OG2l2KwE", alt: "Visitors walking through the Sensoji temple grounds", label: "Asakusa · Sensoji" },
  { id: "keRAW9X0OlM", alt: "Shibuya Crossing illuminated by signs at night", label: "Shibuya · city lights" },
  { id: "J_7o0_1S-PM", alt: "Mount Fuji reflected in Lake Kawaguchi", label: "Kawaguchiko · Fuji arrival" },
  { id: "EylXr_kvBFU", alt: "Chureito Pagoda with Mount Fuji in the distance", label: "Fujiyoshida · Fuji views" },
  { id: "HmNssAygTlw", alt: "Path beneath tall bamboo in Arashiyama", label: "Arashiyama · bamboo and river" },
  { id: "Qiw63GpWN6w", alt: "Traditional wooden buildings along a quiet Kyoto street", label: "Kyoto · to Osaka" },
  { id: "hM6BYCsEFkA", alt: "White walls and ornate roofs of Osaka Castle", label: "Osaka · castle park" },
  { id: "QXcQ99G1PSw", alt: "Neon signs reflected in the Dotonbori canal at night", label: "Osaka · last full day" },
  { id: "7diobitpahY", alt: "Airport departure board displaying flight information", label: "Departure day · journey home" }
];

const places = [
  {
    id: "ginza",
    name: "Ginza",
    region: "tokyo",
    kinds: ["planned", "rain"],
    image: "DcklCt6hau8",
    alt: "Ginza avenue with pedestrians and city traffic",
    time: "3–6 hours",
    access: "Excellent with stroller",
    summary: "Wide pavements, flagship stores, cafés and department-store baby rooms make this the easiest central district to explore with a stroller.",
    note: "Best match: Day 02. Use Matsuya or another department store as the reset base for feeds and prayer."
  },
  {
    id: "sensoji",
    name: "Sensoji and Asakusa",
    region: "tokyo",
    kinds: ["planned"],
    image: "Fy3OG2l2KwE",
    alt: "Visitors walking through the Sensoji temple grounds",
    time: "2–3 hours",
    access: "Stroller; carrier in crowds",
    summary: "Temple courtyards, Nakamise shopping street and atmospheric side lanes offer the strongest old-Tokyo experience on the route.",
    note: "Best match: Day 03 after lunch. Stay for dusk, when the temple is lit up and quieter."
  },
  {
    id: "shibuya",
    name: "Shibuya Crossing and Sky",
    region: "tokyo",
    kinds: ["planned"],
    image: "keRAW9X0OlM",
    alt: "Shibuya Crossing illuminated by signs at night",
    time: "2–4 hours",
    access: "Carrier needed at Sky",
    summary: "Combine the crossing, Hachiko and a pre-booked skyline slot without trying to cover the whole neighbourhood.",
    note: "Best match: Day 04. Shibuya Sky closes its outdoor deck in poor weather."
  },
  {
    id: "meiji",
    name: "Meiji Jingu and Harajuku",
    region: "tokyo",
    kinds: ["planned"],
    image: "uw2g-yJTvIU",
    alt: "Traditional wooden architecture at Meiji Jingu",
    time: "2–3 hours",
    access: "Long gravel approach",
    summary: "A calm forest shrine beside energetic Harajuku. Visit the shrine first, then decide whether the shopping streets feel manageable.",
    note: "Best match: Day 04 morning, before Shibuya. A carrier is smoother than a stroller on gravel."
  },
  {
    id: "skytree",
    name: "Tokyo Skytree and Solamachi",
    region: "tokyo",
    kinds: ["spare", "rain"],
    image: "ksscKoQEzaE",
    alt: "Tokyo Skytree rising into a blue sky",
    time: "3–5 hours",
    access: "Very stroller-friendly",
    summary: "Observation decks sit above a large indoor mall with food, lifts and family facilities—useful when the weather turns.",
    note: "Pair with Asakusa only if energy is high; otherwise make this its own half-day."
  },
  {
    id: "odaiba",
    name: "Odaiba waterfront",
    region: "tokyo",
    kinds: ["spare", "rain"],
    image: "fVM_kxGwNx0",
    alt: "Rainbow Bridge and the Tokyo skyline viewed from Odaiba",
    time: "Half-day",
    access: "Excellent with stroller",
    summary: "A spacious waterfront with bay views and large indoor complexes, offering an easier pace than central Tokyo.",
    note: "Best as a standalone half-day. Indoor attractions vary, so choose one before travelling."
  },
  {
    id: "kawaguchiko",
    name: "Lake Kawaguchiko and Oishi Park",
    region: "fuji",
    kinds: ["planned"],
    image: "J_7o0_1S-PM",
    alt: "Mount Fuji reflected in Lake Kawaguchi",
    time: "1–2 hours",
    access: "Flat and stroller-friendly",
    summary: "The easiest reliable Fuji-view stop, with lakeside paths, toilets and somewhere warm to pause.",
    note: "Best match: Day 05. Go earlier if the forecast predicts afternoon cloud."
  },
  {
    id: "yamanakako",
    name: "Lake Yamanakako",
    region: "fuji",
    kinds: ["planned"],
    image: "3n9qTt06kug",
    alt: "Boardwalk beside Lake Yamanaka with Mount Fuji beyond",
    time: "45–90 minutes",
    access: "Easy short stop",
    summary: "A quieter lake perspective with broad Fuji views and room for a brief boardwalk or shoreline stop.",
    note: "Best match: early Day 06. It will feel colder than Tokyo, especially near the water."
  },
  {
    id: "arakurayama",
    name: "Arakurayama Sengen Park",
    region: "fuji",
    kinds: ["planned"],
    image: "EylXr_kvBFU",
    alt: "Chureito Pagoda with Mount Fuji in the distance",
    time: "1–2 hours",
    access: "Carrier; many steps",
    summary: "The iconic pagoda-and-Fuji view is beautiful but requires roughly 400 steps; the lower shrine remains worthwhile without the climb.",
    note: "Best match: Day 06. One adult can climb while another stays with the baby below."
  },
  {
    id: "oshino",
    name: "Oshino Hakkai",
    region: "fuji",
    kinds: ["spare"],
    image: "qQz6GOr8IvI",
    alt: "Clear water and greenery at Oshino Hakkai",
    time: "1–2 hours",
    access: "Some narrow paths",
    summary: "Spring-fed ponds and traditional village scenery make a pleasant add-on between the Fuji lakes when roads are clear.",
    note: "Only add if Fuji is visible and Day 06 timing remains generous. Parking areas can become busy."
  },
  {
    id: "arashiyama",
    name: "Arashiyama",
    region: "kyoto",
    kinds: ["planned"],
    image: "HmNssAygTlw",
    alt: "Path beneath tall bamboo in Arashiyama",
    time: "Half-day",
    access: "Stroller on main paths",
    summary: "Bamboo, the riverside, Togetsukyo Bridge and nearby lunch form a complete day without crossing Kyoto repeatedly.",
    note: "Best match: Day 07. Arrive early and skip Monkey Park with the baby."
  },
  {
    id: "fushimi",
    name: "Fushimi Inari",
    region: "kyoto",
    kinds: ["planned"],
    image: "HmqChFEBNXc",
    alt: "Path through orange torii gates at Fushimi Inari",
    time: "1.5–3 hours",
    access: "Carrier beyond lower shrine",
    summary: "Walk only the lower torii-gate loop for the signature atmosphere; there is no need to climb the full mountain.",
    note: "Best match: Day 07 afternoon. The crowds thin out quickly once you start climbing."
  },
  {
    id: "gion",
    name: "Gion and Hanamikoji",
    region: "kyoto",
    kinds: ["planned"],
    image: "Qiw63GpWN6w",
    alt: "Traditional wooden buildings along a quiet Kyoto street",
    time: "1–2 hours",
    access: "Mostly flat streets",
    summary: "Traditional streets are most atmospheric around late afternoon, especially when combined with the Shirakawa canal rather than a rushed attraction list.",
    note: "Best match: Day 07 evening walk. Respect private property and no-photo signs. Do not photograph geiko or maiko without permission."
  },
  {
    id: "kiyomizu",
    name: "Kiyomizu-dera and Higashiyama",
    region: "kyoto",
    kinds: ["spare"],
    image: "rJDgKEpcWso",
    alt: "Kiyomizu-dera surrounded by green trees",
    time: "3–4 hours",
    access: "Steep; carrier recommended",
    summary: "A landmark temple with preserved lanes nearby, but hills, stairs and crowds make it one of the harder options with a stroller.",
    note: "Choose this instead of another major sight, not in addition to one. Taxi uphill and walk down."
  },
  {
    id: "nishiki",
    name: "Nishiki Market",
    region: "kyoto",
    kinds: ["spare", "rain"],
    image: "HTMBgPvKbMk",
    alt: "Visitors walking through Nishiki Market in Kyoto",
    time: "1–2 hours",
    access: "Covered but crowded",
    summary: "A central covered food market that works as a short weather-proof browse, though the narrow arcade is difficult at peak times.",
    note: "Go near opening, fold the stroller if asked and verify ingredients before buying food."
  },
  {
    id: "railway-museum",
    name: "Kyoto Railway Museum",
    region: "kyoto",
    kinds: ["spare", "rain"],
    image: "CdZ5oRV5NII",
    alt: "Shinkansen train at a Kyoto station platform",
    time: "2–4 hours",
    access: "Excellent with stroller",
    summary: "A spacious indoor backup near Kyoto Station with full-size trains, lifts and family-friendly facilities.",
    note: "Best rainy-day choice for Day 07. Check closure days and last admission before going."
  },
  {
    id: "osaka-castle",
    name: "Osaka Castle Park",
    region: "osaka",
    kinds: ["planned"],
    image: "hM6BYCsEFkA",
    alt: "White walls and ornate roofs of Osaka Castle",
    time: "2–3 hours",
    access: "Long but stroller-friendly paths",
    summary: "The park and exterior views are easier with a baby than queueing for the castle museum and observation floor.",
    note: "Best match: Day 09 as the main Osaka sight, then choose one second neighbourhood only."
  },
  {
    id: "dotonbori",
    name: "Dotonbori and Namba",
    region: "osaka",
    kinds: ["planned"],
    image: "QXcQ99G1PSw",
    alt: "Neon signs reflected in the Dotonbori canal at night",
    time: "2–3 hours",
    access: "Flat but very crowded",
    summary: "The canal, signs and surrounding streets deliver classic Osaka energy, best seen before the late-evening crowds build.",
    note: "Best match: Day 08 afternoon, at the south end of Shinsaibashi-suji. Use the carrier and confirm a halal meal beforehand."
  },
  {
    id: "nara-park",
    name: "Nara Park",
    region: "nara",
    kinds: ["spare"],
    image: "qffujJHQ5eg",
    alt: "A deer beside an ancient stone lantern in Nara Park",
    time: "2–3 hours",
    access: "Broad paths; watch the deer",
    summary: "Open parkland and roaming deer make a memorable gentle outing, but the animals can be assertive around food and paper.",
    note: "Keep snacks, maps and the baby away from deer. Do not let the baby feed or touch them."
  },
  {
    id: "todaiji",
    name: "Tōdai-ji",
    region: "nara",
    kinds: ["spare", "rain"],
    image: "y5yOqWItXtM",
    alt: "The Great Buddha Hall at Todai-ji in Nara",
    time: "1–2 hours",
    access: "Mostly accessible main route",
    summary: "The monumental Great Buddha Hall gives a Nara day trip a clear destination beyond the deer park.",
    note: "Pair only with Nara Park and a planned lunch; do not add Osaka on the same day."
  }
];

const checklist = [
  "Complete Visit Japan Web for every traveller and save each QR code offline on two devices",
  "Set up an eSIM, offline maps and a digital Suica",
  "Prepare an arrival cash buffer and coin pouch",
  "Book the airport transfer and ask in writing for a rear-facing baby seat and the meeting point",
  "Book the Tokyo Station to Kawaguchiko highway bus (sales usually open about a month ahead)",
  "Book a one-way rental car with an infant seat, and get an International Driving Permit for each driver",
  "Reserve the Shinkansen and Narita Express seats",
  "Book Shibuya Sky timed entry",
  "Reserve Gyumon Ginza, Yoshiya Arashiyama and Shinjuku-tei Gion",
  "Confirm luggage storage, early bag drop, a cot and Yamato acceptance with each stay",
  "Check whether an infant counts towards each stay's guest limit",
  "Make sure the infant's ticket name matches the passport exactly",
  "Avoid flight connections shorter than about 90 minutes with a baby",
  "Check transit and arrival-card rules for any connecting airport",
  "Pack carrier, compact stroller, rain cover, tissues and hand towel",
  "Check prayer times, weather, market status and restaurant hours",
  "Book early-morning taxis a day or two ahead and confirm the night before",
  "Keep each stay's address in Japanese on the Cards page for taxi drivers"
];

const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
function guideHtml(index) {
  const g = typeof dayGuide !== "undefined" ? dayGuide[index] : null;
  if (!g) return "";
  return `
        <div class="day-guide">
          <section class="guide-block">
            <h4>How to get around</h4>
            <ol class="guide-legs">
              ${g.legs.map(([route, mode, note]) => `<li><strong>${esc(route)}</strong><span class="guide-mode">${esc(mode)}</span><span>${esc(note)}</span></li>`).join("")}
            </ol>
          </section>
          <section class="guide-block">
            <h4>Solat plan</h4>
            <ul class="guide-solat">
              ${g.solat.map(item => `<li>${esc(item)}</li>`).join("")}
            </ul>
          </section>
        </div>`;
}

const daysRoot = document.querySelector("[data-days]");

daysRoot.innerHTML = days.map((day, index) => `
  <article class="day-card" id="day-card-${index}" data-category="${day.category}" hidden>
    <header class="day-head">
      <span class="day-number">${day.number} · ${day.date}</span>
      <h3 class="day-title">${day.title}</h3>
    </header>
    <div class="day-content" id="day-${index}">
      <div class="day-content-inner">
        <p class="day-lede">${day.lede}</p>
        <nav class="day-jump" aria-label="Sections of this day">
          <button type="button" data-jump="sched-${index}">Schedule</button>
          <button type="button" data-jump="daymap-${index}">Map and stops</button>
          <button type="button" data-jump="guide-${index}">Getting around</button>
        </nav>
        <section class="day-sec day-sched" id="sched-${index}">
        <h4 class="timeline-title">Hour by hour</h4>
        <div class="timeline">
          ${day.events.map(([time, title, detail, tag, links = []]) => `
            <div class="event">
              <time class="event-time">${time}</time>
              <div class="event-info">
                <h4>${title}</h4>
                <p>${detail}</p>
                <div class="event-meta">
                  <span class="event-tag">${tag}</span>
                  ${links.map(link => `<a class="event-link" href="${link.url}" target="_blank" rel="noreferrer">${link.label} ↗</a>`).join("")}
                </div>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="day-tip"><strong>Family note</strong><span>${day.tip}</span></div>
        </section>
        <section class="day-sec day-mapsec" id="daymap-${index}">
        ${dayImages[index] ? `<figure class="day-photo">
          <img src="${photo(dayImages[index].id)}" alt="${dayImages[index].alt}" loading="lazy">
          <figcaption><span>${dayImages[index].label}</span><a href="https://unsplash.com/photos/${dayImages[index].id}" target="_blank" rel="noreferrer">Photo source ↗</a></figcaption>
        </figure>` : ""}
        ${typeof splitHtml === "function" ? splitHtml(index, day) : ""}
        </section>
        <section class="day-sec day-guidesec" id="guide-${index}">
        ${guideHtml(index)}
        </section>
      </div>
    </div>
  </article>
`).join("");

document.addEventListener("click", event => {
  const jump = event.target.closest("[data-jump]");
  if (!jump) return;
  const target = document.getElementById(jump.dataset.jump);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
});

const regionLabels = { tokyo: "Tokyo", fuji: "Fuji", kyoto: "Kyoto", osaka: "Osaka", nara: "Nara" };
const kindLabels = { planned: "In the plan", spare: "If there’s time", rain: "Rainy-day option" };
const savedPlaces = new Set(JSON.parse(localStorage.getItem("japan-family-saved-places") || "[]"));
const placesRoot = document.querySelector("[data-places]");
const savedCount = document.querySelector("[data-saved-count]");
const placesEmpty = document.querySelector("[data-places-empty]");
let activeRegion = "all";
let activeKind = "all";

placesRoot.innerHTML = places.map(place => `
  <article class="place-card" data-place-id="${place.id}" data-region="${place.region}" data-kinds="${place.kinds.join(" ")}">
    <figure class="place-image">
      <img src="${photo(place.image)}" alt="${place.alt}" loading="lazy">
      <figcaption>${regionLabels[place.region]}</figcaption>
      <a href="https://unsplash.com/photos/${place.image}" target="_blank" rel="noreferrer" aria-label="View photo source for ${place.name}">Photo ↗</a>
    </figure>
    <div class="place-body">
      <div class="place-badges">${place.kinds.map(kind => `<span class="place-badge ${kind}">${kindLabels[kind]}</span>`).join("")}</div>
      <div class="place-title-row"><h3>${place.name}</h3><button class="save-place${savedPlaces.has(place.id) ? " saved" : ""}" type="button" data-save-place="${place.id}" aria-pressed="${savedPlaces.has(place.id)}">${savedPlaces.has(place.id) ? "Saved" : "Save"}</button></div>
      <dl class="place-meta"><div><dt>Allow</dt><dd>${place.time}</dd></div><div><dt>With baby</dt><dd>${place.access}</dd></div></dl>
      <p>${place.summary}</p>
      <div class="place-note"><strong>How to use it</strong><span>${place.note}</span></div>
    </div>
  </article>
`).join("");

const applyPlaceFilters = () => {
  let visible = 0;
  document.querySelectorAll(".place-card").forEach(card => {
    const regionMatch = activeRegion === "all" || card.dataset.region === activeRegion;
    const kindMatch = activeKind === "all"
      || (activeKind === "saved" ? savedPlaces.has(card.dataset.placeId) : card.dataset.kinds.split(" ").includes(activeKind));
    card.hidden = !regionMatch || !kindMatch;
    if (!card.hidden) visible += 1;
  });
  savedCount.textContent = savedPlaces.size;
  placesEmpty.hidden = visible !== 0;
};

const setActivePlaceFilter = (button, attribute) => {
  document.querySelectorAll(`[${attribute}]`).forEach(item => item.classList.remove("active"));
  button.classList.add("active");
};

document.querySelectorAll("[data-place-region]").forEach(button => button.addEventListener("click", () => {
  activeRegion = button.dataset.placeRegion;
  setActivePlaceFilter(button, "data-place-region");
  applyPlaceFilters();
}));

document.querySelectorAll("[data-place-kind]").forEach(button => button.addEventListener("click", () => {
  activeKind = button.dataset.placeKind;
  setActivePlaceFilter(button, "data-place-kind");
  applyPlaceFilters();
}));

placesRoot.addEventListener("click", event => {
  const button = event.target.closest("[data-save-place]");
  if (!button) return;
  const id = button.dataset.savePlace;
  if (savedPlaces.has(id)) savedPlaces.delete(id);
  else savedPlaces.add(id);
  const saved = savedPlaces.has(id);
  button.classList.toggle("saved", saved);
  button.setAttribute("aria-pressed", String(saved));
  button.textContent = saved ? "Saved" : "Save";
  localStorage.setItem("japan-family-saved-places", JSON.stringify([...savedPlaces]));
  applyPlaceFilters();
});

applyPlaceFilters();

const dayShort = ["KLIA", "Tokyo", "Ginza", "Flea+Asakusa", "Harajuku", "Fuji", "To Kyoto", "Bamboo+Inari", "To Osaka", "Castle+Umeda", "Aquarium", "Home"];
const dayRail = document.querySelector("[data-day-rail]");
const dayCount = document.querySelector("[data-day-count]");
const dayPrev = document.querySelector("[data-day-prev]");
const dayNext = document.querySelector("[data-day-next]");
const dayCards = [...document.querySelectorAll(".day-card")];
const MONTH_INDEX = { Nov: 10, Dec: 11 };
let currentDay = 0;

const dayDate = day => {
  const match = /(\d{1,2})\s+(Nov|Dec)/.exec(day.date);
  return match ? { d: match[1], m: match[2] } : { d: "", m: "" };
};

dayRail.innerHTML = days.map((day, index) => {
  const { d, m } = dayDate(day);
  return `<button class="day-chip" type="button" role="tab" data-day-chip="${index}" aria-selected="false">
    <span class="chip-num">${day.number.replace("Day ", "Day ")}</span>
    <strong>${d} ${m}</strong>
    <span class="chip-place">${dayShort[index] || ""}</span>
  </button>`;
}).join("");

// Scroll affordances: fade the edge that has more content, and keep arrow buttons in step.
const watchScroll = el => {
  if (!el || el.dataset.watched) return;
  el.dataset.watched = "1";
  const update = () => {
    const max = el.scrollWidth - el.clientWidth;
    el.classList.toggle("can-left", el.scrollLeft > 4);
    el.classList.toggle("can-right", el.scrollLeft < max - 4);
    el.dispatchEvent(new CustomEvent("scrollstate"));
  };
  el.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  requestAnimationFrame(update);
  setTimeout(update, 400);
};
const railPrev = document.querySelector("[data-rail-prev]");
const railNext = document.querySelector("[data-rail-next]");
const railHint = document.querySelector("[data-rail-hint]");
watchScroll(dayRail);
const syncArrows = () => {
  railPrev.hidden = !dayRail.classList.contains("can-left");
  railNext.hidden = !dayRail.classList.contains("can-right");
};
dayRail.addEventListener("scrollstate", syncArrows);
const hideHint = () => {
  if (!railHint || railHint.hidden) return;
  railHint.hidden = true;
  try { localStorage.setItem("japan-rail-hint", "1"); } catch (e) {}
};
railPrev.addEventListener("click", () => { dayRail.scrollBy({ left: -dayRail.clientWidth * 0.7, behavior: "smooth" }); hideHint(); });
railNext.addEventListener("click", () => { dayRail.scrollBy({ left: dayRail.clientWidth * 0.7, behavior: "smooth" }); hideHint(); });
dayRail.addEventListener("touchstart", hideHint, { passive: true });
dayRail.addEventListener("wheel", hideHint, { passive: true });
try { if (localStorage.getItem("japan-rail-hint")) railHint.hidden = true; } catch (e) {}
// A short sideways nudge the first time the Plan page is shown, so the strip is seen to move.
window.nudgeRail = () => {
  if (window.__railNudged) return;
  window.__railNudged = true;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setTimeout(() => {
    if (dayRail.scrollWidth <= dayRail.clientWidth + 8) return;
    const back = dayRail.scrollLeft;
    dayRail.scrollTo({ left: back + 72, behavior: "smooth" });
    setTimeout(() => dayRail.scrollTo({ left: back, behavior: "smooth" }), 650);
  }, 700);
};
document.querySelectorAll(".flip-row, .cat-row").forEach(watchScroll);

const selectDay = (index, scroll = true) => {
  currentDay = Math.max(0, Math.min(days.length - 1, index));
  dayCards.forEach((card, i) => { card.hidden = i !== currentDay; });
  dayRail.querySelectorAll(".day-chip").forEach((chip, i) => {
    const on = i === currentDay;
    chip.classList.toggle("active", on);
    chip.setAttribute("aria-selected", String(on));
    if (on && scroll) chip.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  });
  if (typeof initDayMap === "function") requestAnimationFrame(() => initDayMap(currentDay));
  requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
  dayCount.textContent = `${days[currentDay].number} of ${days.length - 1}`;
  dayPrev.disabled = currentDay === 0;
  dayNext.disabled = currentDay === days.length - 1;
  try { localStorage.setItem("japan-family-day", String(currentDay)); } catch (e) {}
};
window.selectDay = selectDay;
window.currentDayIndex = () => currentDay;

dayRail.addEventListener("click", event => {
  const chip = event.target.closest("[data-day-chip]");
  if (chip) { selectDay(Number(chip.dataset.dayChip)); window.scrollTo({ top: 0, behavior: "smooth" }); }
});
const stepDay = delta => { selectDay(currentDay + delta); window.scrollTo({ top: 0, behavior: "smooth" }); };
dayPrev.addEventListener("click", () => stepDay(-1));
dayNext.addEventListener("click", () => stepDay(1));

document.addEventListener("keydown", event => {
  if (document.body.dataset.page !== "plan") return;
  if (/^(input|textarea|select)$/i.test(event.target.tagName)) return;
  if (event.key === "ArrowLeft") stepDay(-1);
  if (event.key === "ArrowRight") stepDay(1);
});

let touchX = null;
let touchY = null;
const NO_SWIPE = ".flip-row, .cat-row, .map-box, .day-rail, .leaflet-container, .leg, a, button, input, select, textarea";
daysRoot.addEventListener("touchstart", event => {
  if (event.touches.length !== 1 || event.target.closest(NO_SWIPE)) { touchX = touchY = null; return; }
  touchX = event.touches[0].clientX;
  touchY = event.touches[0].clientY;
}, { passive: true });
daysRoot.addEventListener("touchend", event => {
  if (touchX === null) return;
  const dx = event.changedTouches[0].clientX - touchX;
  const dy = event.changedTouches[0].clientY - touchY;
  touchX = touchY = null;
  if (Math.abs(dx) > 90 && Math.abs(dx) > Math.abs(dy) * 2) stepDay(dx < 0 ? 1 : -1);
}, { passive: true });

(() => {
  const now = new Date();
  let start = 0;
  const todayIndex = days.findIndex(day => {
    const { d, m } = dayDate(day);
    return m && now.getFullYear() === 2026 && now.getMonth() === MONTH_INDEX[m] && now.getDate() === Number(d);
  });
  if (todayIndex >= 0) start = todayIndex;
  else {
    try { start = Number(localStorage.getItem("japan-family-day")) || 0; } catch (e) { start = 0; }
  }
  selectDay(start, false);
})();

document.querySelectorAll("[data-print]").forEach(button => button.addEventListener("click", () => window.print()));

const savedChecks = JSON.parse(localStorage.getItem("japan-family-checklist") || "[]");
const checklistRoot = document.querySelector("[data-checklist]");
checklistRoot.innerHTML = checklist.map((item, index) => `
  <label class="check-item">
    <input type="checkbox" data-check="${index}" ${savedChecks.includes(index) ? "checked" : ""}>
    <span class="custom-check" aria-hidden="true"></span>
    <span>${item}</span>
  </label>
`).join("");

checklistRoot.addEventListener("change", () => {
  const checked = [...checklistRoot.querySelectorAll("input:checked")].map(input => Number(input.dataset.check));
  localStorage.setItem("japan-family-checklist", JSON.stringify(checked));
});
