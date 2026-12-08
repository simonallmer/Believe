# Believe · The Computer's Stories

The computer has no life of its own, so it tells cases instead: **true ones**, which anyone can look up afterwards, and **fake ones**, which it made up from start to finish. In computer mode, the computer draws a card and tells one of these stories, line by line. The table votes, then the computer reveals whether it was true. For a true story it shows where to read about it.

This file is the library. The game is built from it by `tools/build_stories_js.py`, which writes `src/stories.js`. Add to this file, rerun the script, and the computer knows the new stories.

## How to write a story

- **All true or all false.** A true story has to be true in substance: the event really happened, to these people, roughly like this. A fake story is invented from start to finish. It is never a real event with one detail changed ("it was 14:00, not 12:00" doesn't count).
- **True stories need a source.** Write the title of the Wikipedia article after `True ·`. The game links to it after the reveal. Leave out details you can't stand behind.
- **Fake stories use invented people.** Never put a real, living or historical person into a fake story. Real places are fine.
- **Fakes should be believable, and trues can be strange.** The game only works if you can't tell them apart from the tone.
- **One line is one breath.** The computer shows the story line by line, like someone telling it. Use 4 to 6 lines, each a sentence or two.
- **Several cards.** A story for two or three cards gets a heading like `## 18 + 66 · Stationery + Minutes`. The computer only draws a second card when it has a story for that pair. Pair stories go under the `# Two cards` section near the end, one true and one made-up per pair.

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



# Two cards

Stories for a pair of cards. The computer only draws a second card when it has a story for that pair, so the pairs here are chosen story first: a real case that fits both cards, and one made-up story for the same two cards.

## 1 + 7 · Man + Bird

### True · Robert Stroud
- Robert Stroud spent most of his life in American prisons for murder.
- At Leavenworth prison in the 1920s, he found injured sparrows in the yard and nursed them back to health.
- Over the years he raised hundreds of canaries in his cell and became a real expert on bird diseases.
- He wrote two books about them, both published.
- He's remembered as the "Birdman of Alcatraz", although Alcatraz, where he was moved later, never let him keep a single bird.

### Fake
- In 1978, a retired Welsh postman named Gareth Pryce taught a jackdaw to bring him the morning newspaper from the village shop.
- The shopkeeper tucked a coin's worth of birdseed into the paper as change.
- After Gareth died, the jackdaw kept coming to the shop every morning for two more years.
- The shopkeeper kept a paper aside for it each day.

## 1 + 8 · Man + Herptile

### True · Bill Haast
- Bill Haast ran a snake farm in Miami, the Miami Serpentarium, where he milked venom from snakes for research.
- From 1948, he injected himself with small doses of snake venom, every week, for decades.
- He wanted to build up immunity, and it seems to have worked.
- He survived more than 170 snake bites, several of them from deadly species.
- He died in 2011, at the age of 100.

### Fake
- In 1964, a schoolteacher in Queensland named Douglas Reeve found a carpet python living in his piano.
- He decided not to remove it, and gave lessons around it for eleven years.
- His pupils said it moved when they played out of tune.
- When the piano was finally sold, the snake was found curled up inside it, in the case, on delivery day.

## 1 + 22 · Man + Two-Wheeled Vehicle

### True · Mark Beaumont
- In 2008, a Scottish cyclist named Mark Beaumont rode around the world in 194 days, a new world record.
- Nine years later, he did it again.
- This time he cycled about 29,000 kilometres in 79 days, riding around 16 hours a day.
- He started and finished at the Arc de Triomphe in Paris.

### Fake
- In 1931, a Danish baker named Poul Kjær delivered bread by bicycle every morning for 52 years.
- He counted his kilometres in a little notebook.
- By the time he retired, he had ridden the distance to the Moon and halfway back.
- His bicycle hangs above the counter of the bakery to this day.

## 2 + 12 · Woman + Clothing

### True · Annette Kellerman
- In the early 1900s, an Australian swimmer named Annette Kellerman became famous for long-distance swims and diving shows.
- Women were expected to swim in heavy dresses and stockings.
- She wore a fitted one-piece swimsuit instead, which showed her arms and legs.
- In 1907, she's said to have been arrested for indecency on a beach near Boston for wearing it.
- She went on to sell her own line of swimsuits, and helped change what women wore to swim.

### Fake
- In 1956, a seamstress in Lyon named Hélène Brossard made a wedding dress that was worn by 41 brides.
- She lent it out for free to women who couldn't afford one, and altered it each time.
- Every bride sewed one small bead somewhere inside the hem.
- When the dress was finally retired, it had 41 beads, each a different colour.

## 2 + 13 · Woman + Jewelry

### True · Maud Wagner
- At the turn of the 20th century, Maud Wagner was performing as an aerialist and contortionist in American travelling circuses.
- At the 1904 World's Fair in St. Louis, she met a tattoo artist named Gus Wagner.
- She agreed to go on a date with him in exchange for tattoo lessons.
- They married, and she became the first known female tattoo artist in the United States.
- She tattooed by hand, with needles, never with a machine.

### Fake
- In 1962, an Irish nurse named Bridget Hanlon lost her grandmother's ring while swimming off a beach in County Clare.
- Thirty years later, her daughter found a ring in the sand of the same beach.
- It was the same ring. The engraving inside still read "B.H. 1911".
- Both women had the same initials.

## 2 + 45 · Woman + Sports

### True · Kathrine Switzer
- In 1967, women weren't officially allowed to run the Boston Marathon.
- A university student named Kathrine Switzer registered as "K. V. Switzer" and got a race number.
- A few miles in, a race official ran after her and tried to tear the number off her shirt.
- Her boyfriend shoved him away, and she finished the race.
- Five years later, women were officially allowed to run.

### Fake
- In 1924, a farmer's daughter in Finland named Aino Lehtonen entered a men's cross-country ski race disguised as her brother.
- She came third.
- When she pulled off her hat at the finish, the officials argued for two hours.
- They gave her the medal, but changed the rules the next year so that no woman could enter again.

## 2 + 57 · Woman + Night

### True · Night Witches
- During the Second World War, the Soviet Union had a bomber regiment made up entirely of women.
- They flew old wooden biplanes, and only at night.
- Near their targets they would cut their engines and glide in, almost silently.
- The Germans said the only sound was a whoosh, like a broomstick, and called them the "Night Witches".
- Some of the pilots flew several missions in a single night.

### Fake
- In 1953, a Belgian lighthouse keeper's wife named Marthe Wouters kept the lamp burning alone for nine nights after her husband fell ill.
- A storm had cut the lighthouse off from the mainland.
- She slept in the afternoons, sitting up, so she would wake.
- No ship was lost that winter.

## 3 + 41 · Child + Film

### True · Raiders of the Lost Ark: The Adaptation
- In 1982, three boys from Mississippi, aged eleven and twelve, decided to remake Raiders of the Lost Ark, shot for shot.
- They worked on it every summer for seven years, using their mothers' basements as sets.
- They set one of them on fire by accident.
- The only scene they couldn't film was the exploding airplane.
- They finally shot it in 2014, as grown men.

### Fake
- In 1996, a nine-year-old girl in Norway named Ingrid Solberg filmed her grandfather every Sunday with a borrowed camera.
- She kept going for twelve years.
- The last film, recorded at his 90th birthday, was shown at a small festival in Bergen.
- It won a prize for best documentary. She was 21.

## 3 + 49 · Child + Teacher

### True · Maria Montessori
- Maria Montessori was one of the first women in Italy to qualify as a doctor.
- In 1907, she opened a school for young children in a poor district of Rome.
- She let the children choose their own activities, gave them child-sized tables and real tools, and watched what they learned on their own.
- Children who had been called hopeless learned to read and write.
- Her method is now used in thousands of schools around the world.

### Fake
- In 1970, a twelve-year-old boy in Kerala named Anil Menon started teaching his illiterate grandmother to read, on the back of old calendars.
- It took them three years.
- The first book she finished was his school geography book.
- She went on to teach six other women in her street.

## 3 + 61 · Child + Outdoors

### True · Forest kindergarten
- In the 1950s, a mother in Denmark named Ella Flatau started taking her children and the neighbours' children into the woods every day.
- Other parents joined in, and it turned into a kindergarten without a building.
- The children spent the whole day outside, in rain and snow, playing with sticks, mud and leaves.
- Today there are thousands of forest kindergartens, especially in Scandinavia and Germany.

### Fake
- In 1988, a primary school in Galway held all its lessons outdoors for a full school year, after its roof blew off in a storm.
- The repairs kept being delayed.
- At the end of the year, the children's test results were the best in the county.
- The school kept one outdoor day a week ever since.

## 3 + 82 · Child + Adventure

### True · Laura Dekker
- Laura Dekker was born on a boat, in New Zealand, to Dutch parents.
- At 13, she announced she wanted to sail around the world alone.
- The Dutch authorities took her to court to stop her, and she wasn't allowed to leave for almost a year.
- She set off at 14, and came back in 2012, at 16.
- She's the youngest person to sail alone around the world.

### Fake
- In 1977, two brothers aged ten and twelve walked from their village in the Scottish Highlands to Edinburgh to see the sea.
- It took them five days. They slept in barns.
- Their parents thought they were at a summer camp.
- They only found out when the boys sent a postcard of the harbour.

## 3 + 84 · Child + History

### True · Dead Sea Scrolls
- In 1946 or 1947, a young Bedouin shepherd was looking for a lost goat in the cliffs above the Dead Sea.
- He threw a stone into a cave and heard pottery break.
- Inside were clay jars holding ancient scrolls.
- They turned out to be some of the oldest known manuscripts of the Hebrew Bible, about two thousand years old.

### Fake
- In 1958, a nine-year-old boy in Kent dug up a Roman coin in his parents' vegetable patch.
- He kept digging, all summer, with a spoon.
- By September he had found 212 coins.
- Archaeologists came to the house and dug up the rest of the garden. His mother never forgave them for the potatoes.

## 4 + 15 · Senior + Tool

### True · Hatton Garden safe deposit burglary
- Over the Easter weekend of 2015, a gang broke into a safe deposit vault in Hatton Garden, the jewellery district of London.
- They went down a lift shaft and used a heavy diamond-tipped drill to bore through half a metre of concrete wall.
- They emptied dozens of boxes of jewels and cash.
- When they were caught, the papers called them the "Diamond Wheezers": several of them were in their sixties and seventies.
- The oldest was 76.

### Fake
- In 1991, a 79-year-old carpenter in Bavaria named Josef Hager built a full-sized wooden sailing boat in his barn, alone.
- It took him six years, using only hand tools.
- When it was finished, it was too wide to get through the barn door.
- The village took the wall down for him, and rebuilt it afterwards.

## 4 + 22 · Senior + Two-Wheeled Vehicle

### True · Burt Munro
- Burt Munro was a New Zealander who spent decades modifying a 1920 Indian motorcycle in his shed.
- He made many of his own parts by hand.
- In 1967, at the age of 68, he set a world speed record at the Bonneville Salt Flats in Utah.
- His record for that class of motorcycle has never been beaten.

### Fake
- In 2002, an 81-year-old Dutch widow named Riet de Vos rode her bicycle from Utrecht to Santiago de Compostela.
- She did it to keep a promise to her late husband.
- It took her eleven weeks.
- When she arrived, she posted the bicycle home and took the train.

## 4 + 33 · Senior + Mountains

### True · Harry R. Truman
- Harry R. Truman ran a lodge on Spirit Lake, at the foot of Mount St. Helens, for more than fifty years.
- In 1980, when the volcano began to rumble, he refused to leave.
- He was 83, and became a folk hero on TV, living there with his sixteen cats.
- On 18 May 1980, the mountain erupted.
- His lodge was buried. He was never found.

### Fake
- In 1984, a 72-year-old Austrian named Alois Brunner climbed the same mountain behind his house every day for a year.
- He did it to recover from a heart operation.
- He kept a record of the times. By December, he was faster than his grandson.
- He was asked to lead the village's mountain festival the next summer.

## 4 + 46 · Senior + Provider

### True · Colonel Sanders
- Harland Sanders ran a roadside restaurant in Kentucky, famous for its fried chicken.
- In the 1950s, a new highway took away his traffic, and he had to sell up.
- He was in his sixties, living on a small pension.
- So he drove around the country, cooking his chicken for restaurant owners and selling the recipe as a franchise.
- That became Kentucky Fried Chicken.

### Fake
- In 1998, a 77-year-old woman in Bologna named Lucia Ferretti started selling her homemade pasta from her kitchen window.
- She only made what she could finish by noon.
- The queue stretched down the street by nine.
- She refused every offer to open a shop. "Then it would be work," she said.

## 4 + 83 · Senior + Art

### True · Ecce Homo (García Martínez and Giménez)
- In a church in the small Spanish town of Borja, there was a faded fresco of Jesus, painted around 1930.
- In 2012, an elderly parishioner named Cecilia Giménez, in her eighties, tried to restore it herself.
- The result looked so unlike the original that pictures of it spread around the world.
- People called it "Monkey Christ".
- Tourists began to come to the town to see it, and the church started charging admission.

### Fake
- In 2005, a 90-year-old retired miner in Wales named Emrys Lloyd started painting the view from his window.
- He painted the same view every day.
- A gallery in Cardiff showed 365 of them in one long line.
- The only one that sold was the one with the rain.

## 5 + 11 · Pet + Travel Item

### True · Owney (dog)
- In 1888, a scruffy terrier started sleeping on the mail bags at the post office in Albany, New York.
- The clerks adopted him and named him Owney.
- He began riding along on mail trains, all across the United States.
- Post offices hung tags and medals on his harness as souvenirs, so many that he was given a special jacket to carry them.
- In 1895, he travelled around the world.

### Fake
- In 1975, a ginger cat named Pumpkin climbed into a family's suitcase in Toronto, unnoticed.
- The suitcase was checked in for a flight to London.
- Baggage handlers heard it meowing at Heathrow.
- It was flown back for free, in first class, the airline said, because there was nowhere else to put the carrier.

## 5 + 23 · Pet + Rail Vehicle

### True · Tama (cat)
- Kishi Station, on a small railway line in Japan, was losing passengers and about to lose its staff.
- In 2007, the railway made a local cat, Tama, the official stationmaster.
- She wore a little stationmaster's hat and greeted passengers.
- Tourists started coming just to see her, and passenger numbers went up.
- When she died in 2015, she was honoured as a goddess at a shrine.

### Fake
- In 1949, a sheepdog named Flint rode the same commuter train from Glasgow every morning for six years.
- He got off at the same station, walked to a factory gate, and waited.
- His owner had worked there before he died.
- The railway gave the dog a free season ticket, with his photograph on it.

## 5 + 24 · Pet + Watercraft

### True · Simon (cat)
- In 1949, the British warship HMS Amethyst was trapped for months on the Yangtze River in China after being shelled.
- On board was the ship's cat, Simon.
- He was badly injured in the attack, but recovered and went back to catching the rats that were eating the crew's food.
- He was said to have lifted the sailors' spirits.
- He was awarded the Dickin Medal for animals, the only cat ever to receive it.

### Fake
- In 1983, a dachshund named Otto fell off a ferry crossing the Baltic Sea between Germany and Sweden.
- A fishing boat found him swimming four hours later.
- The fishermen kept him for a week before they managed to find his owners.
- By then, the crew had made him a little life jacket. He wore it on every trip after that.

## 5 + 59 · Pet + Cold

### True · 1925 serum run to Nome
- In the winter of 1925, diphtheria broke out in Nome, a remote town in Alaska.
- The only medicine was a thousand kilometres away, and no plane could fly in the storm.
- Twenty dog-sled teams carried it in a relay, through blizzards, in temperatures far below zero.
- They made it in under six days.
- Balto, the lead dog on the final stretch, got a statue in New York's Central Park.

### Fake
- In 1987, a cat in Winnipeg named Smudge survived a whole night locked out in minus 30 degrees.
- She was found in the morning curled up on top of the house's dryer vent.
- The family had used the dryer late that evening, so the vent had stayed warm.
- They put a little insulated box there afterwards. She slept in it every winter night.

## 5 + 82 · Pet + Adventure

### True · Trim (cat)
- Trim was a black-and-white cat born on a ship in 1799.
- He belonged to the explorer Matthew Flinders and sailed with him on the first voyage around Australia.
- He was the first cat known to have circumnavigated the continent.
- When Flinders was imprisoned on Mauritius, Trim disappeared.
- Flinders wrote a tribute to him, and today there's a statue of Trim beside his statue in Sydney.

### Fake
- In 1994, a Jack Russell named Bramble got lost on a hiking trip in the Pyrenees.
- His owners searched for three days and drove home to Toulouse without him.
- Five weeks later, he turned up on their doorstep, thin and limping.
- He had walked about two hundred kilometres, across a border.

## 5 + 87 · Pet + Science

### True · Clever Hans
- In Berlin in the early 1900s, a horse called Clever Hans seemed to be able to do arithmetic.
- Asked a sum, he would tap out the answer with his hoof.
- Experts examined him and couldn't find any trick.
- Finally, a psychologist noticed that Hans only got it right when the questioner knew the answer.
- The horse was reading tiny, unconscious movements in people's faces. Scientists still talk about the "Clever Hans effect".

### Fake
- In 1967, a laboratory in Cambridge kept a pet rat named Archimedes who learned to open every puzzle box they gave him.
- One night, he opened the cage of every other rat in the lab.
- The scientists found them all in the morning, in the biscuit cupboard.
- Archimedes was still inside his own cage, with the door closed.

## 5 + 91 · Pet + 1

### True · Félicette
- On 18 October 1963, France launched a small black-and-white cat into space.
- Her name was Félicette, and she had been a stray in Paris.
- The rocket took her more than 150 kilometres up, and she came back down by parachute, alive.
- She is still the only cat ever to have gone to space.
- In 2019, she finally got a statue.

### Fake
- In 1958, a parakeet named Pip won first prize at a national bird show in England for whistling a tune.
- The tune was the national anthem.
- He was the first bird to win in that category.
- His owner admitted afterwards that Pip only knew the first line, and had repeated it eleven times.

## 6 + 24 · Mammal + Watercraft

### True · Essex (whaleship)
- In 1820, the American whaling ship Essex was hunting sperm whales in the Pacific.
- A huge whale rammed the ship, turned, and rammed it again.
- The Essex sank, and the 20 men escaped in three small whaleboats, thousands of kilometres from land.
- Only eight survived, after three months at sea.
- The story inspired Herman Melville to write Moby-Dick.

### Fake
- In 1972, a Norwegian ferry was delayed for six hours because a young humpback whale kept swimming alongside it.
- Every time the ferry moved, the whale moved with it.
- The captain finally switched off the engines.
- The whale stayed with the silent ferry for an hour, then left, and the crew applauded.

## 6 + 25 · Mammal + Aircraft

### True · Ham (chimpanzee)
- Before the United States sent an astronaut into space, it sent a chimpanzee.
- His name was Ham, and he had been trained to pull a lever when a light flashed.
- On 31 January 1961, he was launched on a Mercury rocket and spent several minutes weightless.
- He pulled his levers correctly in space.
- He landed safely in the Atlantic, and lived for many years in zoos.

### Fake
- In 1955, a pilot in Australia found a sugar glider living inside the wing of his small plane.
- It had flown with him for months without either of them knowing.
- He only found it when the plane was taken apart for repairs.
- He named it Co-Pilot and kept it until it died of old age.

## 6 + 32 · Mammal + Forest

### True · Białowieża Forest
- Białowieża Forest, on the border of Poland and Belarus, is one of the last parts of the ancient forest that once covered Europe.
- It was the last home of the wild European bison.
- Shortly after the First World War, the last wild bison there was shot by a poacher.
- A few dozen survived in zoos, and in the 1950s their descendants were brought back to the forest.
- Today, hundreds of bison live there again.

### Fake
- In 1981, Slovenian foresters found a brown bear that had made its winter den inside an abandoned hunting lodge.
- It used the same lodge every winter for nine years.
- The foresters put a sign on the door: "Occupied. Do not disturb until April."
- Nobody did.

## 6 + 49 · Mammal + Teacher

### True · Koko (gorilla)
- Koko was a gorilla who was taught a version of sign language by a researcher named Francine Patterson.
- She learned to use more than a thousand signs.
- For her birthday in 1984, she asked for a cat, and was allowed to choose a kitten.
- She named it All Ball.
- When the kitten was killed by a car, she was told, and she signed words like "sad" and "cry".

### Fake
- In 1963, a zookeeper in Rotterdam taught an orangutan named Bimbo to paint with a brush.
- She would only paint when he sat next to her.
- When he retired, she stopped painting completely.
- He came back to visit once a year, on his birthday, and she painted him a picture every time.

## 6 + 51 · Mammal + Loved Ones

### True · Christian the lion
- In 1969, two young Australians in London bought a lion cub from the Harrods department store.
- They named him Christian and kept him in their flat and a furniture shop.
- When he grew too big, they took him to Kenya, and he was released into the wild.
- A year later, they went back to find him.
- The lion ran to them and hugged them. The film of it has been watched millions of times.

### Fake
- In 1990, a farmer in Montana named Wade Harlan raised an orphaned elk calf on his ranch.
- When it was grown, he released it in the mountains.
- Every autumn after that, the elk came down to the ranch fence and waited until Wade came out.
- It came back nine years in a row.

## 6 + 85 · Mammal + Celebrity

### True · Knut (polar bear)
- In December 2006, a polar bear cub was born at the Berlin Zoo, and his mother rejected him.
- A keeper named Thomas Dörflein raised him by hand, sleeping next to him at the zoo.
- The cub, Knut, became a worldwide celebrity.
- Visitor numbers soared, and his face was on magazine covers and soft toys.
- He died suddenly in 2011, aged only four.

### Fake
- In 1978, a sea lion named Gustav at a zoo in Hamburg learned to applaud whenever the zoo's photographer raised his camera.
- Newspapers printed so many pictures of him that he got fan mail.
- The zoo answered every letter with a photograph, stamped with a wet flipper.

## 7 + 25 · Bird + Aircraft

### True · Montgolfier brothers
- In 1783, the Montgolfier brothers in France were building hot-air balloons.
- Nobody knew whether a living creature could survive up there.
- So, at Versailles, in front of King Louis XVI, they sent up a sheep, a duck and a rooster.
- The balloon flew for about eight minutes and landed safely.
- Two months later, the first people went up.

### Fake
- In 1964, a pilot flying crop-dusters in Kansas was followed by the same red-tailed hawk every morning for a whole summer.
- It flew alongside his wing, just out of reach.
- He began to slow down when he saw it.
- In September, it stopped coming, and he said the plane felt empty.

## 7 + 38 · Bird + Europe

### True · Pfeilstorch
- In 1822, a white stork was shot near the village of Klütz, in northern Germany.
- Stuck through its neck was a long wooden spear, made in Central Africa.
- The stork had flown all the way to Europe with it.
- At the time, nobody knew where birds went in winter. Some thought they hibernated, or turned into other animals.
- This stork proved they flew to Africa.

### Fake
- In 1987, a racing pigeon from Belgium got lost in a storm and landed on a fishing boat off the coast of Portugal.
- The crew fed it for a week, then released it in Lisbon.
- It arrived home in Antwerp eleven days later.
- It had a little Portuguese flag drawn on its leg band in pen.

## 7 + 42 · Bird + Music

### True · Mozart's starling
- In 1784, Wolfgang Amadeus Mozart bought a starling in a shop in Vienna.
- The bird could already whistle the opening of a piano concerto he had just written.
- Mozart noted down the bird's version in his diary, which had one note slightly wrong.
- He kept it for three years.
- When it died, he held a funeral for it and wrote it a poem.

### Fake
- In 1931, a canary in a coal miner's house in Silesia learned to sing along with the family's gramophone.
- It only knew one record, a waltz.
- When the record broke, the canary kept singing the waltz for years.
- The family's grandson later found the same record in a flea market and recognised it from the bird.

## 7 + 54 · Bird + Dependents

### True · Greater honeyguide
- In parts of Africa, a small bird called the greater honeyguide leads people to wild bees' nests.
- It flies from tree to tree, chattering, until the people follow it.
- The people break open the nest and take the honey.
- The bird eats the wax that's left behind.
- Researchers found that the birds respond to special calls the honey hunters use, so each side is calling the other.

### Fake
- In 1955, a heron in a Dutch village started waiting outside the fishmonger's every morning at seven.
- The fishmonger threw it the leftover heads.
- When he went on holiday, the heron stood outside the closed shop for two weeks.
- Customers started bringing it fish themselves, until he came back.

## 7 + 56 · Bird + Day

### True · Arctic tern
- The Arctic tern has the longest migration of any animal.
- It breeds in the Arctic and then flies to the Antarctic and back every year, tens of thousands of kilometres.
- Because it follows the summer from one pole to the other, it lives in almost constant daylight.
- It sees more daylight than any other creature on Earth.

### Fake
- In 1969, a rooster on a farm in Iceland crowed every hour on the hour, day and night, all through the summer.
- The sun never set, and he never stopped.
- The family said it was like having a clock that had gone mad.
- In winter, he didn't crow once.

## 8 + 58 · Herptile + Warm

### True · Temperature-dependent sex determination
- With many turtles, whether a baby is male or female isn't decided by genes.
- It depends on how warm the sand around the egg is while it develops.
- Warmer nests produce mostly females, and cooler ones mostly males.
- On some beaches where the sand has become very warm, almost all the hatchlings are now female.

### Fake
- In 1995, a hotel in Crete installed heated floors in its lobby.
- The next morning, staff found a tortoise asleep in the middle of the floor.
- It came back every night, from a field across the road.
- The hotel gave it a name, a room number and a little sign: "Guest. Do not move."

## 8 + 62 · Herptile + Alone

### True · Lonesome George
- On Pinta Island in the Galápagos, the giant tortoises had been hunted almost to extinction.
- In 1971, a scientist found one last male there.
- He was named Lonesome George.
- For decades, people searched the world for a female of his kind, and never found one.
- When he died in 2012, his whole subspecies died with him.

### Fake
- In 1966, a single frog survived in an ornamental pond in the garden of a ruined house in Kent.
- For nineteen years, a schoolteacher named Edith Marsh visited it every spring.
- It was always alone, and always there.
- When the house was rebuilt, the builders were made to dig around the pond.

## 8 + 80 · Herptile + Touch

### True · Poison dart frog
- Poison dart frogs live in the rainforests of Central and South America, and they're brightly coloured to warn predators.
- Some of them carry poison in their skin that's strong enough to kill a person.
- Indigenous hunters in Colombia rubbed the tips of their blow darts on the frogs' backs.
- Strangely, frogs raised in captivity aren't poisonous at all.
- They get their poison from the insects they eat in the wild.

### Fake
- In 1984, a zookeeper in Zurich discovered that the zoo's salamanders calmed down when visitors were allowed to touch the glass.
- The zoo made a "touching window" for children.
- The salamanders gathered at that window every day at opening time.
- When the window was cleaned and the handprints were gone, they stayed hidden all day.

## 8 + 88 · Herptile + Spirituality

### True · Snake handling in Christianity
- In some small churches in the Appalachian mountains in the United States, believers handle live venomous snakes during services.
- They base it on a verse from the Bible saying that true believers will take up serpents.
- The practice began in the early 1900s.
- Many handlers have been bitten, and some have died, including several preachers.
- It is illegal in most states, but it still goes on.

### Fake
- In 1971, a turtle was found living in the font of a village church in the south of France.
- Nobody knew how it got there.
- The priest decided it was a sign and left it.
- For eleven years, babies were baptised with the turtle watching. It was buried in the churchyard.

## 9 + 51 · Fish + Loved Ones

### True · Anglerfish
- In some species of deep-sea anglerfish, the male is tiny compared to the female.
- When he finds a female in the dark, he bites into her body and never lets go.
- Over time, his body fuses with hers, and they share the same bloodstream.
- He lives on as part of her for the rest of his life.
- A single female can carry several males this way.

### Fake
- In 1960, an elderly couple in Kyoto kept two goldfish they had bought on their wedding day.
- The goldfish lived for 31 years.
- When the wife died, the husband said the fish were the only ones who had seen their whole marriage.
- He kept the tank by her photograph until he died.

## 9 + 58 · Fish + Warm

### True · Tuna
- Almost all fish are cold-blooded: their bodies are as cold as the water around them.
- Tuna are an exception.
- They can keep their muscles and eyes much warmer than the sea.
- This lets them swim fast in cold water and dive into the deep.
- Bluefin tuna can cross whole oceans this way.

### Fake
- In 1984, the warm water from a power station in Wales made a lagoon where tropical fish began to survive.
- Someone had released their aquarium fish there.
- By the 1990s, there were whole schools of guppies living in a Welsh lagoon.
- When the power station closed, the water cooled, and they disappeared within a winter.

## 9 + 70 · Fish + Years

### True · Salmon run
- Salmon are born in rivers and swim out to the ocean as young fish.
- They spend years at sea, sometimes thousands of kilometres away.
- Then they swim back, against the current, to the very stream where they were born.
- They find it largely by smell.
- Most of them die after spawning, where their lives began.

### Fake
- In 1949, a boy in Sweden released a pike he had caught, with a small metal tag on its fin bearing his name.
- Twenty-two years later, a fisherman caught a huge pike in the same lake with the tag still on it.
- He returned it to the boy, now a man, at a local fishing competition.
- They released the pike together.

## 9 + 79 · Fish + Taste

### True · Fugu
- Fugu, or pufferfish, is a delicacy in Japan.
- Parts of the fish contain a poison that's deadly in tiny amounts, and there's no antidote.
- Chefs who serve it need a special licence and years of training to learn to cut it safely.
- People still die from it, mostly when they prepare it themselves.

### Fake
- In 1975, a fishmonger in Marseille entered a blind tasting of bouillabaisse with a recipe that used only one kind of fish.
- Every other recipe used at least six.
- He won.
- The other cooks demanded to see his kitchen.

## 9 + 86 · Fish + Talent

### True · Archerfish
- The archerfish hunts in a very unusual way.
- When it sees an insect on a leaf above the water, it spits a jet of water and knocks it down.
- It can hit targets up to a couple of metres away.
- And it corrects its aim for the way light bends at the surface of the water.
- Young archerfish learn by watching older ones.

### Fake
- In 1982, a goldfish in a London pet shop learned to swim through a series of tiny hoops.
- The shopkeeper taught it in his lunch breaks, with breadcrumbs.
- A children's TV show filmed it.
- Afterwards, the shop sold out of goldfish for a month.

## 10 + 35 · Arthropod + Island

### True · Christmas Island red crab
- On Christmas Island, in the Indian Ocean, live tens of millions of red land crabs.
- Every year, when the rains come, they all march from the forest to the sea to breed.
- Roads are closed, and the island has built tunnels and bridges for them to cross.
- For a few weeks, the whole island turns red.

### Fake
- In 1968, a lighthouse on a tiny Norwegian island had to be abandoned for a summer because of spiders.
- Millions of them had hatched in the stone walls.
- The keeper returned in September to find the lighthouse wrapped in webs, like a silver cocoon.
- He said it was the most beautiful thing he had ever seen.

## 10 + 36 · Arthropod + North America

### True · Monarch butterfly migration
- Every autumn, millions of monarch butterflies fly from Canada and the United States to the mountains of central Mexico.
- Some of them fly more than four thousand kilometres.
- They spend the winter there, clustered so thickly that branches bend under their weight.
- None of them has ever made the trip before.
- The ones that fly south are the great-grandchildren of the ones that left the year before.

### Fake
- In 1956, a town in Ohio voted to make a ladybird its official mayor for a year, as a joke.
- The ladybird lived in a jar on the desk in the town hall.
- The town council kept its meetings short so it wouldn't get bored.
- At the end of the year, they released it in the park with a brass band.

## 10 + 56 · Arthropod + Day

### True · Daylight saving time
- In 1895, a New Zealand insect collector named George Vernon Hudson proposed a new idea.
- He worked shifts, and wanted more daylight after work to go hunting for insects.
- He suggested moving the clocks two hours forward in summer.
- People laughed at him at first.
- Today, dozens of countries still change their clocks twice a year.

### Fake
- In 1977, a primary school in Kenya changed its starting time because of a swarm of bees.
- The bees settled in the roof every morning at eight and left at ten.
- For two years, school started at half past ten.
- The children said it was the best two years of school there ever were.

## 10 + 79 · Arthropod + Taste

### True · Casu martzu
- Casu marzu is a traditional sheep's milk cheese from Sardinia.
- It's left out so that flies lay their eggs in it.
- The larvae digest the cheese and make it soft and creamy.
- It's eaten with the live maggots still in it.
- It's illegal to sell under food safety laws, but it's still made and eaten.

### Fake
- In 1992, a chef in Bangkok won a cooking contest with a dessert made from caramelised crickets.
- The judges didn't know what it was until after they had voted.
- Two of them asked for the recipe.
- The third asked for a glass of water.

## 11 + 53 · Travel Item + Strangers

### True · Nansen passport
- After the First World War and the Russian Revolution, millions of refugees had no country and no papers.
- They couldn't legally cross a border, or even prove who they were.
- In 1922, the Norwegian explorer Fridtjof Nansen created a special passport for stateless people.
- Hundreds of thousands of refugees got one, among them the composer Igor Stravinsky and the painter Marc Chagall.
- Nansen won the Nobel Peace Prize the same year.

### Fake
- In 1964, a Swiss hotel porter named Walter Gasser kept every suitcase guests left behind.
- He kept them in the hotel basement for thirty years, waiting for their owners to come back.
- Eleven of them did.
- The rest went to an exhibition in Lucerne called "The Unclaimed".

## 11 + 59 · Travel Item + Cold

### True · Snow globe
- In 1900, a Viennese surgical instrument maker named Erwin Perzy was trying to make operating-room lamps brighter.
- He put a glass globe full of water and tiny particles in front of a lamp.
- It didn't help the lamp, but the floating particles reminded him of falling snow.
- He began making little snow-filled globes with a church inside, and sold them as souvenirs.
- His family's company in Vienna still makes them today.

### Fake
- In 1983, a Finnish camera maker tested its new camera by leaving it outside in Lapland for an entire winter.
- In spring, they dug it out of the snow and took a photo with it.
- It worked.
- The photo, of the engineer laughing, was used in every advert for the next ten years.

## 12 + 28 · Clothing + Mid-sized City

### True · Carnival of Venice
- For centuries, the people of Venice wore masks and costumes at carnival time.
- Behind a mask, a servant and a nobleman looked the same, and people could do things they otherwise couldn't.
- After Venice fell to the Austrians and the French, the carnival was banned in 1797.
- It was only revived in 1979.
- Today, it draws millions of visitors every year.

### Fake
- In 1955, a tailor in Lyon made a suit for a customer who never came to collect it.
- He hung it in his shop window, and it stayed there for 38 years.
- In 1993, an old man walked in, tried it on, and paid.
- It still fitted perfectly.

## 12 + 45 · Clothing + Sports

### True · Abebe Bikila
- At the 1960 Olympics in Rome, an Ethiopian runner named Abebe Bikila lined up for the marathon.
- His shoes didn't fit well, so he decided to run barefoot.
- He won the gold medal, the first sub-Saharan African ever to win Olympic gold.
- Four years later, in Tokyo, he won the marathon again, this time in shoes.
- He'd had his appendix removed just weeks before.

### Fake
- In 1986, an amateur football club in Belgium had to play a cup match in borrowed pyjamas.
- Their kit had been stolen from the team bus.
- They won 3–1.
- They wore the pyjamas for every cup game that season, and got to the quarter-final.

## 13 + 64 · Jewelry + Abundance

### True · Patek Philippe Henry Graves Supercomplication
- In the 1920s, an American banker named Henry Graves Jr. ordered a pocket watch from Patek Philippe in Geneva.
- He wanted the most complicated watch ever made.
- It took years to build, and was finished in 1933, with 24 functions, including a map of the night sky over New York.
- In 2014, it was sold at auction for about 24 million dollars.
- At the time, it was the most expensive watch ever sold.

### Fake
- In 1970, a jeweller in Antwerp made a necklace using one diamond from each of the 40 families who had worked for his company.
- Each family lent a stone for a single evening.
- His daughter wore it at her wedding.
- The next morning, every diamond was returned, in its own little envelope.

## 13 + 89 · Jewelry + Crime

### True · Affair of the Diamond Necklace
- In the 1780s, Parisian jewellers had made a hugely expensive diamond necklace, but nobody would buy it.
- A con artist named Jeanne de la Motte convinced a cardinal that Queen Marie Antoinette secretly wanted it.
- She forged letters from the queen, and even hired a woman to play the queen at a midnight meeting in a garden.
- The cardinal bought the necklace for the queen, and it vanished, broken up and sold in London.
- The queen knew nothing, but the scandal ruined her reputation.

### Fake
- In 1997, a thief in Milan stole a watch from a jeweller's window, then came back the next day to have it engraved.
- The jeweller recognised it.
- He kept the man talking about the engraving until the police arrived.
- The engraving was supposed to say "For Mamma".

## 14 + 59 · Furniture + Cold

### True · Icehotel (Jukkasjärvi)
- In the village of Jukkasjärvi, in Swedish Lapland, a hotel is built out of ice every winter.
- The blocks are cut from the frozen Torne River.
- The walls, the furniture, even the beds are made of ice, covered with reindeer skins.
- Guests sleep in thermal sleeping bags at about minus five degrees.
- In spring, the hotel melts back into the river.

### Fake
- In 1940, a family in Finland had to burn their furniture, one piece at a time, to survive a very cold winter.
- They started with the chairs and finished with the dining table.
- After the war, the father rebuilt every piece himself, in the same order.
- The last one was the table. They ate their first meal at it on Christmas Eve 1949.

## 14 + 81 · Furniture + Current Affairs

### True · Bed-in
- In March 1969, John Lennon and Yoko Ono got married and spent their honeymoon in bed at the Amsterdam Hilton.
- For a week, they invited journalists into their room every day to talk about peace.
- They called it a "Bed-In".
- Two months later, they did it again in Montreal.
- There, in bed, they recorded the song Give Peace a Chance.

### Fake
- In 1988, a mayor in the Netherlands held all of his council meetings around his own kitchen table for a year.
- The town hall was being renovated.
- Attendance at the meetings tripled.
- When the town hall reopened, people asked for the kitchen back.

## 14 + 94 · Furniture + 4

### True · Stone of Scone
- For centuries, the Stone of Scone, the stone Scottish kings were crowned on, sat beneath the coronation chair in Westminster Abbey in London.
- On Christmas Day 1950, four Scottish students broke into the abbey and took it.
- The stone broke in two while they were dragging it away.
- Months later, it turned up at the ruins of a Scottish abbey, wrapped in a flag.
- In 1996, it was officially returned to Scotland.

### Fake
- In 1962, four brothers in Ireland inherited their father's oak table, and none of them would give it up.
- So they sawed it into four equal pieces.
- At their mother's 80th birthday, they brought the pieces together and screwed them back into one table.
- They took it apart again the next morning.

## 15 + 51 · Tool + Loved Ones

### True · Dashrath Manjhi
- Dashrath Manjhi was a poor labourer in a village in Bihar, India, cut off from the nearest town by a rocky ridge.
- His wife was badly hurt crossing it, and help was a very long way off by road.
- So he started cutting a path through the hill, with only a hammer and a chisel.
- He worked on it alone for 22 years.
- In the end, the road shortened the trip to the town from about 55 kilometres to about 15.

### Fake
- In 1979, a widower in the Scottish Highlands named Angus Ross rebuilt the stone wall around his late wife's garden by hand.
- He used only a hammer and a trowel, one stone a day.
- It took him seven years.
- On the last day, his grandchildren laid the final stone with him.

## 15 + 93 · Tool + 3

### True · Stalag Luft III
- In 1943, Allied prisoners in the German camp Stalag Luft III began digging three tunnels at once: Tom, Dick and Harry.
- They made tools from cans and bed boards, and hid the sand in their trousers.
- In March 1944, 76 men escaped through Harry.
- Almost all of them were caught, and fifty were shot.
- Only three made it home. The story became the film The Great Escape.

### Fake
- In 1973, three sisters in Denmark built a whole summer house together, with only the tools their father had left them.
- None of them had built anything before.
- It took four summers.
- The roof leaked for the first year, and they refused to fix it until all three agreed how.

## 16 + 19 · Currency + Food

### True · Diners Club International
- In 1949, a New York businessman named Frank McNamara finished dinner at a restaurant and realised he had left his wallet at home.
- He decided nobody should have to go through that again.
- The next year, he came back to the same restaurant and paid with a small cardboard card.
- It was the Diners Club card, the first charge card meant for use at many different businesses.
- The company calls that dinner "the First Supper".

### Fake
- In 1932, during the Depression, a bakery in Vienna accepted handwritten IOUs instead of money.
- People simply wrote down what they owed on scraps of paper.
- When the baker died in 1958, his sons found thousands of them in a drawer.
- Every one had been paid.

## 16 + 26 · Currency + Village

### True · One red paperclip
- In 2005, a Canadian blogger named Kyle MacDonald set out to trade one red paperclip for a house.
- He traded it for a pen shaped like a fish, then a doorknob, then a camping stove, and on and on.
- At one point, he had an afternoon with the rock singer Alice Cooper to trade.
- Fourteen trades later, in 2006, he got a house in the village of Kipling, Saskatchewan.
- The village put up a giant red paperclip.

### Fake
- In 1924, a village in the Austrian Alps printed its own banknotes, because nobody trusted the real ones.
- The notes were signed by the mayor, the priest and the baker.
- They were accepted in three neighbouring villages.
- Collectors now pay more for one of them than they were ever worth.

## 16 + 64 · Currency + Abundance

### True · Klondike Gold Rush
- In 1896, gold was found in the Klondike region of Canada's Yukon.
- Around a hundred thousand people set out to get rich.
- Canada made each of them bring about a year's worth of supplies, nearly a ton each.
- Most of them gave up on the way, over freezing mountain passes.
- By the time the rest arrived, almost all the best land had already been claimed.

### Fake
- In 1974, a pensioner in Lancashire named Harold Pickup won the football pools three weeks in a row.
- The odds were so high that the company investigated him for fraud.
- They found nothing.
- He spent the money on a new roof for the village hall.

## 16 + 75 · Currency + Surprise

### True · Brink's-Mat robbery
- On 26 November 1983, six armed men broke into a security warehouse at Heathrow Airport.
- They expected to find about three million pounds in cash.
- Instead, they found three tonnes of gold bars, worth about 26 million.
- They took it all.
- Much of the gold was never recovered. Some say anyone in London who wears gold jewellery bought after 1983 is probably wearing some of it.

### Fake
- In 1998, a woman in Norway bought an old armchair at an auction for 50 kroner.
- When she took it home, she found 90,000 kroner in cash sewn into the seat.
- She tracked down the family who had sold it, and gave them back the money.
- They insisted she keep a tenth. She bought another chair.

## 17 + 49 · Digital Device + Teacher

### True · Minimally invasive education
- In 1999, a scientist named Sugata Mitra put a computer into a hole in a wall in a slum in New Delhi.
- He left it there, with no instructions, and watched with a hidden camera.
- Within hours, children who had never seen a computer were browsing the internet.
- They taught each other, and later even learned some English on their own.
- The experiment helped inspire the novel behind the film Slumdog Millionaire.

### Fake
- In 1985, a teacher in rural Portugal named Alda Pires taught her class using the school's only computer, which had no screen.
- The screen had broken in the post.
- For a whole year, the children typed in programs and read the results from a printer.
- Two of them went on to become software engineers.

## 17 + 53 · Digital Device + Strangers

### True · hitchBOT
- In 2014, Canadian researchers built a hitchhiking robot called hitchBOT.
- It couldn't walk. It could only talk, smile on its little screen, and ask strangers to take it along.
- Strangers carried it right across Canada, from Halifax to Victoria.
- It later travelled through Germany and the Netherlands.
- In 2015, trying to cross the United States, it was found destroyed in Philadelphia.

### Fake
- In 2004, a man in Stockholm lost his phone on a bus, and the person who found it began sending him photographs from it.
- Each day there was a new photo of a different part of the city.
- After a month, the phone came back in the post, with a note: "Thanks for the tour."
- He never found out who it was.

## 17 + 55 · Digital Device + Estranged

### True · Saroo Brierley
- In 1986, a five-year-old boy in India fell asleep on a train and woke up hundreds of kilometres from home.
- He ended up in Calcutta, alone, and was adopted by a family in Tasmania.
- As an adult, he searched for his hometown on Google Earth, following railway lines from the satellite pictures.
- In 2011, he found it.
- He went back and was reunited with his mother. His story became the film Lion.

### Fake
- In 2007, two Polish brothers who hadn't spoken for twenty years ended up in the same online chess game by chance.
- They played under nicknames.
- After the game, one of them wrote: "You play exactly like my brother."
- They met the following week, in their mother's kitchen.

## 17 + 91 · Digital Device + 1

### True · John Logie Baird
- In October 1925, a Scottish inventor named John Logie Baird first managed to transmit a clear moving picture with shades of grey.
- The first face on his television was a ventriloquist's dummy called Stooky Bill.
- Then he ran downstairs and fetched an office boy named William Taynton.
- Taynton became the first person ever to be shown on television.
- Baird paid him half a crown.

### Fake
- In 1978, the first computer bought by a school in Iceland arrived with one game installed: chess.
- For a whole year, the pupils played only chess on it.
- Three of them later became national champions.
- The school still keeps the computer in a glass case in the hall.

## 18 + 37 · Stationery + South America

### True · László Bíró
- László Bíró was a Hungarian journalist who noticed that the ink used for newspapers dried quickly without smudging.
- But it was too thick for a fountain pen.
- With his brother, he designed a pen with a tiny ball at the tip that rolled the ink onto the paper.
- They fled to Argentina during the Second World War and patented it there.
- In Argentina, a ballpoint pen is still called a "birome".

### Fake
- In 1963, a schoolteacher in Chile named Rosa Villanueva kept a notebook in which every pupil in her class wrote one sentence on their last day.
- She taught for 35 years.
- When she retired, the notebook had more than a thousand sentences.
- Her former pupils published it as a book.

## 18 + 43 · Stationery + Literature

### True · On the Road
- In April 1951, Jack Kerouac sat down to write On the Road.
- He didn't want to stop to change pages, so he taped sheets of tracing paper together into a single long roll.
- He typed it in about three weeks, in one long paragraph.
- The scroll was about 36 metres long.
- In 2001, it was sold at auction for more than two million dollars.

### Fake
- In 1984, a novelist in Brittany named Yann Le Goff wrote an entire novel on the backs of old bus tickets.
- He was too poor to buy paper.
- It took 7,000 tickets.
- His publisher printed the first edition with a bus ticket as a bookmark.

## 18 + 85 · Stationery + Celebrity

### True · Theodore Roosevelt
- In October 1912, former president Theodore Roosevelt was shot in the chest while campaigning in Milwaukee.
- The bullet passed through his glasses case and a fifty-page speech folded in his jacket pocket.
- It lodged in his chest, but didn't reach his lungs.
- He gave the speech anyway, for about an hour and a half, while bleeding.
- He began by telling the crowd it takes more than that to kill a Bull Moose.

### Fake
- In 1962, a famous Italian tenor named Aldo Ricci forgot the words in the middle of an aria at La Scala.
- He pulled a pencil and notebook from his costume and wrote them down, on stage, while the orchestra waited.
- Then he sang it perfectly.
- The audience gave him the longest ovation of the season.

## 19 + 44 · Food + Game

### True · Sandwich
- John Montagu, the 4th Earl of Sandwich, was an 18th-century English aristocrat.
- According to the story told at the time, he spent so long at the gambling table that he wouldn't stop for meals.
- He asked for meat to be brought to him between two slices of bread, so he could eat with one hand and keep playing.
- Others started ordering "the same as Sandwich".
- His name has been on our lunch ever since.

### Fake
- In 1977, two students in Bologna started a chess game in a café, with a slice of cheese as the prize.
- Neither would offer a draw.
- The game lasted fourteen hours.
- The café owner ate the cheese.

## 19 + 64 · Food + Abundance

### True · La Tomatina
- In 1945, during a parade in the small Spanish town of Buñol, a scuffle broke out next to a vegetable stall.
- The young men started throwing tomatoes at each other.
- The next year, they did it again, on purpose.
- Today, on the last Wednesday of August, thousands of people throw well over a hundred tonnes of tomatoes at each other in the streets.
- The whole town is red for an hour.

### Fake
- In 1984, an apple orchard in Normandy had such a huge harvest that the farmer gave away apples to anyone who knocked on his door.
- People came from as far away as Paris.
- He ran out after nine days.
- The next year, the trees barely gave fruit at all.

## 19 + 78 · Food + Smell

### True · Truffle
- Truffles grow underground, hidden among the roots of trees, and are among the most expensive foods in the world.
- You find them by smell.
- Traditionally, pigs were used, since the smell of a truffle is similar to a pig's sex hormone.
- But pigs dig up the ground and tend to eat the truffles themselves.
- In Italy, truffle hunters now use trained dogs instead.

### Fake
- In 1953, a bakery in Copenhagen was told to close its windows because the smell of its bread was making office workers across the street hungry.
- The office complained to the city.
- The bakery responded by delivering bread to the office every morning at ten.
- The complaint was withdrawn.

## 20 + 48 · Beverage + Healer

### True · 1854 Broad Street cholera outbreak
- In 1854, cholera killed hundreds of people in Soho, London, in just a few days.
- At the time, most people believed it spread through bad air.
- A doctor named John Snow mapped the deaths and found they clustered around one water pump on Broad Street.
- He persuaded the local council to remove the pump's handle.
- The outbreak ended, and he had shown that cholera spread through water.

### Fake
- In 1990, a nurse in a Swedish hospital started bringing her patients a glass of warm milk with honey every night at nine.
- She did it for 26 years.
- When she retired, the hospital kept the tradition.
- It's still on the night shift's task list, under her name.

## 20 + 65 · Beverage + Scarcity

### True · Cape Town water crisis
- After three years of drought, the city of Cape Town was about to run out of water.
- In 2018, it announced a "Day Zero", when the taps would be turned off and people would queue for water.
- Residents were limited to 50 litres each a day.
- People showered over buckets and reused every drop.
- The city cut its water use so much that Day Zero never came.

### Fake
- In 1976, during a hot summer in Wales, a village pub ran out of beer and served only tea for a month.
- Regulars still came every night.
- They played darts and drank tea until closing time.
- When the beer came back, the landlord kept tea on the menu. It outsold the lager for a year.

## 20 + 73 · Beverage + Anger

### True · Boston Tea Party
- In 1773, American colonists were furious about a British tax on tea.
- On the night of 16 December, a group of them disguised themselves as Mohawk warriors and boarded three ships in Boston harbour.
- They threw 342 chests of tea into the water.
- Britain punished the city by closing the port.
- It helped lead to the American War of Independence.

### Fake
- In 1964, a café owner in Naples was so angry about a new tax on coffee that he served coffee for free for a whole week.
- Queues went around the block.
- The tax was dropped a month later.
- He said it was the best week of business he'd ever had, even though he earned nothing.

## 21 + 34 · Four-Wheeled Vehicle + Desert

### True · ThrustSSC
- On 15 October 1997, a jet-powered car called ThrustSSC raced across the Black Rock Desert in Nevada.
- It was driven by a British fighter pilot, Andy Green.
- It reached more than 1,200 kilometres an hour.
- It was the first car to break the sound barrier, and the sonic boom could be heard across the desert.
- The record still stands.

### Fake
- In 1969, a family from Adelaide drove an old Holden station wagon across the Australian outback with no spare tyre.
- They had four flat tyres on the way.
- They fixed each one with whatever they had: bandages, a belt and, the last time, a stuffed toy.
- The car and the toy are now in a museum in Alice Springs.

## 21 + 47 · Four-Wheeled Vehicle + Protector

### True · Rosa Parks
- In Montgomery, Alabama, in 1955, Black passengers had to give up their bus seats to white passengers.
- On 1 December, a seamstress and civil rights activist named Rosa Parks refused.
- She was arrested.
- In response, Black residents boycotted the city's buses for more than a year, walking or sharing cars.
- The boycott helped end segregation on public transport.

### Fake
- In 1982, a bus driver in Dublin named Paddy Whelan refused to drive on until a group of teenagers gave up their seats to an elderly woman.
- He switched off the engine and waited.
- After ten minutes, the whole bus was applauding.
- The teenagers stood. One of them later wrote to the newspaper to apologise.

## 21 + 67 · Four-Wheeled Vehicle + Hours

### True · 1950 24 Hours of Le Mans
- The 24 Hours of Le Mans is a car race that lasts a full day and night.
- Teams normally share the driving between several drivers.
- In 1950, the Frenchman Louis Rosier drove almost the whole race himself.
- His son drove only two laps.
- They won.

### Fake
- In 1973, a taxi driver in Rome named Sergio Conti drove a single passenger for nineteen hours straight.
- The passenger was a businessman who refused to fly, and needed to get to Copenhagen.
- They stopped only for fuel and coffee.
- The fare paid for Sergio's daughter's wedding.

## 21 + 70 · Four-Wheeled Vehicle + Years

### True · Miss Belvedere
- In 1957, the city of Tulsa, Oklahoma, buried a brand-new Plymouth Belvedere in a concrete vault as a time capsule.
- The car was meant to be dug up fifty years later and given to whoever guessed Tulsa's population in 2007.
- In 2007, it was unearthed in front of a crowd.
- Water had got into the vault, and the car was a rusted wreck.

### Fake
- In 1964, a man in Bavaria parked his new Volkswagen in his garage and didn't drive it for 40 years.
- He wanted to keep it perfect.
- When his grandson finally started it, the engine turned over on the first try.
- It still had the dealer's paper mats on the floor.

## 22 + 90 · Two-Wheeled Vehicle + Secret

### True · Gino Bartali
- Gino Bartali was one of Italy's greatest cyclists, and won the Tour de France twice.
- During the Second World War, he went on very long "training rides" through Tuscany and Umbria.
- Hidden inside the frame of his bicycle were forged documents that helped Jewish people escape.
- If stopped, he asked that his bicycle not be touched, because it had been carefully set up.
- He rarely spoke about it. He was honoured for it after his death.

### Fake
- In 1955, a postman in Ljubljana hid love letters for a young couple in the handlebars of his bicycle.
- Their parents had forbidden them to see each other.
- He carried their letters for two years.
- He was the best man at their wedding.

## 23 + 27 · Rail Vehicle + Small Town

### True · Southern Fuegian Railway
- Ushuaia, in Argentine Tierra del Fuego, is one of the southernmost towns in the world.
- In the early 1900s, it had a prison for dangerous criminals.
- The prisoners were taken out on a small steam train to cut wood in the forests.
- The line closed in the 1950s, but a stretch of it was later rebuilt.
- Today, tourists ride it as "the Train at the End of the World".

### Fake
- In 1968, the small town of Ystad in Sweden held its wedding receptions on a decommissioned train for a whole summer.
- The station's dining car was the only hall big enough.
- Eleven couples were married on it.
- One couple's grandson later restored the car and got married in it too.

## 23 + 29 · Rail Vehicle + Large City

### True · San Francisco cable car system
- In 1869, an engineer named Andrew Hallidie watched horses pulling a streetcar up a steep, wet hill in San Francisco.
- They slipped, and the car slid back and dragged them down.
- So he designed a car pulled by a moving steel cable under the street.
- The first line opened in 1873.
- San Francisco's cable cars still run today, and are the last manually operated cable cars in the world.

### Fake
- In 1932, a tram in Amsterdam ran its whole route every night at two in the morning, empty.
- Nobody knew who had ordered it.
- It went on for eleven years.
- When it was finally stopped, a night watchman complained that he had used it as his clock.

## 23 + 89 · Rail Vehicle + Crime

### True · Great Train Robbery (1963)
- On 8 August 1963, a gang stopped a Royal Mail train from Glasgow to London by tampering with the signals.
- They got away with more than two and a half million pounds.
- Most of the gang were caught.
- One of them, Ronnie Biggs, escaped from prison in 1965.
- He lived abroad for decades, and only came back to Britain in 2001, to go back to prison.

### Fake
- In 1999, a thief in Vienna stole an entire tram.
- He drove it three stops, then left it in the middle of the street.
- He said he had always wanted to drive one.
- The judge gave him community service, at the tram depot.

## 24 + 41 · Watercraft + Film

### True · Fitzcarraldo
- In 1981, the German director Werner Herzog was filming Fitzcarraldo in the Peruvian jungle.
- The film is about a man who hauls a steamship over a hill from one river to another.
- Herzog refused to use special effects.
- His crew really dragged a 320-tonne ship up a steep hillside.
- It took months.

### Fake
- In 1964, a film crew in Greece sank a fishing boat for a shipwreck scene, then discovered they had sunk the wrong boat.
- The owner had been having lunch in the harbour.
- The production paid for a new one.
- The owner named it after the director.

## 24 + 54 · Watercraft + Dependents

### True · Mutiny on the Bounty
- In 1789, the crew of the British ship Bounty mutinied against their captain, William Bligh.
- Bligh and eighteen loyal men were put into a small open boat in the middle of the Pacific.
- He navigated it about 6,700 kilometres to Timor, with almost no food.
- All but one of them reached it.
- The mutineers settled on remote Pitcairn Island, where some of their descendants still live.

### Fake
- In 1970, a fishing boat off Newfoundland was kept afloat for two days by a crew who took turns bailing water, eight minutes each.
- The youngest was fifteen.
- They were found by a ferry.
- They agreed to never talk about which of them had stopped bailing first.

## 24 + 69 · Watercraft + Months

### True · Mayflower
- In 1620, the Mayflower sailed from England to America with about a hundred passengers.
- The crossing took more than two months.
- They arrived in November, too late to build proper houses.
- Many of them spent the first winter living on the ship.
- About half of them died before spring.

### Fake
- In 1984, a retired couple from Kiel sailed their small boat around the Baltic for five months without once setting foot on land.
- Friends brought supplies out to them in rowing boats.
- They said they wanted to know if they could stand each other.
- They could. They did it again the next year.

## 25 + 66 · Aircraft + Minutes

### True · US Airways Flight 1549
- On 15 January 2009, a plane took off from LaGuardia Airport in New York and flew into a flock of geese.
- Both engines failed.
- The captain, Chesley Sullenberger, decided he couldn't reach an airport.
- Just over three minutes after the birds hit, he landed the plane on the Hudson River.
- All 155 people on board survived.

### Fake
- In 1976, a pilot of a small plane in Norway landed on a frozen lake to wait out a storm that was meant to last twenty minutes.
- It lasted three days.
- A local farmer brought him food on a sled.
- They became friends, and he flew the farmer's family to Oslo every Christmas after that.

## 25 + 69 · Aircraft + Months

### True · Berlin Blockade
- In June 1948, the Soviet Union blocked all roads and railways into West Berlin.
- Two million people were cut off.
- So the Western Allies supplied the city by air, with planes landing every few minutes, day and night.
- One American pilot dropped sweets to children on tiny handkerchief parachutes.
- After almost eleven months, the blockade was lifted.

### Fake
- In 1956, a crop-dusting pilot in Argentina flew a sick farmer's medicine to his ranch every week for seven months.
- The roads were washed out.
- He landed in the same field each time.
- When the farmer recovered, he planted a row of trees along the field, in the shape of a runway.

## 25 + 82 · Aircraft + Adventure

### True · Pascal Payet
- Pascal Payet was a French criminal serving a long sentence.
- In 2001, he escaped from prison in a hijacked helicopter.
- After he was caught, he helped other prisoners escape the same way.
- In 2007, he escaped by helicopter yet again.
- After that, he was moved between prisons regularly, so he couldn't plan another one.

### Fake
- In 1931, two brothers from Wales built a glider in their barn and flew it off a hill in Snowdonia.
- They flew for eleven minutes, landed in a lake, and swam out.
- Their mother made them sell the glider.
- They bought it back thirty years later and hung it in the village hall.

## 26 + 40 · Village + Asia-Pacific

### True · Hallstatt
- Hallstatt is a tiny, picturesque village on a lake in the Austrian Alps.
- In 2011, the people of Hallstatt found out that a Chinese company had been copying their village, building by building.
- The copy was built in Guangdong province, in southern China, complete with the lake and the church tower.
- Nobody had asked them.
- In the end, Hallstatt's mayor went to China for the opening.

### Fake
- In 1983, a village in Japan's mountains hired a teacher from a village in the Swiss Alps for one winter, in exchange for one of their own.
- The two teachers swapped houses, schools and pupils.
- They wrote to each other every week.
- Their two villages still exchange a teacher every ten years.

## 26 + 63 · Village + Together

### True · Shirakawa Village
- In the village of Shirakawa-go, in the mountains of Japan, many houses have huge, steep thatched roofs.
- They're built that way to shed the heavy snow.
- Replacing a roof is far too big a job for one family.
- So the whole village does it together, in a day or two, a tradition called "yui".
- The village is now a World Heritage Site.

### Fake
- In 1979, every household in a Swiss village pulled one single tree trunk up a mountain together, to replace the cross on the summit.
- It took 180 people a whole day.
- The youngest was six. The oldest was 88.
- The cross has a little brass plate with every one of their names.

## 26 + 89 · Village + Crime

### True · Butch Cassidy
- In 1889, the San Miguel Valley Bank in Telluride, a small mining town in Colorado, was robbed by a group of cowboys.
- One of them was a young man named Robert LeRoy Parker.
- It was his first big robbery.
- He went on to become one of the most famous outlaws of the Wild West, under the name Butch Cassidy.

### Fake
- In 1964, the whole village of Sankt Leonhard in Austria hid a stolen church bell for nine years.
- It had been taken from the next village during an old dispute over a field.
- Nobody in the village said a word.
- When it was finally found, buried in a barn, both villages held a joint festival.

## 27 + 85 · Small Town + Celebrity

### True · Hunter S. Thompson
- In 1970, the writer Hunter S. Thompson ran for sheriff of the area around Aspen, Colorado.
- He ran on what he called a "Freak Power" ticket.
- He shaved his head so he could call his opponent "my long-haired opponent".
- He promised, among other things, to tear up the streets and turn them into grass.
- He lost, but not by much.

### Fake
- In 1978, a famous French actress bought a house in a small Breton town and asked to be treated like everyone else.
- The town took her at her word.
- She was put on the rota for cleaning the church and sweeping the market square.
- She did it for twenty years.

## 27 + 87 · Small Town + Engineering

### True · Leaning Tower of Pisa
- Work on the bell tower in Pisa began in 1173.
- It started leaning when only three floors were built, because the ground underneath was too soft.
- Construction stopped for nearly a century, which gave the soil time to settle.
- In 1990, it was leaning so far that it was closed to the public.
- Engineers removed soil from under the higher side, and the tower straightened by about 45 centimetres.

### Fake
- In 1956, the engineers of a small Dutch town installed a bridge that could be raised by a single child turning a crank.
- They made a schoolboy the official bridge-keeper.
- He held the job until he was 70.
- When he retired, they automated it.

## 28 + 57 · Mid-sized City + Night

### True · Yi Peng festival
- Every November, during the full moon, the city of Chiang Mai in Thailand celebrates the festival of Yi Peng.
- Thousands of people release paper lanterns into the night sky, each with a small flame inside.
- The lanterns are said to carry away bad luck.
- For a few minutes, the whole sky over the city glows.

### Fake
- In 1983, the city of Graz switched off all its street lights for one night so people could see the stars.
- It was the idea of a local astronomy club.
- The city expected complaints.
- Instead, thousands of people came out with blankets and lay down in the parks.

## 28 + 71 · Mid-sized City + Joy

### True · Jazz funeral
- In New Orleans, some funerals have their own band.
- On the way to the cemetery, a brass band plays slow, sad music.
- But after the burial, it bursts into joyful, upbeat songs.
- Friends and strangers join in, dancing in the streets behind the band, in what's called the "second line".

### Fake
- In 2002, a small university city in Germany held a festival for the oldest bicycle still being ridden daily.
- The winner was a woman of 84, riding a bicycle from 1938.
- She won a new bicycle.
- She gave it to her granddaughter, and kept riding the old one.

## 29 + 60 · Large City + Indoors

### True · Anne Frank
- In July 1942, a Jewish girl named Anne Frank went into hiding with her family in Amsterdam.
- They lived in a secret annex behind a bookcase above her father's business.
- For more than two years, they couldn't go outside.
- Anne wrote a diary that she'd been given for her 13th birthday.
- They were betrayed in 1944. Only her father survived, and he published her diary.

### Fake
- In 1980, an elderly man in Marseille didn't leave his apartment for 11 years, because he didn't like the city outside.
- His neighbours brought him groceries.
- He painted the view from his window, again and again, as he remembered it.
- When he finally left, he said: "It's exactly as bad as I remember."

## 29 + 84 · Large City + History

### True · Kyoto
- In 1945, Kyoto was near the top of the American list of targets for the atomic bomb.
- It was a large city that hadn't been bombed yet, which made it a "good" target.
- But the US Secretary of War, Henry Stimson, had visited Kyoto years before and knew its temples and history.
- He insisted it be taken off the list.
- Kyoto was spared, with its thousands of temples and shrines.

### Fake
- In 1976, workers digging a new metro line in Lisbon found a complete 15th-century wooden ship buried under a city street.
- Construction stopped for two years.
- The ship was taken apart and rebuilt in a museum.
- The metro station was named after it.

## 30 + 76 · Metropolis + Hearing

### True · Grand Central Terminal
- Grand Central Terminal in New York has a secret.
- Near the Oyster Bar, under a low vaulted ceiling, there's a spot called the whispering gallery.
- If two people stand in opposite corners and one whispers into the wall, the other hears it clearly.
- The sound travels along the curved ceiling.
- People have proposed to each other there.

### Fake
- In 1998, the city of Tokyo installed speakers in a busy underpass that played birdsong.
- It was meant to calm commuters.
- After a month, people started stopping there to listen.
- The city had to remove the speakers, because the crowds were blocking the underpass.

## 30 + 77 · Metropolis + Sight

### True · Cidade Limpa
- In 2007, São Paulo, one of the biggest cities in the world, banned outdoor advertising.
- About 15,000 billboards were taken down.
- Many residents saw parts of their city they'd never noticed before.
- With the ads gone, people could see old buildings, and some poor neighbourhoods that had been hidden behind the billboards.

### Fake
- In 1964, the city of Paris painted every lamppost on one street a different colour, as an experiment.
- It was meant to help tourists find their way.
- Instead, people kept stopping to look at them.
- The lampposts were painted back to green within a year, except one, which is still blue.

## 30 + 89 · Metropolis + Crime

### True · Victor Lustig
- In 1925, a con man named Victor Lustig read that the Eiffel Tower was in poor repair and expensive to maintain.
- He posed as a government official and invited scrap metal dealers to a secret meeting in a Paris hotel.
- He told them the tower was to be torn down and sold for scrap.
- One of them paid him, and Lustig fled.
- The dealer was too embarrassed to go to the police, so Lustig came back and tried to sell it again.

### Fake
- In 1985, a man in London sold the same flat to eleven different buyers in one month.
- He showed each of them round with a key he'd had copied.
- All eleven turned up to move in on the same Saturday.
- Several of them later went into business together.

## 30 + 95 · Metropolis + 5+

### True · Passenger pusher
- In Tokyo, trains at rush hour can be so full that people can't fit in.
- At some stations, staff known as "oshiya", or "pushers", help squeeze passengers into the carriages.
- They push them in, gently but firmly, so the doors can close.
- In the early days, they were often students working part-time.

### Fake
- In 1999, a New York bakery invited everyone named John Smith in the city to a free breakfast.
- More than 400 came.
- They had to borrow the church hall next door.
- A few of them still meet every year on the same date.

## 31 + 92 · Grassland + 2

### True · Crop circle
- From the late 1970s, mysterious circles began to appear in the wheat fields of southern England.
- People blamed aliens, whirlwinds and secret energy fields.
- In 1991, two men in their sixties, Doug Bower and Dave Chorley, came forward.
- They had made them themselves, since 1976, at night, with a plank, a rope and a wire sight on a baseball cap.
- They showed journalists how, and made one in front of them.

### Fake
- In 1983, two shepherds in Patagonia, one Chilean and one Argentinian, shared the same grazing land for thirty years without knowing exactly where the border was.
- They agreed to split it with a line of stones.
- When surveyors finally came, the stones were less than ten metres off.
- The surveyors used them.

## 31 + 95 · Grassland + 5+

### True · Serengeti
- Every year, about one and a half million wildebeest, along with hundreds of thousands of zebras and gazelles, move across the Serengeti in Tanzania and Kenya.
- They follow the rains and the fresh grass in a huge loop.
- On the way, they have to cross rivers full of crocodiles.
- It's one of the largest animal migrations on Earth.

### Fake
- In 1974, a farmer in the Netherlands invited every child in his town to come and lie down in his meadow on the first warm day of spring.
- More than 600 came.
- They spelled out the name of the town, lying in the grass, and a pilot photographed it.
- The photo hangs in the town hall.

## 32 + 62 · Forest + Alone

### True · Jadav Payeng
- In 1979, a 16-year-old boy named Jadav Payeng found dozens of snakes dead on a sandbar in the Brahmaputra River in India, killed by the heat.
- There were no trees to give them shade.
- So he started planting trees on the sandbar, alone, every day.
- He kept going for decades.
- Today, the forest he planted covers hundreds of hectares, and is home to elephants, deer and even tigers.

### Fake
- In 1955, a Finnish forester named Eero Halonen spent a whole winter alone in a cabin in Lapland to count the animal tracks in the snow.
- He wrote down every track, every day.
- His notebook was published as a scientific paper.
- He said the hardest part was the silence in January.

## 32 + 91 · Forest + 1

### True · Pando (tree)
- In Utah, there's a grove of about 47,000 quaking aspen trees.
- They're all connected by a single root system and share the same genes.
- It's actually one organism, called Pando.
- It's one of the heaviest living things on Earth, and may be many thousands of years old.

### Fake
- In 1940, a single oak tree in a village in Normandy was the only thing left standing after the fighting.
- The villagers rebuilt the whole village around it.
- They held every wedding under it for 50 years.
- When it finally fell in a storm, its wood was used to make the new church door.

## 33 + 92 · Mountains + 2

### True · 1953 British Mount Everest expedition
- On 29 May 1953, Edmund Hillary from New Zealand and Tenzing Norgay, a Sherpa from Nepal, reached the summit of Mount Everest.
- They were the first people known to stand on top of the world.
- For years, neither of them would say who had set foot on the summit first.
- They said they had reached it as a team.
- Tenzing later revealed it had been Hillary, by a few steps.

### Fake
- In 1962, two Swiss climbers set off up the same mountain from opposite sides, as a bet.
- They met on the summit within four minutes of each other.
- Neither would admit who had arrived first.
- They split the bet: a bottle of wine, which they drank on the way down.

## 33 + 94 · Mountains + 4

### True · Mount Rushmore
- In 1927, a sculptor named Gutzon Borglum began carving four American presidents into a granite mountain in South Dakota.
- Washington, Jefferson, Theodore Roosevelt and Lincoln.
- Around 400 workers blasted away most of the rock with dynamite.
- Each face is about 18 metres high.
- It took fourteen years, and not a single worker died.

### Fake
- In 1957, four friends from Innsbruck agreed to climb a different mountain together every year until one of them died.
- They kept the promise for 51 years.
- In the end, the last of them climbed alone, carrying three small stones from the others' graves.
- He left them on the summit.

## 34 + 62 · Desert + Alone

### True · Douglas Mawson
- In 1912, the Australian explorer Douglas Mawson set out across Antarctica with two companions.
- One of them fell into a crevasse with the sledge carrying most of their food.
- The other died on the way back.
- Mawson walked the last 160 kilometres alone, starving, falling into a crevasse himself.
- He reached his base just hours after the ship had left, and had to wait there another year.

### Fake
- In 1976, a French geologist named Pierre Lambert spent six weeks alone in the Sahara studying a single rock formation.
- A camel caravan passed him once a week and left him dates.
- He wrote a whole book about the rock.
- The caravan's leader asked for a copy, and kept it, though he couldn't read French.

## 34 + 75 · Desert + Surprise

### True · Desert bloom
- The Atacama Desert in Chile is one of the driest places on Earth.
- Some parts of it get almost no rain for years.
- But every few years, usually after unusual rains, millions of seeds that have been waiting in the ground sprout all at once.
- The desert turns pink, purple and yellow with flowers.
- Chileans call it the "desierto florido".

### Fake
- In 1988, a road crew in the Arizona desert dug up a perfectly preserved piano buried in the sand.
- It was still in tune.
- Nobody ever found out how it got there.
- It was played once, on the spot, by a member of the crew, and then given to a local school.

## 35 + 53 · Island + Strangers

### True · North Sentinel Island
- North Sentinel Island lies in the Indian Ocean, in the Andaman Islands.
- The people who live there, the Sentinelese, have refused almost all contact with the outside world.
- They have driven away visitors with arrows for decades.
- After the 2004 tsunami, a helicopter flew over to check on them, and a man shot arrows at it.
- India forbids anyone to go near the island.

### Fake
- In 1977, a Norwegian sailor shipwrecked on a small Scottish island was taken in by its only family.
- The storm lasted twelve days.
- He spoke no English. They spoke no Norwegian.
- He came back every summer for the rest of his life, and learned English from them.

## 35 + 76 · Island + Hearing

### True · Martha's Vineyard Sign Language
- On the island of Martha's Vineyard, off the coast of Massachusetts, hereditary deafness was very common in some towns in the 1800s.
- In one town, about one in 25 people was born deaf.
- So almost everyone learned sign language, both deaf and hearing.
- Deaf people weren't seen as different. They were simply part of the community.
- The island's sign language later helped shape American Sign Language.

### Fake
- In 1961, the bell of a church on a Danish island was heard across the sea in Sweden on a very still night.
- Swedish fishermen wrote to the church to ask what time the service was.
- After that, the Danish priest rang the bell a few minutes earlier each Sunday so they'd hear it before going out.

## 35 + 87 · Island + Science

### True · Surtsey
- In November 1963, fishermen off the south coast of Iceland saw smoke rising from the sea.
- An underwater volcano was erupting, and a new island was being born.
- The eruption lasted until 1967, and the island was named Surtsey.
- It was declared a nature reserve. Only scientists are allowed to visit.
- They've been studying how life arrives on brand-new land: first moss, then birds and plants.

### Fake
- In 1992, a team of Dutch scientists kept an uninhabited island in the North Sea completely free of humans for twenty years to see what would happen.
- They visited only by drone.
- By 2012, seals had moved in, and a colony of rare terns.
- The first person to set foot there again was the youngest member of the original team.

## 36 + 79 · North America + Taste

### True · Judgment of Paris (wine)
- In 1976, a British wine merchant in Paris organised a blind tasting of French and Californian wines.
- The judges were among the top wine experts in France.
- Everyone expected the French wines to win easily.
- But Californian wines came first, in both red and white.
- The result shocked the wine world.

### Fake
- In 1983, a diner in Ohio won a national blind tasting for the best apple pie.
- The judges were told it came from a famous New York bakery.
- It was actually made by the diner's dishwasher, a teenager named Kevin Hale.
- He became the head cook a week later.

## 36 + 86 · North America + Talent

### True · Charles Blondin
- In 1859, a French acrobat named Charles Blondin crossed Niagara Falls on a tightrope.
- The rope was about 330 metres long, high above the gorge.
- He crossed it again and again over the following year.
- He did it blindfolded, on stilts, and pushing a wheelbarrow.
- He once carried his manager across on his back, and once stopped halfway to cook an omelette.

### Fake
- In 1971, a farmer from Saskatchewan won a Canadian championship for guessing the weight of cattle.
- He was right to within a kilogram, eleven times in a row.
- He said he did it by watching how they walked.
- The organisers made him a judge, so other people would have a chance.

## 36 + 94 · North America + 4

### True · Four Corners Monument
- There's only one place in the United States where four states meet at a single point.
- At the Four Corners Monument, Arizona, Colorado, New Mexico and Utah come together.
- Tourists lie across the marker so they're in four states at once.
- The marker isn't exactly where the original surveyors meant to put the corner.
- But by law, it is the corner.

### Fake
- In 1979, four strangers from Canada, the United States, Mexico and Guatemala were stuck in the same lift in Toronto for five hours.
- They had no language in common, except a few words of Spanish.
- When they were rescued, they swapped addresses.
- For 30 years, they sent each other a Christmas card every year.

## 37 + 72 · South America + Sadness

### True · Uruguay v Brazil (1950 FIFA World Cup)
- In 1950, Brazil hosted the World Cup and built the Maracanã, the largest stadium in the world.
- In the deciding match against Uruguay, Brazil only needed a draw.
- About 200,000 people were in the stadium.
- Uruguay won 2–1. The stadium fell almost silent.
- Brazil stopped wearing its white shirts, and the goalkeeper was blamed for the rest of his life.

### Fake
- In 1982, a village in the Andes in Peru lost its only bridge in a flood.
- The village was cut off for a year.
- A schoolgirl named Rosa Quispe wrote a song about it, which everyone in the valley learned.
- When the new bridge opened, the whole valley sang it as the first car crossed.

## 37 + 77 · South America + Sight

### True · Nazca lines
- In the desert of southern Peru, there are enormous drawings scratched into the ground: a monkey, a spider, a hummingbird and hundreds of lines.
- They were made by the Nazca people around two thousand years ago.
- Some of them are hundreds of metres long.
- From the ground they're hard to make out. From the air, they're clear.
- They became widely known when planes began flying over the region in the 1920s and 30s.

### Fake
- In 1994, a farmer in Uruguay planted his sunflowers in the shape of his wife's name, as a surprise.
- He only realised when they bloomed that the name could only be read from the air.
- A neighbour with a small plane flew her over it.
- She said she had never been in a plane before, and that was the bigger surprise.

## 38 + 63 · Europe + Together

### True · Castell
- In Catalonia, in Spain, people build human towers, called castells.
- Hundreds of people form the base, and others climb on their shoulders, level after level.
- The tallest towers have ten levels.
- At the very top, a small child climbs up and raises a hand before climbing down again.
- The tradition is more than two hundred years old.

### Fake
- In 1987, the whole of a small Italian village sat down at one single long table that ran through all its streets.
- It was 700 metres long.
- Every family brought one dish.
- They've done it every year since, on the first Sunday in September.

## 38 + 92 · Europe + 2

### True · Channel Tunnel
- The Channel Tunnel was dug from both sides at once, from England and from France.
- On 1 December 1990, deep under the sea, the two sides finally met.
- An English worker, Graham Fagg, and a French worker, Philippe Cozette, shook hands through the gap.
- For the first time since the Ice Age, Britain was connected to the continent by land.

### Fake
- In 1960, a bridge between two villages on either side of the border between Austria and Italy was built by two teams that never met.
- They worked from opposite ends.
- When the two halves met, they were 40 centimetres apart in height.
- Instead of fixing it, they added a step. It's still there.

## 39 + 70 · Africa + Years

### True · Nelson Mandela
- Nelson Mandela fought against apartheid in South Africa.
- In 1964, he was sentenced to life in prison.
- He spent 27 years behind bars, 18 of them on Robben Island, breaking rocks in a quarry.
- He was released in 1990.
- Four years later, he became the country's president.

### Fake
- In 1955, a man in Morocco planted a date palm for every year of his son's life.
- His son lived to 81.
- The 81 palms still stand in a long row outside the town.
- Locals call it "the boy's road".

## 39 + 84 · Africa + History

### True · Rosetta Stone
- In 1799, French soldiers in Egypt found a broken slab of stone near the town of Rashid, which they called Rosetta.
- On it, the same text was written three times: in hieroglyphs, in another Egyptian script, and in ancient Greek.
- Nobody could read hieroglyphs anymore.
- Comparing the three, the French scholar Jean-François Champollion finally cracked them in 1822.
- The stone has been in the British Museum since 1802.

### Fake
- In 1932, a boy in Tunisia found a Roman mosaic under the floor of his family's kitchen when a tile cracked.
- It showed a fisherman with a net.
- The family refused to move.
- For forty years, the kitchen was also a museum, open on Sundays.

## 39 + 85 · Africa + Celebrity

### True · Sixto Rodriguez
- In 1970, a singer from Detroit named Rodriguez released an album that sold almost nothing in the United States.
- He gave up music and worked in construction.
- Without his knowledge, his songs became hugely popular in South Africa.
- Fans there believed he had died, perhaps on stage.
- In 1998, two fans found him alive, and he played sold-out concerts in South Africa. The story became an Oscar-winning documentary.

### Fake
- In 1966, a famous American jazz trumpeter missed his flight in Dakar, Senegal, and ended up stranded for a week.
- He played every night in a small bar by the harbour, for free.
- Local musicians came to jam with him.
- He later said it was the best week of music in his life.

## 40 + 77 · Asia-Pacific + Sight

### True · Great Wall of China
- For a long time, people said the Great Wall of China was the only man-made structure you could see from space.
- In 2003, China's first astronaut, Yang Liwei, came back from orbit.
- He said he had looked, and couldn't see it.
- The wall is long, but it's narrow, and the same colour as the land around it.

### Fake
- In 1984, a Japanese photographer took a picture of Mount Fuji from the same spot every morning for 20 years.
- He only got a completely clear view on 41 of those days.
- He published only those 41.
- The book sold out in a week.

## 40 + 93 · Asia-Pacific + 3

### True · Three Gorges Dam
- The Three Gorges Dam on the Yangtze River in China is the largest hydroelectric power station in the world.
- Building it flooded cities, towns and villages.
- More than a million people had to move.
- The reservoir holds so much water that NASA scientists calculated it would make the Earth spin very slightly slower, by a tiny fraction of a microsecond a day.

### Fake
- In 1977, three brothers in Vietnam each opened a noodle shop on the same street, side by side.
- They used the same recipe, and none would change it.
- Customers would eat a bowl in each and argue about which was best.
- Tourists still come for the "three bowls".

## 41 + 67 · Film + Hours

### True · Empire (1965 film)
- In 1964, the artist Andy Warhol filmed the Empire State Building in New York.
- The camera didn't move.
- Nothing happens, except the light changing as night falls.
- The film lasts more than eight hours.
- It's meant to make you watch time pass.

### Fake
- In 1972, a cinema in Lyon showed the same film non-stop for 50 hours, because the projectionist had locked himself out of the booth.
- The film was a comedy.
- People kept coming in.
- On the second day, someone in the audience started reciting the lines along with it, and others joined in.

## 41 + 78 · Film + Smell

### True · Smell-O-Vision
- In 1960, a film called Scent of Mystery opened with a new technology: Smell-O-Vision.
- Pipes under the seats released smells at certain moments in the film, like perfume, tobacco or bread.
- But the smells arrived late, came with a hissing noise, or were too weak.
- Audiences laughed.
- It was the only film ever made in Smell-O-Vision.

### Fake
- In 1988, a cinema in Barcelona sprayed the smell of the sea into the room during a sailing film.
- It worked so well that people complained of feeling seasick.
- The cinema kept doing it for every film set at sea.
- The staff said the worst was Jaws.

## 42 + 53 · Music + Strangers

### True · Joshua Bell
- In January 2007, the famous violinist Joshua Bell stood in a metro station in Washington, D.C., in the morning rush hour.
- He played some of the most difficult music ever written, on a violin worth millions.
- About a thousand people walked past.
- Only a handful stopped to listen, and he collected about thirty dollars.
- The experiment was set up by a journalist, and the article won a Pulitzer Prize.

### Fake
- In 1973, a pianist named Clara Weiss left an old piano in a train station in Leipzig with a sign: "Play me."
- Strangers played it every day for three years.
- When it broke, a group of regulars paid to have it repaired.
- One of them was a ticket inspector who had never played before he found it.

## 42 + 66 · Music + Minutes

### True · The Beatles' rooftop concert
- On 30 January 1969, the Beatles climbed onto the roof of their offices in central London and started playing.
- Crowds gathered in the streets below, and people climbed onto other roofs to watch.
- After complaints about the noise, the police came up to the roof.
- The concert lasted about 42 minutes.
- It was the last time the Beatles ever played together in public.

### Fake
- In 1981, a string quartet in Vienna played the shortest concert in the city's history: four minutes.
- The building's fire alarm went off at the end of the first piece.
- The audience refused to leave, and waited on the pavement.
- The quartet finished the concert in the street.

## 42 + 70 · Music + Years

### True · As Slow as Possible
- In a church in the German town of Halberstadt, an organ is playing a piece by John Cage called As Slow as Possible.
- The performance began in 2001 and is meant to last 639 years.
- Notes are held by weights pressing down the keys, and a single chord can last for years.
- Every chord change is an event, and people come to hear it.
- It's scheduled to end in the year 2640.

### Fake
- In 1977, a choir in Wales started singing the same hymn at the start of every rehearsal, and promised to keep doing it until the last original member died.
- The last one died in 2019.
- At his funeral, the choir sang it one final time.
- Then they chose a new hymn.

## 42 + 73 · Music + Anger

### True · Disco Demolition Night
- On 12 July 1979, a radio host in Chicago who hated disco organised an event at a baseball game.
- Fans got in cheap if they brought a disco record.
- Between games, the records were piled up on the field and blown up.
- Thousands of fans then stormed the field and started a riot.
- The White Sox had to forfeit the second game.

### Fake
- In 1965, the owner of a dance hall in Hamburg was so angry about loud music next door that he hired a brass band to play outside his rival's door.
- The rival hired a bigger band.
- By the end of the night, there were four bands playing in the street.
- The neighbours called the police. The police stayed to dance.

## 42 + 76 · Music + Hearing

### True · Symphony No. 9 (Beethoven)
- By 1824, Ludwig van Beethoven was almost completely deaf.
- He insisted on standing on the stage during the first performance of his Ninth Symphony in Vienna.
- When the music ended, the audience burst into applause.
- But he couldn't hear it, and was still facing the orchestra.
- One of the singers gently turned him around so he could see the crowd.

### Fake
- In 1994, a piano tuner in Bratislava who had lost his hearing kept working for ten more years.
- He tuned by touch, pressing his forehead against the piano's frame.
- Concert pianists asked for him by name.
- He said he heard the pianos better after he went deaf.

## 43 + 60 · Literature + Indoors

### True · Emily Dickinson
- The American poet Emily Dickinson spent most of her adult life in her family's house in Amherst, Massachusetts.
- In her later years, she rarely went out, and often spoke to visitors through a closed door.
- She wrote nearly 1,800 poems.
- Fewer than a dozen were published while she was alive.
- After her death, her sister found the rest in her room, and began to publish them.

### Fake
- In 1931, a Danish author named Karen Lund wrote her entire first novel in a bathroom, because it was the only room in the flat with a lock.
- She had five younger siblings.
- The book won a national prize.
- The bathroom is now a little museum.

## 43 + 61 · Literature + Outdoors

### True · Walden
- In 1845, the American writer Henry David Thoreau built a small cabin in the woods by Walden Pond, in Massachusetts.
- He wanted to live simply and see what life was like with almost nothing.
- He stayed for two years, two months and two days.
- He grew beans and wrote.
- His book, Walden, became one of the most famous books in American literature.

### Fake
- In 1956, a Swedish poet named Gunnar Lind wrote only outdoors, never inside, for his whole life.
- In winter, he wrote with gloves on.
- His handwriting changed with the seasons.
- Scholars can date his poems by how shaky the letters are.

## 43 + 68 · Literature + Days

### True · Agatha Christie
- In December 1926, the crime writer Agatha Christie disappeared.
- Her car was found abandoned by a lake, and a huge search began.
- Thousands of people joined in.
- After eleven days, she was found at a hotel in Harrogate, registered under the surname of her husband's mistress.
- She never explained what had happened.

### Fake
- In 1964, a poet in Lisbon wrote a poem a day, every day, and pinned each one to a tree in the same park.
- After 30 days, he stopped.
- Someone else started pinning their own poems there the next day.
- The tree has been covered in poems ever since.

## 43 + 90 · Literature + Secret

### True · Voynich manuscript
- In 1912, a book dealer named Wilfrid Voynich bought an old handwritten book filled with strange drawings of plants, stars and bathing women.
- It was written in an alphabet nobody has ever identified.
- The pages have been dated to the early 1400s.
- Codebreakers, linguists and computers have tried to read it for over a century.
- Nobody knows what it says.

### Fake
- In 1955, an Austrian writer named Felix Brandl published a novel with a secret code hidden in the first letters of each chapter.
- It spelled out the name of the woman he loved, who was married.
- Nobody noticed for 40 years.
- When a student finally found it, the woman was still alive. She said she had always known.

## 44 + 50 · Game + Creator

### True · Rubik's Cube
- In 1974, a Hungarian professor of architecture named Ernő Rubik built a cube out of small wooden blocks and rubber bands to show his students how things move in space.
- When he twisted it, the colours got mixed up.
- He then realised he couldn't get them back.
- It took him about a month to solve his own puzzle.
- The Rubik's Cube became one of the best-selling toys in history.

### Fake
- In 1983, a Danish carpenter named Søren Holm invented a board game to keep his children busy during a winter power cut.
- He made it from an old door.
- His children still play it every Christmas, on the same door.
- He never sold it, though a toy company once asked.

## 44 + 82 · Game + Adventure

### True · Monopoly (game)
- During the Second World War, British intelligence worked with the company that made Monopoly in Britain.
- They made special sets for prisoners of war held in Germany.
- Hidden inside the board were silk maps, compasses and real money.
- The sets were sent to the camps through fake charities.
- They were marked with a small red dot on the Free Parking space.

### Fake
- In 1964, two boys in Scotland built a raft to play pirates on a loch, and drifted to an island in the middle.
- They couldn't paddle back against the wind.
- They spent the night there, making a fire with a magnifying glass at sunrise.
- Their fathers found them by the smoke.

## 44 + 95 · Game + 5+

### True · Twitch Plays Pokémon
- In February 2014, someone put the old Game Boy game Pokémon Red online, on a live stream.
- Anyone watching could type a command, and the game would follow it.
- Hundreds of thousands of people were typing at the same time, often against each other.
- The character spent hours walking into walls.
- But after 16 days, the crowd finished the game.

### Fake
- In 1992, a village in the Netherlands played a single game of chess with every resident allowed to vote on each move.
- They played against a grandmaster, by post.
- It took six months.
- The village won.

## 45 + 51 · Sports + Loved Ones

### True · Derek Redmond
- At the 1992 Olympics in Barcelona, the British runner Derek Redmond tore his hamstring halfway through his 400 metres semi-final.
- He fell to the track in pain.
- Then he got up and started hobbling towards the finish.
- His father pushed past the security guards, came onto the track and helped him.
- They crossed the line together, to a standing ovation.

### Fake
- In 1986, a woman in Kenya ran her first marathon at 60, holding her grandson's hand for the last kilometre.
- He was seven.
- They crossed the finish line together.
- He ran his own first marathon at twenty, and she was waiting at the finish.

## 45 + 52 · Sports + Rivals

### True · Luz Long
- At the 1936 Berlin Olympics, the American athlete Jesse Owens and the German Luz Long were rivals in the long jump.
- Owens won the gold, and Long took silver.
- In front of the Nazi leadership, Long congratulated him and they walked off the field together.
- They stayed in touch by letter.
- Long was killed in the war. Owens later called their friendship the real gold of the Games.

### Fake
- In 1970, two Italian cyclists who had hated each other for years crashed together in the Giro d'Italia.
- One had a broken wheel and the other a broken chain.
- They swapped parts and built one bicycle between them.
- They took turns riding it to the finish.

## 45 + 59 · Sports + Cold

### True · Jamaica national bobsleigh team
- In 1988, Jamaica, a tropical island with no snow, sent a bobsleigh team to the Winter Olympics in Calgary.
- The team had never seen ice until shortly before.
- They borrowed a sled, and the crowd fell in love with them.
- In the four-man race, they crashed.
- They got out and pushed their sled across the finish line on foot. Their story became the film Cool Runnings.

### Fake
- In 1956, the ice-hockey team of a small Swedish town played a match outdoors at minus 38 degrees.
- The puck shattered twice.
- The game lasted only one period before the referee's whistle froze.
- It ended 0–0, and both teams claimed the win.

## 45 + 75 · Sports + Surprise

### True · Miracle on Ice
- At the 1980 Winter Olympics, the Soviet ice hockey team was the best in the world.
- The American team was made up mostly of college students.
- Against all expectations, the Americans won 4–3.
- As the seconds ran out, the TV commentator shouted: "Do you believe in miracles? Yes!"
- Two days later, they won the gold.

### Fake
- In 1977, a football match in Portugal was won by a team whose goalkeeper scored from his own penalty area, in the last minute.
- The ball bounced over the other keeper's head.
- He had never scored before.
- He never scored again.

## 46 + 52 · Provider + Rivals

### True · Pig War
- In 1859, the San Juan Islands, between Canada and the United States, were claimed by both Britain and the US.
- An American farmer found a British pig eating his potatoes, and shot it.
- The British threatened to arrest him, and both sides sent soldiers and warships.
- The standoff lasted until 1872.
- The only casualty of the whole war was the pig.

### Fake
- In 1962, two bakers in the same street in Lyon competed for 30 years to open earlier than each other.
- By the end, both opened at three in the morning.
- When one of them fell ill, the other baked his bread for him for a month, without telling anyone.
- They retired on the same day.

## 46 + 65 · Provider + Scarcity

### True · Victory garden
- During the Second World War, there were food shortages and rationing in Britain and the United States.
- Governments asked people to grow their own vegetables, in "victory gardens".
- They were planted in back gardens, parks, schoolyards and even on rooftops.
- Eleanor Roosevelt planted one at the White House.
- By the end of the war, victory gardens in the US were producing a large share of the country's vegetables.

### Fake
- In 1947, a baker in Rotterdam made bread from tulip bulbs, potato peel and sawdust, because there was no flour left.
- He said the trick was not to tell anyone.
- People queued for it every morning.
- He kept the recipe on his wall for the rest of his life, as a reminder.

## 47 + 48 · Protector + Healer

### True · Desmond Doss
- Desmond Doss was an American soldier in the Second World War who refused to carry a weapon.
- He served as an army medic.
- On Okinawa in 1945, his unit was driven back from the top of a high cliff.
- He stayed behind, under fire, and lowered wounded men down the cliff one by one with a rope.
- He saved about 75 men, and received the Medal of Honor.

### Fake
- In 1984, a police officer in Dublin delivered a baby in the back of his patrol car during a snowstorm.
- The parents named the baby after him.
- Eighteen years later, the boy joined the police.
- He was assigned to the same station.

## 47 + 78 · Protector + Smell

### True · Magawa
- Magawa was an African giant pouched rat, trained by a charity to sniff out landmines in Cambodia.
- Rats are light enough not to set the mines off.
- In five years, he found more than a hundred mines and unexploded bombs.
- He made land safe for people to farm and live on again.
- In 2020, he was awarded a gold medal for animal bravery.

### Fake
- In 1996, a fireman in Lyon smelled gas in an apartment building on his day off, while walking past.
- He knocked on every door until he found the leak.
- The building was evacuated just in time.
- The residents gave him a bottle of perfume as a thank-you. He said it was a joke about his nose.

## 47 + 81 · Protector + Current Affairs

### True · Tank Man
- On 5 June 1989, the day after the crackdown on protesters in Tiananmen Square in Beijing, a column of tanks rolled down a wide avenue.
- A man in a white shirt, carrying shopping bags, stepped in front of them.
- When the first tank tried to go around him, he stepped in its way again.
- He was finally pulled away by other people.
- The photo went around the world. Nobody knows who he was, or what happened to him.

### Fake
- In 1970, a security guard at a Paris bank refused to let a government minister in without identification.
- The minister had forgotten his papers.
- The newspapers loved it.
- The guard was promoted, and the minister sent him a letter of thanks.

## 47 + 90 · Protector + Secret

### True · Code talker
- In the Second World War, the US Marines used Navajo soldiers to send secret messages in the Pacific.
- They spoke in a code based on the Navajo language, which very few outsiders understood.
- They could send messages faster than any coding machine.
- The Japanese never broke it.
- The code talkers had to keep it secret until 1968.

### Fake
- In 1944, a Belgian nun hid a resistance radio inside the convent's organ.
- She played hymns to cover the sound of the messages.
- The Germans searched the convent twice and found nothing.
- After the war, the organ needed a new pipe, where the aerial had been.

## 48 + 54 · Healer + Dependents

### True · Kidney paired donation
- Many people who need a kidney have a relative willing to give one, but not a good match.
- So hospitals swap: your relative gives to a stranger, and that stranger's relative gives to you.
- In 2011 and 2012, one man in California gave a kidney to a stranger, and started a chain.
- It went on through 30 transplants, linking 60 people across the United States.

### Fake
- In 1986, a nurse in Glasgow looked after the same patient on the night shift for nine years.
- He was in a coma.
- She read him the football results every Saturday.
- When he finally woke up, his first question was how his team had done.

## 48 + 57 · Healer + Night

### True · Florence Nightingale
- During the Crimean War, a British nurse named Florence Nightingale took charge of nursing at a military hospital in Scutari, in what's now Istanbul.
- More soldiers were dying of disease than of wounds.
- She improved hygiene, food and care.
- At night, she walked through the wards checking on the wounded, carrying a lamp.
- The soldiers called her "the Lady with the Lamp".

### Fake
- In 1998, a doctor in a small Norwegian town kept a light on in his window every night for 30 years.
- It meant he was awake, and anyone could knock.
- When he retired, the new doctor kept the light on too.
- The town calls it "the lamp".

## 48 + 83 · Healer + Art

### True · Vivian Maier
- For about forty years, Vivian Maier worked as a nanny, mostly in Chicago.
- In her free time, she took photographs of the streets, more than 100,000 of them.
- She showed them to almost nobody, and many were never even developed.
- In 2007, a young man bought a box of her negatives at an auction.
- Her photographs are now in museums, and she's considered one of the great street photographers of the century.

### Fake
- In 1994, a hospital in Amsterdam hung paintings by its patients in every corridor.
- The paintings were changed every month.
- A famous art critic who was admitted for an operation reviewed them in a newspaper.
- He called it the best exhibition in the city that year.

## 50 + 61 · Creator + Outdoors

### True · Velcro
- In 1941, a Swiss engineer named George de Mestral went hunting in the Alps with his dog.
- When they got home, both he and the dog were covered in burrs.
- He looked at them under a microscope, and saw tiny hooks catching on loops of fabric and fur.
- He spent years trying to copy it.
- The result was Velcro.

### Fake
- In 1977, a sculptor in Norway carved a whole family of trolls into a cliff face beside a hiking trail.
- He worked only in summer, and only when no hikers were around.
- It took him eleven years.
- Nobody saw him do it. People only found out who it was after he died.

## 50 + 72 · Creator + Sadness

### True · Vedran Smailović
- In 1992, during the siege of Sarajevo, a shell killed more than twenty people waiting in line for bread.
- Vedran Smailović, a cellist, put on his concert clothes and went to the spot.
- He played Albinoni's Adagio in the ruins, in the middle of the danger.
- He came back and played there every day for 22 days, one for each person killed.
- He became known as the Cellist of Sarajevo.

### Fake
- In 1985, a potter in a village in Portugal made a cup for every person in the village who had died that year.
- She left them on the church steps on All Souls' Day.
- Families came to take the cups home.
- She did it for twenty years. When she died, the village made one for her.

## 50 + 80 · Creator + Touch

### True · Evelyn Glennie
- Evelyn Glennie is a Scottish percussionist who has been profoundly deaf since the age of twelve.
- She plays barefoot, so she can feel the vibrations of the music through the floor.
- She says she hears with her whole body.
- She became one of the world's leading solo percussionists, and has won Grammy awards.

### Fake
- In 1970, a blind sculptor in Florence named Matteo Rinaldi made busts of famous people by touching their faces.
- He asked each sitter for an hour.
- He made 52 of them.
- People said they looked more like the people than any photograph.

## 52 + 87 · Rivals + Science

### True · Bone Wars
- In the late 1800s, two American palaeontologists, Edward Drinker Cope and Othniel Charles Marsh, became bitter enemies.
- They raced each other to dig up dinosaurs in the American West.
- They bribed workers, spied on each other's digs, and sometimes smashed bones so the other couldn't have them.
- Marsh mocked Cope for once putting the head of a sea reptile on the end of its tail.
- Between them, they discovered well over a hundred new species of dinosaur.

### Fake
- In 1931, two chemists in Zurich worked in neighbouring laboratories on the same problem for eleven years without speaking.
- They published their results in the same week.
- The results were identical.
- The journal printed both papers side by side, under one title.

## 53 + 71 · Strangers + Joy

### True · V-J Day in Times Square
- On 14 August 1945, news came that Japan had surrendered and the Second World War was over.
- Crowds poured into Times Square in New York.
- The photographer Alfred Eisenstaedt caught a sailor kissing a woman in a white dress.
- They were complete strangers.
- For decades, dozens of people claimed to be the sailor or the woman.

### Fake
- In 1990, on the night the Berlin Wall's last checkpoint closed, a West Berlin baker handed out free bread rolls to everyone crossing from the East.
- He ran out by midnight.
- He kept baking until morning.
- A man he gave a roll to that night became his business partner.

## 55 + 92 · Estranged + 2

### True · Diomede Islands
- In the Bering Strait, between Alaska and Russia, lie two small islands, Big Diomede and Little Diomede.
- They're less than four kilometres apart.
- Big Diomede belongs to Russia and Little Diomede to the United States, with the International Date Line running between them.
- So the islands are almost a whole day apart: "Tomorrow Island" and "Yesterday Island".
- During the Cold War, families who had visited each other across the ice for generations were cut off.

### Fake
- In 1958, twin sisters in Lyon stopped speaking after an argument at their mother's funeral.
- They lived in the same building, one floor apart, for 37 years.
- Every year, each of them left a birthday cake outside the other's door, without a note.
- They only spoke again on their 80th birthday, in the stairwell.

## 55 + 93 · Estranged + 3

### True · Three Identical Strangers
- In 1980, a 19-year-old named Robert Shafran started college in New York, and strangers kept greeting him as "Eddy".
- Eddy Galland was his identical twin, adopted by another family.
- When the story hit the newspapers, a third young man, David Kellman, saw it. They were triplets.
- They had been separated as babies by the same adoption agency, on purpose.
- They were part of a secret study of twins and triplets that their families were never told about.

### Fake
- In 1972, three brothers in Sicily split their father's olive grove into three after a quarrel, and built two walls through it.
- For 20 years, none of them spoke to the others.
- When the walls were taken down to make way for a road, they found their father's initials carved into the stones of both.
- They harvested together that autumn.

## 56 + 74 · Day + Fear

### True · New England's Dark Day
- On 19 May 1780, the sky over New England went dark in the middle of the morning.
- Chickens went to roost and people lit candles at noon.
- Many believed the Day of Judgment had come.
- In Connecticut, lawmakers wanted to stop their meeting, but one of them, Abraham Davenport, asked for candles to be brought so they could keep working.
- The cause was smoke from huge forest fires in Canada.

### Fake
- In 1977, a town in Sweden saw its own shadow move the wrong way on a summer afternoon.
- Hundreds of people panicked.
- It was a reflection off a new glass office tower at the edge of town.
- The tower's owners had to put up blinds on that side.

## 56 + 87 · Day + Science

### True · James Stagg
- The Allied invasion of Normandy was planned for 5 June 1944.
- The night before, the chief weather forecaster, Group Captain James Stagg, warned that a storm was coming.
- He also predicted a short break in the weather right after it.
- General Eisenhower postponed the invasion by one day.
- The landings went ahead on 6 June, D-Day, in that brief window.

### Fake
- In 1955, a schoolteacher in Wales measured the length of the day with a stick in her garden every day for 30 years.
- She noted the shadow at noon, every day.
- When she died, her notebooks were sent to a university.
- Astronomers used them to check their own calculations.

## 58 + 59 · Warm + Cold

### True · Ski Dubai
- In Dubai, where summer temperatures can pass 45 degrees, there's an indoor ski slope inside a shopping mall.
- Ski Dubai opened in 2005.
- Inside, the temperature is kept below freezing and real snow is made every night.
- There's a chairlift, a black run and even a colony of penguins.

### Fake
- In 1968, a hotel in Iceland built a hot tub in the middle of a frozen lake, fed by a hot spring.
- In winter, guests walked to it over the ice in their bathrobes.
- One night, the ice cracked around it.
- The tub floated, with three guests still in it, until morning.

## 60 + 63 · Indoors + Together

### True · Biosphere 2
- In 1991, eight people sealed themselves inside a huge glass building in the Arizona desert, called Biosphere 2.
- It had its own rainforest, ocean, desert and farm.
- They planned to grow all their food and recycle all their air and water for two years.
- Food ran short, and the oxygen level dropped so low that oxygen had to be pumped in.
- The crew split into two groups that barely spoke to each other, but they stayed inside for the full two years.

### Fake
- In 1983, a family of eleven in Naples lived in a two-room apartment for six years while their house was being rebuilt after an earthquake.
- They slept in shifts.
- The youngest daughter later wrote a play about it.
- It was set in a single room, and ran for three years.

## 63 + 74 · Together + Fear

### True · Thirteen Club
- In 1881, a group of men in New York founded the Thirteen Club, to make fun of superstition.
- They met on the 13th of the month, and sat thirteen to a table.
- To get in, members walked under a ladder.
- At dinner they spilled salt on purpose and broke mirrors.
- The club grew to hundreds of members.

### Fake
- In 1964, the whole village of a small Austrian town spent a night together in the church, because a mudslide was expected.
- Nobody slept.
- The priest let the children ring the bells every hour.
- The mudslide stopped 50 metres short of the first house.

## 65 + 81 · Scarcity + Current Affairs

### True · Toilet paper
- In December 1973, a congressman in the United States warned that the country might run short of toilet paper.
- On The Tonight Show, Johnny Carson joked about it.
- Millions of viewers rushed out to buy it.
- The shelves emptied, and there really was a shortage, for months.
- Carson later apologised on air.

### Fake
- In 1979, a radio host in Belgium announced as an April Fool's joke that the country was running out of chips.
- People queued outside chip shops all afternoon.
- Some shops ran out of potatoes for real.
- The station had to send its staff to help peel.

## 66 + 74 · Minutes + Fear

### True · 2018 Hawaii false missile alert
- On 13 January 2018, phones across Hawaii lit up with an alert.
- It said a ballistic missile was on its way, and ended: "THIS IS NOT A DRILL."
- People hid their children in bathtubs and drove to find shelter.
- It was a mistake by an emergency worker.
- It took 38 minutes before a second message said it was a false alarm.

### Fake
- In 1986, a lift in a Tokyo office building stopped between floors with 14 people inside.
- They were stuck for 19 minutes.
- One man was so afraid he sang the whole time.
- The others joined in. When the doors opened, they were still singing.

## 67 + 83 · Hours + Art

### True · The Clock (2010 film)
- The artist Christian Marclay spent years collecting film clips that showed clocks or mentioned the time.
- He edited thousands of them together into a film that lasts 24 hours.
- It's played in sync with real time: when a clock on screen says 3:12, it's 3:12 where you are.
- People queue to watch it at midnight, or at dawn.
- It won the Golden Lion at the Venice Biennale.

### Fake
- In 1990, a painter in Barcelona painted the same street corner every hour, for 24 hours.
- He set up his easel at midnight and didn't leave.
- The 24 paintings are hung in a circle in a museum.
- You walk around them in one day.

## 68 + 86 · Days + Talent

### True · Randy Gardner
- In 1963, a 17-year-old student in San Diego named Randy Gardner decided to stay awake as long as possible, for a science fair.
- His friends took turns watching him.
- A sleep researcher from Stanford came to observe.
- He stayed awake for 11 days, about 264 hours.
- Then he slept for about 14 hours.

### Fake
- In 1977, a woman in Finland knitted a scarf for 30 days without stopping except to sleep.
- It was 180 metres long.
- She wrapped it around the town hall.
- It stayed there until spring, when the birds started taking it for their nests.

## 75 + 83 · Surprise + Art

### True · Love Is in the Bin
- In October 2018, a painting by Banksy called Girl with Balloon was sold at an auction at Sotheby's in London for about a million pounds.
- Moments after the hammer fell, an alarm sounded.
- The painting started sliding down through its frame and coming out the bottom in strips.
- A shredder was hidden in the frame. It stopped halfway.
- Renamed Love Is in the Bin, the half-shredded painting sold three years later for more than 18 million pounds.

### Fake
- In 1966, a gallery in Copenhagen hung a painting upside down for two months before the painter noticed.
- Nobody had complained.
- The painter said he liked it better that way.
- It's still hung upside down, and his signature is the wrong way up.

## 78 + 95 · Smell + 5+

### True · Chanel No. 5
- In 1920, the perfumer Ernest Beaux presented Coco Chanel with a series of small sample bottles.
- They were numbered.
- She chose the fifth.
- Five was her lucky number, so she kept the name: Chanel No. 5.
- It went on sale in 1921, and became one of the best-selling perfumes in history.

### Fake
- In 1983, a cheese shop in Lyon sold 50 kinds of cheese, so strong that the neighbours petitioned to close it.
- The owner moved the strongest ones to the cellar.
- The petition was dropped.
- Two of the neighbours became regular customers.

## 80 + 84 · Touch + History

### True · Royal touch
- For centuries, people in England and France believed a king's touch could cure a disease of the neck called scrofula, or "the King's Evil".
- Kings held ceremonies where the sick were brought to them, one by one, to be touched.
- Charles II of England is said to have touched around a hundred thousand people.
- In 1712, Queen Anne touched a little boy named Samuel Johnson.
- He grew up to write one of the most famous dictionaries in the English language.

### Fake
- In 1870, a blind archivist in Vienna could date old documents just by running his fingers over the paper.
- He was right to within ten years, almost every time.
- The university tested him with a hundred documents.
- He got 94 of them.

## 81 + 88 · Current Affairs + Spirituality

### True · Paul the Octopus
- During the 2010 World Cup, an octopus named Paul lived in an aquarium in Oberhausen, Germany.
- Before each match, two boxes of food were lowered into his tank, each with a team's flag.
- Whichever box he opened first was his prediction.
- He correctly predicted all seven of Germany's matches, and then the final.
- He became world-famous, and some angry fans in Argentina wanted him eaten.

### Fake
- In 1996, a fortune teller in Paris predicted the results of a national election in a newspaper, a month before it happened.
- She got every party's share within a single percent.
- The newspaper hired her for the next one.
- She got it completely wrong, and retired.

## 83 + 89 · Art + Crime

### True · Isabella Stewart Gardner Museum theft
- In the early hours of 18 March 1990, two men dressed as police officers knocked at the Isabella Stewart Gardner Museum in Boston.
- The guards let them in.
- The men tied them up and stole thirteen works of art, including paintings by Vermeer and Rembrandt.
- It's thought to be the most valuable art theft in history.
- The works have never been found. Their empty frames still hang on the walls.

### Fake
- In 1964, a forger in Rome sold his own copy of a famous painting to a museum, which already owned the original.
- The museum hung them side by side.
- Visitors were asked to guess which was real.
- Most of them chose the copy.

## 83 + 90 · Art + Secret

### True · Kryptos
- In 1990, a sculpture called Kryptos was unveiled in the courtyard of CIA headquarters in Virginia.
- The artist, Jim Sanborn, cut four coded messages into a copper screen.
- Three of them were solved in the 1990s.
- The fourth, only 97 letters long, resisted the world's codebreakers for more than thirty years.

### Fake
- In 1977, a portrait painter in Amsterdam hid a tiny figure of himself in every painting he made.
- He told nobody.
- After his death, his daughter found a list of all 212 paintings, with the place where he was hidden in each.
- The museum now runs a "find the painter" tour.

## 86 + 93 · Talent + 3

### True · Secretariat (horse)
- In 1973, a racehorse named Secretariat won the Triple Crown: the three biggest races in American horse racing.
- In the last race, the Belmont Stakes, he won by 31 lengths.
- The other horses were so far behind they barely fit in the TV picture.
- His time is still the record for that race.

### Fake
- In 1988, a juggler in Montreal kept three balls in the air for nine hours and five minutes.
- He stopped only because the shopping centre was closing.
- The security guard let him finish the last throw.
- It's been beaten since, but he still holds the record for that shopping centre.

## 87 + 90 · Science + Secret

### True · Bletchley Park
- During the Second World War, British codebreakers worked in secret at a country house called Bletchley Park.
- They broke the codes of the German Enigma machine.
- In 1942, the Daily Telegraph ran a crossword competition, and some of the people who solved it fastest were invited to become codebreakers.
- Thousands of people worked there, and most kept it secret even from their families.
- The story only came out in the 1970s.

### Fake
- In 1956, a Dutch mathematician named Jan Vermeulen hid a proof inside his recipe book.
- He thought his colleagues would steal it.
- His wife found it when she tried to bake one of the cakes and the quantities made no sense.
- She published it under both their names.

## 88 + 95 · Spirituality + 5+

### True · Kumbh Mela
- The Kumbh Mela is a Hindu pilgrimage where people come to bathe in sacred rivers in India.
- It's the largest gathering of people on Earth.
- In 2025, the Maha Kumbh Mela in Prayagraj lasted about six weeks.
- Officials estimated that more than 600 million pilgrims came.
- A temporary city was built for it, with its own roads, hospitals and police stations.

### Fake
- In 1992, a monastery in Spain invited anyone who wanted to sit in silence for a whole day.
- They expected maybe 50 people.
- More than 3,000 came, and sat in the fields around the walls.
- For a whole day, the village was completely quiet.

## 90 + 95 · Secret + 5+

### True · Juan Pujol García
- In the Second World War, a Spaniard named Juan Pujol García became a double agent for Britain, code name Garbo.
- He fed the Germans false information through a network of agents.
- None of those agents existed. He invented them all, with their own names, families and stories, more than twenty of them.
- His messages helped convince the Germans that the Normandy landings were a trick.
- The Germans gave him the Iron Cross. The British gave him an MBE.

### Fake
- In 1971, every one of the 230 residents of a village in Portugal kept a secret from a single man for a year.
- He had won the lottery, and his family had hidden the ticket so he wouldn't spend it.
- When they finally told him, he spent it all on a party for the village.
- He said they had earned it.
