import type { TopicPack } from "../types";

export const mechanicalWatchesPack: TopicPack = {
  id: "mechanical-watches",
  title: "Mechanical Watches: The Living Machine",
  topic: "Mechanical Watches",
  emoji: "⌚",
  description:
    "From mainspring to moonphase: learn how mechanical watches actually work, what separates fine movements from marketing, and how to buy, wear, and care for them like a seasoned collector.",
  matchers: ["mechanical watch", "mechanical watches", "watchmaking", "horology", "watches", "watch collecting"],
  sections: [
    {
      title: "How a Watch Works",
      nodes: [
        {
          title: "The Heartbeat: Mainspring, Gear Train & Escapement",
          description: "Trace the flow of power from a coiled spring to a ticking balance wheel.",
          difficulty: "beginner",
          estimatedMinutes: 10,
          lesson: {
            hook: "Strap on a mechanical watch and you're wearing a machine with no battery, no chip, and roughly 130 parts, powered entirely by a strip of coiled spring steel. Everything it does flows through one elegant chain: store energy, transmit it, and release it in perfectly even slices.",
            concepts: [
              {
                term: "Mainspring",
                definition:
                  "A long ribbon of spring alloy coiled inside a drum called the barrel. Winding tightens the coil to store energy; as it unwinds over a day or two, it releases that energy to drive the whole watch.",
              },
              {
                term: "Gear train",
                definition:
                  "The series of meshed wheels that carries power from the barrel toward the escapement, gearing the rotation up in speed along the way. The hands are driven from different points on this train, which is how one spring runs hours, minutes, and seconds at once.",
              },
              {
                term: "Escapement",
                definition:
                  "A brake and a metronome in one: an escape wheel and a pallet fork that lock and unlock 5-10 times per second, letting power 'escape' in tiny equal steps while giving the balance a sustaining push. That locking action is the ticking you hear.",
              },
              {
                term: "Balance wheel & beat rate",
                definition:
                  "A weighted wheel swinging back and forth on a fine hairspring — the watch's timekeeper, like a pendulum on your wrist. Rate is quoted in vibrations per hour (vph): 28,800 vph means 8 beats per second, 21,600 means 6, and hi-beat movements run 36,000 (10 per second).",
              },
            ],
            example:
              "Wind a watch running at 28,800 vph and look closely at the seconds hand: it does not glide, it takes 8 tiny steps every second — one per beat — which blur into that signature mechanical sweep. Power flows from mainspring to gear train to escape wheel, and the pallet fork releases exactly one tooth per swing of the balance, nudging it to keep swinging. Add it up and the watch meters out 691,200 beats every 24 hours, each one timed by a spring finer than a human hair.",
            commonMistakes: [
              "Thinking the mainspring controls timekeeping — it only supplies power; the balance wheel and hairspring set the rate",
              "Believing a mechanical seconds hand sweeps continuously — it actually steps 5-10 times per second, which merely looks smooth next to a quartz watch's one step per second",
              "Assuming a higher beat rate automatically means a better watch — 36,000 vph movements can be wonderfully stable, but they demand more energy and more frequent lubrication",
            ],
            whyItMatters:
              "Every spec you'll ever read — power reserve, beat rate, accuracy — describes one link in this power chain, so understanding the chain turns marketing copy into plain mechanics.",
            summary:
              "The mainspring stores energy, the gear train carries it, the escapement releases it in equal steps, and the balance wheel's steady swing decides what a second is.",
          },
          quiz: [
            {
              type: "mcq",
              question: "In a mechanical watch, which component actually sets the timekeeping rate?",
              options: ["The mainspring", "The gear train", "The balance wheel and hairspring", "The crown"],
              answerIndex: 2,
              explanation:
                "The mainspring only supplies power; the balance wheel's regular oscillation, governed by the hairspring, defines the rate.",
            },
            {
              type: "mcq",
              question: "A movement running at 28,800 vph beats how many times per second?",
              options: ["4", "6", "8", "16"],
              answerIndex: 2,
              explanation:
                "28,800 vibrations per hour divided by 3,600 seconds is 8 beats per second — which is why the seconds hand appears to sweep.",
            },
            {
              type: "mcq",
              question: "What does the escapement do?",
              options: [
                "It stores the energy you put in by winding the crown",
                "It releases the mainspring's energy in small equal steps and keeps the balance swinging",
                "It advances the date disc at midnight",
                "It connects the strap to the case",
              ],
              answerIndex: 1,
              explanation:
                "The escape wheel and pallet fork lock and unlock once per swing of the balance, metering out power and giving the balance its sustaining nudge.",
            },
            {
              type: "short",
              question: "Briefly describe the path power takes from a wound mainspring to the ticking you hear.",
              answerText:
                "The mainspring unwinds and drives the gear train, which carries power to the escapement; the pallet fork locks and unlocks the escape wheel once per swing of the balance wheel, and that locking action is the tick.",
              explanation:
                "Power flows mainspring, then gear train, then escapement, then balance — and the audible tick is the escapement locking.",
            },
          ],
          flashcards: [
            {
              front: "Mainspring",
              back: "A coiled ribbon of spring alloy inside the barrel that stores winding energy and powers the watch as it unwinds.",
            },
            {
              front: "28,800 vph equals how many beats per second?",
              back: "8 per second (4 Hz) — the most common modern beat rate.",
            },
            {
              front: "What makes the ticking sound?",
              back: "The escapement: the pallet fork locking and unlocking the escape wheel several times per second.",
            },
            {
              front: "Role of the balance wheel",
              back: "It oscillates at a fixed rate on its hairspring, acting as the watch's timekeeper — a pendulum for your wrist.",
            },
          ],
          challenge: {
            kind: "explain",
            prompt:
              "A friend asks how a watch can possibly run with no battery. In a short paragraph, explain the power chain of a mechanical watch — from winding to ticking — and why the seconds hand seems to sweep.",
            rubric: [
              "Identifies the mainspring as the energy store",
              "Describes the gear train transmitting power to the escapement",
              "Explains the escapement releasing energy in steps regulated by the balance wheel",
              "Connects beat rate (e.g., 8 beats per second at 28,800 vph) to the sweeping seconds hand",
            ],
            sampleAnswer:
              "A mechanical watch stores energy in a coiled mainspring, which you tighten by winding the crown. As the spring unwinds, a chain of gears carries that energy to the escapement, which locks and unlocks several times per second so the power escapes in tiny equal portions. Each release also nudges the balance wheel, whose steady swing on its hairspring sets the pace for the entire watch. At a typical 28,800 vph the seconds hand takes 8 small steps every second, and those steps blur together into the smooth sweep people recognize as mechanical.",
          },
        },
        {
          title: "Manual vs. Automatic Movements",
          description: "How hand-wound and self-winding watches keep their springs charged, and which style suits you.",
          difficulty: "beginner",
          estimatedMinutes: 9,
          lesson: {
            hook: "Every mechanical watch needs its mainspring tightened — the only question is who does the work: you, with thirty turns of the crown each morning, or a swinging metal rotor quietly harvesting energy from your wrist all day.",
            concepts: [
              {
                term: "Manual (hand-wound) movement",
                definition:
                  "You wind the crown until you feel a firm stop — that's a fully tightened mainspring. Depending on design you get roughly 40-80 hours per full wind, so winding becomes a small daily ritual. Bonus: no rotor means a thinner movement and an unobstructed view through a display caseback.",
              },
              {
                term: "Automatic (self-winding) movement",
                definition:
                  "A semicircular weight called a rotor spins as your wrist moves, winding the mainspring through a small gear system. John Harwood patented the first automatic wristwatch in the 1920s; Rolex's 1931 'Perpetual' added the freely spinning 360-degree rotor that became the standard.",
              },
              {
                term: "Power reserve",
                definition:
                  "How long a fully wound watch runs off the wrist. Classic workhorses like the ETA 2824-2 and Seiko NH35 manage roughly 38-41 hours; newer designs like Tissot's Powermatic 80 stretch to 80.",
              },
              {
                term: "Slipping bridle",
                definition:
                  "Why automatics can't be overwound: the mainspring's outer end carries a slipping bridle that lets it skid inside the barrel wall once fully wound. Manual watches lack this, so you stop winding at the firm resistance — firm, never forced.",
              },
            ],
            example:
              "Say you own a Hamilton Khaki Field Mechanical (manual) and a Seiko 5 Sports (automatic). The Hamilton wants about 25-30 crown turns with your morning coffee, then runs through a whole weekend thanks to its 80-hour reserve. The Seiko just needs wearing; if it stops after a few days in the drawer, a couple dozen crown turns (its 4R36 movement hand-winds too) get it going, you set the time, and your daily motion keeps it topped up.",
            commonMistakes: [
              "Believing an automatic 'never needs winding' — if you don't wear it enough, the reserve drains and it stops, which is normal, not broken",
              "Fearing you'll overwind an automatic — the slipping bridle makes that impossible; it's manual watches where you must stop at the firm resistance",
              "Shaking an automatic vigorously to charge it — that adds little energy; crown winding is far quicker (a few automatics, like Seiko's old 7S26, can't hand-wind, and those get a gentle swirl instead)",
            ],
            whyItMatters:
              "Choosing manual versus automatic shapes your daily relationship with the watch — a deliberate morning ritual versus wear-and-forget — and affects thickness, price, and what you see through the caseback.",
            summary:
              "Manuals are wound by you and stop at a firm full wind; automatics use a rotor plus a slipping bridle so wrist motion keeps them charged with zero risk of overwinding.",
          },
          quiz: [
            {
              type: "mcq",
              question: "Why can't you overwind an automatic watch?",
              options: [
                "The rotor disconnects the crown when the spring is full",
                "A slipping bridle lets the mainspring slip inside the barrel once fully wound",
                "Automatic mainsprings are made of unbreakable silicon",
                "The crown locks itself after 30 turns",
              ],
              answerIndex: 1,
              explanation:
                "At full wind the mainspring's outer attachment simply slips against the barrel wall, so extra winding slides harmlessly.",
            },
            {
              type: "mcq",
              question: "Roughly what power reserve do classic workhorse movements like the ETA 2824-2 or Seiko NH35 offer?",
              options: ["38-41 hours", "8-10 hours", "80-90 hours", "8-10 days"],
              answerIndex: 0,
              explanation:
                "Around 38-41 hours is the classic standard; newer long-reserve designs like the Powermatic 80 push to 80 hours.",
            },
            {
              type: "mcq",
              question: "What component makes a watch self-winding?",
              options: [
                "A heavier mainspring barrel",
                "A quartz crystal",
                "A semicircular rotor that spins with wrist motion",
                "A second, hidden crown",
              ],
              answerIndex: 2,
              explanation:
                "The rotor swings as you move and winds the mainspring through a small gear system — Rolex standardized the 360-degree version in 1931.",
            },
            {
              type: "short",
              question: "Your automatic watch stopped after three days off the wrist. Is something broken? What should you do?",
              answerText:
                "Nothing is broken — it simply ran past its roughly 38-41 hour power reserve. Wind it via the crown (or gently swirl it if it lacks hand-winding), set the time, and regular wear will keep it running.",
              explanation:
                "An automatic only stays wound while it's being worn; running down off the wrist is normal behavior, not a fault.",
            },
          ],
          flashcards: [
            {
              front: "Rotor",
              back: "The semicircular weight in an automatic that spins with wrist motion and winds the mainspring.",
            },
            {
              front: "Can you overwind an automatic?",
              back: "No — a slipping bridle lets the fully wound mainspring slip inside the barrel wall.",
            },
            {
              front: "Typical classic power reserve",
              back: "About 38-41 hours (ETA 2824-2, Seiko NH35); modern long-reserve movements reach 70-80 hours.",
            },
            {
              front: "How do you know a manual watch is fully wound?",
              back: "The crown reaches a firm stop — stop winding there, since manuals have no slipping bridle.",
            },
          ],
          challenge: {
            kind: "compare",
            prompt:
              "Compare manual and automatic movements for a first-time buyer who works at a desk and plans to wear the watch 4-5 days a week. Cover winding routine, power reserve behavior, thickness, and the overwinding question, then state which you'd recommend and why.",
            rubric: [
              "Accurately contrasts the winding routine of manual vs. automatic",
              "Explains power reserve implications for someone wearing it 4-5 days a week",
              "Correctly addresses overwinding (slipping bridle vs. firm stop)",
              "Gives a clear recommendation with reasoning tied to the buyer's habits",
            ],
            sampleAnswer:
              "A manual watch asks for about thirty seconds of crown winding each morning and stops at a firm full wind, while an automatic uses a rotor to wind itself as you move — and its slipping bridle means it can never be overwound. Worn 4-5 days a week, an automatic with a 38-41 hour reserve will likely stop over a weekend off the wrist, so this buyer should expect an occasional restart or choose a long-reserve model in the 70-80 hour range. Manuals run slimmer because there's no rotor, which suits dress cuffs, but even ordinary desk work supplies enough motion to keep an automatic topped up. For this buyer I'd recommend the automatic: it rewards regular wear with zero routine, and restarting it after a quiet weekend takes under a minute.",
          },
        },
        {
          title: "Reading the Dial: Complications Explained",
          description: "Decode date windows, GMT hands, chronographs, and moonphases — and why each one raises the price.",
          difficulty: "beginner",
          estimatedMinutes: 10,
          lesson: {
            hook: "In watch-speak, a 'complication' is any function beyond telling the time — and the name is honest: every extra display means dozens or even hundreds of extra parts working under the dial.",
            concepts: [
              {
                term: "Date (and the danger zone)",
                definition:
                  "The most common complication: a numbered disc that jumps once a day. On many movements the date-change gears are engaged from roughly 9 pm to 3 am, so quicksetting the date during that window can damage them — move the hands to a safe mid-morning time first.",
              },
              {
                term: "GMT / second time zone",
                definition:
                  "An extra hand that circles once per 24 hours, read against a 24-hour scale, showing a second time zone. 'True' (flyer) GMTs let you jump the local 12-hour hand in one-hour steps — ideal for travel; 'caller' (office) GMTs adjust the 24-hour hand instead, handier for tracking a colleague's time zone from home.",
              },
              {
                term: "Chronograph",
                definition:
                  "A built-in stopwatch run by pushers beside the crown: start, stop, reset. It adds well over a hundred parts to a movement; the Omega Speedmaster that went to the Moon is the most famous example.",
              },
              {
                term: "Moonphase",
                definition:
                  "A rotating disc showing the Moon's current phase through a dial aperture. The common 59-tooth gearing treats the lunar month as exactly 29.5 days, so it drifts about one day every two and a half years; high-end 'astronomical' versions stay true for over a century.",
              },
            ],
            example:
              "Picture a travel-ready true GMT like a Rolex GMT-Master II: flying from New York to London, you click the local hour hand forward five hours while the 24-hour hand quietly keeps New York time. At the same gate, a chronograph wearer is timing the boarding delay with two presses of a pusher. Same dial real estate, completely different jobs — and both watches cost more than their time-only siblings because every added function brings more parts, more assembly time, and more adjustment.",
            commonMistakes: [
              "Setting the date between roughly 9 pm and 3 am, when the change-over gears on many movements are engaged and easily damaged",
              "Reading the 24-hour GMT hand as if it were a regular hour hand — it makes one revolution per day, not two",
              "Leaving a chronograph running constantly because it looks lively — on many designs the engaged mechanism adds drag and shortens the running time per wind",
            ],
            whyItMatters:
              "Complications are where watch prices climb fastest, so knowing what each one actually does — and whether you'd genuinely use it — is the difference between paying for function and paying for clutter.",
            summary:
              "Date, GMT, chronograph, and moonphase each add a real function and a real pile of parts, which is why every complication costs money and deserves a use case.",
          },
          quiz: [
            {
              type: "mcq",
              question: "Why is it risky to set the date manually around 9 pm-3 am on many movements?",
              options: [
                "The lume needs darkness to charge",
                "The date-change gears are already engaged and can be damaged",
                "The mainspring is weakest at night",
                "It desynchronizes the moonphase",
              ],
              answerIndex: 1,
              explanation:
                "During that window the gradual date-change mechanism is engaged; forcing the quickset against it can shear gear teeth. Move the hands to mid-morning first.",
            },
            {
              type: "mcq",
              question: "How often does a GMT hand read against a 24-hour scale complete one full rotation?",
              options: ["Once per hour", "Twice per day", "Once per day", "Once per week"],
              answerIndex: 2,
              explanation:
                "It circles once every 24 hours — exactly what lets it distinguish 6 am from 6 pm in the second time zone.",
            },
            {
              type: "mcq",
              question: "A typical 59-tooth moonphase drifts off by about a day in...",
              options: ["Two and a half weeks", "Two and a half months", "Two and a half years", "A century"],
              answerIndex: 2,
              explanation:
                "The 59-tooth wheel assumes a lunar month of exactly 29.5 days; the real figure is about 29.53, which accumulates to roughly a day of error every two and a half years.",
            },
            {
              type: "short",
              question: "What is the difference between a 'true' (flyer) GMT and a 'caller' (office) GMT?",
              answerText:
                "A true GMT lets you jump the local 12-hour hand in one-hour steps, which is ideal when you travel; a caller GMT instead adjusts the 24-hour hand independently, which suits tracking another time zone from home.",
              explanation:
                "Both show two time zones — the difference is which hand adjusts independently, and therefore which lifestyle each design serves.",
            },
          ],
          flashcards: [
            {
              front: "Complication (definition)",
              back: "Any watch function beyond hours, minutes, and seconds — date, GMT, chronograph, moonphase, and so on.",
            },
            {
              front: "Date 'danger zone'",
              back: "Roughly 9 pm-3 am on many movements: the date gears are engaged, so avoid manual quicksetting then.",
            },
            {
              front: "Chronograph",
              back: "An integrated stopwatch controlled by pushers — start, stop, reset — adding 100+ parts to a movement.",
            },
            {
              front: "True GMT vs. caller GMT",
              back: "True: the local hour hand jumps in 1-hour steps (great for travel). Caller: the 24-hour hand adjusts instead (great for tracking a faraway zone).",
            },
          ],
          challenge: {
            kind: "apply",
            prompt:
              "Match each of these three people to the complication that genuinely serves them, justify each match, and flag one practical caveat per pick: (a) a consultant commuting monthly between Chicago and Frankfurt, (b) an amateur cook who times everything from steaks to espresso shots, (c) a poetry-writing romantic who tracks the night sky.",
            rubric: [
              "Matches each person to a sensible complication (GMT, chronograph, moonphase)",
              "Correctly describes what each chosen complication does",
              "Mentions a realistic caveat for each (price, drift, date danger zone, drag on the reserve, etc.)",
              "Shows understanding that complications add parts and therefore cost",
            ],
            sampleAnswer:
              "The consultant wants a true GMT: its 24-hour hand holds home time while the local hour hand jumps in one-hour steps on landing — the caveat being that travel-friendly flyer GMTs cost noticeably more than caller-style ones. The cook is a chronograph person: pushers start, stop, and reset a built-in stopwatch, though the hundred-plus extra parts mean a thicker case and pricier servicing. The romantic gets the moonphase, a disc tracking the lunar cycle through a dial aperture, with the gentle warning that a standard 59-tooth version drifts a day every two and a half years and needs occasional correction. In every case the same rule holds: more function means more parts, more assembly, and more money.",
          },
        },
      ],
    },
    {
      title: "Quality & Craft",
      nodes: [
        {
          title: "What Makes a Movement 'Good'?",
          description: "Judge a movement like an insider: accuracy grades, chronometer certification, jewel counts, finishing, and the in-house question.",
          difficulty: "intermediate",
          estimatedMinutes: 11,
          lesson: {
            hook: "Two watches can both say 'automatic' on the dial while one drifts 30 seconds a day and the other carries a certificate for staying within -4/+6. The difference hides in grading, adjustment, and finishing — the things spec sheets whisper and marketing shouts.",
            concepts: [
              {
                term: "Accuracy grades",
                definition:
                  "Mass-market movements like the Seiko NH35 are specified as loosely as -20/+40 seconds per day (most examples run far better); ETA sells the 2824-2 in grades from standard (around +/-12 s/d) up to top grade (around +/-4), each adjusted in more positions.",
              },
              {
                term: "COSC chronometer certification",
                definition:
                  "The Swiss testing institute COSC certifies individual movements that average -4/+6 seconds per day across roughly 15 days of testing, in 5 positions and at 3 temperatures. Some brands go further in-house: Rolex's 'Superlative Chronometer' promises +/-2 s/d after casing.",
              },
              {
                term: "Jewels",
                definition:
                  "The rubies in a movement are synthetic corundum bearings that cut friction at gear pivots. A time-only automatic typically needs about 17-26 (the ETA 2824-2 has 25); beyond what's functional, extra jewels add nothing — midcentury '100 jewel' watches stuffed with decorative stones prompted regulators to crack down on inflated counts.",
              },
              {
                term: "Finishing & movement origins",
                definition:
                  "Côtes de Genève stripes, perlage (overlapping polished dots), beveled edges, and blued screws signal hand-care but don't aid timekeeping. Just as important is who made the movement: supplied ébauche movements like the ETA 2824-2 or its clone, the Sellita SW200-1, are cheap to service with parts everywhere, while in-house calibers offer exclusivity at a service-cost premium.",
              },
            ],
            example:
              "Take a $700 watch with a Sellita SW200-1 versus a $5,000 watch with an in-house COSC-certified caliber. The Sellita, a workhorse clone of the ETA 2824-2 built after ETA's patents expired, might run +8 seconds a day, and any competent watchmaker can service it for modest money. The COSC watch arrives with a certificate guaranteeing -4/+6 s/d, Geneva stripes on the rotor, and beveled bridges — lovely, but servicing may mean a trip back to the manufacturer. Neither choice is wrong; they're different bargains.",
            commonMistakes: [
              "Treating jewel count as a quality score — jewels are friction bearings, and once a design has the 17-26 it needs, extra stones are decoration",
              "Assuming 'in-house' automatically means better — a proven ébauche like the ETA 2824-2 is often more accurate per dollar and far cheaper to service",
              "Confusing 'chronometer' (a certified accurate watch) with 'chronograph' (a stopwatch function) — the words are neighbors, the meanings aren't",
            ],
            whyItMatters:
              "Movement quality is where most of a watch's real cost lives; reading grades, certifications, and finishing honestly tells you whether a price tag reflects engineering or branding.",
            summary:
              "A good movement is a graded, adjusted, adequately jeweled, honestly finished machine — and certification like COSC's -4/+6 s/d is the receipt.",
          },
          quiz: [
            {
              type: "mcq",
              question: "What average daily rate must a movement hold to earn COSC chronometer certification?",
              options: ["-20/+40 seconds", "-10/+10 seconds", "+/-1 second", "-4/+6 seconds"],
              answerIndex: 3,
              explanation:
                "COSC requires an average daily rate of -4 to +6 seconds, verified over roughly 15 days in 5 positions and at 3 temperatures.",
            },
            {
              type: "mcq",
              question: "What do the jewels in a movement actually do?",
              options: [
                "Add resale value as precious stones",
                "Serve as low-friction bearings at gear pivots",
                "Store energy alongside the mainspring",
                "Shield the movement from magnetism",
              ],
              answerIndex: 1,
              explanation:
                "They're synthetic rubies used as hard, slick bearings; a time-only automatic typically needs about 17-26 of them.",
            },
            {
              type: "mcq",
              question: "The Sellita SW200-1 is best described as...",
              options: [
                "Rolex's in-house chronograph caliber",
                "A quartz movement for dive watches",
                "A workhorse clone of the ETA 2824-2, made after ETA's patents expired",
                "A prototype silicon escapement",
              ],
              answerIndex: 2,
              explanation:
                "Sellita built the SW200-1 on the expired ETA 2824-2 design, making it one of the most common supplied movements in Swiss watches.",
            },
            {
              type: "short",
              question: "Does Côtes de Genève finishing make a watch keep better time? What is it actually for?",
              answerText:
                "No — Geneva stripes and similar decoration like perlage are aesthetic, signaling hand-finishing and care rather than improving timekeeping. Accuracy comes from grading, adjustment in multiple positions, and regulation.",
              explanation:
                "Finishing tells you about craft and cost; certification and adjustment tell you about accuracy.",
            },
          ],
          flashcards: [
            {
              front: "COSC chronometer standard",
              back: "-4/+6 seconds per day average, tested about 15 days, in 5 positions, at 3 temperatures.",
            },
            {
              front: "What jewels do",
              back: "Synthetic ruby bearings that reduce friction at pivots; roughly 17-26 is functionally plenty for a time-only watch.",
            },
            {
              front: "Ébauche / supplied movement",
              back: "A movement bought from a specialist maker (ETA 2824-2, Sellita SW200-1) — proven, cheap to service, parts everywhere.",
            },
            {
              front: "Côtes de Genève",
              back: "Decorative striping on bridges and rotors — a finishing flourish, not a performance feature.",
            },
          ],
          challenge: {
            kind: "decide",
            prompt:
              "Two watches, same $1,200 price. Watch A: a COSC-certified Sellita SW200-1 with light decoration. Watch B: an undecorated in-house caliber from a small brand, uncertified, specified at +/-10 s/d. Decide which is the better movement value for a buyer who keeps watches 10+ years, and defend your pick.",
            rubric: [
              "Weighs COSC certification (-4/+6 s/d) against an uncertified +/-10 s/d spec",
              "Considers long-term servicing cost and parts availability for ébauche vs. in-house",
              "Addresses what decoration does and doesn't signify",
              "Commits to a clear, reasoned recommendation",
            ],
            sampleAnswer:
              "For a ten-year keeper I'd take Watch A. The COSC certificate guarantees -4/+6 seconds per day while Watch B merely promises +/-10, and the Sellita's ubiquity means any independent watchmaker can service it affordably with off-the-shelf parts for decades. Watch B's in-house caliber is charming and exclusive, but a small maker's parts supply is a genuine risk ten years out, and the in-house label by itself adds no accuracy. The light decoration on A is a pleasant bonus rather than a deciding factor — finishing flatters the eye, certification protects the timekeeping.",
          },
        },
        {
          title: "Cases, Crystals & Water Resistance",
          description: "What stands between the movement and the world: crystal choices, case metals, and what those depth ratings really permit.",
          difficulty: "intermediate",
          estimatedMinutes: 10,
          lesson: {
            hook: "The caseback says 50 meters, yet the manual says don't swim with it. That's not a typo — it's the gap between a static lab test on a brand-new watch and a real wrist doing real things in real water.",
            concepts: [
              {
                term: "Crystal materials",
                definition:
                  "Sapphire (synthetic corundum, 9 on the Mohs scale) shrugs off scratches but can shatter on a hard corner hit; mineral glass (like Seiko's Hardlex) is the affordable middle ground; acrylic scratches easily but polishes clear again in minutes and almost never shatters — NASA's flight-qualified Speedmaster keeps acrylic for exactly that reason.",
              },
              {
                term: "Case materials",
                definition:
                  "316L stainless steel is the industry standard for corrosion resistance and toughness; titanium is about 40% lighter and hypoallergenic but shows scratches more readily unless hardened; bronze develops deliberate patina; gold is soft, heavy, and expensive in every sense.",
              },
              {
                term: "Water-resistance ratings, decoded",
                definition:
                  "Ratings describe static pressure on a new watch, not adventures. In practice: 30 m means splashes only; 50 m, brief swims at most; 100 m, confident swimming and snorkeling; 200 m and up (with the ISO 6425 dive standard) means actual diving. Gaskets age, so resistance is a maintenance item, not a birthright.",
              },
              {
                term: "Screw-down crown",
                definition:
                  "On dive-style watches the crown threads onto a tube and compresses a gasket, sealing the case's most vulnerable opening. It only protects when fully screwed in — and no crown or pusher should ever be operated underwater.",
              },
            ],
            example:
              "Take a 100 m field watch to the beach: swimming is fine and rinsing off sand is fine, but first check that the crown is pushed in or screwed down, because an open crown turns 100 m into roughly zero. Two summers later, have a watchmaker pressure-test it before the trip — rubber gaskets dry and flatten with age, and a cheap test beats a $300 movement rescue after salt water gets inside.",
            commonMistakes: [
              "Treating a 50 m rating as license for daily swimming — ratings reflect a brand-new watch in a static lab test, and aging gaskets, heat, and soaps steadily eat that margin",
              "Operating the crown or pushers in the water — an open crown bypasses every seal the case has",
              "Assuming sapphire is indestructible — it resists scratches brilliantly but is more brittle than acrylic and can crack or shatter on a sharp impact",
            ],
            whyItMatters:
              "Water and impacts kill more watches than bad movements do; matching crystal, case, and rating to your actual life is the cheapest insurance in horology.",
            summary:
              "Sapphire resists scratches, acrylic resists shattering, 316L steel resists nearly everything else — and a depth rating is a static promise that only holds with a closed crown and fresh gaskets.",
          },
          quiz: [
            {
              type: "mcq",
              question: "Which crystal type is the most scratch-resistant?",
              options: ["Acrylic (hesalite)", "Mineral glass", "Sapphire", "Standard window glass"],
              answerIndex: 2,
              explanation:
                "Synthetic sapphire sits at 9 on the Mohs scale — hardly anything but diamond will scratch it. Its trade-off is brittleness on sharp impacts.",
            },
            {
              type: "mcq",
              question: "In practical terms, a 50 m water-resistance rating means...",
              options: [
                "Safe for scuba diving to 50 meters",
                "Splashes and at most brief swims",
                "Safe for snorkeling and high-board diving",
                "The watch is hermetically sealed forever",
              ],
              answerIndex: 1,
              explanation:
                "Ratings are static lab figures on a new watch; 50 m translates to rain, hand-washing, and at most a brief swim — 100 m is the sensible swimming threshold.",
            },
            {
              type: "mcq",
              question: "How does a screw-down crown protect a watch?",
              options: [
                "It winds the watch automatically",
                "It magnetically locks the caseback",
                "It releases pressure during dives",
                "It threads onto a tube and compresses a gasket, sealing the crown opening",
              ],
              answerIndex: 3,
              explanation:
                "Screwing the crown down compresses its gasket against the case tube — but only when it's actually screwed in.",
            },
            {
              type: "short",
              question: "Why might a watch deliberately use an acrylic crystal instead of sapphire?",
              answerText:
                "Acrylic almost never shatters and takes impacts gracefully — it scratches easily, but scratches polish out in minutes. That toughness is why NASA's flight-qualified Speedmaster kept acrylic, and it adds a warm, domed vintage look.",
              explanation:
                "Crystal choice is a trade-off: sapphire wins on scratch resistance, acrylic wins on shatter resistance and easy refinishing.",
            },
          ],
          flashcards: [
            {
              front: "Sapphire crystal",
              back: "Synthetic corundum, Mohs 9: extremely scratch-resistant but more brittle than acrylic.",
            },
            {
              front: "Practical meaning of 100 m water resistance",
              back: "Swimming and snorkeling are fine (crown closed, gaskets healthy); it is not an invitation to dive to 100 m.",
            },
            {
              front: "316L stainless steel",
              back: "The industry-standard case alloy: corrosion-resistant, tough, and friendly to most skin.",
            },
            {
              front: "Screw-down crown rule",
              back: "It only seals when fully screwed in — and never operate any crown or pusher underwater.",
            },
          ],
          challenge: {
            kind: "apply",
            prompt:
              "A friend is choosing one daily watch for a life that includes pool swims twice a week, weekend rock scrambling, and a desk job. Specify the crystal, case material, minimum water-resistance rating, and crown type you'd recommend, and justify each choice against their routine.",
            rubric: [
              "Recommends an appropriate rating (100 m or more) with correct practical reasoning",
              "Chooses a crystal with a defensible scratch/shatter trade-off for rock scrambling",
              "Picks a sensible case material and explains why",
              "Mentions crown discipline and/or gasket maintenance",
            ],
            sampleAnswer:
              "For twice-weekly pool sessions I'd set the floor at 100 m of water resistance with a screw-down crown, since 100 m is the realistic swimming threshold and the screw-down crown seals the case's weakest point. Rock scrambling argues for sapphire: scrapes against stone are exactly what Mohs-9 corundum ignores, and the shatter risk from a graze is small compared to the certainty of scratches. A 316L steel case takes the abuse and shrugs off pool chemicals, with titanium as a fine upgrade if weight bothers them at the desk. The standing orders: crown screwed down before water, never adjusted in it, and a pressure test every couple of years because gaskets age quietly.",
          },
        },
        {
          title: "Accuracy, Regulation & Service",
          description: "Set honest accuracy expectations, learn what nudges a rate off course, and know when your watch needs a spa day.",
          difficulty: "intermediate",
          estimatedMinutes: 11,
          lesson: {
            hook: "Your $400 mechanical loses 9 seconds a day while a $40 quartz loses 9 seconds a month — and that's normal. Mechanical accuracy is a game of consistency and care, not perfection.",
            concepts: [
              {
                term: "Realistic expectations",
                definition:
                  "A healthy mechanical typically runs within about +/-10 seconds per day; COSC chronometers promise -4/+6; Rolex's in-house Superlative standard is +/-2. What matters most is a consistent rate — a watch that gains exactly 5 seconds every day is easy to live with.",
              },
              {
                term: "Positional variance",
                definition:
                  "Gravity drags on the balance differently dial-up versus crown-down, so the rate shifts with position — it's why chronometers are adjusted in multiple positions. You can exploit it: if your watch gains during the day, rest it overnight in a position that loses a little and let the nightstand regulate it for free.",
              },
              {
                term: "Magnetism",
                definition:
                  "The mechanical watch's quietest enemy. A magnetized hairspring's coils can stick together, effectively shortening the spring and sending the watch minutes fast per day. Sources are everywhere — speakers, laptops, tablet covers, magnetic clasps. The cure is a cheap demagnetizer and ten seconds; modern silicon or Nivachron hairsprings barely care at all.",
              },
              {
                term: "Service intervals",
                definition:
                  "Over years the movement's oils dry, migrate, and thicken; friction climbs, the balance's swing (its amplitude) sags, and unlubricated pivots begin grinding themselves away. That's why makers suggest a service roughly every 5-7 years — a few hundred dollars of prevention against a much pricier rebuild.",
              },
            ],
            example:
              "A watch suddenly runs 3 minutes fast per day after a week parked next to a Bluetooth speaker. The watchmaker checks it on a timegrapher, sees the wild gain, passes it through a demagnetizer, and ten seconds later it's back to +6 a day — no parts, no disassembly. Compare that with the same watch left unserviced for a decade: amplitude sagging from a healthy 270-plus degrees toward 200, oils gone gummy, and now it needs a full strip-down instead of a ten-second fix.",
            commonMistakes: [
              "Comparing a mechanical to phone time and panicking over seconds — judge it over a full week and look for consistency, not perfection",
              "Blaming the watch when magnetism is the culprit — a sudden dramatic gain of minutes per day is the classic magnetization signature, fixed in seconds with a demagnetizer",
              "Skipping service until the watch stops — by then dry pivots may have worn, turning a routine clean-and-oil into a parts-replacement bill",
            ],
            whyItMatters:
              "Knowing what's normal (a consistent few seconds a day), what's fixable in seconds (magnetism), and what's preventable (wear from dried oils) saves you money and saves your watch.",
            summary:
              "Expect a consistent few seconds a day, mind positions and magnets, and give the movement fresh oil every 5-7 years before friction does permanent work.",
          },
          quiz: [
            {
              type: "mcq",
              question: "Your mechanical watch suddenly starts gaining 3 minutes per day. The most likely cause is...",
              options: [
                "The mainspring is overwound",
                "The hairspring is magnetized and its coils are sticking",
                "The power reserve has grown too long",
                "The jewels have worn out",
              ],
              answerIndex: 1,
              explanation:
                "A dramatic sudden gain is the classic sign of magnetization: stuck hairspring coils effectively shorten the spring, speeding the balance. A demagnetizer fixes it in seconds.",
            },
            {
              type: "mcq",
              question: "Why do watchmakers recommend a service roughly every 5-7 years?",
              options: [
                "The mainspring legally expires",
                "The jewels need replacing on a schedule",
                "Water resistance improves with disassembly",
                "Lubricants dry and migrate, raising friction and wearing pivots",
              ],
              answerIndex: 3,
              explanation:
                "Oils degrade over years; running dry raises friction, drops amplitude, and grinds parts that fresh lubrication would have protected.",
            },
            {
              type: "mcq",
              question: "Why can the same watch run at different rates dial-up versus crown-down?",
              options: [
                "Gravity affects the balance differently in each position",
                "The date wheel shifts weight around the dial",
                "The mainspring only works horizontally",
                "Light pressure changes the hairspring's length",
              ],
              answerIndex: 0,
              explanation:
                "Positional variance comes from gravity's changing influence on the balance and its pivots — which is exactly why chronometers are adjusted in multiple positions.",
            },
            {
              type: "short",
              question: "Your watch gains about 6 seconds every day, very consistently. Is this a problem, and can you do anything without opening the case?",
              answerText:
                "That's healthy behavior for a mechanical — consistency matters more than the raw number. You can rest it overnight in a position that loses slightly (found by a few nights of trial), letting positional variance cancel part of the daily gain.",
              explanation:
                "A steady +6 s/d is within normal range, and nightstand regulation is the time-honored free fix.",
            },
          ],
          flashcards: [
            {
              front: "Normal accuracy for a healthy mechanical",
              back: "Within roughly +/-10 s/d; COSC chronometers hold -4/+6; consistency beats the raw number.",
            },
            {
              front: "Signature symptom of magnetization",
              back: "A sudden dramatic gain (even minutes per day) from stuck hairspring coils; cured in seconds with a demagnetizer.",
            },
            {
              front: "Why oils matter",
              back: "Dried, migrated lubricants raise friction, sag amplitude, and let pivots wear — the core reason for 5-7 year service intervals.",
            },
            {
              front: "Nightstand regulation",
              back: "Resting the watch overnight in a position whose rate offsets its daytime drift — free, watchmaker-approved tuning.",
            },
          ],
          challenge: {
            kind: "solve",
            prompt:
              "Diagnose this case: a 4-year-old automatic kept +5 s/d for years, then overnight began gaining 2-3 minutes per day. The owner recently bought a laptop sleeve with magnetic closures. Walk through your diagnosis, the test or tool you'd use, the fix, and how you'd confirm the cure.",
            rubric: [
              "Identifies magnetization as the prime suspect and links it to the magnetic sleeve",
              "Names a sensible check (timegrapher reading, watchmaker check, or compass-needle test)",
              "Prescribes demagnetization as the fix rather than a full service",
              "Describes confirming the rate afterward over hours or days",
            ],
            sampleAnswer:
              "A sudden jump from +5 seconds to multiple minutes per day is the textbook signature of a magnetized hairspring, and the new magnetic laptop sleeve is the smoking gun. I'd confirm on a timegrapher, where a magnetized movement shows a huge erratic gain — a compass needle twitching near the watch is the home version of the same test. The fix is a pass through an inexpensive demagnetizer: ten seconds, no disassembly, no parts. Afterward I'd re-check the timegrapher trace and track the rate against a reference for a few days, expecting it to settle near its old +5, and I'd politely suggest the watch and the sleeve stop sharing a bag.",
          },
        },
      ],
    },
    {
      title: "Collecting Wisely",
      nodes: [
        {
          title: "Buying Your First Mechanical Watch",
          description: "Navigate budget tiers, gray-market trade-offs, and fake-avoidance to land a first watch you'll actually keep.",
          difficulty: "intermediate",
          estimatedMinutes: 11,
          lesson: {
            hook: "Your first mechanical watch is rarely your last, but it sets the tone — and the good news is that about $200 now buys a watch with a genuinely respectable movement inside.",
            concepts: [
              {
                term: "Entry tier (roughly $150-400)",
                definition:
                  "Seiko 5 Sports (4R36/NH36 movements) and Orient (in-house calibers in the Bambino and Kamasu) dominate here: honest, durable automatics, loosely specified on paper but usually running well, with decades of parts support behind them.",
              },
              {
                term: "Mid tier (roughly $400-1,000)",
                definition:
                  "Hamilton's Khaki Field Mechanical (an 80-hour hand-wound) and Tissot's PRX Powermatic 80 headline the Swiss value zone: better finishing, sapphire crystals, long power reserves, and real heritage without luxury pricing.",
              },
              {
                term: "Authorized dealer vs. gray market",
                definition:
                  "Authorized dealers (ADs) give the full manufacturer warranty at close to full price; gray-market dealers sell genuine, unworn watches sourced outside official channels at 20-40% discounts, with the manufacturer warranty replaced by the dealer's own. Both are legitimate — they're different bargains.",
              },
              {
                term: "Value retention reality",
                definition:
                  "Most new watches lose 30-50% of retail the moment they leave the store, and only a handful of hyped models (certain Rolex, Patek Philippe, and Audemars Piguet sports pieces) resist that. Buy your first watch as a thing to wear, not an asset.",
              },
            ],
            example:
              "A $300 budget lands a Seiko 5 Sports or an Orient Kamasu — real automatic movements, 100 m water resistance, nothing to apologize for. Around $600, the Hamilton Khaki Field Mechanical offers the daily winding ritual in a field-watch classic, and near $700 the Tissot PRX Powermatic 80 adds Swiss finishing with an 80-hour reserve. Compare that with buying the PRX gray at a steep discount: you save real money, but warranty claims go to the gray dealer rather than to Tissot.",
            commonMistakes: [
              "Buying for imagined resale value — first watches are for learning your taste, and almost everything depreciates 30-50% out the gate",
              "Assuming gray market means fake — gray watches are genuine; what you trade away is the manufacturer warranty, not authenticity",
              "Trusting a deal dramatically below market from an unknown seller — modern 'superfakes' are convincing, so buy the seller as much as the watch",
            ],
            whyItMatters:
              "First-watch mistakes are usually wallet mistakes — overpaying for hype, panic-selling at a loss, or buying a fake — and every one of them is avoidable with thirty minutes of homework.",
            summary:
              "Start with proven entry pieces (Seiko, Orient) or mid-tier Swiss (Hamilton, Tissot), weigh AD warranty against gray discount with open eyes, verify sellers, and buy to wear rather than to invest.",
          },
          quiz: [
            {
              type: "mcq",
              question: "What is the main trade-off when buying from the gray market instead of an authorized dealer?",
              options: [
                "You give up the manufacturer warranty in exchange for a 20-40% discount",
                "Gray-market watches are replicas",
                "Gray-market watches can't ever be serviced",
                "Gray dealers only sell used watches",
              ],
              answerIndex: 0,
              explanation:
                "Gray watches are genuine and typically unworn, sold outside official channels at real discounts — backed by the dealer's own warranty rather than the brand's.",
            },
            {
              type: "mcq",
              question: "Which pairing correctly matches brands to the entry tier (roughly $150-400)?",
              options: [
                "Rolex and Omega",
                "Hamilton and Longines",
                "Seiko and Orient",
                "Patek Philippe and Audemars Piguet",
              ],
              answerIndex: 2,
              explanation:
                "Seiko 5 Sports and Orient models anchor the entry tier with honest automatic movements; Hamilton and Tissot occupy the Swiss mid tier.",
            },
            {
              type: "mcq",
              question: "What happens to most new watches' value immediately after retail purchase?",
              options: [
                "It rises about 10% per year",
                "It stays at retail for a decade",
                "It drops roughly 30-50%",
                "It doubles if you keep the box",
              ],
              answerIndex: 2,
              explanation:
                "Immediate 30-50% depreciation is the norm; only a few hyped sports models from Rolex, Patek, and AP resist it.",
            },
            {
              type: "short",
              question: "What is the single best defense against accidentally buying a fake watch?",
              answerText:
                "Buy the seller, not just the watch: stick to reputable authorized or established gray and pre-owned dealers with real return policies. A price dramatically below market from an unknown seller is the loudest red flag there is.",
              explanation:
                "Modern superfakes can fool a quick inspection, so seller reputation and recourse matter more than eyeballing the dial.",
            },
          ],
          flashcards: [
            {
              front: "Entry-tier standouts",
              back: "Seiko 5 Sports (4R36/NH36) and Orient (in-house calibers) — honest automatics from about $150-400.",
            },
            {
              front: "Mid-tier Swiss value",
              back: "Hamilton Khaki Field Mechanical and Tissot PRX Powermatic 80 — sapphire crystals, long reserves, roughly $500-700.",
            },
            {
              front: "Gray-market deal in one line",
              back: "A genuine watch at 20-40% off, with the dealer's warranty instead of the manufacturer's.",
            },
            {
              front: "First-watch golden rule",
              back: "Buy to wear, not to invest — most watches shed 30-50% of retail immediately.",
            },
          ],
          challenge: {
            kind: "decide",
            prompt:
              "A friend has $650, wants one mechanical watch for office wear and weekend swims, and is torn between: a new Tissot PRX Powermatic 80 from an AD at $700 (slightly over budget), the same watch gray market at $560, and a used Rolex listed at $640 that seems too good to be true. Make the call and justify it across warranty, risk, fit for use, and budget.",
            rubric: [
              "Immediately flags the $640 Rolex as a near-certain fake or scam",
              "Accurately weighs AD warranty against the gray-market discount",
              "Checks fit for use (water resistance for swimming, office-appropriate style)",
              "Lands on a defensible final recommendation within or near budget",
            ],
            sampleAnswer:
              "First, the $640 Rolex is a trap — genuine used sports Rolexes trade for many multiples of that, so a price this low signals a superfake or a scam, full stop. The real decision is AD versus gray for the PRX Powermatic 80, which fits the brief beautifully: 100 m water resistance for swim days and a dressy integrated-bracelet look for the office. At $560 gray, my friend stays under budget and saves $140, accepting the dealer's warranty instead of Tissot's — a reasonable trade on a proven, easily serviced movement. If warranty peace of mind genuinely matters more to them than $140, stretching to the AD is defensible; I'd take the gray deal and put the savings toward a second strap.",
          },
        },
        {
          title: "Care, Storage & The Long Game",
          description: "Daily habits, smart storage, service economics, and a collecting philosophy that survives contact with the market.",
          difficulty: "advanced",
          estimatedMinutes: 12,
          lesson: {
            hook: "A mechanical watch can outlive you — plenty of 1960s pieces still tick happily — but only if its owners master a few quiet habits and resist a few loud myths.",
            concepts: [
              {
                term: "Daily handling habits",
                definition:
                  "Wind manual watches at a similar time each day to the firm stop; screw crowns back down after setting; keep date quicksetting out of the 9 pm-3 am danger zone; and take the watch off your wrist to wind, so you don't load the stem sideways.",
              },
              {
                term: "Watch winders, honestly",
                definition:
                  "A winder keeps an automatic running while unworn. It's genuinely useful for perpetual calendars and other annoying-to-set complications; for a simple three-hander it's mostly furniture — letting a watch stop is completely harmless, and modern synthetic oils don't need constant motion to stay distributed.",
              },
              {
                term: "Storage & environment",
                definition:
                  "Store watches dry, cushioned, and away from magnets — speakers, tablet covers, even a storage box's own magnetic clasp can be culprits. Keep boxes and papers, which meaningfully help resale. Some collectors give stored watches an occasional wind; think of it as good housekeeping, not a requirement.",
              },
              {
                term: "Service economics",
                definition:
                  "Service costs scale with the movement, not the watch's price tag: a $250 Seiko's full service can cost more than a brand-new NH35 movement (often under $50), making a swap the rational fix; an heirloom or luxury piece deserves a qualified watchmaker, genuine parts, and a pressure test afterward. Decide with arithmetic, not guilt.",
              },
            ],
            example:
              "Consider two watches that sat in a drawer for five years. The $200 Seiko diver stopped long ago; when it finally gets cranky, the smart move is a sub-$50 NH35 swap rather than a $250 service. The $4,000 chronograph beside it goes to a proper watchmaker every six years or so — strip, clean, fresh oils, new gaskets, pressure test — because dried lubricants quietly chew pivots, and on that movement the parts cost real money. Same drawer, opposite economics, both correct.",
            commonMistakes: [
              "Buying a winder for every watch — simple automatics suffer nothing by stopping, and a winder adds only convenience for complicated pieces",
              "Treating watches as investments — after the 2022 hype bubble deflated, the lesson stands: most pieces depreciate, selling costs eat another 10-20%, and the dependable return is the joy of wearing them",
              "Tossing boxes and papers — provenance is real money at resale time and the difference between an easy sale and a suspicious one",
            ],
            whyItMatters:
              "Care habits compound exactly like neglect does: the collector who stores smart, services on evidence, and buys for love ends up with watches — and finances — in better shape after a decade.",
            summary:
              "Handle gently, store dry and away from magnets, let simple watches sleep, service by arithmetic and evidence, and collect for joy — appreciation is a bonus, never the plan.",
          },
          quiz: [
            {
              type: "mcq",
              question: "For a simple three-hand automatic you wear occasionally, a watch winder is...",
              options: [
                "Essential to keep the oils from settling",
                "Required by most warranties",
                "Mostly unnecessary — letting the watch stop is harmless",
                "Dangerous, because it overwinds the spring",
              ],
              answerIndex: 2,
              explanation:
                "Modern synthetic oils don't need constant motion, and the slipping bridle prevents overwinding anyway; winders earn their keep mainly with hard-to-set complications.",
            },
            {
              type: "mcq",
              question: "Your $250 Seiko with an NH35 movement gets a $250 full-service quote. The pragmatic move is usually...",
              options: [
                "Pay for the service — always service",
                "Replace the NH35 movement, which often costs under $50",
                "Sell the watch for parts immediately",
                "Run it dry until it stops for good",
              ],
              answerIndex: 1,
              explanation:
                "Service economics scale with the movement: a fresh NH35 costs a fraction of labor-intensive servicing, making a swap the rational fix on budget watches.",
            },
            {
              type: "mcq",
              question: "Why should you take a watch off your wrist before winding the crown?",
              options: [
                "Body heat expands the mainspring",
                "The rotor locks while the watch is worn",
                "Winding on-wrist puts sideways stress on the stem",
                "It voids the water resistance otherwise",
              ],
              answerIndex: 2,
              explanation:
                "Winding at the awkward on-wrist angle loads the stem laterally; off the wrist you wind straight, which the stem and its bearings prefer.",
            },
            {
              type: "short",
              question: "A collector says their watch collection is their retirement plan. What is the realistic counterpoint?",
              answerText:
                "Most watches depreciate 30-50% from retail, selling costs eat another 10-20%, and the 2022 correction showed even hyped models can fall hard. Collect for the joy of the objects and treat any appreciation as a bonus, not a plan.",
              explanation:
                "The investment framing fails for most pieces once depreciation, fees, and market cycles are counted honestly.",
            },
          ],
          flashcards: [
            {
              front: "When a winder actually makes sense",
              back: "For perpetual calendars and fiddly complications; simple automatics lose nothing by stopping.",
            },
            {
              front: "Service-or-swap math",
              back: "If a fresh movement (e.g., an NH35, often under $50) costs less than the service, swapping is the rational fix on budget watches.",
            },
            {
              front: "Storage essentials",
              back: "Dry, cushioned, away from magnets; keep boxes and papers for resale credibility.",
            },
            {
              front: "The collector's golden rule",
              back: "Buy what you love and wear it — depreciation, fees, and market cycles make 'investment' the wrong reason.",
            },
          ],
          challenge: {
            kind: "explain",
            prompt:
              "Write the 'owner's philosophy' you'd hand a friend who just bought their third watch: explain how to think about winders, storage, service timing, and the buy-what-you-love principle — and why each piece of advice is grounded in mechanics or market reality rather than folklore.",
            rubric: [
              "Gives accurate winder guidance tied to complications vs. simple watches",
              "Covers storage, including magnetism and keeping boxes and papers",
              "Explains service timing with the oil-degradation rationale (and swap economics where apt)",
              "Articulates the buy-for-love principle against the investment myth with realistic numbers",
            ],
            sampleAnswer:
              "Let simple watches sleep — stopping harms nothing, and a winder is a convenience for perpetual calendars, not a health device, because modern oils don't need motion to stay put. Store everything dry and away from magnets, and hoard your boxes and papers, since provenance converts directly into resale money. Service on evidence and arithmetic: oils degrade over 5-7 years and dry pivots wear, so the heirloom goes to a proper watchmaker while the budget Seiko often deserves a sub-$50 movement swap instead of a $250 service. Finally, buy what you love and wear it; with 30-50% retail depreciation, 10-20% selling costs, and a market that corrected hard after 2022, joy is the only return you can actually count on.",
          },
        },
      ],
    },
  ],
};
