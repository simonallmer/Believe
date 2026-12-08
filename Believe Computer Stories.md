# Believe · The Computer's Stories

The computer has no life of its own, so it tells cases instead: **true ones**, which anyone can look up afterwards, and **fake ones**, which it made up from start to finish. In computer mode, the computer draws a card and tells one of these stories, line by line. The table votes, then the computer reveals whether it was true. For a true story it shows where to read about it.

This file is the library. The game is built from it by `tools/build_stories_js.py`, which writes `src/stories.js`. Add to this file, rerun the script, and the computer knows the new stories.

## How to write a story

- **All true or all false.** A true story has to be true in substance: the event really happened, to these people, roughly like this. A fake story is invented from start to finish. It is never a real event with one detail changed ("it was 14:00, not 12:00" doesn't count).
- **True stories need a source.** Write the title of the Wikipedia article after `True ·`. The game links to it after the reveal. Leave out details you can't stand behind.
- **Fake stories use invented people.** Never put a real, living or historical person into a fake story. Real places are fine.
- **Fakes should be believable, and trues can be strange.** The game only works if you can't tell them apart from the tone.
- **One line is one breath.** The computer shows the story line by line, like someone telling it. Use 4 to 6 lines, each a sentence or two.
- **Several cards.** A story for two or three cards gets a heading like `## 18 + 66 · Stationery + Minutes`. The computer only draws a second card when it has a story for that pair.

## Format

```
## <card id> · <card name>

### True · <Wikipedia article title>
- First line.
- Next line.

### Fake
- First line.
- Next line.
```

The Phantom cards (96–100) have no stories. If the computer draws a Phantom, it takes the free point and draws again.

---

## 1 · Man

### True · Roy Sullivan
- A park ranger named Roy Sullivan worked for decades in Shenandoah National Park, in Virginia.
- Between 1942 and 1977, he was struck by lightning seven separate times.
- One strike set his hair on fire. Another threw him out of his truck.
- He survived all seven, and holds the world record for it.

### True · Tsutomu Yamaguchi
- In August 1945, an engineer named Tsutomu Yamaguchi was on a business trip to Hiroshima.
- He was about three kilometres away when the atomic bomb exploded. Burned, he made it home.
- Home was Nagasaki.
- Three days later, he was telling his boss about the explosion when the second bomb hit.
- He survived that one too, and lived to the age of 93.

### Fake
- A lighthouse keeper named Tobias Wren spent forty years alone on a rock off the coast of Cornwall.
- Every night he wrote one line in his logbook. Always the weather, nothing else.
- When he died, his nephew noticed something about the first letters of each line.
- Read from top to bottom, they spelled out a complete novel, nine hundred pages long.
- It was published in 1987, under the title "Fair, Wind Easterly".

### Fake
- In 2009, a Dutch bus driver named Henk Molenaar found a lottery ticket wedged under a seat.
- It was a winning ticket, worth almost two million euros, with one day left to claim it.
- Instead of cashing it, he drove his route and asked every passenger if it was theirs.
- At the last stop, an elderly woman recognised the numbers: her late husband's birthdays.
- She split the money with him, half and half.

## 2 · Woman

### True · Annie Edson Taylor
- In 1901, a schoolteacher named Annie Edson Taylor needed money for her old age.
- Her plan: to be the first person to go over Niagara Falls in a barrel.
- She climbed into a wooden barrel with a cushion, and was set adrift above the falls.
- She came out bruised, but alive. It was her 63rd birthday.
- Afterwards, she said nobody should ever try it again.

### True · Nellie Bly
- In 1889, a journalist named Nellie Bly set out to beat a record that only existed in a novel.
- Around the world in eighty days, like Phileas Fogg in the book by Jules Verne.
- She travelled by steamship and train, mostly alone, with one small bag.
- In France, she even stopped to meet Jules Verne himself.
- She was back in New York after 72 days.

### Fake
- In 1952, a seamstress from Leipzig named Margarethe Ilse was hired to repair an old theatre curtain.
- Sewn into the hem, she found a folded map of the city's forgotten tunnels.
- For eleven years, she explored them at night, alone, with a carbide lamp.
- After her death, her family found her hand-drawn survey of 140 kilometres of tunnels.
- The city still uses it today.

### Fake
- A woman named Rosalind Fairweather wanted to see every country in the world before she turned 30.
- She almost made it, but the last one, the tiny island state of Nauru, nearly broke her.
- Her flight was cancelled six times in a row.
- So she bought a berth on a cargo ship and arrived after nine days at sea.
- She celebrated her 30th birthday on the deck, with the captain.

## 3 · Child

### True · Rescue of Jessica McClure
- In October 1987, in Midland, Texas, an eighteen-month-old girl named Jessica McClure fell into a narrow well in her aunt's backyard.
- She was stuck more than six metres down.
- Rescuers drilled a second shaft beside it, through solid rock, for two and a half days.
- The whole world watched on live television.
- After 58 hours, they brought her up alive.

### True · Louis Braille
- At three years old, a French boy named Louis Braille hurt his eye with a tool in his father's workshop.
- The infection spread, and by the age of five he was completely blind.
- At a school for the blind, he learned about a code of raised dots made for soldiers to read in the dark.
- He simplified it into a system of six dots.
- He was fifteen years old. The world still reads his system today.

### Fake
- In 1998, a nine-year-old boy from Aarhus named Ollie Brandt wrote a letter to the moon.
- He tied it to a balloon and let it go from his school playground.
- Three weeks later he got a reply, from a fisherman on a trawler near Iceland.
- The two of them wrote to each other for twenty years.
- When Ollie got married, the fisherman was his best man.

### Fake
- A twelve-year-old girl named Mei Lindqvist found a mistake in her school maths textbook.
- She wrote to the publisher. They ignored her.
- So she checked the whole book, and found 61 more errors.
- The publisher had to recall forty thousand copies.
- They paid her one euro for every mistake she found.

## 4 · Senior

### True · Fauja Singh
- A man named Fauja Singh only took up running in his eighties, after losing his wife and son.
- He ran his first marathon, in London, at the age of 89.
- In 2011, in Toronto, he finished a full marathon at 100 years old.
- It took him a little over eight hours.
- He kept running races until he was 101.

### True · Grandma Moses
- A farmer's wife named Anna Mary Robertson had spent her life doing embroidery.
- When arthritis made needlework too painful, she took up painting instead. She was in her late seventies.
- A collector spotted her pictures in a drugstore window in a small town in New York State.
- Within a few years she was famous, as Grandma Moses.
- She kept painting until she was 101.

### Fake
- In 2014, an 84-year-old widow named Edith Carrow enrolled at university to study astrophysics.
- She sat in the front row of every lecture for four years.
- In her final year, she spotted an error in a paper published by one of her own professors.
- He thanked her by naming a small asteroid after her.
- She graduated at 88, with honours.

### Fake
- A retired postman from northern Sweden named Gunnar Eklund decided at 79 to learn to swim.
- He practised every morning in the lake behind his house, even when he had to break the ice.
- The next summer, he swam all the way across it, four kilometres, while his grandchildren rowed behind him.
- He swam the same route every summer until he was 91.

## 5 · Pet

### True · Hachikō
- In the 1920s, a dog named Hachikō met his owner, a professor, at Shibuya station in Tokyo every evening.
- One day in 1925, the professor died at work and never came back.
- Hachikō kept coming to the station at the same time, every day.
- He did it for almost ten years, until he died.
- There is a bronze statue of him at the station today.

### True · Bobbie the Wonder Dog
- In 1923, a collie named Bobbie got lost while his family was on a road trip in Indiana.
- They searched everywhere, then drove home to Oregon without him.
- Six months later, Bobbie walked into their yard: thin, dirty, his paws worn to the bone.
- He had crossed around 4,000 kilometres, in winter, to find his way home.
- People along the way later wrote in to say they had fed him as he passed.

### Fake
- A cat called Professor lived in a public library in Ghent for seventeen years.
- Every evening at closing time, he sat on the returns desk until the last book was checked in.
- When he died, the library received over three thousand letters.
- One contained a cheque from a reader who had once fallen asleep in the stacks and been woken by the cat.
- It paid for a new children's wing, named after him.

### Fake
- A dog called Tarka belonged to a ferryman on the river Severn.
- After the ferryman died, Tarka kept riding the ferry, back and forth, all day long.
- The ferry company gave him his own season ticket, with his photo on it.
- He rode the ferry for six more years.

## 6 · Mammal

### True · Wojtek
- In 1942, Polish soldiers in Iran bought an orphaned bear cub and named him Wojtek.
- He grew up with them. He wrestled with the men, drank beer and travelled with the army.
- To get him onto a ship, they enlisted him officially, as a private.
- In Italy, at the Battle of Monte Cassino, he is said to have carried crates of ammunition.
- After the war, he lived out his life at Edinburgh Zoo.

### True · 52-hertz whale
- Since the late 1980s, US Navy microphones in the Pacific have picked up the song of a single whale.
- It sings at 52 hertz, a higher pitch than any other whale of its kind.
- Other whales may not understand it. It seems to travel alone.
- Nobody has ever seen it.
- People call it the loneliest whale in the world.

### Fake
- In 1993, a herd of eleven elephants walked into a village in northern Botswana and stayed for three days.
- They broke nothing. They drank from the school's water tank and slept beside the football pitch.
- On the fourth morning, they left as quietly as they had come.
- Later, a ranger worked out that the herd's leader had been raised in that village, in a game warden's backyard, forty years earlier.

### Fake
- A wolf known as Old Silvertip lived for years near a ski resort in the Italian Alps.
- Every winter night, he followed the snow groomer and ate whatever it dug up.
- The drivers started leaving him a sausage on the last run.
- When the resort installed cameras, they found he had been doing it for eleven seasons.

## 7 · Bird

### True · Cher Ami
- In October 1918, an American battalion was trapped behind German lines in France, and being shelled by its own artillery.
- Their last hope was a carrier pigeon named Cher Ami.
- On the way, she was shot through the breast, lost an eye and most of one leg.
- She still delivered the message. The shelling stopped, and around two hundred men were saved.
- Her body is preserved at the Smithsonian today.

### True · Alex (parrot)
- For thirty years, a scientist named Irene Pepperberg worked with an African grey parrot named Alex.
- Alex learned over a hundred words. He could name colours, shapes and numbers.
- He could tell what was the same and what was different between two objects.
- He once asked what colour he was himself, and learned the word "grey".
- The night before he died, his last words to her were: "You be good. I love you."

### Fake
- In 1974, a pelican landed on the deck of a fishing boat off the coast of Peru and refused to leave.
- The crew named him Capitán and fed him the small fish they couldn't sell.
- He sailed with them for nine years.
- When the boat sank in a storm in 1983, Capitán circled over the lifeboat until a rescue ship followed him to it.

### Fake
- A pigeon called Blue Monday lived on the roof of the London Stock Exchange.
- Traders noticed that whenever he left the roof before noon, the market fell that afternoon.
- One firm secretly paid a man with binoculars to watch him.
- Over a hundred days, the pigeon was right 71 times.

## 8 · Herptile

### True · Jonathan (tortoise)
- On the island of Saint Helena lives a giant tortoise named Jonathan.
- He arrived there in 1882, already fully grown.
- He's believed to have hatched around 1832.
- That makes him the oldest known living land animal in the world.
- He lives on the lawn of the governor's house, and has outlived dozens of governors.

### True · Wood frog
- In the forests of Alaska and Canada lives a small brown frog, the wood frog.
- In winter, it freezes almost solid. Its heart stops, and it stops breathing.
- Sugar in its cells keeps them from being torn apart by the ice.
- In spring, it thaws out, and hops away.

### Fake
- In 2003, a pet shop in Lyon sold a family a little turtle for twelve euros.
- Twenty years later, the turtle was as long as a bathtub and weighed over sixty kilos.
- It turned out to be a protected sea turtle, smuggled into the country as a hatchling.
- The family drove it to the coast and released it themselves, with a police escort.

### Fake
- In 1961, a scientist named Agnes Thornbury kept a python called Wellington in her office at a London university.
- One morning, Wellington was gone.
- Eight months later he was found alive, living in the heating ducts above the chemistry lecture hall.
- Students had been complaining about strange noises in the ceiling all term.

## 9 · Fish

### True · Coelacanth
- In 1938, a museum curator in South Africa named Marjorie Courtenay-Latimer was looking through a fisherman's catch.
- She noticed a large blue fish with strange, limb-like fins.
- It was a coelacanth, a fish scientists believed had died out with the dinosaurs, 66 million years ago.
- The species had been alive, deep in the ocean, all along.

### True · Greenland shark
- In the cold depths of the North Atlantic swims the Greenland shark.
- It grows less than a centimetre a year.
- In 2016, scientists used radiocarbon dating on the eyes of these sharks.
- The oldest one was estimated to be around 400 years old.
- Some of them may have been swimming since before Shakespeare was born.

### Fake
- In 1995, a family in Hamburg flushed their sick goldfish down the toilet.
- Nine years later, a sewer worker found a goldfish the size of a rabbit living in a storm drain.
- The family recognised it from the black spot over its left eye.
- It lived out its days in the city aquarium.

### Fake
- In 2008, a tuna fisherman from Cádiz named Ignacio Barrera found a wedding ring inside a bluefin tuna.
- The ring was engraved with a name and a date.
- He tracked down the owner: a German tourist who had lost it swimming on her honeymoon, eleven years before.
- She was still married to the same man.

## 10 · Arthropod

### True · Tardigrade
- Tardigrades are tiny animals, smaller than a grain of sand, that look a little like eight-legged bears.
- In 2007, scientists sent some of them into orbit on the outside of a satellite.
- They were exposed to the vacuum of space and the raw radiation of the sun for ten days.
- When they came back to Earth, some of them woke up, and even laid eggs.

### True · Dryococelus
- The Lord Howe Island stick insect is a large black insect, as long as a hand.
- Rats reached its island in 1918 and wiped it out. It was declared extinct.
- Decades later, climbers found dead ones on Ball's Pyramid, a bare rock in the sea twenty kilometres away.
- In 2001, scientists climbed it at night and found about two dozen living under a single bush.
- They had survived there, somehow, all along.

### Fake
- In 1999, a spider spun its web across the lens of a security camera at a bank in Lisbon.
- For three nights, the guards watched a giant shape moving on the screen and called the police twice.
- On the fourth night, a cleaner climbed a ladder and found the spider, about the size of a coin.
- She let it out of the window.

### Fake
- In 1986, a fisherman in Maine named Eldon Pike pulled up a trap with a lobster inside wearing a small metal tag.
- The tag had been attached by a biology student in Nova Scotia, thirty-one years earlier.
- The lobster had travelled over 400 kilometres.
- Eldon mailed the tag back. The student, by then a professor, framed his letter.

## 11 · Travel Item

### True · Mehran Karimi Nasseri
- In 1988, a man named Mehran Karimi Nasseri arrived at Charles de Gaulle airport in Paris without his papers.
- He couldn't enter France, and couldn't be sent anywhere else.
- So he stayed, in Terminal 1, on a red bench, with his luggage beside him.
- He lived there for eighteen years.
- His story inspired the film The Terminal.

### True · Unclaimed Baggage Center
- When airlines can't reunite lost luggage with its owner, much of it ends up in Scottsboro, Alabama.
- There, a store called the Unclaimed Baggage Center buys the suitcases and sells what's inside.
- Shoppers find clothes, cameras, jewellery, instruments, even wedding dresses.
- People travel from all over the country just to look around.

### Fake
- In 1974, a man named Desmond Achterberg bought a used suitcase at a flea market in Rotterdam.
- In the lining he found 212 postcards, all addressed to the same woman, and never sent.
- A sailor had written them between 1939 and 1945.
- Desmond spent two years looking for her. She was 81, and still lived at the same address.
- He delivered the postcards by hand.

### Fake
- In 2015, a man named Dariusz Wolny packed a souvenir snow globe from Kraków in his hand luggage.
- Airport security said it held too much liquid. He refused to throw it away.
- So he missed his flight and took the train instead, two days to Lisbon, with the snow globe on his lap.
- It still stands on his shelf.

## 12 · Clothing

### True · Zoot Suit Riots
- In 1943, young Mexican Americans in Los Angeles wore zoot suits: baggy trousers, long jackets, wide shoulders.
- During the war, fabric was rationed, and some saw the suits as unpatriotic.
- For about a week, mobs of servicemen roamed the city, attacking young men in zoot suits and tearing off their clothes.
- The city council even debated banning the suits.

### True · Mad as a hatter
- In the 1800s, hat makers used a mercury compound to turn animal fur into felt.
- Breathing in its fumes, day after day, slowly poisoned them.
- Hatters developed trembling hands, irritability and strange behaviour.
- It's one explanation for the old saying "mad as a hatter".

### Fake
- In 1966, a tailor in Naples named Salvatore Iannuzzi made a suit with forty hidden pockets.
- A magician ordered it, paid in advance, and never came to collect it.
- Iannuzzi hung it in his shop window for thirty years, waiting.
- When he finally sold it, the buyer turned out to be the magician's grandson.

### Fake
- A woman from Bergen named Hilde Sørensen knitted one sweater for every year of her marriage.
- Each one had a pattern showing something that had happened that year.
- When her husband died after 54 years, she gave all 54 sweaters to the town museum.
- They hang there in a row, like a timeline.

## 13 · Jewelry

### True · Hope Diamond
- The Hope Diamond is one of the most famous gems in the world, a deep blue diamond of 45 carats.
- In 1958, the jeweller Harry Winston donated it to the Smithsonian in Washington.
- He sent it there by ordinary registered mail, in a plain brown package.
- The postage cost him less than three dollars. The insurance cost a lot more.

### True · Third Imperial (Fabergé egg)
- In 2014, a scrap metal dealer in the American Midwest was about to melt down a small golden egg he'd bought at a flea market.
- He had paid around fourteen thousand dollars for it, hoping to sell it for the gold.
- Nobody would pay what he'd hoped.
- Then he typed the name on it into a search engine.
- It was a lost Fabergé egg, made for the Russian imperial family, and worth millions.

### Fake
- In 1931, a watchmaker in Geneva named Émile Faucheux built a pocket watch that ran backwards.
- A banker had ordered it, saying he wanted to "win back the time he'd lost".
- When the banker died, he was buried with it.
- Faucheux made a second one for himself, and wore it until his last day.

### Fake
- A tattoo artist in Osaka named Kenji Morita kept a record of every tattoo he ever made, on rice paper.
- After forty years, the record ran to twelve thousand pages.
- He gave it to a museum on one condition: no customer's name could ever be shown.
- The pages are on display with every name covered in gold leaf.

## 14 · Furniture

### True · Resolute desk
- In 1854, the British ship HMS Resolute was abandoned in the Arctic ice.
- An American whaler found it drifting a year later, and the United States sent it back to Britain as a gift.
- When the ship was broken up, Queen Victoria had a desk made from its timbers.
- She gave the desk to the American president in 1880.
- Many presidents since have worked at it in the Oval Office.

### True · Great Bed of Ware
- In an inn in the English town of Ware stood a gigantic oak bed, more than three metres wide.
- It was built around 1590, and could sleep several couples at once.
- Shakespeare mentions it in one of his plays.
- Over the centuries, guests carved their initials into its wood.
- It's now in the Victoria and Albert Museum in London.

### Fake
- In 1968, a carpenter from a village near Trondheim named Rolf Haugen started building a chair for every child born in the village.
- Each one had the child's name burned into the backrest.
- He built 341 chairs before he retired.
- The village hall still keeps the ones whose owners moved away.

### Fake
- In 2002, a family in Lyon bought an antique wardrobe at an auction.
- Behind its back panel they found a hidden compartment with a German officer's diary from 1943.
- Day by day, it described his plan to desert.
- The last entry says he would leave that night.
- Nobody knows if he made it.

## 15 · Tool

### True · Antikythera mechanism
- In 1901, sponge divers off the Greek island of Antikythera brought up corroded lumps of bronze from an ancient shipwreck.
- Decades later, X-rays revealed dozens of tiny gear wheels inside.
- It was a hand-cranked device, more than two thousand years old.
- It could predict the movements of the sun and the moon, and even eclipses.
- Nothing as complex would be built again for over a thousand years.

### True · Heidemarie Stefanyshyn-Piper
- In 2008, astronaut Heidemarie Stefanyshyn-Piper was on a spacewalk outside the International Space Station.
- A grease gun had leaked inside her tool bag, and while she was cleaning up, the bag drifted away.
- It circled the Earth on its own for months.
- People on the ground could spot it with binoculars, a tiny shining dot crossing the sky.

### Fake
- In 1977, a carpenter in Ohio named Walt Brennan lost his favourite hammer while building a barn.
- In 2019, his grandson tore the barn down.
- The hammer was inside one of the walls, where Walt had boarded it in by mistake.
- His initials were still on the handle.

### Fake
- In 1955, a Finnish engineer named Aarne Virtanen designed a folding shovel for the army.
- The army rejected it as too complicated.
- So he sold the design to a garden shop instead, for a crate of beer.
- Over the next forty years, the shop sold more than two million of them.

## 16 · Currency

### True · Rai stones
- On the island of Yap, in the Pacific, money was once made of huge stone discs, some taller than a person.
- The stones were quarried on another island hundreds of kilometres away and brought back by canoe.
- They were too heavy to move, so ownership changed by agreement: everyone simply remembered who owned which.
- One stone sank to the bottom of the sea on the way. It still counted, because everyone agreed it was there.

### True · History of bitcoin
- In 2010, a programmer in Florida named Laszlo Hanyecz wanted to show that bitcoin could buy something real.
- He offered 10,000 bitcoins to anyone who would get him two pizzas.
- Someone did.
- Years later, those 10,000 bitcoins were worth hundreds of millions of dollars.
- The day, 22 May, is now celebrated as Bitcoin Pizza Day.

### Fake
- In 1964, a coin dealer in Birmingham named Leonard Pratt found a penny with the Queen's head stamped upside down.
- He sold it for a fortune and retired to Spain.
- Years later, the Royal Mint admitted it had struck exactly three such coins as a test, and one had gone missing.
- The other two are still locked in its vault.

### Fake
- In 2008, a waiter in Buenos Aires named Martín Dalla Costa got a hundred-dollar tip on a ten-dollar bill.
- The customer left a note: "Pass it on."
- He did, the next day, to a stranger on the bus.
- Ten years later, a reporter traced the chain through 44 people, and all the way back to the same café.

## 17 · Digital Device

### True · Atari video game burial
- In 1983, the video game company Atari had warehouses full of unsold cartridges, including a famously bad E.T. game.
- Trucks dumped them in a landfill in the desert near Alamogordo, New Mexico.
- For thirty years, many people thought the story was an urban legend.
- In 2014, a film crew dug up the site. The cartridges were there.

### True · Furby
- In 1998, the Furby became one of the most wanted toys in the world.
- It seemed to learn words from the people around it.
- In 1999, the US National Security Agency banned Furbies from its offices, worried they could record secrets.
- In fact, the toy couldn't record anything at all.

### Fake
- In 2006, a Finnish teenager named Joonas Rantala left his mobile phone in a taxi in Helsinki.
- For a week, the taxi driver kept answering it and taking messages for him.
- When Joonas finally called his own number, the driver had a notebook full of messages, one of them a job offer.
- He took the job.

### Fake
- In 2012, a television in a retirement home in Bavaria started switching itself on to the same cooking show every night at 3 a.m.
- Staff thought it was haunted. Technicians found nothing wrong.
- In the end, one resident confessed: she had taught herself to programme it, so it would wake her for her favourite chef.

## 18 · Stationery

### True · Post-it note
- In 1968, a chemist named Spencer Silver tried to make a super-strong glue, and failed. His glue was weak and peeled right off.
- For years, nobody knew what to do with it.
- Then a colleague, Art Fry, got annoyed that his bookmarks kept falling out of his church hymn book.
- He coated slips of paper with Silver's glue.
- That was the beginning of the Post-it Note.

### True · Codex Leicester
- Leonardo da Vinci filled a notebook with ideas about water, rocks and why the moon glows.
- It's written in mirror writing, from right to left.
- In 1994, Bill Gates bought it at auction for over thirty million dollars.
- It's one of the most expensive books ever sold.

### Fake
- In 1952, a schoolteacher in Bristol named Margaret Hollis confiscated a notebook from a ten-year-old boy who was drawing in class.
- She kept it in her desk drawer for forty years.
- The boy grew up to be an animator, and she gave it back to him at his retirement party.
- It had the first sketches of the character that made his career.

### Fake
- In 1974, a pen factory in Turin made a batch of ballpoint pens whose ink slowly changed colour over a year.
- Someone had mixed up two chemicals.
- Instead of recalling them, the company sold them as "diary pens", so you could see how old each entry was.
- They sold out in a month.

## 19 · Food

### True · Great Molasses Flood
- In January 1919, a huge tank of molasses burst in Boston's North End.
- A wave of sticky syrup, several metres high, rushed through the streets.
- It knocked buildings off their foundations and trapped people and horses.
- Twenty-one people died.
- Locals said that on hot summer days, the neighbourhood smelled of molasses for decades.

### True · Spaghetti-tree hoax
- On April Fools' Day 1957, the BBC broadcast a short report about the spaghetti harvest in Switzerland.
- It showed a family picking spaghetti from trees.
- Hundreds of viewers called in, many of them asking how to grow their own spaghetti tree.
- The BBC told some of them to put a sprig of spaghetti in a tin of tomato sauce and hope for the best.

### Fake
- In 1987, a cheese maker in the French Alps named Bernard Rochat buried a wheel of cheese in a glacier to keep it cold.
- He forgot exactly where.
- In 2015, as the glacier melted back, a hiker found it, still wrapped.
- Bernard was invited to taste it. He said it was the best cheese he had ever made.

### Fake
- In 1931, a baker in Vienna named Ferdinand Kranz baked a loaf every morning for a customer who never came to collect it.
- He kept it up for 22 years.
- When asked why, he said the man had paid for a lifetime of bread in advance, back in 1909.
- Ferdinand gave each loaf to a homeless shelter.

## 20 · Beverage

### True · London Beer Flood
- In October 1814, a giant vat of beer burst at a brewery in central London.
- It knocked over other vats, and more than a million litres of beer poured into the streets.
- The wave flattened houses in a poor neighbourhood nearby.
- Eight people died.
- The court ruled the brewery was not to blame. It was an "act of God".

### True · Charles Joughin
- Charles Joughin was the chief baker on the Titanic.
- On the night it sank, he helped load the lifeboats, threw deck chairs overboard as floats, and drank whisky.
- He rode the stern down as the ship went under, and stepped off into the freezing water.
- He stayed in the sea for hours, and survived. He gave the whisky some of the credit.

### Fake
- In 1978, a milkman in Leeds named Arthur Holroyd delivered milk to the same house every morning for eleven years.
- He never once saw the owner.
- When the house was sold, the new owners found every bottle he'd ever delivered, washed and stacked in the cellar, nearly four thousand of them.
- Inside one was a thank-you letter, addressed to Arthur.

### Fake
- In 2005, a Japanese tea master named Hiroshi Kanda served the same pot of tea to forty guests, one each day, for forty days.
- He topped it up with hot water every morning and never changed the leaves.
- The last guest, a critic, called it the finest tea he'd ever had.
- Kanda said it tasted of every conversation it had heard.

## 21 · Four-Wheeled Vehicle

### True · Bertha Benz
- In August 1888, Bertha Benz took her husband's new motor car without telling him.
- With her two teenage sons, she drove it about a hundred kilometres to visit her mother.
- On the way, she bought fuel at a pharmacy, and cleared a blocked fuel line with her hat pin.
- It was the first long-distance car journey in history.
- She let her husband Karl know by telegram, once she'd arrived.

### True · 1908 New York to Paris Race
- In 1908, six cars set off from New York to drive to Paris, the long way: across America, Siberia and Europe.
- There were hardly any roads. In places, the cars drove along railway tracks.
- The winning car, an American Thomas Flyer, reached Paris after about five months.
- Only three cars finished.

### Fake
- In 1973, a bus driver in Glasgow named Hamish Kerr drove his route for a whole week without a single passenger.
- The new timetable had been printed with the wrong route number.
- He kept driving anyway, stopping at every stop, exactly on time.
- On Friday, one passenger got on: a journalist who'd heard about it. The story made the front page.

### Fake
- A soapbox racer from Tyrol named Lukas Brandauer built his first cart at the age of seven, from an old pram.
- He kept racing the same cart, rebuilt every year, until he was 70.
- In his last race, he crossed the line exactly 63 years to the day after his first.
- He came last both times.

## 22 · Two-Wheeled Vehicle

### True · Annie Londonderry
- In 1894, a woman named Annie Kopchovsky set out from Boston to cycle around the world.
- She had barely ridden a bicycle before.
- A water company paid her to carry its name, so she called herself Annie Londonderry.
- She came back fifteen months later, after travelling by bike, ship and train, and was famous.

### True · Thomas Stevens (cyclist)
- In 1884, an Englishman named Thomas Stevens set off from San Francisco on a penny-farthing.
- He rode it across America, then across Europe and Asia.
- In 1886, he arrived in Yokohama, Japan: the first person to cycle around the world.
- He carried a revolver, a few spare clothes and a raincoat that doubled as his tent.

### Fake
- A postman in Bruges named Pieter Declercq rode the same bicycle on his round for thirty years.
- He calculated that he had ridden the distance to the moon.
- When he retired, the post office hung the bike on the wall of the sorting room.
- The sign next to it says: "384,400 km."

### Fake
- In 2004, a woman named Carla Mendoza rode a moped from Lisbon to Istanbul to scatter her father's ashes.
- He had always dreamed of that trip, but never found the time.
- The moped broke down eleven times on the way.
- Each time, a stranger stopped to help, and she wrote all eleven names in her father's old passport.

## 23 · Rail Vehicle

### True · Tuffi
- In 1950, a circus in Wuppertal, Germany, had an idea for some publicity: give a young elephant named Tuffi a ride on the city's suspension railway.
- Halfway, Tuffi panicked, broke through the side of the carriage, and jumped.
- She fell about ten metres into the river below.
- She got away with a few scratches.

### True · Montparnasse derailment
- In October 1895, an express train came into the Montparnasse station in Paris much too fast.
- Its brakes failed.
- It crossed the whole station, smashed through the wall, and plunged onto the street below.
- The locomotive ended up standing on its nose, on the pavement.
- The photo of it became one of the most famous railway pictures ever taken.

### Fake
- In 1966, a tram in Lisbon broke down halfway up a hill and couldn't be moved for three days.
- The passengers on that last ride refused to leave until it was fixed.
- Neighbours passed them food through the windows.
- When it finally moved again, the whole street came out to applaud.

### Fake
- For one year in 2001, a subway conductor in Tokyo named Takeshi Ono announced every station in a slightly different voice.
- Regular passengers started betting on which voice would come next.
- When he retired, three hundred commuters waited on the platform to say goodbye.
- He made his last announcement in his own voice.

## 24 · Watercraft

### True · Mary Celeste
- In December 1872, a ship was found drifting in the Atlantic, sails up, with nobody on board.
- It was the Mary Celeste.
- Its cargo was untouched. There was food and water for months.
- The lifeboat was gone. The captain, his wife, their two-year-old daughter and the crew were never seen again.
- Nobody knows what happened.

### True · Poon Lim
- In 1942, a Chinese steward named Poon Lim was working on a British ship when it was torpedoed in the Atlantic.
- He found an empty life raft and climbed aboard.
- He survived alone for 133 days, catching fish and birds and collecting rainwater.
- Fishermen finally rescued him near the coast of Brazil.
- When told it was a record, he said he hoped nobody would ever have to break it.

### Fake
- In 1999, a retired Dutch sea captain named Jan Hoekstra started building a boat in his garden, a hundred kilometres from the sea.
- It took him nine years.
- When it was finished, it was too big to get out, so his neighbours helped him take down a wall.
- The following summer, he sailed it to Norway.

### Fake
- In 1971, a woman named Inge Halvorsen rowed alone across the North Sea in an open wooden boat.
- She did it to deliver a letter to her sister in Scotland, because she was afraid of flying.
- The crossing took nineteen days.
- Her sister, it turned out, had just moved to Canada.

## 25 · Aircraft

### True · Lawnchair Larry flight
- In 1982, a truck driver in Los Angeles named Larry Walters tied more than forty helium weather balloons to a garden chair.
- He took sandwiches, a drink, and a pellet gun to pop balloons when he wanted to come down.
- He rose almost five kilometres into the sky, into the airspace of Los Angeles airport.
- Airline pilots radioed in that they'd seen a man in a lawn chair.
- He came down after about 45 minutes, tangled in power lines, and was fined.

### True · Mathias Rust
- In May 1987, an 18-year-old German pilot named Mathias Rust flew a small rented plane from Helsinki to Moscow.
- He crossed some of the most heavily guarded airspace in the world without being stopped.
- Then he landed right next to the Kremlin, by Red Square.
- He climbed out and signed autographs, until he was arrested.

### Fake
- In 1985, a balloonist named Aurelio Fantini drifted off course over the Alps and landed in the courtyard of a monastery.
- The monks had taken a vow of silence. Nobody said a word.
- They fed him, gave him a bed, and in the morning helped him pack up his balloon.
- He came back every year after that, on foot.

### Fake
- In 2017, a drone carrying medicine to a remote Scottish island got lost in fog.
- It landed on a fishing boat twelve kilometres off course.
- The fisherman delivered the package himself.
- The island's doctor paid him the delivery fee: one bottle of whisky.

## 26 · Village

### True · Whittier, Alaska
- In the little town of Whittier, Alaska, nearly all of the roughly 270 residents live in a single fourteen-storey building.
- The building has the police station, the post office, a shop and a church.
- A tunnel connects it to the school, so children don't have to go outside in winter.
- The only road into town runs through a long tunnel that closes at night.

### True · Stubbs (cat)
- In 1997, the people of Talkeetna, a village in Alaska, didn't like any of the candidates for mayor.
- So a ginger cat named Stubbs became their honorary mayor.
- He held the job for almost twenty years.
- He spent his days at the general store, where tourists came to visit him.

### Fake
- In 1958, the Austrian village of Steinwies voted on whether to silence its church bells.
- The vote was tied, 143 to 143.
- To settle it, they asked the oldest resident, who was 102 and deaf.
- She asked, "What bells?" They have been silent ever since.

### Fake
- In 1977, a village in the Scottish Highlands called Arnmore lost its only shop.
- The villagers took turns running it themselves, one family per week.
- It has never closed since, not even on Christmas Day.
- Every family's name is on a plaque behind the till.

## 27 · Small Town

### True · Kiruna
- Kiruna, in the far north of Sweden, sits on top of one of the biggest iron ore mines in the world.
- The mine is slowly making the ground beneath the town crack and sink.
- So the whole town centre is being moved, about three kilometres east.
- Some historic buildings, including its big wooden church, have been lifted and moved in one piece.

### True · Roswell incident
- In 1947, a rancher near the small town of Roswell, New Mexico, found strange debris scattered across his land.
- The army announced it had recovered a "flying disc".
- The next day, it said it was only a weather balloon.
- Decades later, the military explained it had been a secret balloon used to listen for Soviet nuclear tests.
- The town now has a UFO museum.

### Fake
- In 1984, the German town of Bad Lindenau built a new bridge over its river.
- It was finished on time and under budget, but on the wrong side of town, because of a surveyor's mistake.
- Instead of moving the bridge, they moved the road.
- Locals still call it "the bridge that brought the road".

### Fake
- In 1969, the mayor of a small town in Provence promised to paint the town hall pink if the local football team won the cup.
- They won.
- The town hall has been pink ever since, because nobody could agree on who should pay to paint it back.

## 28 · Mid-sized City

### True · Dancing plague of 1518
- In July 1518, a woman in Strasbourg stepped into the street and began to dance.
- She didn't stop for days.
- Within weeks, dozens of others had joined her, dancing without rest.
- The authorities hired musicians, believing that more dancing would cure them.
- Some reportedly danced until they collapsed. Nobody knows for certain why it happened.

### True · Halifax Explosion
- In December 1917, two ships collided in the harbour of Halifax, in Canada. One of them was full of explosives.
- It caught fire, and blew up.
- It was the largest man-made explosion before the atomic bomb.
- Almost two thousand people died, and a large part of the city was flattened.
- Every year since, Halifax has sent a Christmas tree to Boston, to thank the city for its help.

### Fake
- In 1923, the city council of Bruges voted to paint every front door in the old town the same shade of green.
- It took four years and two thousand litres of paint.
- In 1931, a new council voted to undo it.
- If you scrape the paint on an old door in Bruges, you can still find the green.

### Fake
- A man in New Orleans named Lucien Batiste played the trumpet on the same street corner every evening for thirty years.
- He never asked for money, and never took any.
- When he died, the city named the corner after him.
- Mourners left a trumpet there. It has never been stolen.

## 29 · Large City

### True · Emperor Norton
- In 1859, a San Francisco businessman named Joshua Norton, who had lost his fortune, declared himself Emperor of the United States.
- The city played along.
- He printed his own money, and some shops accepted it.
- He issued decrees, including one ordering a bridge to be built across the bay.
- When he died, thousands of people lined the streets for his funeral.

### True · 1755 Lisbon earthquake
- On the morning of All Saints' Day, 1755, a massive earthquake struck Lisbon while the churches were full.
- Candles started fires all over the city. Then a tsunami swept in from the river.
- Much of the city was destroyed, and tens of thousands of people died.
- The disaster shook the thinkers of Europe, and helped give birth to the scientific study of earthquakes.

### Fake
- In 1986, the city of Rotterdam received an anonymous gift: enough money to plant one tree for every child born there that year.
- More than seven thousand trees were planted.
- Each one still has a small metal tag with a birth date.
- People in their forties now go looking for "their" tree.

### Fake
- In 1991, the city of Cartagena, in Colombia, banned car horns in the old town for one day.
- People liked it so much that the ban was extended for a week, then a year.
- It's still in place.
- Drivers caught honking have to pay a street musician to play for an hour.

## 30 · Metropolis

### True · Great Stink
- In the hot summer of 1858, the River Thames in London was full of raw sewage.
- The smell was so bad that Parliament soaked its curtains in chemicals to keep it out.
- Within weeks, they approved the money for a new sewer system.
- Its engineer, Joseph Bazalgette, built it, and much of it is still in use today.

### True · Philippe Petit
- On a morning in August 1974, a French high-wire walker named Philippe Petit stepped onto a cable strung between the Twin Towers in New York.
- He was more than 400 metres above the street.
- He and his friends had sneaked in the night before to rig it.
- He crossed back and forth eight times, and even lay down on the wire.
- When he stepped off, he was arrested.

### Fake
- In 2002, a man in São Paulo named Ricardo Alves counted every lit window he could see from his apartment.
- He did it every evening for a year.
- He published the results as a book, "One Year of Lights".
- It sold out, and the city used it to plan its energy-saving campaign.

### Fake
- In 1967, a Paris taxi driver named Gérard Vasseur picked up a passenger who asked to be driven "anywhere, until the money runs out".
- They drove for eleven hours, through the night, all the way to Marseille.
- The passenger paid in cash and walked straight into the sea for a swim.
- Vasseur never learned his name, but got a postcard from him every Christmas for twenty years.

## 31 · Grassland

### True · Dust Bowl
- In the 1930s, a terrible drought hit the Great Plains of the United States, where the prairie grass had been ploughed up for farming.
- Without the roots of the grass to hold it, the soil blew away.
- Huge black dust storms rolled across the country.
- One, in 1935, was so thick that it turned day into night. They called it Black Sunday.
- Hundreds of thousands of people left the region.

### True · Emu War
- In 1932, farmers in Western Australia complained that around twenty thousand emus were eating their wheat.
- The army was sent in, with machine guns.
- The emus scattered, dodged, and outran the soldiers.
- After about a month, the operation was called off.
- The emus won.

### Fake
- In 1999, a Mongolian herder named Batbayar Dorj lost three hundred sheep in a storm on the steppe.
- He searched for weeks.
- In spring, they walked back to his camp on their own, 299 of them, led by his oldest ram.
- The missing one turned up a year later, with a lamb.

### Fake
- In 1984, a team of biologists counted every single flower in one meadow in the Swiss Alps.
- It took them six weeks.
- The final number was 2,104,553.
- In 2014, they went back to count again. There were fewer than half.

## 32 · Forest

### True · Juliane Koepcke
- On Christmas Eve 1971, a plane was struck by lightning over the Peruvian rainforest and broke apart in the air.
- A 17-year-old girl named Juliane Koepcke fell about three kilometres, still strapped to her seat.
- She survived, with a broken collarbone.
- Alone, she followed streams through the jungle for ten days, until she found some loggers.
- She was the only survivor.

### True · Hiroo Onoda
- In 1944, a Japanese lieutenant named Hiroo Onoda was sent to the jungle of Lubang Island, in the Philippines, with orders never to surrender.
- The war ended in 1945. He didn't believe it.
- He kept hiding in the jungle, and fighting, for 29 years.
- In 1974, his former commanding officer flew out to order him in person to stand down.
- Only then did he hand over his sword.

### Fake
- In 1960, a Polish forester named Kazimierz Wójcik planted a single oak in the middle of a pine forest.
- He visited it every Sunday for fifty years.
- When he died, his family found a tin box he had buried between its roots.
- Inside was a letter to whoever found it, and a wedding photo.

### Fake
- In 2007, a mapping team in Borneo found a hollow tree so big that a family had lived inside it for two generations.
- It had a hearth, a ladder, and shelves cut into the wood.
- The family moved out when the tree began to lean.
- It finally fell in 2012.

## 33 · Mountains

### True · Uruguayan Air Force Flight 571
- In October 1972, a plane carrying a Uruguayan rugby team crashed high in the Andes.
- The survivors waited in the wreckage, in the snow and the cold, while the search teams gave up.
- To survive, they had to eat the bodies of those who had died.
- After two months, two of them set out on foot across the mountains to find help.
- Ten days later, they found a shepherd. Sixteen people were rescued.

### True · Beck Weathers
- In the 1996 Everest disaster, a climber named Beck Weathers collapsed in a storm high on the mountain.
- He was left for dead, twice. His family were told he had died.
- Hours later, he woke up, got to his feet and stumbled back into camp alone, his face and hands frozen.
- He lost his right arm and parts of his left hand, but he survived.

### Fake
- In 1932, a Swiss mountain guide named Josef Imboden carried a piano up to a mountain hut at 3,000 metres, on his back, in pieces.
- It took him eleven trips.
- The piano is still there, and climbers play it before sunrise.

### Fake
- In 2010, a climber named Tomasz Rybak was stranded on a ledge in the Tatra mountains for three nights.
- He kept himself awake by reciting every poem he had learned at school, in order.
- Rescuers heard him before they saw him.
- He has since published a book of those poems.

## 34 · Desert

### True · Mauro Prosperi
- In 1994, an Italian policeman named Mauro Prosperi was running a six-day race across the Sahara, in Morocco.
- A sandstorm blew him off course.
- He was lost for nine days. He drank his own urine, and ate bats he found in a shrine.
- A nomad family finally found him, in Algeria, almost three hundred kilometres off course.
- He went back to run the race again, many times.

### True · Lady Be Good (aircraft)
- In 1943, an American bomber called Lady Be Good failed to return from a mission.
- In the dark, it had flown far past its base, deep into the Libyan desert.
- In 1958, oil explorers found it lying in the sand, almost intact.
- The crew had bailed out and tried to walk out of the desert. Their remains were found many kilometres away.

### Fake
- In 1970, a Bedouin guide named Salem al-Harbi found a motorcycle buried in the dunes of Jordan, still in working order.
- It had belonged to a British archaeologist who vanished in 1936.
- There was still petrol in the tank.
- The archaeologist was never found.

### Fake
- In 2013, a Chilean astronomer named Valentina Rojas planted a tomato in the Atacama desert as a joke.
- She watered it once a week with leftover coffee.
- It survived, and grew fourteen tomatoes.
- They're kept in a jar at the observatory.

## 35 · Island

### True · Alexander Selkirk
- In 1704, a Scottish sailor named Alexander Selkirk argued with his captain and asked to be left on an uninhabited island off Chile.
- He regretted it straight away, but the ship sailed off without him.
- He lived alone there for more than four years, hunting goats and reading his Bible.
- The ship he had left later sank.
- His story is thought to have inspired the novel Robinson Crusoe.

### True · Ada Blackjack
- In 1921, an Inuit woman named Ada Blackjack joined an expedition to Wrangel Island, in the Arctic, as its seamstress.
- The supplies ran out. Three of the men left to get help, and were never seen again.
- She nursed the last remaining man until he died.
- Then she survived alone for months, trapping foxes and hunting, until a ship arrived in 1923.

### Fake
- In 1966, a Greek fisherman named Yannis Petrakis inherited a tiny island in the Aegean.
- It had no water and no trees, only a small chapel.
- He rowed out every Sunday for forty years to light a candle in it.
- In his will, he left the island to its goats.

### Fake
- In 1989, an island in a Finnish lake turned out to have exactly one resident: a retired teacher named Aili Koskinen.
- She had lived there alone for 26 years, crossing to the mainland only when the lake froze.
- In winter, she skied to the shop. In summer, she didn't go at all.
- She said she had never once been lonely.

## 36 · North America

### True · Mike the Headless Chicken
- In 1945, a farmer in Colorado tried to kill a chicken named Mike for dinner.
- The axe missed the brain stem.
- Mike kept walking around, pecking, and even trying to crow, without his head.
- His owner fed him through his neck with a dropper.
- He lived for another eighteen months, and toured the country as a sideshow.

### True · Great Canadian Maple Syrup Heist
- The province of Quebec keeps a strategic reserve of maple syrup, in barrels, in giant warehouses.
- Between 2011 and 2012, thieves slowly stole around 3,000 tonnes of it from one of them, worth many millions of dollars.
- They replaced some of the syrup in the barrels with water.
- It was discovered during an inventory check. Several people were convicted.

### Fake
- In 1978, a Mexican farmer named Elías Montoya dug a well and struck hot water instead of cold.
- He built a bathhouse around it.
- Within a year, his village had a hotel, a bus line and a festival.
- The well dried up in 1990. The festival is still held, around an empty hole.

### Fake
- In 1956, a Canadian Mountie named Robert Gaudet chased a bank robber on horseback across the frozen St. Lawrence River.
- Halfway across, the ice cracked.
- He pulled the robber out of the water, then arrested him on the far bank.
- Years later, the two of them opened a bakery together.

## 37 · South America

### True · Hippopotamuses in Colombia
- The drug lord Pablo Escobar kept a private zoo on his estate in Colombia, including four hippos.
- After he was killed in 1993, the hippos were left behind.
- They wandered into the nearby rivers, and multiplied.
- Today there are well over a hundred of them, the largest herd of wild hippos outside Africa.
- Scientists consider them an invasive species.

### True · Fordlândia
- In 1928, Henry Ford built an American-style town in the Brazilian Amazon, to grow rubber for his car tyres.
- It had houses, a golf course and a dance hall, with American rules: no alcohol.
- The rubber trees got sick, and the workers rebelled against the rules and the food.
- Ford never visited it once.
- The town was abandoned. Its ruins still stand by the river.

### Fake
- In 1987, a Peruvian llama herder named Quispe Mamani taught his llamas to cross a rope bridge one at a time, by singing a different song for each animal.
- When he died, his son couldn't remember the songs.
- The llamas refused to cross the bridge for a whole year.

### Fake
- In 2001, a woman in Buenos Aires named Graciela Ferraro danced the tango with a different partner every night for 365 nights.
- She kept a notebook with every name.
- On the last night, she danced with the first partner again.
- They were married six months later.

## 38 · Europe

### True · Ötzi
- In 1991, two German hikers in the Alps, on the border between Austria and Italy, found a body melting out of a glacier.
- They thought it was a lost mountaineer.
- It was a man who had died about 5,300 years ago.
- He had an arrowhead in his shoulder. He'd been killed.
- He's now known as Ötzi, the Iceman.

### True · Lascaux
- In 1940, a teenager in southwest France followed his dog to a hole in the ground.
- He came back with three friends and a lamp.
- Inside, the walls of a cave were covered with paintings of horses, bulls and deer.
- They were around 17,000 years old.
- It became one of the most famous art sites in the world.

### Fake
- In 1973, a farmer in Normandy named Gaston Lefèvre ploughed up a medieval sword in his field.
- He hung it over his fireplace.
- Forty years later, a visiting historian noticed an inscription on the blade.
- It was the name of the field: the same name it still has today.

### Fake
- In 2005, a Norwegian named Henrik Bjørnstad drove the whole length of Europe, from the North Cape to Sicily, on a 1960s tractor.
- At 25 kilometres per hour, it took him 71 days.
- He slept in the cab and cooked on the engine.
- In Sicily, he sold the tractor for the price of a ferry ticket home.

## 39 · Africa

### True · Lake Nyos disaster
- On the night of 21 August 1986, a lake in the hills of Cameroon released a huge cloud of carbon dioxide.
- The gas was heavier than air, and flowed down into the valleys.
- It silently suffocated around 1,700 people and thousands of animals, many of them in their sleep.
- Today, pipes in the lake release the gas slowly, so it can't happen again.

### True · Jack (baboon)
- In South Africa in the 1880s, a railway signalman named James Wide lost both of his legs in an accident.
- He bought a baboon named Jack to help him.
- Jack learned to work the railway signals, pulling the right levers when the trains whistled.
- The railway officially employed him, and he's said never to have made a mistake.
- He was paid twenty cents a day, and half a bottle of beer each week.

### Fake
- In 1991, a Moroccan rug maker named Fatima Ouazzani wove a rug showing a map of her village, every house and every tree.
- It took her nine years.
- When the village was flooded for a dam in 2005, the rug was the only map left.
- Former villagers still visit her to point out where they used to live.

### Fake
- In 1969, an Egyptian boy named Karim Fathy found a clay jar on the bank of the Nile, full of tiny wooden boats.
- Each boat was the size of a finger, carved more than three thousand years ago.
- There were 365 of them.
- They're now in a museum in Cairo, with one on display for each day of the year.

## 40 · Asia-Pacific

### True · Terracotta Army
- In 1974, farmers in China were digging a well near the city of Xi'an.
- They hit pieces of a clay figure.
- It was part of an army of thousands of life-sized soldiers, buried more than 2,200 years ago with China's first emperor.
- Every soldier has a different face.
- Archaeologists are still digging.

### True · Tham Luang cave rescue
- In June 2018, twelve boys from a football team in Thailand went exploring in a cave with their coach.
- Monsoon rain flooded the cave behind them.
- They were trapped deep inside, on a muddy ledge, for more than two weeks.
- Divers came from all over the world to help.
- All thirteen were brought out alive, through kilometres of flooded tunnels. One rescuer lost his life.

### Fake
- A noodle seller in Hanoi named Nguyen Thi Lan sold soup from the same street corner every morning for fifty years.
- She never once raised her price.
- When she retired, her regulars collected money to buy her a house.
- She opened a new noodle stall in front of it.

### Fake
- In 1989, the Japanese town of Kamiyoshi held a contest to find the best-sounding temple bell in the country.
- The winning bell turned out to be cracked.
- The judges said the crack was what made it beautiful.
- It has rung, crack and all, every New Year's Eve since.

## 41 · Film

### True · Louis Le Prince
- In 1888, an inventor named Louis Le Prince filmed a few seconds of people walking around a garden in Leeds.
- It's believed to be the oldest surviving motion picture.
- Two years later, he boarded a train in France, heading for Paris.
- He never arrived. No trace of him or his luggage was ever found.
- His disappearance has never been solved.

### True · The Blair Witch Project
- In 1999, a low-budget horror film called The Blair Witch Project came out.
- It was presented as found footage from three student filmmakers who had disappeared in the woods.
- Its website and posters treated the disappearance as real.
- Many viewers believed the actors had actually died.
- The film cost almost nothing to make, and earned nearly 250 million dollars.

### Fake
- In 1962, a projectionist at a small cinema in Sweden showed the reels of a new film in the wrong order.
- Nobody complained.
- The film's director happened to be in the audience, and liked his film better that way.
- He had it re-edited in the projectionist's order for the international release.

### Fake
- In 1934, a silent film actress named Lotte Varga refused to make films with sound, convinced that her voice would ruin her.
- She retired at the age of 29.
- In 1981, a recording of her singing turned up in an attic in Budapest.
- Her voice was beautiful.

## 42 · Music

### True · 4′33″
- In 1952, the pianist David Tudor walked onto a stage in New York State, sat down at the piano and opened the lid.
- Then he did nothing, for four minutes and thirty-three seconds.
- The piece, by the composer John Cage, is called 4′33″.
- The music is whatever the audience hears: the wind, the rain, people coughing, people walking out.

### True · Once Upon a Time in Shaolin
- In 2015, the hip-hop group Wu-Tang Clan made a single copy of their album Once Upon a Time in Shaolin.
- It came in a hand-carved silver box.
- It was sold to one buyer, Martin Shkreli, for two million dollars.
- He was later convicted of fraud, and the album was seized by the US government.

### Fake
- In 1977, a pianist named Augustin Moreau was playing a concert in Lyon when the power went out.
- He played the rest of the programme from memory, in total darkness.
- The audience stayed in their seats for two hours.
- When the lights came back on, he was playing the last chord.

### Fake
- In 1964, after a collapse at a mine in a Welsh village, the village choir sang to the miners trapped underground.
- They sang down the ventilation shaft for two days.
- The miners sang back.
- All eleven were rescued, and every one of them joined the choir.

## 43 · Literature

### True · Frankenstein
- In the summer of 1816, a group of writers were stuck indoors at a villa by Lake Geneva because of endless rain.
- Lord Byron challenged them all to write a ghost story.
- Eighteen-year-old Mary Shelley came up with a tale about a scientist who builds a living creature.
- It became Frankenstein.

### True · Hadley Richardson
- In 1922, Ernest Hemingway's wife Hadley packed his manuscripts into a suitcase to bring them to him in Switzerland.
- At a railway station in Paris, the suitcase was stolen.
- Almost everything he had written so far was in it, including the carbon copies.
- It was never found.

### Fake
- In 1971, a librarian in Dublin named Nora Fitzgerald found a book in the return box that had been borrowed in 1898.
- Inside was a note: "Sorry. Finished it."
- The late fee would have come to more than four hundred pounds.
- The library framed the note instead.

### Fake
- In 1953, a novelist named Ilse Reinhart buried the only copy of her finished novel in her garden in Hamburg, saying it wasn't good enough.
- She told only her daughter.
- In 2008, her granddaughter dug it up. The pages were damp, but readable.
- It was published the next year, and became a bestseller in Germany.

## 44 · Game

### True · Tetris
- In 1984, a Soviet computer engineer named Alexey Pajitnov made a puzzle game in his spare time, in Moscow.
- Falling blocks, each made of four squares, that you fit into rows.
- It spread from computer to computer across the country, copied on floppy disks.
- Under the Soviet system, he earned nothing from it for years.
- Today, Tetris is one of the best-selling video games of all time.

### True · Deep Blue versus Garry Kasparov
- In 1997, world chess champion Garry Kasparov played a six-game match against an IBM computer called Deep Blue.
- He had beaten it the year before.
- This time, Deep Blue won.
- Kasparov suspected that humans had helped the machine, and asked for a rematch.
- IBM said no, and retired Deep Blue.

### Fake
- In 1979, two brothers in Glasgow started a game of chess by post, one move per letter.
- They kept playing after one of them emigrated to Australia.
- The game lasted 31 years.
- It ended in a draw.

### Fake
- In 2004, a board game designer named Henning Krause invented a game that couldn't be won, only lost slowly.
- No publisher wanted it.
- He sold it himself from his garage in Kassel, and it became a cult hit.
- There's still a tournament every year, where the "winner" is whoever loses last.

## 45 · Sports

### True · Athletics at the 1904 Summer Olympics – Men's marathon
- The marathon at the 1904 Olympics in St. Louis was run in the heat, on dusty roads.
- The first man across the finish line, Fred Lorz, had ridden much of the way in a car.
- He was disqualified.
- The real winner, Thomas Hicks, was given strychnine and brandy by his team during the race to keep him going.
- He had to be held up as he crossed the line.

### True · Dorando Pietri
- At the 1908 Olympics in London, an Italian runner named Dorando Pietri entered the stadium first in the marathon.
- He was so exhausted that he turned the wrong way, and fell several times.
- Officials helped him up and guided him over the line.
- Because of that help, he was disqualified.
- Queen Alexandra gave him a silver cup anyway.

### Fake
- In 1967, a Hungarian fencer named László Halmi faced his own twin brother in the national final.
- The bout went on for so long that the judges stopped it.
- They declared both brothers champions.
- They shared the trophy, a month each, for the rest of their lives.

### Fake
- A Sunday football team in a Belgian village lost every single match for eleven seasons in a row.
- The fans kept coming anyway.
- In their 247th game, they finally scored, thanks to an own goal by the other team.
- They still lost, five to one, but the village celebrated all night.

## 46 · Provider

### True · Johnny Appleseed
- In the early 1800s, a man named John Chapman walked across the American frontier, planting apple tree nurseries.
- He often went barefoot, and lived very simply.
- He sold or gave away his young trees to settlers.
- People called him Johnny Appleseed, and he became an American legend.

### True · Caesar salad
- In the 1920s, an Italian immigrant named Caesar Cardini ran a busy restaurant in Tijuana, Mexico.
- As the story goes, one Fourth of July, his kitchen ran low on supplies.
- He threw together what he had: romaine lettuce, parmesan, egg, croutons, lemon and olive oil.
- He tossed it at the table, and the Caesar salad was born.

### Fake
- A cheese merchant in Gouda named Willem de Bruin sold cheese at the same market stall every Thursday for sixty years.
- He never missed a week, not even on the day of his wedding.
- He got married at the stall.
- The market still leaves his spot empty on Thursdays.

### Fake
- In 1950, a blacksmith in a Welsh village named Owain Prys made shoes for every horse in the valley, and kept one spare for each.
- When he retired, he had 211 spare horseshoes.
- He nailed them all to the front of his smithy.
- The building is still known as "the house of luck".

## 47 · Protector

### True · Witold Pilecki
- In 1940, a Polish officer named Witold Pilecki volunteered to get himself arrested by the Germans.
- His goal: to be sent to Auschwitz and report on it from the inside.
- He organised a resistance network in the camp and smuggled out reports.
- After two and a half years, he escaped.

### True · Stanislav Petrov
- On 26 September 1983, a Soviet officer named Stanislav Petrov was on duty at a nuclear early-warning centre.
- The system reported that the United States had launched missiles.
- He was supposed to report it up the chain of command, which could have triggered a counter-attack.
- He judged it to be a false alarm, and waited.
- He was right. Sunlight reflecting off clouds had fooled the satellites.

### Fake
- In 1968, a museum guard in Florence named Paolo Ricci noticed that a painting hung slightly crooked every Monday morning.
- He reported it for six months. Nobody believed him.
- Then one Sunday night he hid behind a curtain.
- He caught a cleaner who had been secretly copying the painting, a little more each week.

### Fake
- A police officer in Oslo named Ingrid Halvorsen went through her whole career without once using her baton.
- On her last day, her colleagues gave her a gold-plated baton.
- She uses it to stir her coffee.

## 48 · Healer

### True · Ignaz Semmelweis
- In the 1840s, a doctor in Vienna named Ignaz Semmelweis noticed that far more mothers died after giving birth on the ward run by doctors than on the one run by midwives.
- The doctors came straight from doing autopsies.
- He made them wash their hands in chlorine. The death rate dropped dramatically.
- Many of his colleagues mocked him.
- He died in an asylum. His idea later saved millions of lives.

### True · Leonid Rogozov
- In 1961, a 27-year-old Soviet doctor named Leonid Rogozov was the only physician at a research station in Antarctica.
- He developed appendicitis. There was no way to fly him out.
- So he operated on himself, with a mirror and a local anaesthetic, helped by a driver and a meteorologist.
- The operation took about two hours.
- Two weeks later, he was back at work.

### Fake
- In 1972, a nurse in Lyon named Brigitte Charpentier sang the same lullaby to every newborn on her ward.
- Forty years later, a man in a hospital bed heard a nurse humming it, and burst into tears.
- It was Brigitte, still working at 66, and he had been one of her first babies.

### Fake
- A country doctor in Norway named Halvor Lie made his house calls on skis for 38 years.
- He reckoned he had skied 150,000 kilometres.
- When he retired, the village gave him a car. He had never learned to drive.
- He kept skiing.

## 49 · Teacher

### True · Anne Sullivan
- In 1887, a young teacher named Anne Sullivan came to teach a six-year-old girl who could neither see nor hear: Helen Keller.
- She spelled words into Helen's hand, but Helen didn't understand that they meant anything.
- One day at a water pump, she held one of Helen's hands under the water, and spelled "water" into the other.
- Suddenly, Helen understood.
- She went on to become the first deafblind person to earn a university degree.

### True · Jaime Escalante
- In the 1970s and 80s, a teacher named Jaime Escalante taught maths at a struggling high school in East Los Angeles.
- People said his students couldn't learn advanced calculus.
- In 1982, eighteen of them passed the national calculus exam.
- The exam board suspected cheating and made several of them sit it again. They passed again.
- Their story became the film Stand and Deliver.

### Fake
- In 1981, a village school in Finland was down to one last pupil, a girl named Sanna.
- The teacher refused to let it close.
- For six years, he taught her alone: maths, music, woodwork, and a choir of two.
- Sanna became a teacher herself, at the same school, which by then had fourteen pupils.

### Fake
- For forty years, a music teacher in Seville named Aurelio Marín taught every student on the same guitar.
- It was the only one the school owned.
- When it finally broke, his former students raised money for a new one, and all six hundred of them signed it.

## 50 · Creator

### True · Percy Spencer
- In 1945, an engineer named Percy Spencer was working next to a radar device called a magnetron.
- He noticed that a chocolate bar in his pocket had melted.
- He tried it with popcorn kernels. They popped.
- That led to the invention of the microwave oven.

### True · Hedy Lamarr
- Hedy Lamarr was one of the biggest film stars in Hollywood in the 1940s.
- In her spare time, she invented things.
- During the war, she and the composer George Antheil patented a way of hopping between radio frequencies, so torpedoes couldn't be jammed.
- The navy ignored it at the time.
- The same principle is used today in wifi and Bluetooth.

### Fake
- In 1989, a Danish engineer named Mikkel Thorsen invented a bicycle bell that rings a different note depending on your speed.
- No company wanted it.
- He made five hundred himself and gave them away in his home town.
- On busy mornings, he said, the streets sounded like a song.

### Fake
- In 1924, a Czech glassblower named Václav Kořínek made a vase so thin that it rang like a bell whenever someone spoke near it.
- He only ever made one.
- It shattered in 1938, during a radio broadcast.
- The pieces are kept in a velvet box in Prague.

## 51 · Loved Ones

### True · Thomas J. Bouchard Jr.
- In 1940, identical twin boys in Ohio were separated as babies and adopted by different families.
- Both families named their boy James.
- When they met again at 39, they found that both had married women named Linda, divorced them, and married women named Betty.
- Both had named their sons James Alan, and both had once had a dog called Toy.

### True · Ellen and William Craft
- In 1848, an enslaved couple in Georgia named Ellen and William Craft planned an escape.
- Ellen, who had light skin, disguised herself as a white man travelling with his servant: William.
- She wore her arm in a sling, so nobody would ask her to write.
- They travelled openly by train and steamboat, and reached the free North within days.

### Fake
- In 1952, a soldier named Arthur Pennington proposed to his girlfriend in a letter from Korea.
- The letter never arrived.
- She married someone else. So did he.
- In 2011, both widowed, they met again at a reunion, and he asked her in person. She said yes.

### Fake
- A couple in Lisbon wrote each other a love letter every day for forty years, even though they lived together.
- They left them under each other's pillow.
- When the husband died, she found that he had written three hundred letters in advance.
- She opened one every day for the rest of her life, almost exactly three hundred days.

## 52 · Rivals

### True · Adidas
- In the 1920s, two brothers in the German town of Herzogenaurach, Adolf and Rudolf Dassler, made sports shoes together.
- They fell out bitterly during and after the Second World War.
- In 1948, they split the company. Adolf founded Adidas. Rudolf founded Puma.
- Their factories stood on opposite sides of the river, and the town took sides.
- It was said that people looked at your shoes before they spoke to you.

### True · War of the currents
- In the 1880s, Thomas Edison backed direct current to power America's cities.
- His rivals, George Westinghouse and Nikola Tesla, backed alternating current.
- Edison's side staged public demonstrations, killing animals with alternating current to show how dangerous it was.
- Alternating current won anyway. It's what comes out of most sockets today.

### Fake
- In 1960, two bakers on the same street in Salzburg began a thirty-year feud over who made the better apple strudel.
- Neither would admit the other was better.
- When one of them fell ill, the other secretly ran both shops for a month.
- Years later, they discovered they shared a great-grandmother, and the same recipe.

### Fake
- In 1983, the chess clubs of two neighbouring Swiss villages started a match against each other that has never ended.
- Every year, one move is played, at the village festival.
- The game is now on move 41.
- Neither side has lost a piece in fifteen years.

## 53 · Strangers

### True · Christmas truce
- In December 1914, during the First World War, British and German soldiers faced each other from trenches in Belgium.
- On Christmas Eve, the Germans began to sing carols. The British sang back.
- On Christmas Day, soldiers climbed out and met in no man's land.
- They swapped cigarettes and food, buried their dead together, and in some places played football.
- A few days later, they were fighting again.

### True · Operation Yellow Ribbon
- On 11 September 2001, after the attacks in the United States, American airspace was closed.
- Dozens of planes were sent instead to the small town of Gander, in Newfoundland, Canada.
- Nearly seven thousand stranded passengers suddenly arrived in a town of about ten thousand.
- The locals opened their homes, schools and churches, and fed them for days.
- The story became a Broadway musical, Come From Away.

### Fake
- In 1987, a man named Helmut Graf left his umbrella on a train in Vienna.
- Ten years later, a stranger sat down next to him on the same line, holding that umbrella, with his initials on the handle.
- He told her. She gave it back.
- They got off at the same stop and went for a coffee. They've had coffee every Thursday since.

### Fake
- In 1999, a woman named Amara Okafor found a wallet on a London street with no ID inside, only £300 and a photo of a dog.
- She put up posters with the dog's photo.
- An old man called. He had lost it on the way to the vet, and the dog had since died. He told her to keep the money.
- She used it to adopt a dog from a shelter, and gave it his dog's name.

## 54 · Dependents

### True · Norrmalmstorg robbery
- In August 1973, a robber took four bank employees hostage in a vault in Stockholm.
- They were held for six days.
- During that time, the hostages began to side with their captors, and to fear the police.
- Afterwards, they refused to testify against them.
- It gave its name to what's now called Stockholm syndrome.

### True · Milgram experiment
- In 1961, the psychologist Stanley Milgram asked volunteers at Yale to give a man in the next room an electric shock every time he answered wrongly.
- The shocks got stronger each time. The man screamed and begged them to stop.
- In fact, he was an actor, and none of the shocks were real.
- When a man in a lab coat told them to continue, about two-thirds went all the way to the highest level.

### Fake
- In 1978, a Swiss farmer named Ernst Baumann lent his neighbour one cow, for one summer.
- The neighbour gave back the calves, but never the cow.
- After thirty years and 22 calves, Ernst asked for his cow back.
- The neighbour handed over the cow's great-great-granddaughter.

### Fake
- In 1964, an orchestra in Vienna played a whole concert without its conductor, in a protest over his pay cut.
- Nobody in the audience noticed.
- The conductor was in the audience himself, and said it was the best they'd ever played.
- He got his pay back anyway.

## 55 · Estranged

### True · Anna Anderson
- In 1920, a young woman was pulled from a canal in Berlin, with no papers.
- She later claimed to be Anastasia, the youngest daughter of the murdered Russian Tsar.
- For decades, she fought to be recognised. Some believed her. Others called her a fraud.
- She died in 1984.
- DNA tests later showed she was a Polish factory worker named Franziska Schanzkowska.

### True · Max Brod
- Before he died in 1924, the writer Franz Kafka asked his best friend, Max Brod, to burn everything he hadn't published.
- Brod refused.
- Instead, he published The Trial and The Castle.
- Without that betrayal, almost nobody would know Kafka's name.

### Fake
- In 1949, two sisters in Kraków stopped speaking after an argument about who should keep their mother's piano.
- They lived on the same street for 46 years without saying a word to each other.
- When the younger one died, the elder found out she had been taking piano lessons in secret for decades.
- She had left her the piano.

### Fake
- In 1968, a father and son in Marseille fell out over football. They supported rival teams.
- They didn't speak for 22 years.
- In 1990, they both bought tickets for the same derby, and by chance were seated side by side.
- The father's team lost. The son bought him a drink.

## 56 · Day

### True · Dagen H
- On 3 September 1967, at ten to five in the morning, all traffic in Sweden came to a stop.
- Then, carefully, every vehicle moved over to the other side of the road.
- Until that day, Swedes had driven on the left.
- It was called Dagen H, "H-Day", for högertrafik: right-hand traffic.
- In the following weeks, the number of accidents actually went down.

### True · Eclipse of Thales
- Around 585 BC, two armies, the Lydians and the Medes, were fighting a battle in what is now Turkey.
- Suddenly, in the middle of the day, the sky went dark.
- It was a total eclipse of the sun.
- The soldiers took it as a sign, stopped fighting, and made peace.
- According to Herodotus, the philosopher Thales had predicted it.

### Fake
- In 1977, the people of a village in Galicia, in Spain, agreed to stop all their clocks for one day every summer.
- No bells, no schedules, no watches.
- Shops opened when the owner woke up. Lunch was when people got hungry.
- The tradition still holds, on the longest day of the year.

### Fake
- A Dutch office clerk named Kees Brouwer took exactly one day off in his 45-year career.
- It was the day his daughter was born.
- When he retired, the company paid out all his unused holidays: 1,187 days.
- He spent the money on a trip around the world with his daughter.

## 57 · Night

### True · Carrington Event
- In September 1859, the sun hurled an enormous storm of charged particles towards the Earth.
- The northern lights appeared as far south as the Caribbean.
- In some places, the night sky was so bright that people could read a newspaper by it.
- Telegraph wires sparked, and some operators got electric shocks.
- It's the biggest solar storm ever recorded.

### True · The War of the Worlds (1938 radio drama)
- On the night before Halloween 1938, an American radio station broadcast a play about a Martian invasion.
- It was made to sound like live news bulletins.
- The next day, newspapers reported mass panic, with people fleeing their homes.
- Historians now think the panic was greatly exaggerated by the press.
- But it made the broadcast's young director, Orson Welles, famous.

### Fake
- In 1965, a night watchman at a zoo in Antwerp named Jef Mertens read bedtime stories aloud to the animals on his rounds.
- He claimed the lions slept better.
- After he retired, the keepers played recordings of his voice every night.
- They still do.

### Fake
- In 1990, a whole town in northern Finland switched off every light at midnight for one hour, so the children could see the stars.
- It became a tradition, every year on the same night.
- When the sky is clear, you can see the Milky Way from the main square.

## 58 · Warm

### True · Jigokudani Monkey Park
- In the mountains of central Japan, the winters are long and snowy.
- There, a group of wild Japanese macaques do something very unusual for monkeys.
- They climb into natural hot springs and bathe, with snow settling on their heads.
- They're known as the snow monkeys.

### True · Kola Superdeep Borehole
- In 1970, Soviet scientists began drilling a hole into the Earth on the Kola Peninsula, near Norway.
- They wanted to find out how deep they could go.
- After almost twenty years, they reached more than twelve kilometres, the deepest hole ever drilled.
- They had to stop because it was too hot: around 180 degrees Celsius at the bottom.
- Today, the hole is sealed with a welded metal cap.

### Fake
- In 1983, a Finnish sauna builder named Raimo Lehtonen built a working sauna inside an old phone box.
- It held two people and reached 90 degrees.
- For one winter, it stood in the middle of a town square in Tampere.
- People queued for it in the snow.

### Fake
- In the hot summer of 1976, a baker in Seville baked bread on the roof of his shop, using only the sun.
- He sold "sun loaves" for three weeks.
- The town council asked him to stop, because tourists were blocking the street.
- He went back to his oven, and said he never baked as well again.

## 59 · Cold

### True · Year Without a Summer
- In April 1815, the volcano Mount Tambora, in Indonesia, erupted in one of the biggest eruptions in history.
- Its ash spread around the world and blocked out sunlight.
- The next year, 1816, parts of Europe and North America had snow in summer.
- Crops failed, and there was famine.
- It's remembered as the Year Without a Summer.

### True · Anna Bågenholm
- In 1999, a Swedish doctor in training named Anna Bågenholm fell while skiing, and was trapped under the ice of a frozen stream.
- She was in the icy water for about eighty minutes.
- When rescuers got her out, her heart had stopped and her body temperature was 13.7 degrees Celsius.
- Doctors slowly warmed her blood back up.
- She recovered, and later worked as a doctor at the same hospital.

### Fake
- In 1963, a fisherman on Lake Baikal named Pavel Orlov found a bottle of vodka frozen into the ice.
- His grandfather had lost it in 1910. His initials were still scratched into the glass.
- The family drank it at Pavel's wedding.

### Fake
- In 2010, a research station in Greenland lost power for four days in winter, at minus forty.
- The three scientists kept warm by playing table tennis, non-stop.
- They counted every point.
- The final score was 4,113 to 4,109.

## 60 · Indoors

### True · Winchester Mystery House
- Sarah Winchester was the widow of the man behind the Winchester rifle.
- In 1886, she started building onto her house in San Jose, California.
- Work went on almost without a break for 38 years, until her death.
- The house has stairs that lead into the ceiling, and doors that open onto walls.
- Legend says she was trying to confuse the ghosts of people killed by the rifles.

### True · Collyer brothers
- Two brothers, Homer and Langley Collyer, lived in a big house in New York and never threw anything away.
- They filled it with newspapers, pianos, car parts: more than a hundred tonnes of things.
- Langley built tunnels and booby traps through the piles.
- In 1947, both were found dead inside. Langley had been crushed by one of his own traps.
- Homer, who was blind and could no longer walk, had died soon after, without anyone to care for him.

### Fake
- In 1977, an architect in Copenhagen named Søren Holst built a house with no windows.
- Every wall was painted with the view that would have been there.
- He lived in it for 25 years.
- The new owners kept the paintings, and added one real window.

### Fake
- In 2011, a family in Kraków discovered a room in their flat that they never knew existed.
- It had been bricked up during the war.
- Inside was a table set for four, with plates, cutlery, and a calendar from 1942.

## 61 · Outdoors

### True · Earl Shaffer
- In 1948, a war veteran named Earl Shaffer told friends he was going to "walk off the war".
- He set out to hike the entire Appalachian Trail, over three thousand kilometres, from Georgia to Maine.
- Many people believed it couldn't be done in one go.
- He did it in about four months.
- He was the first person known to hike the whole trail in a single trip.

### True · Grandma Gatewood
- In 1955, a 67-year-old grandmother named Emma Gatewood told her family she was going for a walk.
- She hiked the entire Appalachian Trail, more than three thousand kilometres, in canvas sneakers, with a blanket and a shower curtain.
- She was the first woman to hike it alone in one season.
- She went on to hike it twice more.

### Fake
- In 1981, a Scotsman named Fergus MacLeod slept outdoors every night for a whole year, in all weathers.
- He did it to raise money for the hospital that had treated his wife.
- On the last night, four hundred people from his town joined him in the park.
- It snowed.

### Fake
- In 1996, a German woman named Ursula Pfeiffer walked from Munich to Santiago de Compostela, 2,500 kilometres, in her late husband's hiking boots.
- They were two sizes too big. She stuffed them with newspaper, and changed it every morning.
- When she arrived, she left the boots on the steps of the cathedral.

## 62 · Alone

### True · Christopher Thomas Knight
- In 1986, a 20-year-old named Christopher Knight walked into the woods of Maine and didn't come out.
- He lived alone in a hidden camp for 27 years.
- He survived by stealing food and supplies from nearby holiday cabins, about a thousand break-ins.
- In all that time, he said he spoke to another person only once: he said "hi" to a hiker.
- He was finally caught in 2013.

### True · Michel Siffre
- In 1962, a French scientist named Michel Siffre went to live alone in a cave, with no clock and no daylight.
- He wanted to find out how the human body keeps time.
- He stayed underground for two months.
- When he came out, he believed far less time had passed than really had.

### Fake
- A Norwegian lighthouse keeper named Sverre Nilsen spent eleven winters alone on a rock in the Arctic.
- His only company was a radio that picked up one station, from England.
- He taught himself English from it.
- When he finally visited London, people said he spoke like a newsreader.

### Fake
- In 2004, an Australian woman named Margot Kelly sailed alone around Australia in a small yacht, without a radio, to prove she could.
- She was gone for eight months.
- When she sailed back into Sydney harbour, nobody knew she was coming.
- She tied up the boat, walked home, and made a cup of tea.

## 63 · Together

### True · Baltic Way
- On 23 August 1989, around two million people joined hands to form a human chain.
- It stretched for about 675 kilometres, across Estonia, Latvia and Lithuania.
- It was a peaceful protest against Soviet rule.
- Within two years, all three countries were independent.

### True · Hands Across America
- In May 1986, millions of Americans held hands for fifteen minutes, trying to form a chain across the whole country.
- It was a charity event, to fight hunger and homelessness.
- There were gaps, especially in the desert.
- But people stood hand in hand from coast to coast, through cities and fields.

### Fake
- In 1976, the whole village of Hinterwaldau, in the Black Forest, baked one giant cake together for their church's 500th anniversary.
- It took 63 families, two thousand eggs and a borrowed bread oven.
- Everyone got a slice, even the priest, who was on a diet.

### Fake
- In 2008, the passengers of a stalled Tokyo subway train sang together for forty minutes until it moved again.
- It started with one schoolgirl humming.
- By the end, the whole carriage knew the song.
- A year later, some of them met on the same platform to sing it again.

## 64 · Abundance

### True · Mansa Musa
- In 1324, Mansa Musa, the ruler of the Mali Empire, set out on a pilgrimage to Mecca.
- He travelled with thousands of people, and an enormous amount of gold.
- In Cairo, he gave away and spent so much gold that its value collapsed.
- It took years for prices there to recover.
- He's often called one of the richest people who ever lived.

### True · Tulip mania
- In the 1630s, tulips were a luxury in the Dutch Republic.
- Rare bulbs, especially ones with striped flowers, sold for huge sums.
- At the peak, a single bulb was said to cost as much as a house.
- In February 1637, the prices suddenly collapsed.
- It's often called the first speculative bubble.

### Fake
- In 1992, a winemaker in Burgundy named Henri Brossard had such a big grape harvest that he ran out of barrels.
- He filled his swimming pool with wine instead.
- The local paper photographed it. Customs officers came the next day.
- He was fined for storing wine without a licence, and paid the fine in wine.

### Fake
- In 1988, an Icelandic fisherman named Sigurður Jónsson caught so much herring in one night that his boat nearly sank.
- He gave half the catch away at the harbour.
- Every family in town ate herring for a month.
- The local school still has a "herring day" on that date every year.

## 65 · Scarcity

### True · Institute of Plant Industry
- During the Siege of Leningrad in the Second World War, the city was cut off and starving.
- At a plant research institute, scientists guarded one of the world's biggest seed collections: rice, wheat, potatoes, nuts.
- Several of them starved to death at their desks, surrounded by food.
- They refused to eat the seeds. They believed they belonged to the future.

### True · 1973 oil crisis
- In 1973, Arab oil-producing countries stopped selling oil to several Western nations.
- Prices shot up, and petrol ran short.
- West Germany and the Netherlands introduced car-free Sundays.
- On those days, people walked, cycled, roller-skated and even rode horses on the empty motorways.

### Fake
- In 1947, a village in Sicily ran so short of salt that people traded it ounce for ounce for silver.
- A widow named Rosaria Bellini walked to the sea every morning with a pot, and boiled seawater on her stove.
- She kept the whole village in salt for a year.
- Her street is still called Via del Sale.

### Fake
- In 2005, storms stopped the ferry to a small Scottish island for three weeks, and the island ran out of tea.
- The islanders pooled every last teabag in the church hall.
- There were 412 of them, for 89 people.
- They drank one pot a day, together, until the ferry came back.

## 66 · Minutes

### True · Anglo-Zanzibar War
- On 27 August 1896, Britain and the Sultanate of Zanzibar went to war.
- British warships opened fire on the sultan's palace.
- The war was over in less than an hour, somewhere between 38 and 45 minutes.
- It's considered the shortest war in history.

### True · Roger Bannister
- For years, many people believed no human could run a mile in under four minutes.
- On 6 May 1954, a British medical student named Roger Bannister tried it, on a windy day in Oxford.
- He crossed the line in 3 minutes 59.4 seconds.
- His record lasted just 46 days.

### Fake
- In 1970, an Austrian clockmaker named Josef Huber set his village's church clock exactly one minute fast, on purpose.
- He said the village should always be early.
- After he died, nobody had the heart to fix it.
- The village still runs one minute ahead of the rest of Austria.

### Fake
- In 1987, a Swedish surgeon named Ingrid Lövgren removed a passenger's appendix on a ferry in a storm.
- The ferry had no doctor. She was on holiday.
- She operated with the ship's first-aid kit, by the light of the captain's torch.
- Patient and surgeon got off in Finland, shook hands, and never met again.

## 67 · Hours

### True · Isner–Mahut match at the 2010 Wimbledon Championships
- At Wimbledon in 2010, John Isner and Nicolas Mahut met in the first round.
- The final set had no tie-break. It just kept going.
- Twice, play was stopped because it got too dark.
- The match lasted eleven hours and five minutes, over three days. The last set ended 70–68.
- It's the longest tennis match ever played.

### True · Spirit of St. Louis
- In May 1927, a young pilot named Charles Lindbergh took off from New York, alone, in a small single-engine plane.
- He had no radio and no parachute, and he couldn't see straight ahead: an extra fuel tank blocked the view.
- He flew for about 33 and a half hours, fighting to stay awake.
- He landed in Paris, the first person to fly non-stop across the Atlantic alone.
- A crowd of around a hundred thousand people was waiting for him.

### Fake
- In 1983, a pianist in Leipzig named Konrad Weiss played the same Bach piece over and over for 24 hours, to raise money for a church organ.
- He played it 31 times.
- In the last hour, the audience counted along.
- By midnight, the organ was paid for.

### Fake
- In 2012, a bus full of tourists in Iceland waited six hours at a red traffic light in a snowstorm.
- The light was broken, and the driver refused to break the law.
- Finally a farmer came by on a tractor and waved them through.
- The driver still keeps a photo of the farmer on his dashboard.

## 68 · Days

### True · Apollo 13
- In April 1970, two days into the Apollo 13 mission to the moon, an oxygen tank exploded.
- "Houston, we've had a problem."
- The three astronauts moved into the small lunar module and used it as a lifeboat.
- With little power, water or heat, they swung around the moon and headed home.
- Almost six days after launch, they splashed down safely in the Pacific.

### True · 2010 Copiapó mining accident
- In August 2010, a mine collapsed in Chile, trapping 33 miners about seven hundred metres underground.
- For 17 days, nobody knew if they were alive.
- Then a drill came back up with a note attached: "We are fine in the shelter, the 33."
- Rescuers drilled a new shaft and brought them up one by one, in a narrow capsule.
- After 69 days, all 33 were out alive.

### Fake
- In 1978, a Danish man named Bent Rasmussen lived on a raft on a lake in a Copenhagen park for thirty days, to protest a planned motorway.
- Thousands of people came to visit him.
- On day thirty, the city dropped the plan.
- The raft is now in a museum.

### Fake
- In 1991, a woman named Lucía Herrera walked from Madrid to Lisbon in twenty days to return a library book.
- Her grandmother had borrowed it from a library in Lisbon in 1938.
- The librarian stamped it "returned".
- No fine was charged.

## 69 · Months

### True · Kon-Tiki expedition
- In 1947, a Norwegian explorer named Thor Heyerdahl set off from Peru on a raft made of balsa wood.
- He wanted to show that people from ancient South America could have sailed to Polynesia.
- Six men drifted across the Pacific with the currents.
- After 101 days and about seven thousand kilometres, they crashed onto a reef in Polynesia.
- All six survived.

### True · Sergei Krikalev
- In May 1991, a Soviet cosmonaut named Sergei Krikalev flew up to the Mir space station.
- While he was up there, the Soviet Union collapsed.
- His return kept being postponed.
- When he finally landed, after about ten months, the country that had sent him no longer existed.
- He's been called the last citizen of the Soviet Union.

### Fake
- In 1980, an Irish sheep farmer named Declan Burke grew a beard for nine months to protest the closing of his village post office.
- He swore not to shave until it reopened.
- It reopened in March.
- He shaved on the post office steps, and mailed the beard to the minister.

### Fake
- In 1965, a Dutch scientist named Henrike Vos lived for six months on a houseboat in the Wadden Sea, recording the tides every hour.
- She never once set foot on land.
- Her measurements were later used to design new sea dikes.
- She said the hardest part was the silence when it was over.

## 70 · Years

### True · Pitch drop experiment
- In 1927, a physics professor in Brisbane, Australia, poured some heated pitch, a tar-like substance, into a sealed funnel.
- He wanted to show that something that looks solid can actually flow.
- The first drop fell eight years later.
- Only nine drops have fallen since it began, and for decades nobody managed to see one fall.
- The experiment is still running.

### True · Oxford Electric Bell
- In a corridor at the University of Oxford stands a small bell connected to two old batteries.
- It was set up in 1840.
- It has been ringing ever since, very quietly, behind glass.
- Nobody knows exactly what the batteries are made of, and nobody wants to open them to find out.

### Fake
- In 1950, a Japanese gardener named Takashi Mori planted a bonsai tree on the day his son was born.
- He shaped it every week for 52 years.
- On his son's 52nd birthday, he gave him the tree, exactly as old as he was.

### Fake
- In 1909, a Belgian man named Albert Peeters started a diary and promised to write one line in it every day for the rest of his life.
- He kept it up for 71 years.
- The last line, written the day before he died, says: "Fine weather. Nothing to report."

## 71 · Joy

### True · Fall of the Berlin Wall
- On the evening of 9 November 1989, an East German official told a press conference that people could now cross the border.
- Asked when, he looked at his notes and said: "Immediately, without delay."
- That wasn't the plan.
- Thousands of people rushed to the Wall. The guards, overwhelmed, opened the gates.
- Strangers hugged, cried and danced on top of the Wall all night.

### True · Tanganyika laughter epidemic
- In 1962, at a girls' boarding school in Tanganyika, now Tanzania, a few students started laughing, and couldn't stop.
- The laughing spread to other pupils, then to nearby villages.
- It went on for months, and affected around a thousand people.
- Schools had to close.
- It's believed to have been a case of mass hysteria.

### Fake
- In 1989, a man in Turin named Franco Bellucci won the lottery and spent the entire prize on a fireworks show for his town.
- It lasted 47 minutes.
- He kept one rocket for himself, and set it off on his hundredth birthday.

### Fake
- In 1957, a Danish postman named Niels Kruse delivered a telegram telling a family that their son, missing for twelve years, was alive.
- He was so happy that he delivered the rest of his letters singing.
- The post office gave him a written warning.
- He framed it.

## 72 · Sadness

### True · Greyfriars Bobby
- In 1858, a man named John Gray was buried in Greyfriars Kirkyard, in Edinburgh.
- His little Skye terrier, Bobby, refused to leave the grave.
- He's said to have kept watch there for fourteen years, until he died himself.
- The city gave him a collar and a licence, so nobody could take him away.
- A statue of Bobby stands near the gate today.

### True · Martha (passenger pigeon)
- Passenger pigeons were once among the most numerous birds in North America. Their flocks could darken the sky for hours.
- They were hunted on a massive scale.
- By the early 1900s, only a few were left, in captivity.
- The very last one, named Martha, died at Cincinnati Zoo on 1 September 1914.
- Her body is kept at the Smithsonian.

### Fake
- In 1966, a cellist in Prague named Tomáš Vrba began playing at his wife's grave every Sunday.
- Always the same piece, the one they had danced to at their wedding.
- He did it for thirty years.
- When he died, the cemetery staff realised people had been coming to listen for years. They play a recording there now, every Sunday.

### Fake
- A Swedish fisherman named Lars Holm set a place at the table for his brother, who was lost at sea, every evening for forty years.
- When Lars died, his neighbours found a drawer full of letters to his brother, one for every day.

## 73 · Anger

### True · War of the Bucket
- In 1325, soldiers from the Italian city of Modena sneaked into rival Bologna and stole a wooden bucket from a well.
- Bologna demanded it back. Modena refused.
- It ended in a battle in which many soldiers died.
- Modena won, and kept the bucket.
- It's still on display in Modena today.

### True · Football War
- In 1969, Honduras and El Salvador played three qualifying matches for the football World Cup.
- Tensions between the two countries were already high.
- There was rioting around the games.
- Soon after the third match, El Salvador invaded Honduras.
- The war lasted about a hundred hours, and thousands of people died.

### Fake
- In 1974, two neighbours in a village near Graz began arguing over a hedge. They kept it up for 26 years.
- It went to court nine times.
- In the end, the judge planted a tree exactly on the property line and ordered them both to water it.
- They still argue about who waters it more.

### Fake
- In 2009, a chef in Lyon named Thierry Dumas was so angry about a bad review that he invited the critic back, and cooked him exactly the same meal.
- The second time, the critic gave it five stars.
- Thierry framed both reviews, side by side.

## 74 · Fear

### True · Mad Gasser of Mattoon
- In 1944, people in the small town of Mattoon, Illinois, reported that a mysterious attacker was spraying gas into their bedrooms at night.
- Victims described a sweet smell, nausea and numbness.
- Armed residents patrolled the streets.
- The police never found anyone.
- Many experts concluded it was mass hysteria.

### True · 2016 clown sightings
- In 2016, people across the United States began reporting creepy clowns lurking near woods and schools.
- The reports spread to other countries, including Britain and Australia.
- Some schools were locked down, and some people were arrested for dressing up as clowns to scare others.
- Most of the sightings turned out to be hoaxes or rumours.

### Fake
- In 1987, a woman from Uppsala named Greta Lindahl was so afraid of flying that she took ships and trains to visit her daughter in Australia.
- The journey took seven weeks each way.
- She did it four times.
- On the fifth visit, she finally flew, and said she wished she'd done it thirty years earlier.

### Fake
- In 1971, a waxworks museum in Brussels closed for a week after its night guard quit, saying the figures moved.
- Investigators found that the heating made the wax figures sag a little every night.
- The museum turned the heating down.
- The guard never came back.

## 75 · Surprise

### True · Discovery of penicillin
- In 1928, a Scottish scientist named Alexander Fleming came back from holiday to his untidy lab in London.
- He noticed that mould had grown on one of his dishes of bacteria.
- All around the mould, the bacteria had died.
- The mould was making a substance he named penicillin.
- It became the first widely used antibiotic, and has saved millions of lives.

### True · Wow! signal
- In August 1977, a radio telescope in Ohio picked up a powerful signal from deep space.
- It lasted 72 seconds.
- The astronomer Jerry Ehman saw it on a printout, circled it, and wrote "Wow!" beside it.
- The signal has never been detected again, and where it came from is still debated.

### Fake
- In 1979, a builder renovating a house in Ghent opened up an old chimney and found a parrot living inside.
- It spoke Flemish and French, and whistled an old army march.
- It had escaped from a neighbour's house fourteen years earlier.
- The neighbour's grandson took it home. It whistled the march the whole way.

### Fake
- In 2002, an amateur astronomer in Chile named Ramón Saavedra discovered a comet from his rooftop.
- His telescope was homemade, from a length of water pipe and his late father's glasses.
- The comet was named after him.

## 76 · Hearing

### True · 1883 eruption of Krakatoa
- In August 1883, the volcano Krakatoa, in Indonesia, exploded.
- The sound was heard nearly five thousand kilometres away, on an island in the Indian Ocean.
- People there thought it was distant gunfire.
- It's thought to be the loudest sound in recorded history.
- The pressure wave travelled around the Earth several times.

### True · Bloop
- In 1997, underwater microphones in the Pacific recorded an extremely loud, very low sound.
- It was picked up by sensors thousands of kilometres apart.
- It was nicknamed "the Bloop", and some people suggested a giant unknown sea creature.
- Scientists later concluded it was most likely the sound of a huge iceberg cracking.

### Fake
- A piano tuner in Vienna named Anton Grill said he could recognise any piano in the city from a single note.
- In 1975, a radio show tested him live, with twenty pianos.
- He got nineteen right.
- The twentieth, he said, was out of tune. It was his own.

### Fake
- In 1999, a deaf composer in Barcelona named Clara Ribas wrote music by feeling the vibrations of the floor through her bare feet.
- At her first symphony, the concert hall asked the audience to take off their shoes, so they could feel it too.
- Most of them did.

## 77 · Sight

### True · The dress
- In February 2015, someone posted a photo of a dress online.
- Some people saw it as blue and black. Others were sure it was white and gold.
- Friends, couples and whole offices argued about it for days.
- Scientists studied why people saw it so differently.
- The real dress was blue and black.

### True · Brocken spectre
- On misty mountain tops, walkers sometimes see a giant, ghostly figure in the clouds, surrounded by a rainbow halo.
- It moves when they move.
- It's their own shadow, cast by the low sun onto the mist.
- It's named after the Brocken, a peak in Germany's Harz mountains, where it's often seen.

### Fake
- In 1986, an optician in Edinburgh named Moira Dunbar noticed that a patient could read the bottom line of the eye chart from the waiting room.
- She tested him properly. His eyesight was almost three times sharper than normal.
- He was a lorry driver who had never had an eye test.
- He's still listed in the university's records as their sharpest pair of eyes.

### Fake
- In 1964, a lighthouse keeper in Brittany reported seeing the lights of New York on the horizon one clear night.
- Experts said it was impossible.
- He reported it again in 1971, and again in 1979.
- A physicist later said that a rare mirage could, in theory, have made it possible.

## 78 · Smell

### True · Amorphophallus titanum
- The titan arum is a giant flower from the rainforests of Sumatra.
- It can grow taller than a person.
- It blooms only rarely, for a day or two.
- When it does, it smells of rotting flesh, to attract the insects that pollinate it.
- When one blooms in a botanical garden, crowds queue up to smell it.

### True · Perdita Barran
- A Scottish woman named Joy Milne noticed that her husband's smell had changed, years before he was diagnosed with Parkinson's disease.
- Scientists tested her with T-shirts worn by people with and without the disease.
- She identified them almost perfectly.
- Her nose has helped researchers develop a skin test for Parkinson's.

### Fake
- In 1975, a perfumer in Grasse named Jean-Luc Moreau created a perfume that smelled exactly like rain on hot stones.
- It was never sold.
- He made one bottle for his wife, and destroyed the formula.
- She wore it for thirty years, one drop at a time.

### Fake
- In 2003, a bakery in Copenhagen was taken to court by its neighbours, who said the smell of cinnamon rolls was making them gain weight.
- The court threw the case out.
- The baker started leaving free rolls on their doorsteps.

## 79 · Taste

### True · Synsepalum dulcificum
- In West Africa grows a small red berry known as the miracle fruit.
- It contains a protein that tricks the tongue.
- For a while after you eat one, sour food tastes sweet.
- Lemons taste like lemonade.

### True · Rudy Kurniawan
- In the early 2000s, a young collector named Rudy Kurniawan became famous for selling rare old wines.
- Experts praised his bottles.
- In fact, he was mixing cheaper wines in his kitchen and pouring them into old bottles with fake labels.
- In 2014, he was sentenced to ten years in prison.
- Some of his fakes are believed to still be in cellars around the world.

### Fake
- In 1960, a chocolatier in Brussels named Victor Dumont invented a praline that tasted different every time you ate one.
- He used twelve fillings, layered at random.
- He took the recipe to his grave.
- People still argue about what was in it.

### Fake
- In 1985, an Italian pasta company hired a woman named Lucia Ferrante as its official taster, at 91 years old.
- She could tell if pasta had been cooked twenty seconds too long.
- She kept the job until she was 98.

## 80 · Touch

### True · Laura Bridgman
- In the 1830s, a little American girl named Laura Bridgman lost her sight, her hearing and most of her sense of smell after an illness.
- At a school for the blind, her teachers taught her letters by touch, with raised words on labels.
- She learned to read and write.
- She became one of the first deafblind people ever to be taught language, fifty years before Helen Keller.

### True · Body transfer illusion
- In 1998, two scientists placed a rubber hand on a table in front of volunteers, while their real hand was hidden behind a screen.
- Then they stroked both hands with a brush, at the same time.
- After a while, many volunteers felt the touch in the rubber hand.
- In later experiments, some even flinched when someone threatened the rubber hand.

### Fake
- In 1999, a sculptor in Florence named Gianna Brizzi made a statue for blind visitors whose temperature changes from head to toe.
- The head is warm. The feet are cold.
- It stands in a museum garden where touching is allowed.

### Fake
- In 1972, a silk merchant in Lyon could tell where any silk came from just by rubbing it between his finger and thumb.
- The customs office hired him to catch smugglers.
- In his first year, he found two hundred fake labels.

## 81 · Current Affairs

### True · Dewey Defeats Truman
- On election night in 1948, the Chicago Daily Tribune had to go to print before the results were in.
- The polls said Thomas Dewey would easily beat President Harry Truman.
- So the front page said: DEWEY DEFEATS TRUMAN.
- Truman won.
- Days later, he held the paper up for the photographers, grinning.

### True · Balloon boy hoax
- In October 2009, American TV stations showed a homemade silver balloon drifting over Colorado.
- The parents said their six-year-old son was inside.
- Millions watched live as helicopters followed it.
- When it landed, it was empty. The boy had been hiding at home all along.
- It turned out to be a publicity stunt.

### Fake
- In 1997, a regional newspaper in Belgium printed an entire edition upside down by mistake.
- It sold three times more copies than usual.
- The next year, they did it on purpose, on the same date.
- It's now a yearly tradition.

### Fake
- In 2006, a politician in Portugal named Duarte Mendes ran for mayor promising nothing at all.
- His only poster said: "I will do my best."
- He won by a landslide.

## 82 · Adventure

### True · Imperial Trans-Antarctic Expedition
- In 1915, Ernest Shackleton's ship Endurance was trapped and crushed by the Antarctic ice.
- His men camped on the ice for months, then rowed lifeboats to a remote, empty island.
- Shackleton and five others crossed 1,300 kilometres of stormy ocean in a small open boat to get help.
- Then they climbed over unmapped mountains to reach a whaling station.
- In the end, every man from the ship came home alive.

### True · June 1962 Alcatraz escape
- In 1962, three prisoners escaped from Alcatraz, the island prison in San Francisco Bay.
- For months, they had dug through the walls of their cells with sharpened spoons.
- They left dummy heads in their beds, made of soap, paper and real hair.
- They paddled away on a raft made of raincoats.
- They were never found. Officially, they drowned, but nobody knows for sure.

### Fake
- In 1983, a 70-year-old Danish woman named Karen Holm paddled a canoe from Copenhagen to Rome, along rivers, canals and the coast.
- It took her two summers.
- She slept in churches along the way.
- In Rome, she left her paddle in a church, as a gift.

### Fake
- In 2008, two Polish brothers named Adam and Piotr Zawada set out to cross the Sahara on bicycles, towing trailers of water.
- Halfway, they ran out.
- A camel caravan that had seen their tracks found them, and they travelled with it for eleven days.
- The caravan's leader later came to Poland for Adam's wedding.

## 83 · Art

### True · Vincenzo Peruggia
- On a Monday in August 1911, the Mona Lisa disappeared from the Louvre.
- A workman named Vincenzo Peruggia had hidden in a cupboard overnight, taken it off the wall and walked out with it under his smock.
- For more than two years, it was gone.
- He kept it in a trunk in his room in Paris.
- He was caught trying to sell it in Florence. The theft made it the most famous painting in the world.

### True · Han van Meegeren
- The Dutch painter Han van Meegeren felt the art world had never taken him seriously.
- So he started painting fake Vermeers, and experts called them masterpieces.
- After the war, he was arrested for selling a Dutch national treasure to the Nazi leader Hermann Göring.
- To escape a charge of treason, he confessed: it was a fake. He had painted it himself.
- To prove it, he painted another "Vermeer" in front of witnesses.

### Fake
- In 1990, a street artist in Lisbon named Tiago Fonseca painted the same tram every day for a year.
- Each day it looked a little different: new graffiti, new dents.
- The 365 paintings were shown in one long line along the tram's route.

### Fake
- A photographer named Hanne Ulrich took a picture of the same Berlin street corner at eight o'clock every morning for thirty years.
- She started long before the Wall came down, and kept going after.
- The series shows the street changing from East to West.
- She said the hardest part was the mornings she was ill.

## 84 · History

### True · Defenestrations of Prague
- In Prague, throwing people out of windows has marked more than one turning point in history.
- In 1618, angry Protestant nobles threw two imperial officials and their secretary out of a castle window.
- They fell around twenty metres, and survived.
- Catholics said angels had saved them. Protestants said they had landed in a dung heap.
- The event helped start the Thirty Years' War.

### True · Cadaver Synod
- In the year 897, Pope Stephen VI put his predecessor, Pope Formosus, on trial.
- Formosus had been dead for months.
- His body was dug up, dressed in papal robes and propped up on a throne to face the court.
- He was found guilty. The fingers he had used for blessings were cut off, and his body was thrown into the Tiber.

### Fake
- In 1662, a Danish king ordered every church bell in the country to ring at the same moment, to test how fast news could travel.
- Riders on horseback timed the bells from tower to tower.
- The ringing reached the far end of the kingdom in 41 minutes.
- The experiment was never repeated.

### Fake
- In 1503, a Venetian merchant named Marco Zanetti sailed to England with a cargo of glass, and came back with a cargo of English mud.
- He claimed it could cure skin diseases.
- He made a fortune selling it in little jars.
- It was just mud.

## 85 · Celebrity

### True · Mark Twain
- Mark Twain was born in 1835, the year Halley's Comet passed close to the Earth.
- In 1909, he said he had come in with the comet, and expected to go out with it.
- The comet came back in 1910.
- He died one day after it came closest to the sun.

### True · Lord Byron
- As a student at Cambridge, the poet Lord Byron wanted to keep his dog in his rooms.
- The rules didn't allow dogs.
- So he kept a tame bear instead, since nothing in the rules said bears weren't allowed.
- He's said to have walked it around town on a chain.

### Fake
- In 1963, a French singer named Sylvie Marchand cancelled a sold-out concert in Paris to go to her old schoolteacher's funeral in a small village.
- She sang at the funeral instead, for forty people.
- She refunded every ticket herself.

### Fake
- In 1981, a British football star named Johnny Reid scored a hat-trick, then announced his retirement in the dressing room. He was 29.
- He became a baker in his home town.
- He never kicked a ball in public again.

## 86 · Talent

### True · Stephen Wiltshire
- Stephen Wiltshire is a British artist who is autistic, and didn't speak until he was nine.
- After a short helicopter ride over a city, he can draw its whole skyline from memory, in astonishing detail.
- He has drawn Rome, Tokyo, New York and London this way, on panoramas several metres long.

### True · Miserere (Allegri)
- For over a century, a choral piece called the Miserere could only be heard in the Sistine Chapel, during Holy Week.
- Copying it was said to be forbidden.
- In 1770, a 14-year-old boy heard it during a service, and wrote the whole piece down from memory that night.
- The boy was Wolfgang Amadeus Mozart.

### Fake
- In 1993, a 12-year-old girl in Riga named Ilze Kalniņa memorised the first twenty thousand digits of pi in one summer.
- At a school assembly, she recited them for nearly three hours, while a teacher checked a printout.
- She made one mistake. On purpose, she said, to see if anyone was listening.

### Fake
- In 1960, a barber in Naples named Gennaro Esposito started cutting hair blindfolded, every Friday, for customers who asked for it.
- In forty years, he never once nicked an ear.
- When his eyesight failed in old age, he kept working. "Nothing changed," he said.

## 87 · Science

### True · Barry Marshall
- In the early 1980s, an Australian doctor named Barry Marshall believed stomach ulcers were caused by bacteria, not stress.
- Most doctors didn't believe him.
- So in 1984, he drank a culture of the bacteria himself.
- Within days he fell ill with an inflamed stomach, which helped prove his point.
- In 2005, he and his colleague won the Nobel Prize.

### True · Mpemba effect
- In 1963, a schoolboy in Tanzania named Erasto Mpemba noticed that his hot ice-cream mixture froze faster than a cold one.
- His teachers laughed at him.
- He asked a visiting physics professor, who tested it.
- They published a paper about it together in 1969.
- Scientists still argue about when, and why, it happens.

### Fake
- In 1977, a Danish maths student named Kristian Holt solved a two-hundred-year-old problem on a napkin in a café, then lost the napkin.
- It took him three years to reconstruct the proof.
- He finally did, and published it.
- The café has a napkin framed on the wall. It's not the original.

### Fake
- In 1991, a team of biologists in Brazil discovered a frog that changes colour when it hears music.
- It turned brighter for drums, and darker for violins.
- They named the species after the samba school next door to their lab.

## 88 · Spirituality

### True · Sokushinbutsu
- In northern Japan, some Buddhist monks once tried to turn themselves into mummies while still alive.
- For years, they ate only nuts, seeds, bark and roots, to lose all their fat.
- Some drank a poisonous tea, so their bodies wouldn't decay.
- Finally, each sat meditating in a small tomb, ringing a bell every day, until the bell stopped.
- A few of them succeeded, and are still displayed in temples today.

### True · Simeon Stylites
- In the fifth century, a Syrian monk named Simeon decided to live on top of a pillar.
- He stayed up there for 37 years, praying, in the sun and the storms.
- Pilgrims travelled from far away to ask him for advice.
- Over time, the pillar was raised to more than fifteen metres.
- He inspired other "pillar saints" after him.

### Fake
- In 1975, a Tibetan monk named Lobsang Dorje travelled from Lhasa to the holy city of Varanasi, lying flat on the ground every three steps.
- It took him four years.
- When he arrived, he turned around and started back.

### Fake
- The same family rang the bells of a church in a Bavarian village for three hundred years.
- When the last son moved away, the bells were automated.
- The machine broke down on the first day.
- The son drove back, rang them himself, and stayed.

## 89 · Crime

### True · D. B. Cooper
- In November 1971, a man calling himself Dan Cooper hijacked a plane in the United States, claiming he had a bomb.
- He demanded 200,000 dollars and four parachutes.
- When he got them, he had the plane take off again, and jumped out into the night over the forests of Washington State.
- He was never found.
- In 1980, a boy found some of the ransom money buried by a river.

### True · Antwerp diamond heist
- In 2003, thieves broke into the vault of the Antwerp Diamond Centre, one of the most secure in the world.
- They got past a lock with a hundred million combinations, infrared sensors and a seismic detector.
- They took diamonds, gold and jewellery worth at least a hundred million dollars.
- The gang leader was caught partly thanks to a half-eaten sandwich dumped near a motorway.
- Most of the loot was never found.

### Fake
- In 1966, a man in Vienna named Rudolf Kranz robbed the same bank three times in one week, in the same hat.
- The third time, the cashier recognised the hat and simply asked him to wait.
- He waited. The police came.
- He later said he only wanted to see if anyone would notice.

### Fake
- In 1989, a thief stole a small painting from a gallery in Marseille, and returned it a week later with a note: "Sorry. It didn't fit."
- The gallery hung the note next to the painting.

## 90 · Secret

### True · Ghost Army
- During the Second World War, the United States formed a secret unit known as the Ghost Army.
- Its soldiers were artists, designers and sound engineers.
- They used inflatable tanks, fake radio messages and loudspeakers playing the sounds of troops to fool the Germans.
- The unit was kept secret for decades after the war.

### True · Operation Mincemeat
- In 1943, British intelligence dressed the body of a dead man as a Royal Marines officer.
- They gave him a briefcase of fake secret letters saying the Allies would invade Greece and Sardinia.
- A submarine released the body into the sea off the coast of Spain.
- The letters reached the Germans, who moved troops to defend the wrong places.
- The Allies invaded Sicily.

### Fake
- In 1952, a Swiss watchmaker hid tiny maps inside the gears of a hundred watches.
- Only one map was complete. The rest were decoys.
- The complete one showed where he had buried his savings, in a field.
- It turned up in 2010, in a watch bought at a flea market in Basel.

### Fake
- In 1970, a family in Brittany discovered that their grandmother had been a radio operator for the Resistance during the war.
- She had never told anyone, not even her husband.
- They found the radio in a hatbox under her bed, wrapped in her wedding dress.

## 91 · 1

### True · Sylacauga (meteorite)
- On 30 November 1954, a woman named Ann Hodges was napping on her sofa in Alabama.
- A meteorite crashed through her roof, bounced off a radio and hit her on the hip.
- She was badly bruised, but otherwise fine.
- She's the first person confirmed to have been hit by a meteorite.

### True · Laika
- In November 1957, a stray dog from the streets of Moscow, named Laika, was launched into space on Sputnik 2.
- She became the first animal to orbit the Earth.
- There was no plan to bring her back.
- She died within hours, from overheating.
- A monument to her stands in Moscow.

### Fake
- In 1987, a Dutch farmer named Jan Bosman grew a single tulip so dark that it looked completely black.
- He refused every offer for the bulb.
- It flowered once more, the next spring, and then died.
- He had a painter paint it before it wilted.

### Fake
- In 1950, the very first passenger on a new airline route from Oslo to Tromsø was a 101-year-old woman.
- She had never been on a plane.
- She said it was just like a train, without the cows to look at.

## 92 · 2

### True · Chang and Eng Bunker
- Chang and Eng Bunker were twins born in Siam, now Thailand, in 1811, joined at the chest.
- They became famous touring the world, then settled down as farmers in North Carolina.
- They married two sisters.
- Between them, they had 21 children.
- They died on the same day in 1874, about three hours apart.

### True · Lucky and Flo
- In 2007, two black Labradors named Lucky and Flo were sent to Malaysia to sniff out pirated DVDs.
- They found discs worth millions.
- The pirates were said to have put a bounty on their heads.
- The two dogs were honoured for their work, and became celebrities.

### Fake
- In 1974, two women in Paris discovered they had the same name and the same birthday, and lived in the same building, one floor apart.
- They only found out because their post kept getting mixed up.
- They became best friends, and retired to the same village.

### Fake
- In 1984, a Spanish restaurant owner named Ramón Gil served every meal in pairs, two plates, two glasses, even to people eating alone.
- He said nobody should eat alone.
- Solo diners started inviting a stranger from the street to share the second plate.
- His guestbook is full of pairs who met that way.

## 93 · 3

### True · Violet Jessop
- A ship's stewardess named Violet Jessop was on board the Olympic in 1911, when it collided with a warship.
- The next year, she was working on the Titanic when it sank. She survived in a lifeboat.
- In 1916, she was a nurse on the Britannic when it hit a mine and sank.
- She survived all three.
- She was nicknamed "Miss Unsinkable".

### True · Three Mile Island accident
- In March 1979, a reactor at the Three Mile Island nuclear plant in Pennsylvania partially melted down.
- A valve had stuck open, and the instruments misled the operators.
- Some radiation escaped, and many thousands of people left the area.
- It was the worst nuclear accident in American history.
- It happened just twelve days after the release of a film about a nuclear meltdown, The China Syndrome.

### Fake
- In 1955, three brothers from Galway emigrated on the same day, each to a different continent, promising to meet again in thirty years.
- None of them wrote to the others in all that time.
- On the day, all three walked into the same pub in Galway.

### Fake
- In 2000, restorers found that the three panels of an altarpiece in a Bavarian church had been painted by three different artists, in three different centuries.
- Each had painted over the one before.
- The restorers separated the layers and now show all three, side by side.

## 94 · 4

### True · Four Chaplains
- In February 1943, the American troop ship Dorchester was torpedoed in the icy North Atlantic.
- On board were four army chaplains: a rabbi, a Catholic priest and two Protestant ministers.
- When there weren't enough life jackets, they gave theirs away.
- Survivors saw them link arms on the deck and pray as the ship went down.

### True · Gang of Four
- During China's Cultural Revolution, four powerful political figures, including Mao Zedong's wife Jiang Qing, led a ruthless campaign against their enemies.
- Less than a month after Mao's death in 1976, all four were arrested.
- They were blamed for the worst excesses of the Cultural Revolution.
- They became known as the Gang of Four.

### Fake
- In 1980, four Dutch students lived for a whole year at a country crossroads, one on each corner, in tents.
- They wanted to see who would give up first.
- None of them did.
- On the last day, they swapped corners and stayed one more week.

### Fake
- In 1948, a Danish chess club with only four members decided to play every member against every other, once a week, for life.
- They kept it up for 41 years, more than twelve thousand games.
- The final scores were almost exactly equal.

## 95 · 5+

### True · Dionne quintuplets
- In 1934, a woman in rural Ontario, Canada, gave birth to five identical girls: the Dionne quintuplets.
- They were the first quintuplets known to survive infancy.
- The government took them from their parents and put them on display in a special nursery.
- Millions of tourists came to watch them play through one-way screens.
- As adults, they spoke out about how they had been treated.

### True · Woodstock
- In August 1969, the organisers of a music festival on a dairy farm in New York State expected around fifty thousand people.
- Around four hundred thousand came.
- The fences came down, and it became a free festival.
- It rained, food ran out, and the roads were jammed for miles.
- It became one of the most famous events in music history.

### Fake
- In 1993, the entire population of a Norwegian island, 63 people, went on holiday together, to Spain.
- For two weeks, the island was left empty, guarded by one sheepdog.
- Nothing happened.

### Fake
- In 2010, a radio station in Belgium got 1,200 people in one town to order pizza at exactly the same moment, as a joke.
- The town had three pizzerias.
- The last pizza was delivered at four in the morning.

