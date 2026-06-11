import type { TopicPack } from "../types";

export const fitnessPack: TopicPack = {
  id: "fitness-nutrition",
  title: "Fitness & Nutrition Foundations",
  topic: "Fitness and Nutrition",
  emoji: "💪",
  description:
    "The evidence-based core of getting stronger, leaner, and healthier — energy balance, smart eating, training that actually progresses, and habits that survive a bad week.",
  matchers: [
    "fitness",
    "nutrition",
    "workout",
    "exercise",
    "gym",
    "fitness and nutrition",
    "get fit",
    "strength training",
  ],
  sections: [
    {
      title: "Energy & Eating",
      nodes: [
        {
          title: "Calories & Energy Balance: The Non-Negotiable Math",
          description:
            "Why every diet that works, works for the same reason — and how your body actually spends energy.",
          difficulty: "beginner",
          estimatedMinutes: 10,
          lesson: {
            hook: "Keto, fasting, paleo, juice cleanses — when any of them work, they all work by the same boring mechanism underneath. Learn that mechanism once and you can never be fooled by a diet trend again.",
            concepts: [
              {
                term: "Energy balance (CICO)",
                definition:
                  "Calories in vs calories out. Eat fewer calories than you burn over time and you lose weight; eat more and you gain. Every effective diet, however exotic its branding, manipulates this equation.",
              },
              {
                term: "TDEE and BMR",
                definition:
                  "TDEE (total daily energy expenditure) is everything you burn in a day. Its biggest slice is BMR (basal metabolic rate) — the energy spent just keeping you alive — typically around 60-70% of the total for most people.",
              },
              {
                term: "NEAT and TEF",
                definition:
                  "NEAT (non-exercise activity thermogenesis) is all movement that isn't exercise — walking, chores, fidgeting — and varies by hundreds of calories between people. TEF (thermic effect of food) is the cost of digestion, roughly 10% of intake, with protein costing the most to process.",
              },
              {
                term: "A sensible deficit or surplus",
                definition:
                  "For fat loss, eat about 300-500 kcal below TDEE, which yields roughly 0.25-0.5 kg (0.5-1 lb) per week. For muscle gain, a similar-sized surplus works. Bigger swings mostly buy you hunger, fatigue, and quitting.",
              },
            ],
            example:
              "Maya's TDEE is about 2,200 kcal. She eats around 1,800 kcal a day — a 400 kcal deficit — which adds up to roughly 2,800 kcal a week, or about 0.35 kg (0.8 lb) of fat loss. No banned foods, no detox tea, just arithmetic applied patiently. Six months later that patient math is 8-9 kg.",
            commonMistakes: [
              "Eating back exercise calories based on what the treadmill or watch claims — devices routinely overestimate burn, quietly erasing the deficit",
              "Slashing intake to 1,000-1,200 kcal for fast results, then rebounding when hunger and fatigue win (they always do)",
              "Forgetting the calories that don't feel like eating: cooking oil, lattes, splashes of juice, weekend drinks, and bites while cooking",
            ],
            whyItMatters:
              "Energy balance is the foundation every other nutrition decision sits on. Once you understand it, you can evaluate any diet claim in ten seconds instead of losing six months to it.",
            summary:
              "Weight change is governed by calories in vs calories out, your TDEE is built from BMR, NEAT, TEF, and exercise, and a modest 300-500 kcal daily deficit or surplus is the sustainable way to move it.",
          },
          quiz: [
            {
              type: "mcq",
              question:
                "Which component typically makes up the largest share of your total daily energy expenditure?",
              options: [
                "Exercise workouts",
                "BMR — the energy cost of staying alive",
                "TEF — the cost of digesting food",
                "NEAT — fidgeting and daily movement",
              ],
              answerIndex: 1,
              explanation:
                "BMR is usually around 60-70% of TDEE. Workouts matter, but they're a smaller slice than most people assume — which is why you can't out-train a careless diet.",
            },
            {
              type: "mcq",
              question: "What is a sensible daily calorie deficit for sustainable fat loss?",
              options: [
                "1,000-1,500 kcal, to see results fast",
                "50-100 kcal, to be safe",
                "300-500 kcal below your TDEE",
                "Zero — just eat clean foods",
              ],
              answerIndex: 2,
              explanation:
                "A 300-500 kcal deficit produces roughly 0.25-0.5 kg per week — fast enough to see progress, gentle enough that hunger doesn't sabotage you. 'Clean' foods still count toward energy balance.",
            },
            {
              type: "mcq",
              question: "What does NEAT stand for, and what does it include?",
              options: [
                "Non-exercise activity thermogenesis — walking, chores, fidgeting",
                "Net energy after training — calories left post-workout",
                "Nutrient-enhanced absorption timing — when you eat",
                "Normal eating adjustment threshold — your hunger set point",
              ],
              answerIndex: 0,
              explanation:
                "NEAT is all the movement that isn't formal exercise. It varies by hundreds of calories between individuals, which is one reason two people on identical diets get different results.",
            },
            {
              type: "short",
              question:
                "Why does a very aggressive deficit (say, eating 1,000 kcal a day) usually backfire?",
              answerText:
                "Extreme deficits create intense hunger and fatigue, increase muscle loss, and are nearly impossible to sustain, so people rebound and regain the weight. A moderate 300-500 kcal deficit is slower but actually gets finished.",
              explanation:
                "The best deficit isn't the biggest one — it's the one you can still be running three months from now.",
            },
          ],
          flashcards: [
            {
              front: "What are the four components of TDEE?",
              back: "BMR (basal metabolic rate, ~60-70%), NEAT (non-exercise movement), TEF (digestion, ~10% of intake), and exercise activity.",
            },
            {
              front: "Sensible daily deficit for fat loss?",
              back: "About 300-500 kcal below TDEE — roughly 0.25-0.5 kg (0.5-1 lb) lost per week.",
            },
            {
              front: "What is NEAT?",
              back: "Non-exercise activity thermogenesis: walking, chores, fidgeting — everyday movement that can differ by hundreds of kcal between people.",
            },
            {
              front: "Why do all effective diets work?",
              back: "They all create a calorie deficit. The branding differs; the mechanism (energy balance) is the same.",
            },
          ],
          challenge: {
            kind: "solve",
            prompt:
              "Your friend Jordan has a TDEE of about 2,600 kcal and wants to lose fat. He's planning to eat 1,200 kcal a day 'to get it over with.' Work out a better daily calorie target, estimate the weekly rate of loss it should produce, and explain to Jordan why your plan beats his.",
            rubric: [
              "Sets a target intake roughly 300-500 kcal below TDEE (about 2,100-2,300 kcal)",
              "Correctly estimates the resulting rate at roughly 0.25-0.5 kg (0.5-1 lb) per week",
              "Explains why the 1,200 kcal plan fails: hunger, fatigue, muscle loss, and rebound",
              "Frames sustainability and adherence as the deciding factor, not speed",
            ],
            sampleAnswer:
              "Jordan should eat around 2,200 kcal a day — a 400 kcal deficit. That works out to about 2,800 kcal a week, or roughly 0.35 kg (0.8 lb) of fat loss, which compounds to serious change over a few months. His 1,200 kcal plan is a 1,400 kcal daily deficit, which would trigger brutal hunger, drain his training, cost him muscle, and almost certainly end in a rebound. The moderate plan looks slower on paper but it's the one that actually reaches the finish line.",
          },
        },
        {
          title: "Protein, Carbs & Fat: What Each Actually Does",
          description:
            "The three macronutrients, their real jobs in your body, and why demonizing any one of them is a mistake.",
          difficulty: "beginner",
          estimatedMinutes: 10,
          lesson: {
            hook: "Every few years a new villain gets blamed for the world's waistlines — fat in the 90s, carbs today. The truth is calmer and far more useful: each macronutrient has a job, and your body wants all three done.",
            concepts: [
              {
                term: "Macronutrient energy: 4/4/9",
                definition:
                  "Protein and carbohydrate each provide 4 kcal per gram; fat provides 9. (Alcohol sneaks in at 7.) This is why fatty foods are calorie-dense and why a 'little' oil adds up fast.",
              },
              {
                term: "Protein",
                definition:
                  "The raw material for building and repairing muscle, and the most filling macro per calorie. Adults who train do best around 1.6-2.2 g per kg of body weight per day, spread across meals.",
              },
              {
                term: "Carbohydrates and fiber",
                definition:
                  "Carbs are your body's preferred fuel for hard training, stored in muscle as glycogen. Fiber — found in whole grains, beans, fruit, and vegetables — supports fullness, digestion, and heart health; aim for roughly 25-38 g a day.",
              },
              {
                term: "Fat",
                definition:
                  "Essential for hormone production, absorbing vitamins A, D, E, and K, and building cell membranes. Going extremely low-fat (under about 20% of calories) for long stretches can disrupt hormones — fat is a teammate, not an enemy.",
              },
            ],
            example:
              "A 70 kg lifter aiming for 1.8 g/kg needs about 126 g of protein a day — say, eggs at breakfast, a chicken and rice bowl at lunch, Greek yogurt as a snack, and salmon at dinner. Now check the math on one meal: 40 g protein, 50 g carbs, and 15 g fat comes to 40x4 + 50x4 + 15x9 = 495 kcal. Once you can run that calculation, food labels stop being mysterious.",
            commonMistakes: [
              "Panicking when carbs return after a low-carb stint and the scale jumps — that's glycogen and water (each gram of glycogen stores about 3 g of water), not fat regained",
              "Cutting fat near zero to 'save calories' and ending up with low energy, dull skin, and disrupted hormones",
              "Assuming a protein bar or sprinkle of nuts covers protein needs — most people who train need a palm-sized portion at every meal to reach 1.6-2.2 g/kg",
            ],
            whyItMatters:
              "When you know what each macro does, you stop fearing food groups and start allocating them deliberately — protein for muscle, carbs for training fuel, fat for hormones — which is exactly how dietitians plan, minus the fads.",
            summary:
              "Protein (4 kcal/g) builds and repairs, carbs (4 kcal/g) fuel training and bring fiber, fat (9 kcal/g) runs your hormones — and no single macro is the secret villain or hero of fat loss.",
          },
          quiz: [
            {
              type: "mcq",
              question: "How many calories are in one gram of fat?",
              options: ["4 kcal", "5 kcal", "7 kcal", "9 kcal"],
              answerIndex: 3,
              explanation:
                "Fat is 9 kcal per gram — more than double protein and carbs at 4 each. That density is why oils and butter move the calorie needle so quickly. (Alcohol, the unofficial fourth macro, is 7.)",
            },
            {
              type: "mcq",
              question:
                "What daily protein intake is recommended for adults who train regularly?",
              options: [
                "0.3-0.5 g per kg of body weight",
                "1.6-2.2 g per kg of body weight",
                "4-5 g per kg of body weight",
                "There is no benefit above the bare minimum",
              ],
              answerIndex: 1,
              explanation:
                "Research on training adults converges on roughly 1.6-2.2 g/kg per day. Below that, muscle building is limited; far above it, the extra mostly just becomes expensive calories.",
            },
            {
              type: "mcq",
              question:
                "Someone starts a keto diet and loses 3 kg in the first week. What explains most of that drop?",
              options: [
                "Three kilograms of body fat burned",
                "Muscle loss from missing carbs",
                "Lost glycogen and the water stored with it",
                "Ketones physically weigh less than glucose",
              ],
              answerIndex: 2,
              explanation:
                "Cutting carbs empties glycogen stores, and each gram of glycogen holds about 3 g of water. The scale plummets, but it's mostly water — actual fat loss still depends on the calorie deficit.",
            },
            {
              type: "short",
              question:
                "Why isn't going extremely low-carb (or extremely low-fat) a magic shortcut for fat loss?",
              answerText:
                "Fat loss is driven by the calorie deficit, not by which macro you cut — low-carb's dramatic first week is mostly water and glycogen. The best split is the one you can stick to while keeping protein high and meeting your body's needs.",
              explanation:
                "Controlled studies matching calories and protein find similar fat loss across low-carb and low-fat diets. Adherence, not macro villainy, decides the winner.",
            },
          ],
          flashcards: [
            {
              front: "Calories per gram: protein / carbs / fat",
              back: "4 / 4 / 9 kcal per gram (and alcohol is 7).",
            },
            {
              front: "Daily protein target for training adults",
              back: "About 1.6-2.2 g per kg of body weight, spread across meals.",
            },
            {
              front: "Why does the scale drop fast in week one of low-carb?",
              back: "Glycogen depletion — each gram of glycogen stores ~3 g of water. It's water weight, not extra fat loss.",
            },
            {
              front: "Three key jobs of dietary fat",
              back: "Hormone production, absorbing vitamins A/D/E/K, and building cell membranes.",
            },
          ],
          challenge: {
            kind: "compare",
            prompt:
              "Two friends are arguing: one swears low-carb is the only way to lose fat, the other says low-fat is the answer. Compare the two approaches — what actually drives fat loss in each, what the early scale changes mean, and what each diet risks if taken to extremes. Then say what you'd actually recommend and why.",
            rubric: [
              "Identifies the calorie deficit as the real driver of fat loss in both approaches",
              "Explains low-carb's rapid early drop as glycogen and water, not extra fat loss",
              "Names a genuine risk of each extreme (e.g., very low fat disrupting hormones, very low carb hurting hard training and adherence)",
              "Concludes with an adherence-based recommendation that keeps protein around 1.6-2.2 g/kg",
            ],
            sampleAnswer:
              "Both diets work only when they create a calorie deficit — neither has a metabolic cheat code. Low-carb looks more impressive in week one because emptying glycogen sheds water (about 3 g per gram of glycogen), but matched for calories and protein, fat loss evens out. Taken to extremes, very low fat can disrupt hormones and vitamin absorption, while very low carb can flatten high-intensity training and make social eating miserable. I'd recommend whichever pattern the person can sustain for months, anchored on 1.6-2.2 g/kg of protein, with the carb-fat split set by preference. The diet you can live with beats the diet you can brag about.",
          },
        },
        {
          title: "Building Plates, Not Diets",
          description:
            "A simple meal-building formula that delivers protein, fullness, and flexibility without a rulebook.",
          difficulty: "beginner",
          estimatedMinutes: 8,
          lesson: {
            hook: "You don't need a 30-day plan with laminated recipes — you need a way to look at any plate, anywhere, and assemble a good meal in ten seconds. That skill survives restaurants, travel, and Tuesdays when everything goes sideways.",
            concepts: [
              {
                term: "The protein anchor",
                definition:
                  "Start every meal by choosing the protein: chicken, fish, eggs, Greek yogurt, tofu, beans. Aim for 25-40 g per meal — it protects muscle, and it's the most satiating macro, so the rest of the plate has less work to do.",
              },
              {
                term: "Satiety per calorie",
                definition:
                  "Foods high in protein, fiber, and water — vegetables, fruit, potatoes, lean meats, oats — fill you up for relatively few calories. Calorie-dense, low-volume foods (pastries, chips, oils) do the opposite, which is why 500 kcal can feel like a feast or a snack.",
              },
              {
                term: "Smart carbs",
                definition:
                  "Whole grains, beans, fruit, and potatoes bring fiber and steady energy alongside their carbs. A fist-sized portion is a reasonable default, nudged up on hard training days and down on couch days.",
              },
              {
                term: "80/20 flexibility",
                definition:
                  "Build roughly 80% of your intake from whole, minimally processed foods and let about 20% be pure enjoyment — pizza night, birthday cake, the good ice cream. Planned flexibility prevents the restrict-then-binge spiral that perfectionism causes.",
              },
            ],
            example:
              "Dinner, built in ten seconds: grilled salmon (the anchor), half the plate roasted broccoli and peppers, a fist of rice, and a drizzle of olive oil — about 600 kcal with 40 g of protein, and you leave the table genuinely full. Compare that to 600 kcal of delivery fries that vanish in six minutes and leave you hunting the fridge by nine. Same calories, completely different evening.",
            commonMistakes: [
              "Labeling foods 'good' and 'bad,' then treating one cookie as proof the day is ruined — and finishing the whole sleeve since you've 'already failed'",
              "Drinking a meal's worth of calories in smoothies, lattes, and soda, which barely register with your fullness signals",
              "Building meals around carbs alone (a bowl of plain pasta), then grazing all evening because the missing protein never switched hunger off",
            ],
            whyItMatters:
              "Diets end — that's literally their design — but plate-building is a skill that works at every restaurant, holiday, and grocery store for the rest of your life. Skills compound; meal plans expire.",
            summary:
              "Anchor each meal with 25-40 g of protein, fill out the plate with high-volume plants and a fist of smart carbs, and keep about 20% of your intake flexible so the whole system survives real life.",
          },
          quiz: [
            {
              type: "mcq",
              question: "What should you choose first when building a meal?",
              options: [
                "The protein source — about 25-40 g worth",
                "The dessert, so you can plan around it",
                "The carb, since it's the biggest energy source",
                "The beverage, to set the calorie budget",
              ],
              answerIndex: 0,
              explanation:
                "Protein anchors the meal: it protects muscle and is the most satiating macro, which makes the rest of the plate — and the rest of the evening — easier to manage.",
            },
            {
              type: "mcq",
              question:
                "Why do vegetables, fruit, and potatoes help so much when eating fewer calories?",
              options: [
                "They contain negative calories",
                "They block fat absorption in the gut",
                "They deliver lots of fullness per calorie thanks to fiber and water",
                "They raise your metabolism enough to offset other foods",
              ],
              answerIndex: 2,
              explanation:
                "High-volume foods are rich in water and fiber, so they fill your stomach and your appetite for relatively few calories. No food has negative calories — that one's a myth that refuses to die.",
            },
            {
              type: "mcq",
              question: "What does the 80/20 approach mean in practice?",
              options: [
                "Eat 80% of your calories before noon",
                "Roughly 80% whole, minimally processed foods; about 20% flexible fun foods",
                "Cut 80% of carbs and 20% of fat",
                "Be perfect 80 days, then take 20 days off",
              ],
              answerIndex: 1,
              explanation:
                "80/20 builds enjoyment into the plan on purpose. A diet with scheduled pizza night needs no cheating — which is exactly why it lasts.",
            },
            {
              type: "short",
              question:
                "Why does all-or-nothing dieting ('I ate one cookie, the day is ruined') backfire?",
              answerText:
                "Treating one imperfect choice as total failure triggers the restrict-binge spiral, where a 150-kcal slip becomes a 1,500-kcal evening. Built-in flexibility like 80/20 makes small indulgences part of the plan, so there's nothing to 'ruin.'",
              explanation:
                "Researchers call the spiral the 'what-the-hell effect.' Flexible eaters consistently out-perform rigid ones over the long run because their plan absorbs real life.",
            },
          ],
          flashcards: [
            {
              front: "The plate-building formula",
              back: "Protein anchor (25-40 g) + half a plate of vegetables or fruit + a fist of smart carbs + a little fat.",
            },
            {
              front: "What is satiety per calorie?",
              back: "How full a food makes you relative to its calories. Protein-, fiber-, and water-rich foods score high; oils, pastries, and chips score low.",
            },
            {
              front: "The 80/20 rule of eating",
              back: "About 80% whole, minimally processed foods; about 20% flexible fun foods — planned enjoyment instead of 'cheating.'",
            },
            {
              front: "Why beware liquid calories?",
              back: "Smoothies, lattes, soda, and alcohol barely trigger fullness signals, so their calories stack on top of what you'd eat anyway.",
            },
          ],
          challenge: {
            kind: "apply",
            prompt:
              "Plan one realistic day of eating for someone targeting about 2,000 kcal and 130 g of protein: three meals using the plate-building formula, one snack, and a dinner out with friends where they don't control the menu. Name the protein anchor in each meal and explain how the social dinner fits without wrecking the day.",
            rubric: [
              "Each meal has a clear protein anchor, with portions plausibly summing to about 130 g for the day",
              "Meals include high-volume plants and sensibly portioned smart carbs",
              "The restaurant meal is handled with strategy (anchor protein, reasonable portions, flexibility) rather than skipped or 'earned' through punishment",
              "The day plausibly lands near 2,000 kcal and reflects 80/20 thinking",
            ],
            sampleAnswer:
              "Breakfast: Greek yogurt with berries and oats — about 30 g protein. Lunch: a chicken burrito bowl with extra vegetables, beans, and a fist of rice — about 45 g. Snack: cottage cheese and an apple — about 15 g. For the dinner out, they scan the menu for a protein anchor — say, a steak or grilled fish plate with vegetables — eat a normal portion, enjoy a shared dessert without ceremony, and land near 40 g of protein. That's roughly 130 g for the day at around 2,000 kcal, and the social meal was part of the plan, not a crack in it.",
          },
        },
      ],
    },
    {
      title: "Training That Works",
      nodes: [
        {
          title: "Progressive Overload: The Only Rule That Matters",
          description:
            "The single principle behind every effective training program: do slightly more than last time, on purpose.",
          difficulty: "intermediate",
          estimatedMinutes: 10,
          lesson: {
            hook: "Strip away the apps, influencers, and equipment, and every program that ever built muscle obeys one rule: give the body slightly more than it's used to, recover, repeat. Miss that rule and the fanciest program on earth is just sweating.",
            concepts: [
              {
                term: "Progressive overload",
                definition:
                  "Gradually increasing training demands over time — more weight, more reps, more sets, or better range of motion. Your body adapts to exactly the stress it's given; no new stress, no new adaptation.",
              },
              {
                term: "Double progression",
                definition:
                  "The simplest overload system: pick a rep range (say 8-12). Add reps within the range each session until you hit the top on all sets, then add a small amount of weight and drop back to the bottom. Two dials, turned one at a time.",
              },
              {
                term: "Reps in reserve (RIR)",
                definition:
                  "How many reps you could still do when you stop a set. Productive sets usually end around 0-3 reps shy of failure — close enough to signal 'grow,' controlled enough to keep form and recover.",
              },
              {
                term: "The training log",
                definition:
                  "A record of every exercise, weight, and rep count. It turns 'work out' into 'beat last Tuesday by one rep' — a concrete target. Lifters who log progress faster for the dullest possible reason: they can see what to beat.",
              },
            ],
            example:
              "Dumbbell bench press, 8-12 range, double progression in action: week one you press 20 kg for 3 sets of 8. Over the next few weeks you climb to 3x10, then 3x12. Next session you take 22.5 kg, drop back to 3x8, and start the climb again. Every single week had a small, specific target — and that's the entire engine of muscle growth, no confusion required.",
            commonMistakes: [
              "Changing workouts constantly for 'muscle confusion' — if you never repeat an exercise, there's nothing to measure and nothing to beat, which is why random workouts stall",
              "Adding weight while the range of motion quietly shrinks — half reps with more load is less stimulus wearing a heavier costume",
              "Not logging anything and lifting from memory, then wondering why the dumbbells haven't changed since February",
            ],
            whyItMatters:
              "Progressive overload is the difference between training and exercising: exercising burns an afternoon, training compounds for years. Everything else — splits, tempo, equipment — is detail by comparison.",
            summary:
              "Muscles grow when you systematically do slightly more over time, double progression (reps up, then weight up) is the simplest way to force it, and a training log is what makes 'more' measurable.",
          },
          quiz: [
            {
              type: "mcq",
              question:
                "In double progression with an 8-12 rep range, when do you add weight?",
              options: [
                "Every session, no matter what",
                "Whenever the weight starts to feel easy",
                "After hitting the top of the rep range (12) on all sets",
                "Once a month, on a fixed schedule",
              ],
              answerIndex: 2,
              explanation:
                "You ride the rep dial to the top of the range first, then turn the weight dial and drop back to 8. Two dials, one at a time — that's the whole system.",
            },
            {
              type: "mcq",
              question: "Why do constantly changing 'random' workouts tend to stall progress?",
              options: [
                "There's no repeated, measurable stimulus to gradually beat",
                "Muscles can only adapt to one exercise per year",
                "Variety raises cortisol too much to build muscle",
                "New exercises don't recruit muscle fibers",
              ],
              answerIndex: 0,
              explanation:
                "Adaptation needs a repeated demand that creeps upward. If every week is brand new, you can't measure progress, so you can't force it — 'muscle confusion' mostly confuses the lifter.",
            },
            {
              type: "mcq",
              question:
                "You lift the same weight as last week but squeeze out 10 reps instead of 9. Is that progressive overload?",
              options: [
                "No — only adding weight counts",
                "Only if you also add a set",
                "No — one rep is too small to matter",
                "Yes — more reps at the same weight is increased demand",
              ],
              answerIndex: 3,
              explanation:
                "Overload means more total demand, and reps, weight, and sets are all valid dials. Single-rep wins stacked weekly are exactly how long-term progress actually looks.",
            },
            {
              type: "short",
              question:
                "A friend has done the same 3x10 at the same weight for six months and looks exactly the same. Diagnose the problem using progressive overload.",
              answerText:
                "Their body adapted to that exact demand months ago, and an unchanging stimulus produces no new adaptation. They should start logging and progressing — adding reps toward the top of a range, then adding weight, while keeping sets within 0-3 reps of failure.",
              explanation:
                "Showing up is step one, but the body only changes when the demand does. Same input, same output.",
            },
          ],
          flashcards: [
            {
              front: "Progressive overload",
              back: "Gradually increasing training demands (weight, reps, sets, range of motion) over time — the core requirement for getting stronger and more muscular.",
            },
            {
              front: "Double progression",
              back: "Work reps up within a range (e.g., 8-12); when you hit the top on all sets, add a little weight and restart at the bottom.",
            },
            {
              front: "RIR (reps in reserve)",
              back: "Reps left in the tank when a set ends. Productive sets usually stop around 0-3 RIR.",
            },
            {
              front: "Why keep a training log?",
              back: "It turns each session into a concrete target — beat last week by a rep or a small weight jump. You can't progress what you don't measure.",
            },
          ],
          challenge: {
            kind: "explain",
            prompt:
              "Your friend does a different influencer workout every day, trains hard, sweats plenty — and has looked the same for a year. Explain why their approach stalls, and walk them through how double progression with a training log would fix it, using one concrete exercise as your example.",
            rubric: [
              "Explains that adaptation requires a repeated, gradually increasing stimulus, which random workouts can't provide",
              "Describes double progression accurately: reps climb within a range, then weight increases and reps reset",
              "Uses a concrete exercise example with realistic numbers",
              "Mentions logging (and ideally effort near 0-3 RIR) as what makes progress measurable",
            ],
            sampleAnswer:
              "You're working hard, but your body never sees the same challenge twice, so it has nothing specific to adapt to — sweat isn't the signal, increasing demand is. Pick a handful of exercises and repeat them: say dumbbell bench in an 8-12 range, starting at 20 kg for 3x8. Each week, log your sets and try to add a rep or two; when you hit 3x12, move to 22.5 kg and drop back to 3x8. Keep most sets a couple of reps shy of failure so form holds and you recover. Six months of those small, boring wins will beat six years of novel chaos.",
          },
        },
        {
          title: "Strength vs Cardio: Building Your Week",
          description:
            "How to combine lifting and cardio into a week that fits your life and covers every major health base.",
          difficulty: "intermediate",
          estimatedMinutes: 11,
          lesson: {
            hook: "Team Weights and Team Cardio have been feuding since the first gym opened, and the research verdict is wonderfully anticlimactic: you want both, and you need less of each than you fear.",
            concepts: [
              {
                term: "The baseline guidelines",
                definition:
                  "The WHO recommends at least 150 minutes of moderate cardio per week (or 75 minutes of vigorous), plus muscle-strengthening activity on 2 or more days. That's the health floor — and most of its benefits arrive in the jump from zero to this.",
              },
              {
                term: "Resistance training frequency",
                definition:
                  "Lifting 2-4 times per week, hitting each major muscle group about twice, covers most people's goals. Full-body routines suit 2-3 days; an upper/lower split suits 4. More days help only if you recover from them.",
              },
              {
                term: "Zone 2 vs HIIT",
                definition:
                  "Zone 2 is steady cardio at a conversational pace — you could chat, but singing would be ambitious. It builds your aerobic base with minimal recovery cost. HIIT packs fitness gains into short, brutal intervals but draws on the same recovery budget as lifting. A common mix: mostly zone 2, a little HIIT.",
              },
              {
                term: "Minimum effective dose",
                definition:
                  "The biggest health returns come from the first few hours of weekly exercise; going from nothing to two strength sessions plus some brisk walking is a bigger win than going from four sessions to six. Consistency at a modest dose beats heroics that burn out by March.",
              },
            ],
            example:
              "A sample week that covers every base in about four hours: Monday full-body strength, Tuesday 30 minutes of zone 2 (brisk walk, easy jog, or bike), Thursday full-body strength again, Friday 20 minutes of intervals or another easy session, Saturday a 60-minute walk or hike. That's two strength days and 150+ minutes of cardio — the full guideline — with four rest-ish days still in the week.",
            commonMistakes: [
              "Treating it as either/or — skipping all cardio to protect gains, or skipping all lifting because 'cardio burns more' (lifting preserves the muscle that keeps you strong, mobile, and burning calories)",
              "Running every cardio session as all-out HIIT, then wondering why the legs have nothing left for squats — intensity draws from the same recovery budget as lifting",
              "Signing up for a six-day program when your life supports three, then quitting entirely when week two falls apart",
            ],
            whyItMatters:
              "Strength training builds and keeps the muscle and bone that protect you for decades; cardio conditions the heart that keeps everything else running. Either alone is good — together they're one of the most powerful health interventions known.",
            summary:
              "Aim for 2-4 lifting sessions and 150 minutes of mostly conversational-pace cardio per week, sprinkle in HIIT only as recovery allows, and remember the schedule you keep beats the schedule you admire.",
          },
          quiz: [
            {
              type: "mcq",
              question:
                "What is the WHO's weekly guideline for moderate-intensity cardio?",
              options: [
                "30 minutes",
                "At least 150 minutes",
                "At least 400 minutes",
                "There is no official guideline",
              ],
              answerIndex: 1,
              explanation:
                "The guideline is at least 150 minutes of moderate cardio (or 75 vigorous) per week, plus muscle-strengthening on 2+ days. Five brisk 30-minute walks gets you there.",
            },
            {
              type: "mcq",
              question: "What's the practical marker that you're in zone 2?",
              options: [
                "You can't speak at all",
                "Your legs burn within two minutes",
                "You're drenched in sweat immediately",
                "You can hold a conversation, but singing would be a stretch",
              ],
              answerIndex: 3,
              explanation:
                "Zone 2 is the conversational pace — steady, sustainable effort that builds your aerobic base while costing very little recovery. If you can't talk, you've left zone 2 behind.",
            },
            {
              type: "mcq",
              question:
                "For most people, how many resistance training sessions per week cover the bases?",
              options: [
                "2-4 sessions, hitting each muscle about twice",
                "Six — one body part per day",
                "One long session on Sunday",
                "Daily, or the muscle disappears",
              ],
              answerIndex: 0,
              explanation:
                "Two to four sessions with each muscle trained about twice a week captures most of the available gains. The bodybuilder's six-day split is an option, not an entry requirement.",
            },
            {
              type: "short",
              question: "Why shouldn't every cardio session be all-out HIIT?",
              answerText:
                "HIIT draws on the same recovery budget as lifting, so daily intervals leave you too drained to train well and raise burnout risk. Most cardio is better done at an easy zone 2 pace, with HIIT as an occasional, deliberate dose.",
              explanation:
                "Hard intervals are a strong spice, not the whole meal — even elite endurance athletes do the large majority of their volume at easy intensities.",
            },
          ],
          flashcards: [
            {
              front: "WHO weekly activity guideline",
              back: "150+ minutes moderate cardio (or 75 vigorous) plus muscle-strengthening activity on 2 or more days.",
            },
            {
              front: "Zone 2 cardio",
              back: "Steady, conversational-pace effort that builds aerobic base with minimal recovery cost — the bulk of smart cardio.",
            },
            {
              front: "HIIT's tradeoff",
              back: "Time-efficient fitness gains, but a high recovery cost that competes with your lifting — use it as a garnish, not the base.",
            },
            {
              front: "Minimum effective dose principle",
              back: "The largest health gains come from the first few weekly hours of exercise; a modest consistent plan beats an ambitious abandoned one.",
            },
          ],
          challenge: {
            kind: "decide",
            prompt:
              "A client has exactly 3 hours per week, wants fat loss and general health, hates running, and has access to a basic gym. Design their week: how do you split the time between strength and cardio, what does each session look like, and why is this allocation better than spending all 3 hours on cardio 'to burn calories'?",
            rubric: [
              "Allocates at least two sessions to full-body resistance training",
              "Covers cardio with non-running options (walking, cycling, rowing, incline treadmill) at mostly zone 2 effort",
              "Justifies strength work for fat loss: preserving muscle in a deficit and supporting long-term health",
              "Plan fits realistically inside 3 hours and respects the minimum-effective-dose idea",
            ],
            sampleAnswer:
              "I'd schedule two 60-minute full-body strength sessions (Monday and Thursday) and two 30-minute zone 2 sessions on the bike or incline treadmill — conversational pace, no running required. Strength gets the bigger share because in a calorie deficit it preserves the muscle that keeps metabolism and function high; fat loss itself will be driven mostly by their nutrition, not the cardio minutes. The zone 2 work covers heart health and adds activity without trashing recovery, and I'd nudge them to walk more on off days since NEAT is free. Three hours spent this way builds a stronger, leaner body — three hours of grinding cardio just builds a smaller, hungrier one.",
          },
        },
        {
          title: "Recovery: Where the Gains Actually Happen",
          description:
            "Why sleep, rest days, and planned easy weeks are training decisions — not the absence of them.",
          difficulty: "intermediate",
          estimatedMinutes: 9,
          lesson: {
            hook: "Here's the plot twist hiding in every training plan: the workout only writes the request — your body builds the muscle later, while you rest and especially while you sleep. Skip the recovery and you've filed paperwork with no one at the desk.",
            concepts: [
              {
                term: "Stimulus, recovery, adaptation",
                definition:
                  "Training temporarily makes you weaker and damaged; recovery is when the body repairs and overshoots slightly, returning you a bit stronger. The workout is the stimulus — the gains are assembled between sessions.",
              },
              {
                term: "Sleep: 7-9 hours",
                definition:
                  "The most powerful legal performance enhancer. Adults need 7-9 hours; deep sleep drives muscle repair and growth hormone release, while short sleep disrupts hunger hormones, ramps cravings, and measurably drags down strength and decision-making.",
              },
              {
                term: "Rest days and deloads",
                definition:
                  "Most people thrive on 1-2+ full rest days per week. A deload — a planned easier week (lighter weights or less volume) every 4-8 weeks of hard training — sheds accumulated fatigue so progress can resume. It's strategy, not slacking.",
              },
              {
                term: "Overreaching warning signs",
                definition:
                  "Lifts stalling or regressing, elevated resting heart rate, soreness that won't clear, poor sleep, irritability, and vanishing motivation. And note: your body keeps one stress budget — work deadlines and life chaos draw from the same account as training.",
              },
            ],
            example:
              "Sam trains hard six days a week on six hours of sleep, and for three weeks every lift has gone backwards while his resting heart rate creeps up. He swaps to four training days and gets serious about an earlier bedtime — 7.5 hours a night. Two weeks later he's setting personal bests on less training, because the limiting factor was never effort. It was recovery.",
            commonMistakes: [
              "Chasing soreness as proof of a good workout — soreness mostly tracks novelty, not growth, and progress in the logbook is the real receipt",
              "Treating rest days as moral failure and sneaking in 'just a quick session,' which quietly turns recovery weeks into volume weeks",
              "Trying to out-caffeinate chronic 5-hour sleep instead of fixing the schedule — stimulants mask fatigue; they don't repair anything",
            ],
            whyItMatters:
              "Recovery is the half of training nobody photographs, and it decides whether your effort converts into results or just accumulates as fatigue. Sleep alone moves strength, body composition, appetite, and mood more than any supplement on the market.",
            summary:
              "Training creates the stimulus but recovery builds the result — so guard 7-9 hours of sleep, keep 1-2 rest days, schedule a deload every 4-8 hard weeks, and treat stalling lifts plus rising resting heart rate as a signal to back off.",
          },
          quiz: [
            {
              type: "mcq",
              question: "How much sleep do adults need for health and training results?",
              options: ["4-5 hours", "5-6 hours", "7-9 hours", "10-12 hours minimum"],
              answerIndex: 2,
              explanation:
                "The adult recommendation is 7-9 hours. Below that, muscle repair, hunger hormones, strength output, and mood all measurably suffer — no supplement compensates for a sleep deficit.",
            },
            {
              type: "mcq",
              question: "When does your body actually build the muscle a workout stimulates?",
              options: [
                "During the final rep of each set",
                "During recovery between sessions — especially sleep",
                "Only while consuming protein within 30 minutes",
                "During the warm-up of the next workout",
              ],
              answerIndex: 1,
              explanation:
                "The workout is just the signal; repair and growth happen between sessions, with deep sleep doing the heavy lifting. That's why recovery is part of the program, not a break from it.",
            },
            {
              type: "mcq",
              question: "What is a deload?",
              options: [
                "Quitting a program that stopped working",
                "A week of zero food to reset digestion",
                "Removing all cardio from your schedule",
                "A planned easier training week every 4-8 weeks to shed fatigue",
              ],
              answerIndex: 3,
              explanation:
                "A deload cuts weight or volume for about a week so accumulated fatigue clears and progress can resume. Planned and temporary — that's what separates it from just drifting off the program.",
            },
            {
              type: "short",
              question:
                "Name three warning signs that you may be overreaching and need more recovery.",
              answerText:
                "Stalling or regressing lifts, an elevated resting heart rate, and persistent soreness are classic signs — along with poor sleep, irritability, and a motivation crash. Several together are the body requesting rest, not more effort.",
              explanation:
                "One bad day means nothing; a two-week pattern of these signs means the recovery side of the ledger is losing.",
            },
          ],
          flashcards: [
            {
              front: "The adaptation cycle",
              back: "Stimulus (training) -> recovery (rest, sleep, food) -> adaptation (slightly stronger). Gains are built between workouts.",
            },
            {
              front: "Adult sleep recommendation",
              back: "7-9 hours. Deep sleep drives muscle repair and growth hormone; short sleep raises hunger and drags down strength.",
            },
            {
              front: "Deload",
              back: "A planned easier week (less weight or volume) every 4-8 weeks of hard training, used to shed accumulated fatigue.",
            },
            {
              front: "Classic overreaching signs",
              back: "Stalling/regressing lifts, elevated resting heart rate, lingering soreness, poor sleep, irritability, low motivation.",
            },
          ],
          challenge: {
            kind: "solve",
            prompt:
              "A friend shows you their log: six hard training days a week, about six hours of sleep, lifts regressing for three straight weeks, resting heart rate up five beats, and they describe themselves as 'tired and weirdly cranky.' Their proposed fix is a seventh training day and a pre-workout supplement. Diagnose what's going on and prescribe a better two-week plan.",
            rubric: [
              "Identifies the pattern (regressing lifts, elevated resting heart rate, poor mood, short sleep) as under-recovery or overreaching",
              "Rejects adding more training or masking fatigue with stimulants, with reasoning",
              "Prescribes concrete recovery: a deload or reduced training days plus a 7-9 hour sleep target",
              "Defines what improvement to look for afterward (lifts recovering, resting heart rate normalizing, mood lifting)",
            ],
            sampleAnswer:
              "This is textbook under-recovery: three weeks of regressing lifts, a raised resting heart rate, bad mood, and six hours of sleep all say the stress side of the ledger is winning. A seventh day would deepen the hole, and pre-workout would only paint over the fatigue gauge. I'd run a one-week deload at roughly half their normal volume, then resume at four training days with a hard 7-9 hour sleep target — earlier bedtime, screens down, consistent wake time. If recovery was the problem, within two weeks the lifts should start climbing again, resting heart rate should drift back down, and the crankiness should fade. Strength was never the issue; the budget was.",
          },
        },
      ],
    },
    {
      title: "Making It Stick",
      nodes: [
        {
          title: "Habits Beat Motivation",
          description:
            "How to build an exercise and eating routine that runs on autopilot instead of willpower.",
          difficulty: "intermediate",
          estimatedMinutes: 9,
          lesson: {
            hook: "Motivation is a houseguest: delightful when it visits, gone by Wednesday. The people who train for decades aren't more motivated than you — they've built systems that work on the days motivation doesn't show up.",
            concepts: [
              {
                term: "The habit loop",
                definition:
                  "Habits run on a loop: cue (the trigger), routine (the behavior), reward (the payoff that makes your brain repeat it). Make the cue obvious and the reward immediate — even just logging the win — and repetition does the rest.",
              },
              {
                term: "Implementation intentions",
                definition:
                  "Pre-deciding with the formula 'After X, I will Y': after I pour my morning coffee, I put on my gym clothes. Research shows this dramatically raises follow-through, because the decision was made once, calmly, in advance — not renegotiated nightly with a tired brain.",
              },
              {
                term: "Environment design",
                definition:
                  "Make the good choice the lazy choice: gym bag packed by the door, fruit on the counter, snacks out of sight or out of the house, workout clothes laid out the night before. Willpower is a budget; design is free.",
              },
              {
                term: "The 2-day rule and identity",
                definition:
                  "Missing one workout is noise; missing two in a row is the start of a new habit — so never miss twice. Pair it with identity-based framing: 'I'm someone who trains' survives bad weeks in a way that 'I want to lose 5 kg' never does.",
              },
            ],
            example:
              "Lena spent three months failing at 6 a.m. workouts, waiting to wake up motivated — final score: motivation 90, Lena 4. Then she changed the system instead of blaming herself: sessions moved to lunchtime, bag packed the night before and parked by the door, plus one rule — after I close my laptop for lunch, I walk to the gym. Four sessions a week ever since, and motivation was never consulted.",
            commonMistakes: [
              "Waiting to feel motivated before acting — motivation usually shows up after you start, not before",
              "Overhauling everything at once: six new habits on Monday, zero surviving by Friday — one anchored habit beats a lifestyle transplant",
              "Treating one missed workout as proof you've failed and abandoning the plan, instead of applying the 2-day rule and just not missing twice",
            ],
            whyItMatters:
              "Results come from what you do in week 40, not week 1, and only systems survive that long. Build the scaffolding once and consistency stops being a daily act of heroism.",
            summary:
              "Don't rely on motivation — engineer cues, pre-decide with 'after X, I do Y,' design your environment so the good choice is the easy one, and never miss twice.",
          },
          quiz: [
            {
              type: "mcq",
              question: "What are the three parts of the habit loop?",
              options: [
                "Cue, routine, reward",
                "Goal, plan, outcome",
                "Motivation, action, results",
                "Trigger, willpower, discipline",
              ],
              answerIndex: 0,
              explanation:
                "Cue triggers the behavior, routine is the behavior, reward teaches your brain to repeat it. Obvious cues and immediate rewards are what make habits stick.",
            },
            {
              type: "mcq",
              question: "Which of these is a correctly formed implementation intention?",
              options: [
                "I'll work out more starting next month",
                "I'll go to the gym when I have energy",
                "I really want to get fitter this year",
                "After I brush my teeth, I will put on my running shoes",
              ],
              answerIndex: 3,
              explanation:
                "The format is 'After X, I will Y' — a specific existing cue attached to a specific action. The other options are wishes with no trigger, which is why they evaporate.",
            },
            {
              type: "mcq",
              question: "What does the 2-day rule say?",
              options: [
                "Train only two days per week",
                "Never miss the same habit two days or sessions in a row",
                "New habits take two days to form",
                "Rest two days after every workout",
              ],
              answerIndex: 1,
              explanation:
                "Missing once is life; missing twice is the start of a new (bad) habit. The rule keeps a single slip from compounding into quitting.",
            },
            {
              type: "short",
              question: "Why is motivation a poor foundation for long-term fitness?",
              answerText:
                "Motivation fluctuates with sleep, stress, and mood, so it reliably disappears exactly when things get hard — and it tends to follow action rather than precede it. Systems like cues, implementation intentions, and environment design work on the days motivation doesn't.",
              explanation:
                "Plan for your least motivated day, not your most. That's the day the system earns its keep.",
            },
          ],
          flashcards: [
            {
              front: "The habit loop",
              back: "Cue -> routine -> reward. Obvious cue + immediate reward = a behavior your brain wants to repeat.",
            },
            {
              front: "Implementation intention format",
              back: "'After X, I will Y' — e.g., after I pour my coffee, I put on my gym clothes. Pre-deciding dramatically raises follow-through.",
            },
            {
              front: "Environment design",
              back: "Arrange your space so the good choice is the easy one: bag by the door, fruit visible, snacks out of sight.",
            },
            {
              front: "The 2-day rule",
              back: "Never miss twice in a row. One miss is noise; two misses is the start of a new habit.",
            },
          ],
          challenge: {
            kind: "apply",
            prompt:
              "Design a habit system for someone who wants to train three times a week but has quit by week two on three separate attempts — always blaming low motivation. Include one implementation intention, two environment-design changes, and how the 2-day rule plus identity framing handles the inevitable missed session.",
            rubric: [
              "Includes a correctly formatted implementation intention tied to an existing daily cue",
              "Includes two concrete environment changes that lower friction for training",
              "Applies the 2-day rule to a missed-session scenario instead of restarting or quitting",
              "Uses identity-based framing and explicitly designs around motivation rather than relying on it",
            ],
            sampleAnswer:
              "First, the implementation intention: after I close my laptop on Monday, Wednesday, and Friday, I drive straight to the gym — no stop at home, where workouts go to die. Environment: the gym bag is packed the night before and lives in the car, and each session is a calendar block with a reminder, pre-decided down to which workout to do. When a session inevitably gets missed, the 2-day rule kicks in: no guilt spiral, just an ironclad rule that the next scheduled session cannot be skipped. Through it all they practice saying 'I'm someone who trains' — because past attempts didn't fail from low motivation, they failed from a plan that needed motivation to function.",
          },
        },
        {
          title: "Reading Your Results & Adjusting",
          description:
            "How to tell real progress from scale noise, and when (and how) to actually change your plan.",
          difficulty: "intermediate",
          estimatedMinutes: 11,
          lesson: {
            hook: "The scale will lie to you this week — it jumps a kilo after a salty dinner and drops one after a sweaty workout, and neither move is fat. Learning to read your data calmly is the difference between adjusting a plan and abandoning one that was quietly working.",
            concepts: [
              {
                term: "Daily scale noise",
                definition:
                  "Day-to-day weight swings of 1-2 kg are normal and driven by water, glycogen (each gram stores about 3 g of water), sodium, gut contents, and menstrual-cycle hormones. A single morning's reading tells you almost nothing about fat.",
              },
              {
                term: "Weekly averages",
                definition:
                  "Weigh under consistent conditions (e.g., mornings, after the bathroom, before food), average each week, and compare averages week to week. The 7-day average smooths the noise so the real trend — the signal — becomes visible.",
              },
              {
                term: "The multi-metric dashboard",
                definition:
                  "Track more than weight: waist measurement, monthly progress photos, strength numbers, energy, and how clothes fit. A flat scale with a shrinking waist and climbing lifts is progress the scale physically cannot show you.",
              },
              {
                term: "When and how to adjust",
                definition:
                  "Change nothing until the weekly-average trend has been flat for 2-3 weeks. Then audit honesty first — tracking usually drifts before metabolism does. If intake is genuinely on target, drop about 100-200 kcal or add daily movement, and expect TDEE to ease down a little as you get lighter.",
              },
            ],
            example:
              "Week one Priya averages 81.4 kg; week two, after a restaurant-heavy weekend, the average reads 81.6 and she's ready to declare the diet broken; week three lands at 80.9. The 'gain' was sodium and water riding along with the salty meals, and the three-week trend shows the plan working exactly as designed. If she'd reacted to Tuesday's scary number, she'd have slashed calories — or quit — over plumbing.",
            commonMistakes: [
              "Reacting to a single morning's spike after a salty or carb-heavy meal as if it were fat gained overnight — gaining a kilo of fat in a day would take roughly 7,700 surplus calories",
              "Changing calories every few days, which guarantees you never collect enough clean data to know what's working",
              "Watching only the scale and missing the wins — a lost centimeter of waist, a heavier deadlift, looser jeans — that often show up exactly when weight stalls",
            ],
            whyItMatters:
              "Most diets aren't abandoned because they stopped working — they're abandoned because normal water fluctuations looked like failure. Read your data like a scientist and you become nearly impossible to discourage.",
            summary:
              "Judge progress by weekly weight averages plus waist, photos, and strength — never a single weigh-in — and adjust only after 2-3 genuinely flat weeks, auditing your tracking before cutting another 100-200 kcal.",
          },
          quiz: [
            {
              type: "mcq",
              question:
                "You're up 1.5 kg the morning after a salty restaurant dinner. What's the most likely explanation?",
              options: [
                "You gained 1.5 kg of body fat overnight",
                "Your metabolism has been damaged",
                "Water retention from sodium plus glycogen and food still in transit",
                "The deficit has stopped working permanently",
              ],
              answerIndex: 2,
              explanation:
                "Gaining 1.5 kg of actual fat would require roughly 11,000 surplus calories — not a dinner, a catering order. Salt, glycogen (with its ~3 g of water per gram), and gut contents explain the jump, and it drains away within days.",
            },
            {
              type: "mcq",
              question: "What's the most reliable way to track scale weight?",
              options: [
                "Weigh daily under consistent conditions and compare weekly averages",
                "Weigh once a month to avoid the noise entirely",
                "Weigh after workouts when you're lightest",
                "Trust the first weigh-in of each diet phase",
              ],
              answerIndex: 0,
              explanation:
                "Daily readings averaged over each week smooth out water noise, and comparing week-to-week averages reveals the actual trend. Single weigh-ins — monthly or otherwise — are single rolls of a noisy dice.",
            },
            {
              type: "mcq",
              question:
                "Your weekly average has been flat for three weeks on a fat-loss plan. What's the right first move?",
              options: [
                "Cut calories by 500 immediately",
                "Audit your tracking honesty, then adjust by ~100-200 kcal if intake checks out",
                "Quit — a plateau means your body refuses to change",
                "Add two hours of daily cardio to break through",
              ],
              answerIndex: 1,
              explanation:
                "Tracking drift — bites, oils, pours, weekends — explains most plateaus, so audit before adjusting. If intake genuinely checks out, a modest 100-200 kcal drop or more daily movement restarts progress without nuking your energy.",
            },
            {
              type: "short",
              question:
                "Name two non-scale metrics worth tracking and explain what they show that weight can't.",
              answerText:
                "Waist measurements and strength numbers (or monthly photos) reveal body composition changes — fat lost while muscle is gained can leave the scale flat even as your body visibly changes. They catch real progress during exactly the stretches when weight stalls.",
              explanation:
                "The scale weighs everything at once — muscle, water, fat, lunch. A dashboard of metrics separates the story the scale mashes together.",
            },
          ],
          flashcards: [
            {
              front: "Why does scale weight swing 1-2 kg day to day?",
              back: "Water shifts, glycogen (~3 g of water per gram), sodium, gut contents, and cycle hormones — not overnight fat changes.",
            },
            {
              front: "The right way to weigh yourself",
              back: "Daily under consistent conditions, then compare weekly averages — the trend across weeks is the signal.",
            },
            {
              front: "Non-scale progress metrics",
              back: "Waist measurement, monthly photos, strength numbers, energy, and how clothes fit.",
            },
            {
              front: "When to adjust calories on a plateau",
              back: "Only after 2-3 flat weeks of weekly averages: audit tracking honesty first, then adjust by ~100-200 kcal or add movement.",
            },
          ],
          challenge: {
            kind: "decide",
            prompt:
              "A client is five weeks into a fat-loss phase. Weekly averages: lost 0.4 kg per week for weeks 1-3, then flat for weeks 4-5. Their lifts are steady, sleep is fine, but they admit weekend tracking has gotten 'loose' — untracked restaurant meals and drinks. They want to cut another 300 kcal immediately. Decide what to do and defend it.",
            rubric: [
              "Declines the immediate calorie cut and explains why it's premature",
              "Identifies the loose weekend tracking as the most probable cause of the stall",
              "Prescribes a concrete sequence: tighten weekend tracking for 1-2 weeks, keep weighing, then reassess the weekly averages",
              "States the fallback (a modest ~100-200 kcal adjustment or added movement) only if the trend stays flat with honest tracking",
            ],
            sampleAnswer:
              "I wouldn't cut yet — the plan produced 0.4 kg per week for three straight weeks, which means the prescribed calories work; the variable that changed is weekend adherence. Untracked restaurant meals and drinks can easily add 2,000+ weekly calories, quietly erasing a 400-kcal daily deficit, so cutting 300 kcal on paper would just stack hunger onto a tracking problem. The decision: keep calories where they are, tighten weekend logging for two weeks, and keep taking daily weights for clean weekly averages. If the trend is still flat after two honest weeks, then we trim 100-200 kcal or add a daily walk. Adjust the data quality first, the diet second.",
          },
        },
      ],
    },
  ],
};
