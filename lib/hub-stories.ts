// Testi di approfondimento delle pagine principali (in inglese).
// Nei paragrafi, [testo](/percorso) diventa un link interno.

export type HubStoryBlock = { heading: string; paragraphs: string[] };

export type HubStoryData = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  blocks: HubStoryBlock[];
  note?: string;
};

const NOTE =
  "GoMaltaNow is an independent guide, not a government website. Prices, opening hours and rules change: before you travel or apply for anything, check the official sources linked on each page. [About GoMaltaNow](/about)";

export const HUB_STORIES: Record<string, HubStoryData> = {
  valletta: {
    id: "about-valletta",
    eyebrow: "Valletta in depth",
    title: "A city built in a hurry, and built to last.",
    intro:
      "Valletta is the smallest capital in the European Union, yet it holds more history per street than almost any city in Europe. Knowing a little about how it was built makes a walk through it far more rewarding.",
    blocks: [
      {
        heading: "How Valletta began",
        paragraphs: [
          "In 1565 the Knights of the Order of St John and the Maltese held out for almost four months against a large Ottoman army in what became known as the Great Siege. Expecting another attack, the Order decided to build a new fortified city on the Sceberras peninsula, the high ridge of rock between Grand Harbour and Marsamxett Harbour.",
          "Grand Master Jean Parisot de Valette laid the first stone in March 1566, and the city still carries his name. The plan was drawn by Francesco Laparelli, a military engineer sent by the Pope, while the Maltese architect Girolamo Cassar designed many of its key buildings, including [St John's Co-Cathedral](/visit-malta/valletta/st-johns-co-cathedral) and the Grand Master's Palace.",
        ],
      },
      {
        heading: "Why the streets look the way they do",
        paragraphs: [
          "Valletta was one of the first planned cities in Europe. Its streets follow a regular grid, which is why you see the sea at the end of so many of them. Because the peninsula slopes down on both sides, the cross streets often turn into long flights of shallow steps.",
          "The whole city covers less than one square kilometre, so walking is the best way to see it. The main spine is [Republic Street](/visit-malta/valletta/republic-street), which runs from City Gate to Fort St Elmo at the tip of the peninsula; Merchants Street runs parallel to it and is a little quieter.",
        ],
      },
      {
        heading: "A UNESCO city that people still live and work in",
        paragraphs: [
          "Valletta has been a UNESCO World Heritage Site since 1980 and was European Capital of Culture in 2018. It is also the seat of government. Next to City Gate stands the Parliament building designed by Renzo Piano, which opened in 2015, and beside it the shell of the Royal Opera House, destroyed by bombing in April 1942 and now used as an open-air venue.",
          "On weekdays the city is busy with offices and ministries. In the evening and on Sundays it becomes much quieter, which is a good time to wander the side streets and look at the traditional enclosed wooden balconies.",
        ],
      },
      {
        heading: "A simple plan for one day",
        paragraphs: [
          "Most visitors arrive at the bus terminus just outside City Gate and walk down Republic Street. A good order is to see St John's Co-Cathedral first, then the [Upper Barrakka Gardens](/visit-malta/valletta/upper-barrakka-gardens) for the view over Grand Harbour, then the Lower Barrakka Gardens and the Siege Bell Memorial on the same side of the city.",
          "In the afternoon you can choose one of the [museums in Valletta](/visit-malta/valletta/museums-in-valletta), take the Barrakka Lift down to the harbour and cross by ferry to [the Three Cities](/visit-malta/valletta/three-cities-from-valletta), or end the day at the [Valletta Waterfront](/visit-malta/valletta/valletta-waterfront). Ferries also cross Marsamxett Harbour to Sliema, a pleasant way to arrive or leave.",
        ],
      },
      {
        heading: "Good to know before you go",
        paragraphs: [
          "Churches expect shoulders and knees to be covered, and St John's has its own rules on footwear to protect its marble floor. The limestone pavements can be slippery after rain, so wear shoes with a good grip. In summer, plan the outdoor parts of the day for the morning or late afternoon and use the shaded side streets in between.",
          "Strait Street, once the narrow street where sailors came ashore for entertainment, is now home to small bars and is one of the liveliest places in the city in the evening.",
        ],
      },
    ],
    note: NOTE,
  },

  mdinaRabat: {
    id: "about-mdina-rabat",
    eyebrow: "Mdina and Rabat in depth",
    title: "Two towns, one hilltop.",
    intro:
      "Mdina and Rabat stand side by side on a ridge in the centre of Malta. One is a quiet walled city of palaces and churches, the other a busy market town built over Roman houses and early Christian catacombs. Seeing both gives you almost three thousand years of Maltese history in one afternoon.",
    blocks: [
      {
        heading: "The old capital",
        paragraphs: [
          "Mdina was Malta's capital long before Valletta existed. There was already a settlement here in Phoenician times, and under the Romans it was the heart of Melite, a town much larger than today's walled city. Its name comes from the Arabic word medina, a walled town: during the Arab period the city was reduced to its present size and cut off from its suburb, Rabat, by a deep ditch.",
          "The nobles of Malta kept their palaces here even after the Knights of St John moved the capital to the harbour in the 16th century, which is one reason why Mdina still feels so aristocratic.",
        ],
      },
      {
        heading: "Baroque on medieval foundations",
        paragraphs: [
          "A strong earthquake in 1693 damaged much of Mdina, including its cathedral. The new [St Paul's Cathedral](/visit-malta/mdina-rabat/st-pauls-cathedral-mdina) was designed by the Maltese architect Lorenzo Gafà and completed in 1702. In the 1720s Grand Master António Manoel de Vilhena gave the city much of its present Baroque look, including the [Main Gate](/visit-malta/mdina-rabat/mdina-gate) of 1724, reached over a stone bridge across the old ditch, and Vilhena Palace, now the National Museum of Natural History.",
          "Behind the Baroque façades, many houses keep their medieval Siculo-Norman windows. Look up as you walk: the narrow, curving streets were designed to slow down attackers and to keep the alleys shaded.",
        ],
      },
      {
        heading: "Why it is called the Silent City",
        paragraphs: [
          "Only a few hundred people live inside the walls, and only residents' cars and a few service vehicles may enter. When the day visitors leave, the streets become remarkably quiet, which is why many people prefer to see [Mdina in the evening](/visit-malta/mdina-rabat/mdina-in-the-evening). Please keep your voice down near the houses: people live here.",
          "From [Bastion Square and the walls](/visit-malta/mdina-rabat/mdina-bastion-viewpoints) the view stretches across the centre and north of the island; on a clear day you can pick out the great dome of Mosta and the coast around St Paul's Bay.",
        ],
      },
      {
        heading: "Rabat, the living town next door",
        paragraphs: [
          "Rabat grew up outside Mdina's walls and is still a working town with shops, bakeries and small pastizzi kitchens. Underneath it lie some of the most important early Christian burial sites in Malta, including [St Paul's Catacombs](/visit-malta/mdina-rabat/st-pauls-catacombs), dug in the late Roman period.",
          "Tradition says that St Paul lived in a cave here after his shipwreck on Malta in AD 60; the grotto lies beneath St Paul's Church in the centre of Rabat. Between Rabat and Mdina, the Domvs Romana preserves the remains of a wealthy Roman town house with some of the finest mosaics found in Malta. Our [guide to Rabat](/visit-malta/mdina-rabat/rabat-streets) covers all three.",
        ],
      },
      {
        heading: "Planning your visit",
        paragraphs: [
          "Buses from Valletta and other towns stop just outside Mdina's walls. Half a day is enough for Mdina itself; allow a few more hours if you want to visit the catacombs and the Domvs Romana in Rabat. Many visitors combine the two towns with Dingli Cliffs, a short ride away, where the coast drops into the sea from about 250 metres up and the sunsets are among the best in Malta.",
          "The streets are paved and mostly level inside Mdina, but there are steps on the bastions and in some museums. Bring water in summer: there is little shade on the walls in the middle of the day.",
        ],
      },
    ],
    note: NOTE,
  },

  moveToMalta: {
    id: "about-moving",
    eyebrow: "Before you choose",
    title: "What moving to Malta actually involves.",
    intro:
      "Every year thousands of people move to Malta to work, study or retire. The paperwork depends mostly on one thing: your citizenship. This overview explains the main differences; each guide then takes you through the steps one by one.",
    blocks: [
      {
        heading: "If you are an EU, EEA or Swiss citizen",
        paragraphs: [
          "You can live and work in Malta without a work permit. If you stay for more than three months, you register your residence with Identità, the government agency that issues residence documents, and receive a residence card. Before you apply you will normally need a Maltese address, such as a registered lease, and proof that you work, study or have enough money and health cover to support yourself.",
          "Our [guide for EU citizens](/move-to-malta/eu-citizen) covers [what to sort out before you leave](/move-to-malta/eu-citizen/before-you-move), [registering your residence](/move-to-malta/eu-citizen/residence), [finding a job](/move-to-malta/eu-citizen/find-a-job) and [healthcare](/move-to-malta/eu-citizen/healthcare).",
        ],
      },
      {
        heading: "If you come from outside the EU",
        paragraphs: [
          "Most people from outside the EU come to Malta to work, and for them the usual route is the [Single Permit](/move-to-malta/non-eu-citizen/single-permit): a combined work and residence permit that your employer applies for on your behalf. In practice this means you need a job offer from a Maltese employer before anything else. First-time applicants must also complete a pre-departure course, and some sectors, such as tourism and hospitality, require an additional skills certificate.",
          "There are other routes for specific cases, such as permits for remote workers, students, family members and people with independent income. Our [guide for non-EU citizens](/move-to-malta/non-eu-citizen) explains the steps for the Single Permit, [finding a job](/move-to-malta/non-eu-citizen/find-a-job) and [renewing your residence](/move-to-malta/non-eu-citizen/residence).",
        ],
      },
      {
        heading: "The first weeks, whatever your passport",
        paragraphs: [
          "Housing comes first for almost everyone. Most newcomers rent, and the landlord must register the lease with the Housing Authority; a registered lease is also what many offices will ask for as proof of address. Our step-by-step guides to [finding a home](/move-to-malta/eu-citizen/find-a-home) explain deposits, contracts and utility bills.",
          "When you start work, your employer registers your employment with Jobsplus, and tax and social security are deducted from your salary every month. Contributions also give you access to public healthcare at health centres and at Mater Dei Hospital. Opening a local bank account can take a few weeks, so many people arrive with a euro account that already works in Malta; see [banking and payments](/move-to-malta/eu-citizen/banking-payments).",
        ],
      },
      {
        heading: "How to plan your budget",
        paragraphs: [
          "Rent is by far the largest cost. Prices are highest in Sliema, St Julian's, Gżira and Valletta, and lower in the south of Malta and in Gozo. Budget for a deposit, often equal to one month's rent, plus the first month in advance and a few weeks of living costs while your paperwork and first salary come through.",
          "Non-EU applicants should also budget for permit and course fees, which are listed with their sources in each guide. Fees change, so always check the amount on the official website before you pay.",
        ],
      },
    ],
    note: NOTE,
  },

  beaches: {
    id: "choosing-a-beach",
    eyebrow: "Before you go",
    title: "How to choose a beach in Malta.",
    intro:
      "Malta has fewer sandy beaches than many visitors expect, but the water is some of the clearest in the Mediterranean. A little planning, mostly about sand, wind and crowds, makes a big difference to your day.",
    blocks: [
      {
        heading: "Sand or rock",
        paragraphs: [
          "The largest sandy beaches are in the north and north-west of Malta: [Mellieħa Bay](/beaches/mellieha-bay), the biggest of all, [Golden Bay](/beaches/golden-bay) and [Għajn Tuffieħa](/beaches/ghajn-tuffieha). On Gozo, [Ramla Bay](/visit-malta/gozo/ramla-bay) is famous for its reddish sand. Sandy beaches are the easiest choice for children and non-swimmers, because the water gets deeper gradually.",
          "Much of the coast is rocky, with flat limestone ledges and ladders into deep, very clear water. Places such as [St Peter's Pool](/beaches/st-peters-pool) and the creeks of Gozo are popular with confident swimmers and snorkellers, but they have little shade and few facilities.",
        ],
      },
      {
        heading: "Check the wind before you leave",
        paragraphs: [
          "The most common wind in Malta is the majjistral, which blows from the north-west. When it is strong, the beaches facing north-west, such as Golden Bay and Għajn Tuffieħa, can have big waves and dangerous currents, while bays facing south or east are usually much calmer. Because the islands are small, a sheltered beach is rarely more than half an hour away.",
        ],
      },
      {
        heading: "When the sea is warm enough",
        paragraphs: [
          "Sea temperatures range from about 15°C in late winter to around 26°C in August. Most people swim from June to October; in May and November the water is cool but still pleasant for many northern Europeans. In summer, swim in the morning or late afternoon to avoid the strongest sun and the biggest crowds.",
        ],
      },
      {
        heading: "Staying safe in the water",
        paragraphs: [
          "During the summer season lifeguards watch the most popular beaches; follow their instructions and the flags, and do not swim when a red flag is flying. Swarms of mauve stinger jellyfish appear some summers: if you see them, stay out of the water, and if you are stung, ask the lifeguard for help.",
          "Swim close to the shore at rocky spots, as the water gets deep very quickly, and wear water shoes to protect your feet from sharp rocks and sea urchins.",
        ],
      },
      {
        heading: "Getting there and what to bring",
        paragraphs: [
          "Buses reach most of the main beaches, which is useful in July and August when parking is difficult. Sunbeds and umbrellas can be rented at many sandy beaches in summer, but not at rocky spots, so bring shade, water and sun cream. Take your rubbish home: several beaches, including Ramla and Għajn Tuffieħa, are next to protected dunes and nature areas.",
        ],
      },
    ],
    note: NOTE,
  },

  visitMalta: {
    id: "malta-at-a-glance",
    eyebrow: "Malta at a glance",
    title: "Small islands, a very long history.",
    intro:
      "If it is your first trip, these few facts will help you understand Malta and plan your days. Every topic links to a more detailed guide.",
    blocks: [
      {
        heading: "Three islands",
        paragraphs: [
          "Malta is an archipelago in the centre of the Mediterranean, south of Sicily. Three islands are inhabited: Malta, the largest and busiest; [Gozo](/visit-malta/gozo), greener and slower; and tiny [Comino](/visit-malta/comino), home to the Blue Lagoon. Together they cover about 316 square kilometres, and the main island is only about 27 kilometres long, so nothing is ever very far away.",
        ],
      },
      {
        heading: "History you can see",
        paragraphs: [
          "Malta's megalithic temples, such as [Ġgantija](/visit-malta/gozo/ggantija-temples) on Gozo, are older than Stonehenge and the pyramids of Egypt. Phoenicians, Romans and Arabs followed; the Arab period left its mark on the Maltese language. From 1530 to 1798 the islands were ruled by the Knights of St John, who built [Valletta](/visit-malta/valletta), and after a short French occupation Malta became British until independence in 1964. It became a republic in 1974, joined the EU in 2004 and adopted the euro in 2008.",
          "Three places are on the UNESCO World Heritage list: the city of Valletta, the Megalithic Temples and the Ħal Saflieni Hypogeum, an underground prehistoric burial site whose tickets sell out weeks in advance.",
        ],
      },
      {
        heading: "Language, money and everyday things",
        paragraphs: [
          "Maltese and English are both official languages, and almost everyone speaks English. The currency is the euro, cards are widely accepted, and cars drive on the left. Plugs are the three-pin British type G, so many visitors need an adapter. More details are in our [practical travel information](/visit-malta/practical-info).",
        ],
      },
      {
        heading: "When to go",
        paragraphs: [
          "Summer, from June to September, is hot and dry and the best time for beaches, but also the busiest and most expensive. Spring and autumn are warm and ideal for walking, sightseeing and day trips to Gozo. Winter is mild compared with most of Europe, but it can be wet and windy, and some boat trips run less often or stop.",
        ],
      },
      {
        heading: "Getting around",
        paragraphs: [
          "Buses cover the whole of Malta and Gozo, and ferries link the islands: the Gozo Channel ferry from Ċirkewwa to Mġarr takes around 25 minutes, and fast ferries sail from Valletta. Harbour ferries cross from Valletta to Sliema and to the Three Cities. Taxis and ride-hailing apps are easy to use, and you can rent a car if you are comfortable driving on the left. See our guide to [getting around Malta](/visit-malta/transport) and [where to stay](/visit-malta/where-to-stay).",
        ],
      },
    ],
    note: NOTE,
  },

  thingsToDo: {
    id: "plan-your-trip",
    eyebrow: "Plan your trip",
    title: "How to spend your days in Malta.",
    intro:
      "Malta is small, but it is easy to try to see too much. These suggestions use the places described on GoMaltaNow and keep travel time between them short.",
    blocks: [
      {
        heading: "If you have one day",
        paragraphs: [
          "Spend the morning in [Valletta](/visit-malta/valletta): St John's Co-Cathedral, Republic Street and the [Upper Barrakka Gardens](/visit-malta/valletta/upper-barrakka-gardens). After lunch, take the ferry across Grand Harbour to [the Three Cities](/visit-malta/valletta/three-cities-from-valletta) and walk around Birgu, or head inland to [Mdina](/visit-malta/mdina-rabat) for the late afternoon and stay for the evening light.",
        ],
      },
      {
        heading: "If you have three days",
        paragraphs: [
          "Day one in Valletta and the Three Cities. Day two in Mdina and Rabat, with [St Paul's Catacombs](/visit-malta/mdina-rabat/st-pauls-catacombs) and sunset at Dingli Cliffs. Day three on [Gozo](/visit-malta/gozo): the [Citadel in Victoria](/visit-malta/gozo/victoria-citadel-gozo), the [Ġgantija Temples](/visit-malta/gozo/ggantija-temples) and an afternoon at [Ramla Bay](/visit-malta/gozo/ramla-bay) or the [Xwejni salt pans](/visit-malta/gozo/xwejni-salt-pans).",
        ],
      },
      {
        heading: "If you have a week",
        paragraphs: [
          "Add a beach day in the north at [Golden Bay](/beaches/golden-bay) or [Għajn Tuffieħa](/beaches/ghajn-tuffieha), a morning in the fishing village of Marsaxlokk followed by a swim at [St Peter's Pool](/beaches/st-peters-pool), and a boat trip to [Comino](/visit-malta/comino), ideally outside the midday rush at the Blue Lagoon. Keep one day free: the weather and the wind can change your plans, especially for boat trips.",
        ],
      },
      {
        heading: "Travelling with children or in winter",
        paragraphs: [
          "Sandy beaches with gentle water, such as [Mellieħa Bay](/beaches/mellieha-bay), work best for young children in summer. In the cooler months, focus on Valletta's [museums](/visit-malta/valletta/museums-in-valletta), the temples and coastal walks, which are much more pleasant than in the summer heat.",
        ],
      },
    ],
    note: NOTE,
  },

  home: {
    id: "about-gomaltanow",
    eyebrow: "About this guide",
    title: "Practical answers about Malta, in one place.",
    intro:
      "GoMaltaNow is an independent guide for two kinds of readers: people visiting Malta and Gozo, and people planning to live and work here.",
    blocks: [
      {
        heading: "For visitors",
        paragraphs: [
          "Our [Visit Malta](/visit-malta) section covers the places that matter most, from [Valletta](/visit-malta/valletta) and [Mdina](/visit-malta/mdina-rabat) to [Gozo](/visit-malta/gozo) and the [best beaches](/beaches), with opening hours, tickets, how to get there and what to expect when you arrive.",
        ],
      },
      {
        heading: "For new residents",
        paragraphs: [
          "Our [Move to Malta](/move-to-malta) guides explain residence, work, housing, healthcare and banking step by step, separately for EU and non-EU citizens. News that affects people living in Malta, such as new rules, fees and transport changes, is published in our articles.",
        ],
      },
      {
        heading: "How we check the information",
        paragraphs: [
          "Every page is based on official sources, such as government agencies, Heritage Malta, Malta Public Transport and the National Statistics Office, which we link at the bottom of the page together with the date it was last checked. You can read more on our [About page](/about).",
        ],
      },
    ],
  },
};
