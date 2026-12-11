/* Day-by-day "how to get around" + solat plan. Index matches `days` in script.js.
   Times and costs are planning estimates: confirm in Google Maps / Navitime / Muslim Pro on the day. */
const dayGuide = [
  { // Day 00 · Thu 26 Nov
    legs: [
      ["Home → KLIA", "Private MPV / e-hailing", "A larger group with a baby will not fit one car. Book a 7-seater or two cars. KLIA Ekspres from KL Sentral (about 30 min) is the backup."]
    ],
    solat: [
      "Maghrib + Isyak: pray them together (jamak taqdim) at home before leaving, or at the KLIA surau after check-in. KL Maghrib is about 7:10 PM and Isyak about 8:20 PM.",
      "Subuh falls in Shanghai after landing, about 5:00 AM Shanghai time."
    ]
  },
  { // Day 01 · Fri 27 Nov
    legs: [
      ["KLIA → Shanghai Pudong", "Flight", "At check-in ask for bags to be tagged all the way to Narita. Confirm the transfer rules for the connection."],
      ["Shanghai → Narita", "Flight", "Stay airside for the whole connection. Keep a feed, nappies and a change of clothes in the cabin bag."],
      ["Narita → your Tokyo stay", "Pre-booked private van (about 1 hour)", "Book a door-to-door van that tracks your flight. Confirm a rear-facing baby seat and the meeting point with the operator. No train or walk needed."]
    ],
    solat: [
      "Subuh (about 5:00 AM Shanghai time): pray at the gate area on a travel prayer mat, before sunrise at about 6:30.",
      "Zohor + Asar: jamak at the Narita prayer room before the van. Tokyo Zohor is about 11:30 AM; Asar runs until about 4:30 PM, so you have time.",
      "Maghrib + Isyak: jamak at your stay after about 6:00 PM, or Maghrib on arrival (about 4:30 PM) and Isyak later."
    ]
  },
  { // Day 02 · Sat 28 Nov
    legs: [
      ["Your stay → Ginza", "Train / Tokyo Metro", "Ginza, Hibiya and Yurakucho stations all work and are linked underground. Check the route for lifts in Google Maps. A taxi is a good backup if the baby is upset."],
      ["Inside Ginza", "Walk", "Everything in the plan (Tendon Itsuki, Matsuya, Gyumon) is within about 10 minutes on foot. Do not take trains inside Ginza."],
      ["Ginza → your stay", "Same route back", "Avoid a late crowded train."]
    ],
    solat: [
      "Subuh: pray at your stay before breakfast. Sunrise is about 6:30 AM.",
      "Zohor + Asar: jamak at the Matsuya Ginza rooftop prayer room at about 2:00 PM (Zohor about 11:30, Asar about 14:10). Pray Zohor first, then Asar.",
      "Maghrib + Isyak: jamak at your stay after dinner (jamak ta'khir). Maghrib is about 4:30 PM and Isyak about 6:00 PM."
    ]
  },
  { // Day 03 · Sun 29 Nov
    legs: [
      ["Your stay → Ohi Racecourse (Oi Keibajo-mae)", "Train to JR Hamamatsucho, then Tokyo Monorail", "From central Tokyo, expect about 30–60 min. Check route lifts. A taxi is expensive across the city, so use it only if needed."],
      ["Ohi → Asakusa", "Monorail to Hamamatsucho, walk to Daimon, then Toei Asakusa Line", "About 45 min. Daimon is a short walk from Hamamatsucho. Check lifts."],
      ["Asakusa Station → Sensoji → river or Kappabashi", "Walk", "Sensoji is about 5 min from the station. Sumida River is 5 min; Kappabashi about 15 min."],
      ["Asakusa → your stay", "Train or taxi", "Sunday, so no rush hour."]
    ],
    solat: [
      "Subuh: before leaving, about 5:00–6:30 AM.",
      "Zohor + Asar: jamak taqdim at lunch at Shunpudou (2-6-11 Asakusa), about 12:30 PM. It lists a prayer space with a mat and wudu sink, so ask staff. Reconfirm before you go.",
      "Maghrib: about 4:30 PM at Sensoji, or at Sushi Ken if they have a prayer space. Isyak at your stay (jamak ta'khir) after dinner."
    ]
  },
  { // Day 04 · Mon 30 Nov
    legs: [
      ["Your stay → Harajuku", "JR Yamanote Line to Harajuku, or Chiyoda/Fukutoshin Line to Meiji-jingumae", "Leave after the morning rush. Meiji Jingu's entrance is right by Harajuku Station."],
      ["Meiji Jingu → Omotesando → Cat Street → Shibuya", "Walk (about 30 min, plus breaks)", "Cat Street is a quieter pedestrian street from Harajuku to Shibuya. Miyashita Park's rooftop is a good meeting point at the Shibuya end."],
      ["Shibuya → Master Chicken", "Walk", "In Udagawacho, a few minutes from Miyashita Park."],
      ["Shibuya → Tokyo Camii, Oyamacho", "Taxi (about 10 min)", "About ¥1,500 per car. Check its opening hours and visiting rules first."],
      ["Tokyo Camii → Shibuya Sky", "Taxi (10 min)", "Book the Sky ticket for around 3:30–4:00 PM, with sunset at about 4:30 PM."],
      ["Shibuya → Ginza (Gyumon dinner)", "Tokyo Metro Ginza Line, no change", "About 16 min. Gyumon is at 6-12-1 Ginza, a few minutes from Ginza Station."],
      ["Ginza → your stay", "Train", "Leave at about 7:30 PM, after the evening rush."]
    ],
    solat: [
      "Zohor + Asar: jamak at Tokyo Camii after lunch, at about 2:10 PM. It is Tokyo's main mosque, so plan to use it.",
      "Maghrib + Isyak: jamak at your stay after getting home, about 6:30–7:00 PM. Maghrib is about 4:30 PM, while you are at Shibuya Sky."
    ]
  },
  { // Day 05 · Tue 1 Dec
    legs: [
      ["Your stay → Tokyo Station", "Train or taxi", "Aim for the JR side of Tokyo Station, a short walk to the Yaesu south bus terminal; Otemachi is a long underground walk with bags. It is weekday rush hour, so leave early enough to be there 30 minutes before the bus."],
      ["Tokyo Station → Kawaguchiko", "Highway bus (about 2 hr)", "JR Bus Expressway Bus Terminal, Yaesu south side. Arrive 30 minutes early with your ticket. Suitcases go in the lower hold, so carry only overnight bags. Yamato can forward your main suitcases to Kyoto, so ask your host."],
      ["Kawaguchiko Station → rental car", "Walk or short taxi", "The Toyota Fujikawaguchiko Shop is a 7-minute walk from the station. Fit the infant seat before leaving the lot."],
      ["Lawson → Lake Kawaguchi / Oishi Park → your stay", "Drive (about 10–20 min each)", "All close together. Oishi Park is about 15 minutes by car from the station."]
    ],
    solat: [
      "Subuh: pray at your Tokyo stay before leaving. It is dark until about 6:30 AM.",
      "Zohor + Asar: jamak at lunch, about 12:00 PM. There is no mosque near Kawaguchiko, so pray at your stay or in a quiet corner.",
      "Maghrib + Isyak: jamak at your stay after check-in, about 6:00 PM. Daylight ends early and it gets very cold."
    ]
  },
  { // Day 06 · Wed 2 Dec
    legs: [
      ["Your stay → Lawson Kawaguchiko", "Drive (short)", "Check out at about 9:15. Coffee and a quick Fuji photo at 9:30; customer parking only, never stop on the road."],
      ["Kawaguchiko → Mishima", "Drive one-way (about 1 hr 15 min–1 hr 30 min)", "Leave by about 10:30 AM. Refuel near Mishima, then return the car at the Toyota Mishima Shinkansen Ext. shop by 12:30 PM. Each driver must be registered at pickup with their passport, International Driving Permit and home licence."],
      ["Toyota shop → Mishima Station", "Walk or short taxi", "Walk to the Shinkansen entrance with the overnight bags. Lunch is in Kyoto; buy snacks for the train."],
      ["Mishima → Kyoto", "Hikari (about 1 hr 51 min)", "Leaves Mishima at 1:46 PM, reaches Kyoto at 3:37 PM."],
      ["Kyoto Station → your stay", "Train or taxi", "Ask your host for their recommended route and nearest station exit; it is often easier than Google Maps for the last walk."]
    ],
    solat: [
      "Subuh: before leaving, about 5:00–6:30.",
      "Zohor + Asar: jamak ta'khir at the Kyoto Tower prayer space (2 min from Kyoto Station Central Exit) at about 3:45 PM, before Maghrib at about 4:45. Or pray at Mishima before the 1:46 train.",
      "Maghrib + Isyak: jamak at your Kyoto stay after check-in, about 6:15 PM (jamak ta'khir)."
    ]
  },
  { // Day 07 · Thu 3 Dec
    legs: [
      ["Your stay → Arashiyama", "JR Sagano Line to Saga-Arashiyama (via Kyoto Station or Nijo)", "Leave by about 7:45 AM. From Kyoto Station the Sagano Line takes about 15 min; from Nijo there are lifts."],
      ["Saga-Arashiyama → Bamboo Grove → Togetsukyo → Kimono Forest → Yoshiya", "Walk", "About 10 minutes between each, mostly flat."],
      ["Arashiyama → Fushimi Inari", "JR Sagano Line to Kyoto, JR Nara Line to Inari", "About 25–30 min with one change, roughly ¥400 per adult. Inari Station is opposite the shrine gate."],
      ["Fushimi Inari → your stay", "Keihan Main Line or taxi", "Taxis are worth it if everyone is tired after the climb."],
      ["Your stay → Higashiyama (evening)", "Subway Tozai Line to Higashiyama, or Keihan to Gion-Shijo", "Walk Shirakawa, Hanami-koji, Yasaka Shrine, Ishibe-koji, Yasaka Pagoda and Ninenzaka."],
      ["Gion → your stay", "Keihan Line or taxi", "Taxis are about 15–20 min to most of central Kyoto."]
    ],
    solat: [
      "Subuh: at your stay before leaving (Subuh about 5:30, sunrise about 6:50).",
      "Zohor + Asar: jamak at Yoshiya Arashiyama, which has a prayer room and wudu facilities, at about 12:00 PM.",
      "Maghrib at your stay at about 4:45 PM; Isyak at Shinjuku-tei Gion's prayer room at about 7:00 PM (or both together there)."
    ]
  },
  { // Day 08 · Fri 4 Dec
    legs: [
      ["Kyoto stay → JR station", "Taxi", "Leave at about 9:30 AM, after the rush. Budget enough cars for everyone, the luggage, the stroller and an infant car seat."],
      ["Kyoto → JR Osaka", "JR Special Rapid (新快速), direct", "About 30–40 min, roughly ¥600–900 per adult on Suica, no reservation."],
      ["JR Osaka Station → your stay", "Taxi", "Drop the luggage early only if the host confirms; otherwise use Osaka Station coin lockers until check-in."],
      ["Your stay → Naniwaya → Shinsaibashi-suji → Dotonbori", "Metro to Shinsaibashi, then walk", "Naniwaya is in Nishi-Shinsaibashi, a few minutes' walk from the arcade. Dotonbori is at the arcade's south end."]
    ],
    solat: [
      "Subuh: before leaving, about 5:30–6:50.",
      "Zohor + Asar: jamak at Halal Ramen Naniwaya's prayer space at lunch, about 12:30–1:30 PM.",
      "Maghrib + Isyak: jamak at your stay after check-in."
    ]
  },
  { // Day 09 · Sat 5 Dec
    legs: [
      ["Your stay → Osaka Castle", "JR Osaka Loop Line → Osakajokoen", "Check the lift."],
      ["Osaka Castle → Umeda", "JR Osaka Loop Line, Osakajokoen → Osaka", "About 10 min."],
      ["Umeda → your stay", "JR Loop Line or metro", "Home by early evening."]
    ],
    solat: [
      "Subuh: before breakfast.",
      "Zohor + Asar: jamak at lunch in Umeda, about 1:00 PM, at a halal restaurant with prayer space.",
      "Maghrib + Isyak: jamak at your stay after getting home (jamak ta'khir)."
    ]
  },
  { // Day 10 · Sun 6 Dec
    legs: [
      ["Your stay → Osaka Aquarium Kaiyukan", "Metro Chuo Line to Osakako", "Kaiyukan is about 5 min on foot from Osakako Station."],
      ["Osakako → your stay", "Metro or taxi", "Home by about 2–3 PM to pack."]
    ],
    solat: [
      "Subuh: at your stay.",
      "Zohor + Asar: jamak at lunch, about 1:00 PM.",
      "Maghrib + Isyak: jamak at your stay after dinner."
    ]
  },
  { // Day 11 · Mon 7 Dec
    legs: [
      ["Your stay → Shin-Osaka", "Pre-booked private transfer or taxis (about 20–25 min)", "Pickup about 5:00 AM, at Shin-Osaka by about 5:30. A larger group with luggage may need two cars. Confirm the night before."],
      ["Shin-Osaka → Tokyo", "Shinkansen Nozomi (about 2.5 hr)", "An early Nozomi, such as 6:33 AM to 8:57 AM. Reserve ordinary-car seats ahead."],
      ["Tokyo Station → Narita", "Narita Express (about 1 hr)", "Reserve seats ahead. Leave about an hour for the transfer at Tokyo Station, use lifts, and exchange online tickets at a JR East machine if your voucher says so."],
      ["Narita → Shanghai → KLIA", "Two flights", "Ask for bags to be tagged through to your final airport and for all boarding passes; otherwise use the transfer desk at Pudong."]
    ],
    solat: [
      "Subuh: begins at about 5:25 AM, so pray at Shin-Osaka Station before the train, or on the Shinkansen. Check the exact time in Muslim Pro.",
      "Zohor + Asar: jamak at the Narita prayer room at about 11:30 AM, after bag drop.",
      "Maghrib + Isyak: jamak at Pudong airport during the layover, about 5:00–6:30 PM Shanghai time.",
      "Subuh (next day): at the KLIA surau after landing, if it is still before sunrise."
    ]
  }
];
