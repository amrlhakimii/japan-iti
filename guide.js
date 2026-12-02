/* Day-by-day "how to get around" + solat plan. Index matches `days` in script.js.
   Times and costs are planning estimates: confirm in Google Maps / Navitime / Muslim Pro on the day. */
const dayGuide = [
  { // Day 00 · Thu 26 Nov
    legs: [
      ["Home → KLIA Terminal 1", "Private MPV / e-hailing", "6 adults and a baby will not fit one car. Book a 7-seater or two cars. KLIA Ekspres from KL Sentral (about 30 min) is the backup."]
    ],
    solat: [
      "Maghrib + Isyak: pray them together (jamak taqdim) at home before leaving, or at the KLIA1 surau after check-in. KL Maghrib is about 7:10 PM and Isyak about 8:20 PM.",
      "Subuh falls in Shanghai after landing, about 5:00 AM Shanghai time."
    ]
  },
  { // Day 01 · Fri 27 Nov
    legs: [
      ["KLIA → Shanghai Pudong", "Flight MU8584", "At check-in ask for bags to be tagged all the way to Narita. Confirm the transfer rules for the connection."],
      ["Shanghai T1 → Narita T2", "Flight MU523", "Stay in Terminal 1 for the whole connection. Keep a feed, nappies and a change of clothes in the cabin bag."],
      ["Narita T2 → Kameari (Airbnb)", "Pre-booked private van (about 1 hour)", "Klook booking UYX696452 with Deren International, pickup after MU523 lands at 12:50. The driver waits 90 minutes free. Confirm a rear-facing baby seat and the meeting point with the operator."],
      ["Airbnb arrival", "Van drops you at the door", "3-20-4 Kameari, Katsushika City, Tokyo 125-0061. No train or walk needed. Kameari Station is a 3-minute walk (220 m) away. Follow the host's key or lockbox instructions."]
    ],
    solat: [
      "Subuh (about 5:00 AM Shanghai time): pray at the gate area on a travel prayer mat, before sunrise at about 6:30.",
      "Zohor + Asar: jamak at the Narita prayer room before the van. Tokyo Zohor is about 11:30 AM; Asar runs until about 4:30 PM, so you have time.",
      "Maghrib + Isyak: jamak at the Airbnb after about 6:00 PM, or Maghrib on arrival (about 4:30 PM) and Isyak later."
    ]
  },
  { // Day 02 · Sat 28 Nov
    legs: [
      ["Airbnb → Ginza", "Walk to Kameari, Joban Line to Kita-Senju, then Hibiya Line to Ginza", "The Airbnb is a 3-minute walk (220 m) from Kameari Station. About 35–45 min door to door with one change at Kita-Senju. Most Kameari trains run straight onto the Chiyoda Line, so there is usually no change at Ayase. Staying on to Hibiya Station also works: it is linked underground to Ginza. Use station lifts. Taxi roughly ¥5,000–7,000 per car."],
      ["Inside Ginza", "Walk", "Everything in the plan (shops, Tendon Itsuki, Matsuya, UNIQLO, Polène, Gyumon) is within about 10 minutes on foot. Do not take trains inside Ginza."],
      ["Ginza → Airbnb", "Hibiya Line to Kita-Senju, then Joban/Chiyoda Line to Kameari (about 35–45 min)", "Leave Gyumon by 8:00 PM and avoid a late crowded train."]
    ],
    solat: [
      "Subuh: pray at the Airbnb before breakfast. Sunrise is about 6:30 AM.",
      "Zohor + Asar: jamak at the Matsuya Ginza rooftop prayer room at about 2:00 PM (Zohor about 11:30, Asar about 14:10). Pray Zohor first, then Asar.",
      "Maghrib + Isyak: jamak at the Airbnb after dinner, about 8:30 PM (jamak ta'khir). Maghrib is about 4:30 PM and Isyak about 6:00 PM."
    ]
  },
  { // Day 03 · Sun 29 Nov
    legs: [
      ["Airbnb → Ohi Racecourse (Oi Keibajo-mae)", "Chiyoda Line to Hibiya, walk to JR Yurakucho, JR to Hamamatsucho, then Tokyo Monorail", "The Airbnb is a 3-minute walk (220 m) from Kameari Station. About 1 hr 5 min–1 hr 15 min door to door with two changes. Taxi is roughly ¥8,000–10,000 per car via the expressway, so use it only if needed. Check route lifts."],
      ["Ohi → Asakusa", "Monorail to Hamamatsucho, walk to Daimon, then Toei Asakusa Line", "About 45 min. Daimon is a short walk from Hamamatsucho. Check lifts."],
      ["Asakusa Station → Sensoji → river or Kappabashi", "Walk", "Sensoji is about 5 min from the station. Sumida River is 5 min; Kappabashi about 15 min."],
      ["Baby group: Airbnb → Asakusa", "Joban/Chiyoda Line to Kita-Senju, then Tobu Skytree Line, or taxi", "Leave at about 11:30 AM. About 30–35 min by train; taxi roughly ¥3,500–4,500 (about 8 km). Meet at Shunpudou for lunch."],
      ["Asakusa → Airbnb", "Tobu Skytree Line to Kita-Senju, then Joban/Chiyoda Line to Kameari", "After dinner at Sushi Ken, about 6:30 PM. About 30 min, then the 3-minute walk. Sunday, so no rush hour."]
    ],
    solat: [
      "Subuh: before leaving, about 5:00-6:30 AM.",
      "Zohor + Asar: jamak taqdim at lunch at Shunpudou (2-6-11 Asakusa), about 12:30 PM. It lists a prayer space with a mat and wudu sink, so ask staff. Reconfirm before you go.",
      "Maghrib: about 4:30 PM at Sensoji, or at Sushi Ken if they have a prayer space. Isyak at the Airbnb (jamak ta'khir) after dinner."
    ]
  },
  { // Day 04 · Mon 30 Nov
    legs: [
      ["Airbnb → Harajuku (Meiji-jingumae)", "Chiyoda Line straight from Kameari, no change", "The Airbnb is a 3-minute walk (220 m) from Kameari Station. About 45 min door to door. Leave at 11:00 AM (late start on the day). Taxi roughly ¥7,000–9,000 per car."],
      ["Harajuku → Cat Street → Shibuya", "Walk (about 15–20 min, plus shopping)", "Cat Street is a pedestrian street from Harajuku to Shibuya. Palace is at the Harajuku end; Supreme, Kith (Miyashita Park), BAPE and Stüssy are at the Shibuya end. Family meets at Miyashita Park at about 1:10 PM."],
      ["Shibuya → Master Chicken", "Walk", "In Udagawacho, a few minutes from Miyashita Park."],
      ["Shibuya → Tokyo Camii, Oyamacho", "Taxi (about 10 min)", "About ¥1,500 per car, so two cars. Check its opening hours and visiting rules first."],
      ["Tokyo Camii → Shibuya Sky", "Taxi (10 min)", "Book the Sky ticket for around 3:30–4:00 PM, with sunset at about 4:30 PM."],
      ["Shibuya → Ginza (Gyumon dinner)", "Tokyo Metro Ginza Line, no change", "About 16 min. Gyumon is at 6-12-1 Ginza, a few minutes from Ginza Station."],
      ["Ginza → Airbnb", "Hibiya Line to Kita-Senju, then Joban/Chiyoda Line to Kameari", "About 35–45 min. Leave at about 7:30 PM, after the evening rush. Buy breakfast near the Airbnb."]
    ],
    solat: [
      "Zohor + Asar: jamak at Tokyo Camii after lunch, at about 2:10 PM. It is the one proper mosque on this trip, so plan to use it.",
      "Maghrib + Isyak: jamak at the Airbnb after getting home, about 6:30–7:00 PM. Maghrib is about 4:30 PM, while you are at Shibuya Sky."
    ]
  },
  { // Day 05 · Tue 1 Dec
    legs: [
      ["Airbnb → Tokyo Station", "Joban Line to Kita-Senju, then JR Joban Line (Ueno-Tokyo Line) to Tokyo", "The Airbnb is a 3-minute walk (220 m) from Kameari Station. About 40–45 min door to door. This lands you on the JR side of Tokyo Station, a short walk to the Yaesu south bus terminal, unlike Otemachi which is a long underground walk with bags. Check that the train at Kita-Senju runs through to Tokyo (not terminating at Ueno). It is weekday rush hour, so leave by about 7:45 AM for the 9:50 AM bus. Two taxis cost roughly ¥6,000–8,000 per car if you prefer."],
      ["Tokyo Station → Kawaguchiko", "Klook highway bus (about 2 hr)", "JR Bus Expressway Bus Terminal, Yaesu south side. Arrive 30 minutes early with the Klook voucher. Suitcases go in the lower hold, so carry only overnight bags. Yamato can forward your main suitcases to Kyoto, so ask the Airbnb host."],
      ["Kawaguchiko Station → rental car", "Walk or short taxi", "The Toyota Fujikawaguchiko Shop is a 7-minute walk from the station. Fit the infant seat before leaving the lot."],
      ["Lawson → Lake Kawaguchi / Oishi Park → Airbnb", "Drive (about 10–20 min each)", "All close together. Oishi Park is about 15 minutes by car from the station."]
    ],
    solat: [
      "Subuh: pray at the Airbnb in Tokyo before leaving. It is dark until about 6:30 AM.",
      "Zohor + Asar: jamak at lunch, about 12:00 PM. There is no mosque near Kawaguchiko, so pray at the Airbnb or in a quiet corner.",
      "Maghrib + Isyak: jamak at the Airbnb after check-in, about 6:00 PM. Daylight ends early and it gets very cold."
    ]
  },
  { // Day 06 · Wed 2 Dec
    legs: [
      ["Airbnb → Lawson Kawaguchiko", "Drive (short)", "Check out at about 9:15. Coffee and a quick Fuji photo at 9:30; customer parking only, never stop on the road."],
      ["Airbnb → Mishima", "Drive one-way (about 1 hr 15 min–1 hr 30 min)", "Leave Lawson at about 10:00 AM. Refuel near Mishima, then return the van at the Toyota Mishima Shinkansen Ext. shop by 12:30 PM. Reservation 99951151400. Your brother drives, and must be registered as driver at pickup. He needs his passport, International Driving Permit and Malaysian licence."],
      ["Toyota shop → Mishima Station", "Walk or short taxi", "Walk to the Shinkansen entrance with the overnight bags. Lunch is in Kyoto; buy snacks for the train."],
      ["Mishima → Kyoto", "Hikari 713 (about 1 hr 51 min)", "Leaves Mishima at 1:46 PM, reaches Kyoto at 3:37 PM. Car 13, seats 3A–3C and 4A–4C."],
      ["Kyoto Station → Kyoto Airbnb (Yamashina)", "JR one stop to Yamashina, subway Tozai Line one stop to Misasagi, then 10-min walk (host's route); two taxis optional", "JR platform 2 or 3. At Misasagi take Exit 3 (lift), turn left, walk straight about 10 min past Lawson and a 7-Eleven. Do not follow Google Maps for the walk. Bakery and a supermarket (9:00–20:00) are near Exit 2."]
    ],
    solat: [
      "Subuh: before the 6:45 AM departure, about 5:00–6:30.",
      "Zohor + Asar: jamak ta'khir at the Kyoto Tower prayer space (2 min from Kyoto Station Central Exit) at about 3:45 PM, before Maghrib at about 4:45. Or pray at Mishima before the 1:46 train.",
      "Maghrib + Isyak: jamak at the Kyoto Airbnb after check-in, about 6:15 PM (jamak ta'khir)."
    ]
  },
  { // Day 07 · Thu 3 Dec
    legs: [
      ["Airbnb → Arashiyama", "Walk to Misasagi, Tozai Line to Nijo, JR Sagano Line to Saga-Arashiyama", "Leave at 7:45 AM. About 35–40 min with one change, roughly ¥500 per adult."],
      ["Saga-Arashiyama → Bamboo Grove → Togetsukyo → Kimono Forest → Yoshiya", "Walk", "About 10 minutes between each, mostly flat."],
      ["Arashiyama → Fushimi Inari", "JR Sagano Line to Kyoto, JR Nara Line to Inari", "About 25–30 min with one change, roughly ¥400 per adult. Inari Station is opposite the shrine gate."],
      ["Fushimi Inari → Airbnb", "Keihan Main Line to Sanjo-Keihan, Tozai Line to Misasagi", "About 35–40 min, roughly ¥500. Two taxis (about 20 min) if tired."],
      ["Airbnb → Higashiyama (evening)", "Tozai Line Misasagi → Higashiyama", "About 5 min. Walk Shirakawa, Hanami-koji, Yasaka Shrine, Ishibe-koji, Yasaka Pagoda and Ninenzaka."],
      ["Gion → Airbnb", "Keihan Gion-Shijo → Sanjo-Keihan, then Tozai Line to Misasagi; or two taxis", "About 20–25 min; taxis about 15 min."]
    ],
    solat: [
      "Subuh: at the Airbnb before leaving (Subuh about 5:30, sunrise about 6:50).",
      "Zohor + Asar: jamak at Yoshiya Arashiyama, which has a prayer room and wudu facilities, at about 12:00 PM.",
      "Maghrib at the Airbnb at about 4:45 PM; Isyak at Shinjuku-tei Gion's prayer room at about 7:00 PM (or both together there)."
    ]
  },
  { // Day 08 · Fri 4 Dec
    legs: [
      ["Kyoto Airbnb → JR Yamashina Station", "Taxi (about 10 min)", "Leave at about 9:30 AM. About 2 km, roughly ¥1,000–1,300 per car; budget four standard taxis for 6 adults, 1 infant, 9–10 suitcases and a stroller, with an infant car seat in one."],
      ["JR Yamashina → JR Osaka", "JR Special Rapid (新快速), direct", "About 33–40 min, roughly ¥800–900 per adult on Suica, no reservation. Use the JR station, not the subway."],
      ["JR Osaka Station → Osaka Airbnb (Izuo, Taisho Ward)", "Taxi (about 15–20 min)", "Roughly ¥2,500–3,000 per car, four cars. Drop the luggage early only if the host confirms; otherwise use Osaka Station coin lockers until check-in after 16:00."]
    ],
    solat: [
      "Subuh: before leaving, about 5:30–6:50.",
      "Zohor + Asar: jamak at lunch in Osaka, about 12:00–1:00 PM. No mosque is confirmed on this route, so use a quiet corner or the station area.",
      "Maghrib + Isyak: jamak at the Airbnb after check-in."
    ]
  },
  { // Day 09 · Sat 5 Dec
    legs: [
      ["Airbnb → Osaka Castle Park", "JR Osaka Loop Line from Taisho", "About 25 min. Get off at Osakajokoen Station. Check the lift."],
      ["Castle Park → Shinsaibashi-suji → Dotonbori", "Train (about 20–30 min, one transfer) or taxi, then walk", "Get off at Shinsaibashi, walk the covered arcade south for about 10 minutes to Dotonbori. Crowded and loud: use the carrier, not the stroller."],
      ["Dotonbori → Airbnb", "Metro Nagahori Tsurumi-ryokuchi Line to Taisho (about 15 min)", "Go back before 7:00 PM."]
    ],
    solat: [
      "Subuh: before breakfast.",
      "Zohor + Asar: jamak at a halal restaurant or a quiet corner, about 12:30–2:00 PM. Check the Halal Gourmet Japan app for prayer space near your lunch spot.",
      "Maghrib + Isyak: jamak at the Airbnb when you get home, about 7:00 PM (jamak ta'khir), or Maghrib at Dotonbori at dusk."
    ]
  },
  { // Day 10 · Sun 6 Dec
    legs: [
      ["Airbnb → Amerikamura", "Osaka Metro Nagahori Tsurumi-ryokuchi Line, Taisho → Shinsaibashi, then 5-min walk", "About 15–20 min door to door. Two taxis about 15 min if tired."],
      ["Amerikamura → Horie", "Walk (about 5–10 min west)", "Flat, calmer streets."],
      ["Horie → Airbnb", "Metro from Shinsaibashi or Nishi-Ohashi to Taisho, or two taxis", "About 15–20 min."]
    ],
    solat: [
      "Subuh: at the Airbnb.",
      "Zohor + Asar: jamak at lunch, about 1:00 PM, at a halal restaurant with prayer space (check Halal Gourmet Japan).",
      "Maghrib + Isyak: jamak at the Airbnb after the early dinner."
    ]
  },
  { // Day 11 · Mon 7 Dec
    legs: [
      ["Airbnb → Shin-Osaka", "Pre-booked taxis (about 25 min)", "Pickup at about 5:00 AM, at the station by about 5:30. About 11–13 km, roughly ¥5,000–6,500 per car, four standard taxis for 6 adults, 1 infant, 9–10 suitcases and a stroller (or fewer larger vehicles if confirmed), with an infant car seat in one. Book on 5 or 6 Dec and confirm the night before."],
      ["Shin-Osaka → Tokyo", "Shinkansen Nozomi (about 2.5 hr)", "Nozomi 68, 6:33 AM to 8:57 AM. Booked on Klook with reserved ordinary-car seats (Car 4, seats 5A–C and 6A–C) and QR-code boarding."],
      ["Tokyo Station → Narita", "Narita Express (about 1 hr)", "Narita Express 15, 10:03 AM to 10:54 AM, car 10. Booked on Klook. You have about 66 minutes after the Shinkansen lands, so use lifts, and exchange the QR slips at a JR East machine if your voucher says so."],
      ["Narita → Shanghai → KLIA", "MU524, then MU8591 (operated by Shanghai Airlines FM863)", "MU524 Narita T2 13:50 → Pudong T1 16:30. About 7 h 40 min in Shanghai. MU8591 Pudong T1 00:10 on 8 Dec → KLIA T1 6:00 AM. Ask Narita for bags tagged through to KUL and both boarding passes; otherwise use the Pudong transfer desk (check-in closes 23:20)."]
    ],
    solat: [
      "Subuh: begins at about 5:25 AM, after the 5:00 AM pickup, so pray at Shin-Osaka Station before the 6:33 train, or on the Shinkansen. Check the exact time in Muslim Pro.",
      "Zohor + Asar: jamak at the Narita prayer room at about 11:30 AM, after bag drop.",
      "Maghrib + Isyak: jamak at Pudong airport during the layover, about 5:00–6:30 PM Shanghai time.",
      "Subuh (8 Dec): at the KLIA surau after landing at 6:00 AM, before sunrise at about 7:10."
    ]
  }
];
