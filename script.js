const days = [
  {
    number: "Departure",
    date: "Thu · 26 Nov",
    title: "The journey begins",
    category: "transit",
    lede: "Keep tonight simple: a calm airport arrival, an easy check-in and as much rest as possible before boarding.",
    events: [
      ["7:30 PM", "Leave for KLIA Terminal 1", "Allow extra time for the baby, luggage and a feeding stop. Check-in closes at 11:15 PM, so do not cut it fine.", "Travel"],
      ["9:00 PM", "Arrive at KLIA1 · check-in island A", "MU8584 departs 12:15 AM. Check in early, clear security, refill water and change the baby before heading to the gate.", "Baby reset"]
    ],
    tip: "Pack one complete baby change, milk/feed supplies and adult essentials in a small pouch that stays under the seat."
  },
  {
    number: "Day 01",
    date: "Fri · 27 Nov",
    title: "Touchdown, Tokyo",
    category: "transit",
    lede: "Arrival day has only one goal: reach the Airbnb comfortably. Dinner stays flexible depending on everyone’s energy.",
    events: [
      ["12:15–5:40 AM", "Flight MU8584 KUL → Shanghai Pudong", "Departs KLIA T1 at 12:15 AM and lands at PVG T1 at 5:40 AM. Keep a fresh nappy and one feed ready for descent. Recent arrivals average about 30 minutes late.", "Flight"],
      ["5:40–9:10 AM", "Shanghai transit", "A 3 h 30 min connection at PVG Terminal 1, with bags checked through to Narita (no need to collect and re-check). Change, feed and let the baby stretch near the gate. Do not plan shopping during this connection.", "Reset"],
      ["9:10 AM–12:50 PM", "Flight Shanghai → Narita", "MU523 departs PVG T1 at 9:10 AM and lands at Narita T2 at 12:50 PM (Tokyo is 1 hour ahead), per your booking.", "Flight"],
      ["12:50–2:20 PM", "Immigration, luggage & Suica", "Open the Visit Japan Web QR code prepared before departure, then collect bags. Use digital Suica if your phone supports it; otherwise buy a physical IC card. Allow 90 minutes.", "Airport", [{ label: "Prepare arrival QR", url: "https://services.digital.go.jp/en/visit-japan-web/" }]],
      ["2:20–3:30 PM", "Private van, Narita T2 → Kameari", "Booked on Klook with Deren International (UYX696452). The driver tracks MU523 and waits 90 minutes from landing, then ¥2,000 per 30 minutes. About 1 hour to the Airbnb door. The voucher shows the T2 arrivals hall with counters A and B but does not say which one, so confirm the meeting point and a rear-facing baby seat with the operator beforehand. Max 9 passengers and 9 bags.", "Booked"],
      ["4:30–5:00 PM", "Van drops you at the Airbnb", "The driver takes you to the Airbnb door, so there is no train or walk. Address: 3-20-4 Kameari, Katsushika City, Tokyo 125-0061, a 3-minute walk (220 m) from Kameari Station. Follow the host's key or lockbox instructions. Maghrib starts at about 4:30 PM: pray it on arrival, and jamak it with Isyak after 6:00 PM if you prefer.", "Door-to-door", [{ label: "Open Airbnb in Maps", url: "https://www.google.com/maps/search/?api=1&query=3-20-4+Kameari+Katsushika+City+Tokyo+125-0061" }]],
      ["5:00–6:30 PM", "Check in, feed & rest", "Unpack only the first-night essentials and let the baby settle.", "Rest"],
      ["6:45–8:00 PM", "Dinner at Halal Karemen King", "The restaurant is in Kanda/Akihabara, about 35 minutes each way (Joban Line to Kita-Senju, then Hibiya Line to Akihabara). If everyone is tired, switch to a closer halal dinner or delivery.", "Halal"],
      ["8:30 PM", "Convenience-store breakfast", "Pick up water, fruit, yoghurt, bread and easy snacks near the Airbnb.", "Flexible"]
    ],
    tip: "Best arrival choice: private door-to-door transfer for a larger group, but ask in writing whether an age-appropriate baby seat is provided. The van takes you to the Airbnb door, so you do not need trains or a walk on arrival."
  },
  {
    number: "Day 02",
    date: "Sat · 28 Nov",
    title: "A gentle Ginza day",
    category: "tokyo",
    lede: "Ginza works well with a stroller: wide pavements, department-store lifts, nursing rooms and plenty of indoor breaks.",
    events: [
      ["8:30 AM", "Breakfast at the Airbnb", "Eat before leaving and pack one feed plus a full baby change.", "Easy start"],
      ["9:15 AM", "Train to Ginza", "3-minute walk to Kameari, then Joban Line to Kita-Senju and Hibiya Line to Ginza, about 35–45 minutes. Use station lifts even if the route is slightly longer.", "Transit"],
      ["10:00 AM–12:30 PM", "Ginza shopping loop", "GU, Onitsuka Tiger and nearby stores. Choose two priority shops; treat everything else as a bonus.", "Stroller-friendly"],
      ["1:00 PM", "Lunch at Tendon Itsuki", "Ginza INZ 1, 2F. It can queue and does not usually take reservations, so one adult can line up while the other settles the baby.", "Halal"],
      ["2:00 PM", "Prayer at Matsuya Ginza", "Rooftop prayer room with wudu facilities. Reconfirm same-day access and department-store hours.", "Prayer"],
      ["2:30–3:00 PM", "Feed & nappy reset", "Use Matsuya or another department store’s family facilities before continuing.", "Baby reset"],
      ["3:00–4:15 PM", "UNIQLO Ginza & coffee", "Explore a few floors, then pause at the café rather than trying to cover the whole building.", "Indoor"],
      ["After UNIQLO", "Dover Street Market Ginza", "Bought here on 28 Nov: a Palace Realtree cap and a BAPE x Dover Street Market Ginza T-shirt. DSMG is a few minutes from UNIQLO Ginza and stocks Palace, BAPE, Supreme and more across several floors.", "Bought"],
      ["4:30–5:30 PM", "Polène Ginza", "Allow queue time. One adult can browse while the other takes a quiet stroller loop.", "Shopping"],
      ["5:30–6:30 PM", "Unscheduled rest window", "Sit, feed or return early. This buffer protects the dinner plan.", "Rest"],
      ["6:30–8:00 PM", "Dinner at Gyumon Ginza", "Skipped on 28 Nov and moved to Monday 30 Nov. You also visited Don Quijote Ginza before going home.", "Moved"],
      ["8:00 PM", "Return to the Airbnb", "Skip extra shopping if the baby is overstimulated.", "Home"]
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
      ["8:00 AM", "Flea market group leaves", "The baby, her dad (and her mum if she stays) sleep in after the late night and join at lunch. Everyone else walks 3 minutes to Kameari Station. Ohi is far, about 1 hour 5–15 minutes by train with two changes (Hibiya/Yurakucho and Hamamatsucho), so a taxi is worth it if the baby is fussy. Bring cash and warm layers.", "Early start"],
      ["Morning", "Baby group rests at the Airbnb", "Sleep in, feed and pack a full change. Share live locations with the flea market group.", "Rest"],
      ["9:30–11:30 AM", "Ohi Racecourse Flea Market", "Tokyo's biggest flea market, at Oi Keibajo-mae Station (Tokyo Monorail). It is outdoors and cash-heavy. Use the carrier on the crowded rows. Check the organiser's page the night before for the date, hours (about 8:45 AM–2:15 PM) and any rain cancellation.", "Flea market", [{ label: "Ohi flea market info", url: "https://tokyocheapo.com/events/ohi-racecourse-flea-market/" }]],
      ["11:30 AM–12:15 PM", "Both groups head to Asakusa", "Flea market group: monorail to Hamamatsucho, walk to Daimon, then the Toei Asakusa Line straight to Asakusa, about 45 minutes. Baby group: leave the Airbnb at 11:30, Joban/Chiyoda Line to Kita-Senju, then the Tobu Skytree Line to Asakusa, about 30–35 minutes, or a taxi (roughly ¥3,500–4,500). Meet at Shunpudou.", "Transit"],
      ["12:15–1:30 PM", "Lunch at Shunpudou, then Zohor + Asar (jamak)", "Halal Wagyu Ramen & Beef Cutlet Shunpudou, 2-6-11 Asakusa, a few minutes from the station near Nakamise-dori. Listed as no pork and no alcohol, with a prayer space (mat and wudu sink): ask staff to show you, and pray Zohor then Asar together (jamak taqdim). Try the beef cutlet. Arrive by 12:30 to beat the Sunday queue, and reconfirm hours. Backup: Sushi Ken Asakusa (halal sushi, prayer space).", "Halal · Prayer", [{ label: "Shunpudou in Maps", url: "https://www.google.com/maps/search/?api=1&query=Shunpudou+Halal+Wagyu+Ramen+2-6-11+Asakusa+Taito+Tokyo" }]],
      ["1:30–3:00 PM", "Kaminarimon, Nakamise-dori & Sensoji", "Walk under the giant lantern gate, along the snack and souvenir street to the main hall and pagoda. Free entry; omikuji fortunes are about ¥100. Very crowded on Sundays, so use the carrier. Check snack ingredients for halal.", "Sight"],
      ["3:00–4:15 PM", "Choose one: Sumida River & Skytree view, or Kappabashi", "Walk to the riverside for the Tokyo Skytree view, or about 15 minutes to Kappabashi for Japanese knives, kitchenware and plastic food models (many shops close on Sundays, so check). Or simply rest in a café.", "Flexible"],
      ["4:30 PM", "Sensoji at dusk & Maghrib", "The temple is lit up after sunset and quieter. Pray Maghrib on time in a quiet corner, or at home with Isyak (jamak).", "Prayer"],
      ["5:00–6:15 PM", "Dinner at Asakusa Sushi Ken", "Halal-certified sushi at 2-11-4 Asakusa, about 1 minute from Asakusa Station Exit A1. Sunday dinner reportedly from 5:00 PM, but one listing says closed Sundays, so call 03-5246-6547 in the morning and ask about a table for 6 plus a baby. Alcohol is served to other diners. Backup: Naritaya (halal ramen) near Sensoji.", "Halal", [{ label: "Sushi Ken in Maps", url: "https://www.google.com/maps/search/?api=1&query=Asakusa+Sushi+Ken+2-11-4+Asakusa+Taito+Tokyo" }]],
      ["6:30 PM", "Head home", "Tobu Skytree Line from Asakusa to Kita-Senju, then the Joban/Chiyoda Line to Kameari, about 30 minutes. If the baby is tired, her group can skip dinner and go home earlier.", "Home"]
    ],
    tip: "If the flea market is cancelled, everyone has a slow morning and meets in Asakusa for lunch. Bring cash for the market, and dress warmly as it is outdoors. Akihabara was covered on arrival night."
  },
  {
    number: "Day 04",
    date: "Mon · 30 Nov",
    title: "Harajuku & Shibuya",
    category: "tokyo",
    lede: "Leave after the morning rush, start in Harajuku, shop your way down Cat Street to Shibuya, then halal lunch, prayer and Shibuya Sky at sunset. The family has their own easy options while the streetwear runs.",
    events: [
      ["11:00 AM", "Train to Harajuku", "Late start on the day. 3-minute walk to Kameari, then the Chiyoda Line straight to Meiji-jingumae (Harajuku) with no change, about 45 minutes. Meiji Shrine is skipped.", "Transit"],
      ["11:45 AM–12:30 PM", "Harajuku streetwear: Cat Street (Palace optional)", "You already have the Palace cap from DSMG, so Palace is optional. Walk down Cat Street towards Shibuya, browsing on the way. Family break nearby: Kiddy Land (toys, Sanrio, Ghibli) on Omotesando, or the free rooftop terrace at Tokyu Plaza Omotesando for sitting and feeding.", "Streetwear"],
      ["12:30–1:15 PM", "Shibuya streetwear: Supreme, Kith, BAPE, Stüssy", "At the bottom of Cat Street. Pick your must-haves so queues do not take over. Family break: the rooftop park at Miyashita Park (same building as Kith), or Shibuya Parco for the Pokémon Center and Nintendo Tokyo. Meet everyone at Miyashita Park at about 1:10 PM.", "Streetwear"],
      ["1:20–2:00 PM", "Lunch at Master Chicken", "Halal-certified casual lunch at 33-10 Udagawacho, B1F. Access may be awkward with a stroller.", "Halal"],
      ["2:10–3:00 PM", "Prayer, feed & indoor rest", "Taxi about 10 minutes to Tokyo Camii for Zohor + Asar (jamak), or use a suitable prayer space or family facility nearby. Keep this block protected.", "Reset"],
      ["3:00–3:20 PM", "Shibuya Crossing & Hachiko", "View once from street level; there is no need to repeat the crossing with a stroller.", "Icon"],
      ["3:30–5:00 PM", "Shibuya Sky", "Book a timed entry around sunset. Outdoor areas can close in bad weather; strollers must be stored, so bring the carrier.", "Book ahead", [{ label: "Book official ticket", url: "https://www.shibuya-scramble-square.com/sky/ticket/" }]],
      ["5:00–5:30 PM", "Ginza Line to Ginza", "Tokyo Metro Ginza Line straight from Shibuya to Ginza, about 16 minutes, no change. You already did Don Quijote in Ginza on Saturday, so MEGA Don Quijote Shibuya is optional (open 24 hours).", "Transit"],
      ["5:30–7:00 PM", "Dinner at Gyumon Ginza", "Halal wagyu yakiniku at 6-12-1 Ginza, B1F, moved here from Saturday. Reserve ahead for 6 plus a baby, and check whether the basement entrance has lift access. Reconfirm hours and payment.", "Halal", [{ label: "Gyumon in Maps", url: "https://www.google.com/maps/search/?api=1&query=Halal+Gyumon+Ginza+6-12-1+Ginza+Chuo+Tokyo" }]],
      ["7:30 PM", "Train home", "Hibiya Line from Ginza to Kita-Senju, then the Joban/Chiyoda Line to Kameari, about 35–45 minutes. After 7:30 the trains are calmer. Buy breakfast near the Airbnb.", "Home"],
      ["8:30–10:00 PM", "Pack & send 8 suitcases from 7-Eleven", "Pack the 8 suitcases, keep everything for 1–2 Dec in the Fuji bags, then take them to a 7-Eleven near Kameari Station by Yamato. Delivery: 12月2日 18時〜20時 (2 Dec, 6–8 PM), after you check in at about 4:30 PM, because a night drop-off is normally collected the next day. 7-Eleven only takes up to size 160 (length + width + height ≤ 160 cm, ≤ 25 kg); 24-inch cases are usually size 140–160 (about ¥2,210–2,530 each to Kyoto, minus ¥100 each for sending 2 or more together, so roughly ¥17,000–20,000 for 8). Show the Yamato PDF. Keep the receipt and message Steven the tracking number.", "Luggage"],
      ["10:00 PM", "Pack for Fuji", "Prepare the overnight bags and keep warm layers accessible. Leave at 7:45 AM tomorrow.", "Prep"]
    ],
    tip: "Most streetwear stores open around 11 AM. Reconfirm hours and release-day entry rules; Supreme, Palace and other limited drops can involve queues or lotteries. Share live locations so the family can meet you easily."
  },
  {
    number: "Day 05",
    date: "Tue · 1 Dec",
    title: "Tokyo to Fuji",
    category: "fuji",
    lede: "Take the highway bus from Tokyo Station to Kawaguchiko, collect the van after lunch, then keep the first afternoon light and local.",
    events: [
      ["7:45 AM", "Check out & travel to Tokyo Station", "3-minute walk to Kameari, Joban Line to Kita-Senju, then the JR Joban Line (Ueno-Tokyo Line) through to Tokyo Station, about 40–45 minutes. This avoids the long underground walk from Otemachi. It is weekday rush hour, so use the lifts. Carry only overnight bags, because the big suitcases are forwarded to Kyoto by Yamato.", "Travel"],
      ["9:20–9:50 AM", "Find the highway bus terminal", "The JR Bus Expressway Bus Terminal is on the Yaesu south side. Reviewers say it is hard to find, so arrive 30 minutes early with the Klook voucher on your phone.", "Early arrival"],
      ["9:50–11:50 AM", "Highway bus to Kawaguchiko", "Bus 0115-01, about 2 hours, 6 adults, one Klook order (ref FSS898620). Seats 2A–2D and 3C–3D. Suitcases go in the lower hold. Traffic can add time, so keep the baby feed ready.", "Booked"],
      ["11:50 AM–12:30 PM", "Lunch near the station", "The Lawson is right outside Kawaguchiko Station. Eat nearby, and ask the Airbnb host about early bag drop before check-in.", "Reset"],
      ["12:30–1:15 PM", "Collect rental car", "Toyota Fujikawaguchiko Shop, a 7-minute walk from the station, open 8:00 AM to 8:00 PM. One-way plan: return it at the Toyota Mishima Shinkansen Ext. shop at 12:30 PM tomorrow. Take the brother's passport with a Narita landing stamp, International Driving Permit and Malaysian licence. W2 class, infant seat, no winter tyres. Reservation 99951151400, ¥36,190. Roslina is the renter and card holder, so she comes to the counter with her passport and card. Register the brother as the driver before signing, and add the Double Protection Package (¥1,650).", "Child seat required", [{ label: "Reserve Toyota car", url: "https://rent.toyota.co.jp/eng/reservation/index01.aspx" }, { label: "First-time rental guide", url: "https://rent.toyota.co.jp/eng/guide/" }]],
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
    lede: "A slow morning, coffee and a quick Fuji photo at Lawson Kawaguchiko, drive the van to Mishima, return it by 12:30 and take Hikari 713 at 1:46 PM to Kyoto.",
    events: [
      ["Morning", "Sleep in, slow breakfast & pack", "Honcho Street and Chureito Pagoda are skipped: you already have your Fuji photos. Pack the overnight bags and load the car.", "Easy"],
      ["9:15 AM", "Check out", "Checkout is by 10:00, so leaving at 9:15 is fine. Check that nothing is left behind.", "Checkout"],
      ["9:30–9:50 AM", "Lawson Kawaguchiko: coffee & Fuji photo", "Grab a Lawson coffee (Machi Café) and take the Fuji-behind-Lawson photo from the pavement or designated spot. It is a customer car park and gets busy, so keep it quick and never stop on the road; Aidil can stay with the car.", "Quick stop"],
      ["10:30 AM–12:00 PM", "Drive to Mishima", "Left Fuji at about 10:30. About 1 hr 15 min–1 hr 30 min. Insert the ETC card before leaving; tolls are paid at the return counter. Only Aidil drives. Refuel near the Toyota Mishima shop before returning.", "Drive"],
      ["12:30 PM", "Return the van at Mishima", "Toyota Mishima Shinkansen Ext. shop, due back at 12:30 PM. Aim to return it by about 12:00 to keep a buffer for the 1:46 PM train. Allow time for inspection and repacking.", "Car return"],
      ["12:30–1:30 PM", "Walk to Mishima Station & buffer", "The Toyota shop is on the Shinkansen (north) side, a few minutes from the station. Lunch is in Kyoto, so just grab snacks and drinks for the train (especially for the baby) and be at the platform by about 1:30.", "Buffer"],
      ["1:46–3:37 PM", "Hikari 713 Mishima → Kyoto", "About 1 h 51 min. Reserved ordinary car, 6 adults, Klook order 5603694494 (RM 1,767.49), QR boarding. Car 13, seats 3A–3C and 4A–4C, reservation 2931. Platform 5.", "Booked", [{ label: "Check trains", url: "https://smart-ex.jp/en/" }]],
      ["3:40–4:00 PM", "Zohor + Asar (jamak) at Kyoto Tower", "Asar ends at Maghrib (about 4:45 PM), so pray first. The Kyoto Tower prayer space is about 2 minutes on foot from the Central Exit, opposite the station. Pray Zohor then Asar together (jamak ta'khir).", "Prayer"],
      ["4:00–5:00 PM", "Late lunch near Kyoto Station", "Halal options: Gyumon Kyoto Station (halal wagyu ramen & gyukatsu), 5W Kyoto Station (halal wagyu burgers, about 5–6 minutes on foot, Hachijo side), or Café Le Temps at Hotel Granvia, right at the Central Gate with certified halal menus (11 AM–11 PM), easiest with the suitcases. Reconfirm hours.", "Halal", [{ label: "Gyumon Kyoto Station", url: "https://autoreserve.com/en/restaurants/zetJB2rN9o7h5EJHMzry" }, { label: "5W Kyoto Station", url: "https://www.tablecheck.com/5wkyotostation" }]],
      ["5:00–5:45 PM", "Kyoto Station → Kyoto Airbnb", "Light load today: only two suitcases and the stroller, because the rest is forwarded by Yamato. Host's recommended route: JR from Kyoto Station platform 2 or 3 one stop to Yamashina (山科), then the subway Tozai Line one stop to Misasagi (御陵). Take Exit 3 and the lift to the ground, turn left and walk straight about 10 minutes (Lawson by the station, a 7-Eleven after about 5 minutes, then a bamboo patch, then the house). The host says not to follow Google Maps for this walk. Or two taxis from the Kyoto Station rank (about 20 minutes, roughly ¥3,000–3,500 per car) if it is cold, raining or everyone is tired. Door code and Wi-Fi are in the host's House Guide PDF.", "Flexible"],
      ["5:45 PM", "Kyoto check-in", "Check-in opens at 3:00 PM. The 8 Yamato suitcases arrive today with no time slot (the real 12-digit tracking numbers are on the customer copies of the shipping forms, not the 7-Eleven receipt); Steven's staff may receive them in the morning. If there is a missed-delivery slip (不在票), request redelivery for this evening.", "Check-in"],
      ["7:00 PM", "Light dinner & early night", "After the late lunch, keep dinner light (snacks or takeaway). Pray Maghrib and Isyak together (jamak). Tomorrow starts at 6:45 AM for Fushimi Inari.", "Rest"]
    ],
    tip: "Plan: one-way van to Mishima, then Hikari 713 at 1:46 PM. If the drive runs late, the next Hikari 717 leaves at 3:46 PM, and the Klook ticket is changeable. Fall back to the Fujikyu highway bus if the weather or roads look bad."
  },
  {
    number: "Day 07",
    date: "Thu · 3 Dec",
    title: "Arashiyama bamboo & Fushimi Inari",
    category: "kyoto",
    lede: "Bamboo Grove first while it is still quiet, Togetsukyo and halal lunch with a prayer room in Arashiyama, then Fushimi Inari's torii gates in the afternoon, and an evening walk through Higashiyama with halal dinner in Gion.",
    events: [
      ["Before 7:45 AM", "Subuh & breakfast", "Kyoto Subuh is about 5:30 AM. Pack the carrier, a feed and warm layers.", "Easy start"],
      ["7:45–9:00 AM", "Train to Arashiyama", "On the day the Tozai Line was packed with the 8 AM commuter rush; it eases after Karasuma-Oike. Walk 10 minutes to Misasagi (Exit 3), subway Tozai Line straight to Nijo (二条), then the JR Sagano Line to Saga-Arashiyama (嵯峨嵐山), about 35–40 minutes, roughly ¥500 per adult on Suica. Lifts at Nijo.", "Train"],
      ["9:12–9:50 AM", "Arashiyama Bamboo Grove (竹林の小径)", "Arrived 9:12, just ahead of the main crowds (from about 9:30–10:00). Go straight in and take photos at the far end towards Okochi Sanso, which is quieter; point the camera upward for people-free shots. The main path is paved. Optional: Okochi Sanso at the far end (about ¥1,000, includes matcha and a sweet) is much calmer.", "Bamboo"],
      ["10:00–11:00 AM", "Togetsukyo Bridge, riverside & matcha", "Autumn leaves may still be out. Coffee and matcha: % Arabica Kyoto Arashiyama by the river (famous latte, expect a short queue), and matcha lattes and matcha soft-serve along the main street towards the station. Drinks are usually fine; check sweets for ゼラチン and 洋酒. The riverside upstream is calmer than the bridge.", "Coffee & matcha"],
      ["11:00–11:20 AM", "Kimono Forest", "The colourful pillars at Randen Arashiyama station, a quick flat stop.", "Easy"],
      ["11:30 AM–1:00 PM", "Lunch at Yoshiya Arashiyama & baby rest", "Halal-certified options plus a prayer room and wudu facilities: pray Zohor and Asar together (jamak). Take your time here: it is the baby's main rest and feed of the day. Reserve and reconfirm ahead.", "Halal + prayer"],
      ["1:15–2:00 PM", "Train to Fushimi Inari", "JR Sagano Line from Saga-Arashiyama to Kyoto (about 15 minutes), then the JR Nara Line to Inari (稲荷), 2 stops (about 5 minutes), roughly ¥400 per adult. Inari Station is right in front of the shrine gate.", "Train"],
      ["2:00–3:30 PM", "Fushimi Inari Taisha (伏見稲荷大社)", "Free. The lower gates are crowded in the afternoon, but it thins out quickly once you climb: walk the Senbon Torii and go as far as everyone likes (the Yotsutsuji viewpoint is about 30–40 minutes up). Steps all the way: carrier only, leave the stroller folded at the bottom. Light fades around 4:30. On the way back down, the shop street outside the gate sells matcha soft-serve and drinks.", "Torii gates"],
      ["3:45–4:30 PM", "Home", "Walk to Keihan Fushimi-Inari Station, Keihan Main Line to Sanjo-Keihan, then the Tozai Line to Misasagi, about 35–40 minutes, roughly ¥500. Two taxis (about 20 minutes, roughly ¥2,500–3,000 each) if everyone is tired.", "Home"],
      ["4:30–5:15 PM", "Rest", "Feed the baby and warm up. Pray Maghrib (about 4:45) at the house.", "Rest"],
      ["5:15–5:30 PM", "Tozai Line to Higashiyama", "Misasagi to Higashiyama (東山), about 5 minutes, roughly ¥260.", "Subway"],
      ["5:30–7:00 PM", "Higashiyama evening walk", "Calmer after the day crowds, with lanterns on. Route: Gion Shirakawa canal (白川), Hanami-koji (花見小路), Yasaka Shrine (八坂神社), the quiet stone lanes of Ishibe-koji and Nene-no-michi, then Yasaka Pagoda (八坂の塔) and Ninenzaka/Sannenzaka (二年坂・三年坂). Shops there close around 5–6 PM, but the streets are prettiest at dusk. Slopes and stone steps: carrier rather than stroller. Matcha stops: Starbucks Kyoto Ninenzaka Yasaka Chaya, in a 100-year-old townhouse with tatami rooms (matcha latte), and Gion Tsujiri for matcha soft-serve and parfaits. Check closing times; drinks are usually fine, check sweets for ゼラチン and 洋酒.", "Old Kyoto & matcha"],
      ["7:00–8:00 PM", "Dinner at Halal Wagyu Ramen Shinjuku-tei Gion", "Halal-certified with a prayer room and wudu area: pray Isyak there (or Maghrib + Isyak together if you did not pray at home). Reserve on TableCheck and reconfirm hours.", "Halal + prayer", [{ label: "Shinjuku-tei Gion booking", url: "https://www.tablecheck.com/shinjukutei-gionkyoto" }]],
      ["8:00–8:30 PM", "Home & pack for Osaka", "Keihan Line from Gion-Shijo one stop to Sanjo-Keihan, then the Tozai Line to Misasagi; or two taxis (about 15 minutes). Pack tonight: taxis to JR Yamashina leave at 9:30 tomorrow.", "Home"]
    ],
    tip: "Order chosen for crowds: the Bamboo Grove is best early, while at Fushimi Inari you escape the crowds by climbing. No rental car needed today; every leg is a short train ride."
  },
  {
    number: "Day 08",
    date: "Fri · 4 Dec",
    title: "Kyoto to Osaka",
    category: "transit",
    lede: "Uber to JR Yamashina, the Special Rapid straight to Osaka, taxis to the Airbnb and an early luggage drop at 12:00, then halal lunch, an easy afternoon and check-in at 4 PM.",
    events: [
      ["8:00 AM", "Slow breakfast & final pack", "Repack feeds, nappies and one change of clothes in the day bag. Leave the Kyoto annex tidy and follow the host's check-out instructions for the key.", "Easy start"],
      ["9:30 AM", "Check out & Uber to JR Yamashina", "Uber booked for 9:30 (after the morning commuter rush) from the house to JR Yamashina Station. Remember the parcel: the Kyoto host is sending the item we left behind to the Osaka Airbnb.", "Taxi"],
      ["~10:00 AM", "JR Special Rapid Yamashina → Osaka", "新快速 towards 大阪, stayed on one stop past Shin-Osaka to JR Osaka Station (cheaper taxis from there). Arrived early.", "Train"],
      ["~11:30 AM–12:00 PM", "Taxis Osaka Station → Osaka Airbnb", "From the South Exit (南口) or Sakurabashi taxi ranks. Show drivers 大阪市大正区泉尾1-18-25. About 15–20 minutes, roughly ¥2,500–3,000 per car.", "Taxi"],
      ["12:00 PM", "Drop the luggage at the Airbnb", "Early luggage drop at 12:00; full check-in is from 4:00 PM. Keep passports, valuables and baby essentials with you.", "Luggage"],
      ["12:30–2:00 PM", "Lunch at Halal Ramen Naniwaya, Zohor + Asar (jamak)", "2-7-22 Nishi-Shinsaibashi (Amerikamura area), certified halal ramen plus a wagyu yakiniku rice bowl, with a prayer space for customers. Weekday lunch is about 12:00–15:00. Metro from Taisho to Shinsaibashi, about 10 minutes, then a short walk.", "Halal + prayer"],
      ["2:00–3:00 PM", "Shinsaibashi-suji (心斎橋筋)", "The covered shopping arcade (rain-proof): UNIQLO, GU, sneaker shops, drugstores and Don Quijote. Bring passports for tax-free.", "Shopping"],
      ["3:00–4:15 PM", "Walk west to Orange Street (立花通り, Horie)", "About 10–15 minutes on foot, passing through Amerikamura. Calm boutiques, select and sneaker shops, vintage, furniture and cafés; Horie Park nearby for a baby break. Look for jackets, trousers or a bag rather than more tees.", "Boutiques"],
      ["4:30 PM", "Osaka check-in", "Metro from Nishi-Ohashi (西大橋) 2 stops to Taisho (大正), about 5 minutes, or a short taxi. Lockbox code from Tatsu. Feed the baby and rest.", "Check-in"],
      ["6:30 PM", "Simple dinner & early night", "Easy food near the Airbnb. Pray Maghrib + Isyak together (jamak).", "Rest"]
    ],
    tip: "Parcel from Kyoto: ask for delivery on Sat 5 Dec, 19:00–21:00 (cash on delivery) to 大阪市大正区泉尾1-18-25, host phone 06-7220-3598. It must arrive before you leave at 5 AM on 7 Dec."
  },
  {
    number: "Day 09",
    date: "Sat · 5 Dec",
    title: "An easy Osaka day",
    category: "osaka",
    lede: "One main Osaka sight, a halal-checked lunch, a long reset, then the Shinsaibashi shopping street and Dotonbori at dusk.",
    events: [
      ["9:00 AM", "Slow breakfast at the Airbnb", "Review energy and weather before choosing the plan.", "Flexible"],
      ["10:30 AM–12:30 PM", "Osaka Castle Park", "Park and exterior views are easier with a baby than queueing inside. Paths are long but stroller-friendly.", "Main sight"],
      ["12:30–2:30 PM", "Lunch, prayer & baby reset", "No Osaka restaurant has been shortlisted yet, so confirm a halal-friendly option the night before.", "Plan ahead"],
      ["2:45–5:30 PM", "Shinsaibashi-suji shopping, then Dotonbori", "The family wants to shop here, so this is a planned stop. Go to Shinsaibashi Station and walk the covered arcade south (about 600 m), taking breaks in the shops. Finish at the canal and neon signs of Dotonbori around dusk. Saturday is packed, so use the carrier, agree a meeting point in case you get separated, and split into two groups if needed.", "Planned"],
      ["6:30 PM", "Easy dinner", "Choose takeaway or a reservable place near the Airbnb rather than queueing in a crowd.", "Low pressure"]
    ],
    tip: "Do not add Nara or Kyoto on top of this. Osaka is the final base, so keep the trip's pace gentle."
  },
  {
    number: "Day 10",
    date: "Sun · 6 Dec",
    title: "Amerikamura & Horie",
    category: "osaka",
    lede: "Last full day, and tomorrow's taxis come at 5 AM. A slow morning, then an afternoon of thrift and street culture in Amerikamura and Horie, an early dinner and an early night.",
    events: [
      ["9:00 AM", "Slow breakfast", "No rush. Most Amemura shops open around 11–12.", "Flexible"],
      ["11:00–11:30 AM", "Metro to Shinsaibashi", "Osaka Metro Nagahori Tsurumi-ryokuchi Line from Taisho to Shinsaibashi (about 10–12 minutes), then a 5-minute walk west to Amerikamura. Two taxis (about 15 minutes) if everyone is tired.", "Metro"],
      ["11:30 AM–1:00 PM", "Amerikamura (アメリカ村)", "Start at Triangle Park (三角公園), see the Peace on Earth mural and the mini Statue of Liberty, then thrift: 2nd STREET, RAGTAG and small vintage shops for used Japanese and US brands (check tags and condition; usually no returns). Big Step mall for a warm break. Narrow, busy streets on Sundays: carrier rather than stroller.", "Thrift & street culture"],
      ["1:00–2:15 PM", "Halal lunch, Zohor + Asar (jamak) & baby reset", "Namba and Shinsaibashi have several halal restaurants: pick one with a prayer space on Halal Gourmet Japan and reconfirm hours. Takoyaki around Triangle Park is not halal-certified.", "Halal + prayer"],
      ["2:15–4:00 PM", "Horie & Orange Street (堀江・立花通り)", "Just west of Amemura: calmer boutiques, sneaker and select shops, and cafés. Good for a coffee or matcha stop.", "Boutiques"],
      ["4:00–5:00 PM", "Back to the Airbnb", "Metro from Shinsaibashi (or Nishi-Ohashi) back to Taisho, or two taxis. Buy breakfast and snacks for tomorrow's early train on the way.", "Home"],
      ["6:00 PM", "Early dinner", "Eat early and keep it simple. Pray Maghrib + Isyak together (jamak).", "Early night"],
      ["7:00–8:30 PM", "Pack & set out clothes", "Pack everything tonight. Keep passports, tax-free receipts, feeds, nappies and one change of clothes in the cabin bag, and charge phones. Be asleep by 9:00 PM.", "Departure prep"]
    ],
    tip: "Confirm tomorrow's 5:00 AM taxis to Shin-Osaka tonight (Tatsu or the GO app). Shinkansen and Narita Express seats are already booked on Klook. Bring passports for tax-free shopping today."
  },
  {
    number: "Day 11",
    date: "Mon · 7 Dec",
    title: "Osaka to Tokyo to home",
    category: "transit",
    lede: "Taxi to Shin-Osaka, the 6:33 AM Nozomi to Tokyo, the 10:03 Narita Express, then the 1:50 PM flight to Shanghai, an overnight connection and MU8591 at 00:10, landing at KLIA at 6:00 AM on 8 Dec. Both trains are booked on Klook, and you reach Narita at about 10:54 AM.",
    events: [
      ["4:15 AM", "Wake up", "Feed the baby, dress and do a last check of the Airbnb. Checkout is before 10:00, so leaving early is fine; follow the host's key and lockbox instructions.", "Early start"],
      ["5:00 AM", "Klook private transfer to Shin-Osaka", "Booked on Klook, order RJX060731: 2 private cars (Group of 1–6 each, RM 611.58 total), Osaka City to Shin-Osaka Station, pickup 5:00 AM. Confirmed by Klook with the operator: Car 1 takes 3 adults + the baby on a lap (green-plate commercial vehicle, so no child seat needed), 5 suitcases and the stroller; Car 2 takes 3 adults and 5 suitcases. Drivers message on WhatsApp before 11 PM on 6 Dec, so keep WhatsApp on that evening. Operator +81 90-8780-9888. About 20–25 minutes, so at Shin-Osaka by about 5:25–5:30. Take everything, since the next bag drop is at Narita.", "Booked"],
      ["5:30–6:20 AM", "Subuh prayer at Shin-Osaka", "Osaka Subuh begins at about 5:25 AM, after you leave the Airbnb. Pray at Shin-Osaka Station in a quiet corner with a portable mat, then head to the Shinkansen gates by about 6:15.", "Prayer"],
      ["6:33–8:57 AM", "Shinkansen Nozomi 68 Shin-Osaka → Tokyo", "Booked on Klook: reserved ordinary car, 6 adults, Car 4 seats 5A–C and 6A–C, QR-code boarding. About 2 h 24 min. Feed the baby on the train.", "Booked"],
      ["9:00–10:03 AM", "Tokyo Station → Narita Express 15", "You have about 66 minutes. Use the lifts to the Narita Express platform. Your Klook slips may need a QR scan at a JR East machine for the basic fare ticket, so follow the voucher's how-to-use notes and allow 10 minutes. Board car 10 at 10:03: seats 1-A to 1-D, 2-C and 2-D.", "Booked"],
      ["10:54–11:15 AM", "Narita check-in & bag drop", "The train reaches Narita Terminal 2-3 at 10:54. MU524 departs Narita Terminal 2 at 1:50 PM per your booking. Ask for bags tagged through to KUL and for both boarding passes (MU524 and MU8591). Do the tax-free departure steps first if you bought tax-free goods.", "Check-in"],
      ["11:15 AM–12:45 PM", "Zohor + Asar (jamak), feed & nappy", "Use the airport prayer room after bag drop. Tokyo Zohor is about 11:30 AM, so pray Zohor then Asar together (jamak taqdim) before boarding.", "Prayer + reset"],
      ["1:50–4:30 PM", "Flight Tokyo → Shanghai", "Lands at 4:30 PM Shanghai time. Asar is already done with the jamak, so just rest and feed the baby.", "Flight"],
      ["4:30 PM–12:10 AM", "Shanghai transit (about 7 h 40 min)", "Rescheduled: the old 45-minute connection is gone. Stay airside in Pudong T1 international transfer if your bags are tagged through and you hold both boarding passes. If not, use the transfer desk; Shanghai Airlines check-in (economy counters H01–H13, J01–J13, L01–L26, M15–M22) closes at 23:20. Find a quiet spot near the gate for the baby, eat dinner, and pray Maghrib + Isyak together (jamak) at about 5:00–6:30 PM.", "Long layover"],
      ["12:10–6:00 AM (8 Dec)", "Flight MU8591 Shanghai → KLIA", "MU8591, operated by Shanghai Airlines as FM863. Departs Pudong T1 at 00:10 on Tue 8 Dec and lands at KLIA T1 at 6:00 AM. Pray Subuh at the KLIA surau after landing, before sunrise at about 7:10.", "Flight"]
    ],
    tip: "If the Shinkansen runs late, the Narita Express is the next thing to slip. A later Narita Express usually leaves about 30 minutes after, and would still get you to Narita by about 11:30. Ask Narita check-in to tag bags through to KLIA and to print the MU8591 boarding pass too."
  }
];

const photo = id => `https://unsplash.com/photos/${id}/download?force=true&w=1200`;

const dayImages = [
  { id: "5tQvtADmmyg", alt: "Interior architecture at Kuala Lumpur International Airport", label: "KLIA · the journey begins" },
  { id: "8Tlrh8aPFw0", alt: "Shinjuku streets illuminated at night", label: "Shinjuku · first night" },
  { id: "DcklCt6hau8", alt: "Ginza avenue with pedestrians and city traffic", label: "Ginza · shopping day" },
  null,
  { id: "keRAW9X0OlM", alt: "Shibuya Crossing illuminated by signs at night", label: "Shibuya · city lights" },
  { id: "J_7o0_1S-PM", alt: "Mount Fuji reflected in Lake Kawaguchi", label: "Kawaguchiko · Fuji arrival" },
  { id: "EylXr_kvBFU", alt: "Chureito Pagoda with Mount Fuji in the distance", label: "Fujiyoshida · early Fuji views" },
  { id: "HmNssAygTlw", alt: "Path beneath tall bamboo in Arashiyama", label: "Arashiyama · bamboo and river" },
  { id: "Qiw63GpWN6w", alt: "Traditional wooden buildings along a quiet Kyoto street", label: "Kyoto · last morning" },
  { id: "hM6BYCsEFkA", alt: "White walls and ornate roofs of Osaka Castle", label: "Osaka · castle park" },
  { id: "QXcQ99G1PSw", alt: "Neon signs reflected in the Dotonbori canal at night", label: "Osaka · a spare day" },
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
    summary: "Wide pavements, flagship shops, cafés and department-store baby rooms make this the easiest shopping district for the group.",
    note: "Best match: Day 02. Add Dover Street Market Ginza at 6-9-5 Ginza for multi-brand streetwear, then use Matsuya or another department store as the reset base."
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
    note: "Not in the plan. Add it on a spare Tokyo day, after lunch, and stay for dusk if everyone is comfortable."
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
    id: "streetwear-loop",
    name: "Shibuya streetwear loop",
    region: "tokyo",
    kinds: ["planned", "rain"],
    image: "umxLHwRtAfQ",
    alt: "Busy fashion and shopping street in Harajuku",
    time: "2–3 hours",
    access: "Compact shops; expect queues",
    summary: "Start at Kith Tokyo in Miyashita Park, then walk through Jinnan for Stüssy Shibuya and Supreme Shibuya before finishing at BAPE Shibuya.",
    note: "Addresses: Kith, 6-20-10 Jingumae; Stüssy, 1-14-5 Jinnan; Supreme, 1-18-2 Jinnan; BAPE, 13-17 Udagawacho. For another half-day, add Palace Tokyo plus Supreme and Stüssy Harajuku."
  },
  {
    id: "meiji",
    name: "Meiji Jingu and Harajuku",
    region: "tokyo",
    kinds: ["spare"],
    image: "uw2g-yJTvIU",
    alt: "Traditional wooden architecture at Meiji Jingu",
    time: "2–3 hours",
    access: "Long gravel approach",
    summary: "A calm forest shrine beside energetic Harajuku. Visit the shrine first, then decide whether the shopping streets feel manageable.",
    note: "Good spare-time choice near Shibuya. A carrier is smoother than a stroller on gravel."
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
    kinds: ["spare"],
    image: "HmqChFEBNXc",
    alt: "Path through orange torii gates at Fushimi Inari",
    time: "1.5–3 hours",
    access: "Carrier beyond lower shrine",
    summary: "Walk only the lower torii-gate loop for the signature atmosphere; there is no need to climb the full mountain.",
    note: "Strong Day 07 option before 8 AM or late afternoon, or a quick early stop before leaving Kyoto on Day 08. Avoid the midday crowd."
  },
  {
    id: "gion",
    name: "Gion and Hanamikoji",
    region: "kyoto",
    kinds: ["spare"],
    image: "Qiw63GpWN6w",
    alt: "Traditional wooden buildings along a quiet Kyoto street",
    time: "1–2 hours",
    access: "Mostly flat streets",
    summary: "Traditional streets are most atmospheric around late afternoon, especially when combined with the Shirakawa canal rather than a rushed attraction list.",
    note: "Respect private property and no-photo signs. Do not photograph geiko or maiko without permission."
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
    kinds: ["spare"],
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
    kinds: ["spare"],
    image: "QXcQ99G1PSw",
    alt: "Neon signs reflected in the Dotonbori canal at night",
    time: "2–3 hours",
    access: "Flat but very crowded",
    summary: "The canal, signs and surrounding streets deliver classic Osaka energy, best seen before the late-evening crowds build.",
    note: "Best match: Day 09 or 10 around dusk. Use the carrier and confirm a halal meal beforehand."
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
  "Complete Visit Japan Web and save the arrival QR code",
  "Set up the eSIM, offline maps and digital Suica",
  "Prepare an arrival cash buffer and coin pouch",
  "Message the Narita van operator (Klook UYX696452) to arrange a rear-facing baby seat for the 7-month-old, and ask where the driver meets you",
  "Book the Tokyo Station to Kawaguchiko highway bus on Klook for 1 Dec (about 9:50 AM, 6 adults)",
  "Book Shibuya Sky timed entry",
  "Choose priority streetwear stores and check release-day rules",
  "Reserve Gyumon Ginza (Mon 30 Nov) and Yoshiya Arashiyama (Thu 3 Dec lunch) and Shinjuku-tei Gion Kyoto (Thu 3 Dec dinner, optional)",
  "Confirm Airbnb luggage storage, cot and Yamato acceptance",
  "Check the Klook emails for the 7 Dec Nozomi 68 and Narita Express 15 vouchers, and save every QR code offline",
  "Pack carrier, compact stroller, rain cover, tissues and hand towel",
  "Check prayer times, weather, market status and restaurant hours",
  "Return rescheduled to MU8591 (FM863), Shanghai 00:10 → KLIA 6:00 AM on 8 Dec: arrange the KLIA pickup for about 7:00 AM on 8 Dec and pack an overnight transit kit for the baby",
  "Confirm the infant's ticket name matches her passport (the name-change request was cancelled)",
  "Confirm the infant does not count towards the 6-guest limit at the Tokyo and Kyoto Airbnbs",
  "Decide on any Airbnb changes before the cancellation deadlines: Tokyo 20 Nov, Fuji 24 Nov, Kyoto 25 Nov, Osaka 27 Nov",
  "Save all 7 Visit Japan Web QR codes offline (one per traveller) on two devices",
  "Check the Shanghai arrival-card rule for airside transit on the China NIA site",
  "7 Dec Shin-Osaka transfer confirmed (Klook RJX060731, 2 cars, 5:00 AM, 5 suitcases each, stroller in Car 1, baby on lap): watch WhatsApp for the drivers before 11 PM on 6 Dec; tell Tatsu no taxis are needed",
  "Book the 4 Dec taxis from the Kyoto Airbnb to JR Yamashina for about 9:30 AM (same group, luggage and infant seat); use the Osaka Station taxi rank on arrival",
  "Ask the Osaka host (Tatsu) to confirm early luggage drop-off on 4 Dec at about 11:15 AM",
  "Message the Fuji, Tokyo and Kyoto hosts about van parking and Yamato forwarding of the big suitcases"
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

const dayShort = ["KLIA", "Tokyo", "Ginza", "Flea+Asakusa", "Harajuku", "Fuji", "To Kyoto", "Bamboo+Inari", "To Osaka", "Osaka", "Amemura", "Home"];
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
