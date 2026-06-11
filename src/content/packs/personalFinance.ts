import type { TopicPack } from "../types";

export const personalFinancePack: TopicPack = {
  id: "personal-finance",
  title: "Personal Finance: Money That Works for You",
  topic: "Personal Finance",
  emoji: "💰",
  description:
    "A practical, evidence-based tour of money fundamentals — cash flow, budgeting, debt, credit, and investing — that turns paychecks into progress.",
  matchers: ["personal finance", "finance", "money", "investing", "budgeting", "financial literacy", "saving money"],
  sections: [
    {
      title: "Foundations",
      nodes: [
        {
          title: "Cash Flow: Know Where Your Money Goes",
          description: "Measure the gap between what you earn and what you spend — the single number your whole financial life is built on.",
          difficulty: "beginner",
          estimatedMinutes: 9,
          lesson: {
            hook: "You can't steer what you can't see. Before budgets, investing, or any clever money move, there's one number to find: what comes in each month minus what goes out.",
            concepts: [
              {
                term: "Cash flow",
                definition:
                  "Your monthly take-home income minus your monthly expenses. Positive means you're gaining ground; negative means you're quietly sliding backward, no matter how impressive your salary sounds.",
              },
              {
                term: "Fixed expenses",
                definition:
                  "Costs that stay roughly the same every month — rent, insurance, car payments, subscriptions. Predictable, but also the easiest to forget you're paying.",
              },
              {
                term: "Variable expenses",
                definition:
                  "Costs that change month to month, like groceries, gas, dining out, and shopping. Reviewing two or three months of statements and averaging them gives you a realistic monthly figure.",
              },
              {
                term: "Pay yourself first",
                definition:
                  "Moving money to savings the moment you're paid, before any spending begins, instead of saving whatever happens to be left over — which is usually nothing.",
              },
            ],
            example:
              "Maya's take-home pay is $4,200 a month. Her fixed expenses total $2,500 (rent $1,500, car payment and insurance $600, utilities and subscriptions $400), and three months of bank statements show her variable spending averages $1,200 (groceries $500, dining out $350, everything else $350). Her cash flow is $4,200 minus $3,700: a surplus of $500 a month she can now deliberately send toward savings instead of letting it evaporate.",
            commonMistakes: [
              "Budgeting from your gross salary instead of your actual take-home pay, then wondering why the math never works out.",
              "Tracking big purchases but ignoring small recurring charges — $14 here and $9 there can quietly add up to hundreds a month.",
              "Treating irregular costs like car repairs, annual insurance, or holiday gifts as surprises instead of averaging them into your monthly numbers.",
            ],
            whyItMatters:
              "Every other money skill — budgeting, paying off debt, investing — depends on having positive cash flow and knowing its size. This one number tells you what's actually possible.",
            summary:
              "Cash flow is take-home income minus expenses, and finding that number — then protecting it by paying yourself first — is step one of everything.",
          },
          quiz: [
            {
              type: "mcq",
              question: "What is your monthly cash flow?",
              options: [
                "Your salary before taxes",
                "Your take-home income minus your expenses",
                "The amount left on your credit card limit",
                "Your total savings account balance",
              ],
              answerIndex: 1,
              explanation:
                "Cash flow is what comes in (take-home pay) minus what goes out (expenses). It can be positive or negative, and it's the number everything else builds on.",
            },
            {
              type: "mcq",
              question: "Which of these is a variable expense?",
              options: [
                "Monthly rent",
                "A fixed car payment",
                "Groceries and dining out",
                "A flat-rate streaming subscription",
              ],
              answerIndex: 2,
              explanation:
                "Groceries and dining out change from month to month, so they're variable. Rent, car payments, and flat subscriptions stay the same — that's what makes them fixed.",
            },
            {
              type: "mcq",
              question: "What does 'pay yourself first' mean?",
              options: [
                "Spend on fun first, since you earned it",
                "Move money to savings as soon as you're paid, before other spending",
                "Pay off your own loans before anyone else's bills",
                "Keep your whole paycheck in cash for a week",
              ],
              answerIndex: 1,
              explanation:
                "Paying yourself first means savings happens at the start of the month, automatically, instead of hoping something is left at the end — because usually nothing is.",
            },
            {
              type: "short",
              question: "Why should you base your cash flow numbers on take-home pay rather than your gross salary?",
              answerText:
                "Take-home pay is what actually lands in your account after taxes and deductions, so it's the money you can really spend or save. Using gross salary inflates your numbers and makes every plan fall short in practice.",
              explanation:
                "Taxes, retirement deductions, and insurance premiums come out before you ever see your paycheck. Plans built on gross income are built on money you never actually receive.",
            },
          ],
          flashcards: [
            {
              front: "Cash flow formula",
              back: "Take-home income minus monthly expenses. Positive = gaining ground; negative = sliding backward.",
            },
            {
              front: "Fixed vs variable expenses",
              back: "Fixed stay the same each month (rent, insurance, subscriptions); variable change (groceries, gas, dining out) and should be averaged over a few months.",
            },
            {
              front: "Pay yourself first",
              back: "Automatically move money to savings right when you're paid, before any spending happens.",
            },
            {
              front: "First step of any financial plan",
              back: "Find your real monthly cash flow number — you can't budget, save, or invest money you haven't located.",
            },
          ],
          challenge: {
            kind: "apply",
            prompt:
              "Jordan takes home $3,800 a month. Fixed costs: rent $1,400, car and insurance $500, phone and subscriptions $150. Variable spending has averaged $1,450 over the last three months. Calculate Jordan's cash flow, then recommend one specific next step using the pay-yourself-first idea.",
            rubric: [
              "Correctly totals expenses ($3,500) and computes cash flow as +$300 per month",
              "Distinguishes fixed from variable expenses in the analysis",
              "Recommends automatically moving a specific amount to savings on payday",
              "Keeps the recommendation realistic rather than insisting all $300 must be saved",
            ],
            sampleAnswer:
              "Jordan's expenses total $3,500: $2,050 fixed (rent $1,400, car $500, phone and subscriptions $150) plus $1,450 variable. That makes his cash flow $3,800 minus $3,500, or +$300 a month. Since money left sitting in checking tends to evaporate, Jordan should pay himself first: set up an automatic transfer of about $200 to savings on payday. Keeping $100 of breathing room makes the plan sustainable while still capturing most of the surplus.",
          },
        },
        {
          title: "Budgets That Don't Feel Like Prison",
          description: "Build a budget that bends without breaking, using simple frameworks and automation instead of willpower.",
          difficulty: "beginner",
          estimatedMinutes: 10,
          lesson: {
            hook: "Most budgets fail for the same reason most crash diets do: they're so strict that quitting feels like relief. A good budget isn't a punishment — it's a plan that includes fun on purpose.",
            concepts: [
              {
                term: "50/30/20 rule",
                definition:
                  "A starting framework that splits take-home pay into roughly 50% needs (housing, food, transport), 30% wants (fun, dining out, hobbies), and 20% savings and debt payoff. A guideline to adapt, not a law to obey.",
              },
              {
                term: "Zero-based budgeting",
                definition:
                  "Giving every dollar of income a named job — spending, saving, or debt — until income minus assignments equals exactly zero. More effort than 50/30/20, but nothing slips through unnoticed.",
              },
              {
                term: "Needs vs wants",
                definition:
                  "Needs keep life running (rent, groceries, insurance); wants make life nice (streaming, restaurants, travel). The line is personal, but relabeling wants as needs is how budgets quietly break.",
              },
              {
                term: "Automation",
                definition:
                  "Setting up automatic transfers and payments so the budget executes itself — savings moves on payday, bills pay themselves — replacing daily willpower with a single one-time decision.",
              },
            ],
            example:
              "With $5,000 of monthly take-home pay, the 50/30/20 rule suggests about $2,500 for needs, $1,500 for wants, and $1,000 for savings and extra debt payments. If rent in your city pushes needs to $2,800, you don't abandon the budget — you adjust to something like 56/24/20 and protect the savings slice. The percentages are training wheels, not handcuffs.",
            commonMistakes: [
              "Cutting every want to zero — the budget looks heroic on paper and gets abandoned by week three.",
              "Building the budget once and never updating it as rent, prices, or life change.",
              "Relying on daily self-discipline instead of automating savings and bill payments on payday.",
            ],
            whyItMatters:
              "A budget you'll actually follow beats a perfect one you'll quit, and automation means your plan runs even on the weeks you're tired, busy, or tempted.",
            summary:
              "Start with 50/30/20, tighten with zero-based budgeting if you want precision, keep wants in the plan on purpose, and automate so the budget runs itself.",
          },
          quiz: [
            {
              type: "mcq",
              question: "Using the 50/30/20 rule with $4,000 of monthly take-home pay, how much goes to needs?",
              options: ["$1,200", "$800", "$2,000", "$3,000"],
              answerIndex: 2,
              explanation:
                "Needs get 50% under this framework, and half of $4,000 is $2,000. Wants would get $1,200 (30%) and savings plus debt payoff $800 (20%).",
            },
            {
              type: "mcq",
              question: "What does zero-based budgeting mean?",
              options: [
                "Spending zero dollars on wants",
                "Assigning every dollar of income a job until income minus assignments equals zero",
                "Keeping your bank balance at zero",
                "Starting your budget over from scratch each year",
              ],
              answerIndex: 1,
              explanation:
                "Zero-based budgeting gives every dollar a named purpose — bills, fun, savings, debt — so nothing drifts away unassigned. It's about full allocation, not zero spending.",
            },
            {
              type: "mcq",
              question: "According to the lesson, why do most budgets fail?",
              options: [
                "They're too restrictive, so people abandon them",
                "People earn too little for budgets to work",
                "Banks charge fees that ruin the math",
                "Budgets only work for high earners",
              ],
              answerIndex: 0,
              explanation:
                "Like crash diets, overly strict budgets trigger rebound. Plans that include wants on purpose — and run on automation — are the ones that survive contact with real life.",
            },
            {
              type: "short",
              question: "How does automation fix the most common cause of budget failure?",
              answerText:
                "Most budgets fail because they depend on daily willpower, which runs out. Automating savings transfers and bill payments on payday turns the plan into a default that happens without you having to be disciplined every single day.",
              explanation:
                "Willpower varies with stress, mood, and busyness, which makes it a terrible long-term strategy. Automatic transfers make the right choice the path of least resistance.",
            },
          ],
          flashcards: [
            {
              front: "The 50/30/20 rule",
              back: "Of take-home pay: 50% needs, 30% wants, 20% savings and debt payoff. A flexible starting point, not a law.",
            },
            {
              front: "Zero-based budgeting",
              back: "Every dollar gets a named job until income minus assignments equals exactly zero.",
            },
            {
              front: "Why most budgets fail",
              back: "Too restrictive — cutting all fun triggers abandonment, like a crash diet.",
            },
            {
              front: "The automation fix",
              back: "Schedule savings and bills to happen automatically on payday so the plan doesn't depend on daily willpower.",
            },
          ],
          challenge: {
            kind: "compare",
            prompt:
              "Compare the 50/30/20 rule with zero-based budgeting for someone who has never budgeted before and finds money stressful. Which would you suggest they start with, and why?",
            rubric: [
              "Accurately describes both frameworks, including the 50/30/20 percentages and the every-dollar-has-a-job idea",
              "Identifies the real tradeoff: simplicity and forgiveness versus precision and effort",
              "Makes a clear recommendation suited to a stressed beginner",
              "Mentions automation or adjusting the percentages as a way to make the choice stick",
            ],
            sampleAnswer:
              "The 50/30/20 rule splits take-home pay into three broad buckets — 50% needs, 30% wants, 20% savings and debt — while zero-based budgeting assigns every single dollar a specific job until nothing is left unallocated. The tradeoff is simplicity versus precision: 50/30/20 takes five minutes and forgives sloppy tracking, while zero-based catches every leak but demands ongoing attention. For a stressed first-timer, I'd recommend 50/30/20, because the goal is building a habit that survives, not winning a spreadsheet award. Automating the 20% savings slice on payday makes it nearly effortless, and they can graduate to zero-based later if they ever want tighter control.",
          },
        },
        {
          title: "The Emergency Fund: Your Financial Airbag",
          description: "Build a cash cushion that turns life's disasters into inconveniences, starting with your first $1,000.",
          difficulty: "beginner",
          estimatedMinutes: 9,
          lesson: {
            hook: "A transmission dies, a job disappears, a tooth cracks — for most people these surprises become credit card debt at 24% interest. An emergency fund is the airbag that turns a crash into a bad week.",
            concepts: [
              {
                term: "Emergency fund",
                definition:
                  "Cash set aside exclusively for genuine emergencies — job loss, medical bills, urgent repairs — so surprises don't turn into high-interest debt.",
              },
              {
                term: "Essential expenses",
                definition:
                  "The bare-bones monthly cost of keeping your life running: housing, food, utilities, insurance, transportation, minimum debt payments. Your fund target is based on these, not your full lifestyle spending.",
              },
              {
                term: "The 3-6 month target",
                definition:
                  "The standard goal is three to six months of essential expenses — closer to three if your income is stable, closer to six or beyond if your income is variable or others depend on you.",
              },
              {
                term: "High-yield savings account (HYSA)",
                definition:
                  "A savings account, typically at an online bank, paying meaningfully more interest than traditional big-bank accounts while staying FDIC-insured and accessible within a day or two.",
              },
            ],
            example:
              "Sam's essential expenses are $2,800 a month: rent $1,500, groceries $400, utilities $200, insurance $300, and transportation $400, which makes the full target $8,400 to $16,800. That's intimidating — which is exactly why the first milestone is just $1,000, reachable in about seven months at $150 a month. Parked in a HYSA earning 4%, a finished $10,000 fund generates around $400 a year in interest, versus about $5 at a big bank paying 0.05%.",
            commonMistakes: [
              "Investing your emergency fund in stocks, where it can drop 30% right when the emergency arrives.",
              "Keeping it in your everyday checking account, where it blends into spending money and quietly disappears.",
              "Skipping the fund entirely because 'six months of expenses' feels impossible — the $1,000 starter milestone exists precisely to beat that paralysis.",
            ],
            whyItMatters:
              "Without a cash buffer, every surprise becomes debt, and the interest on that debt makes the next surprise even harder to absorb. With one, you can take career risks, walk away from bad situations, and sleep better.",
            summary:
              "Save three to six months of essential expenses in a high-yield savings account — and start by celebrating your first $1,000.",
          },
          quiz: [
            {
              type: "mcq",
              question: "What is the standard target size for a full emergency fund?",
              options: [
                "One month of your salary",
                "Three to six months of essential expenses",
                "Exactly $10,000 for everyone",
                "Ten percent of your annual income",
              ],
              answerIndex: 1,
              explanation:
                "The target is three to six months of essential expenses — the bare-bones cost of running your life — not a flat dollar amount or a salary multiple, because everyone's essentials differ.",
            },
            {
              type: "mcq",
              question: "Where should an emergency fund live?",
              options: [
                "In index funds, for maximum growth",
                "In cash under the mattress",
                "In a high-yield savings account",
                "Locked in a five-year certificate of deposit",
              ],
              answerIndex: 2,
              explanation:
                "A HYSA keeps the money safe, accessible within a day or two, and earning real interest. Stocks can crash exactly when you need the money, and long lockups defeat the purpose.",
            },
            {
              type: "mcq",
              question: "Which of these is a legitimate use of the emergency fund?",
              options: [
                "A flash sale on flights to Portugal",
                "An unexpected $900 repair on the car you need for work",
                "Holiday gifts in December",
                "Upgrading to this year's phone model",
              ],
              answerIndex: 1,
              explanation:
                "An unexpected, necessary, urgent expense — like repairing the car your income depends on — is exactly what the fund is for. Sales, gifts, and upgrades are predictable or optional; budget for those separately.",
            },
            {
              type: "short",
              question: "Why does the lesson recommend a $1,000 starter milestone before chasing the full 3-6 month target?",
              answerText:
                "A full fund of $10,000 or more can feel so distant that people never start, while $1,000 is reachable within months and already covers many common emergencies. Hitting it builds momentum and proves the saving habit works.",
              explanation:
                "Motivation feeds on visible progress. The starter milestone converts an intimidating goal into a quick win while immediately protecting against the most common small disasters.",
            },
          ],
          flashcards: [
            {
              front: "Emergency fund target",
              back: "3-6 months of essential expenses (housing, food, utilities, insurance, transport) — not your full lifestyle spending.",
            },
            {
              front: "First milestone",
              back: "$1,000 — small enough to reach in months, big enough to absorb many common emergencies.",
            },
            {
              front: "Where to keep it",
              back: "A high-yield savings account: FDIC-insured, accessible in a day or two, and paying real interest.",
            },
            {
              front: "What counts as an emergency",
              back: "Unexpected, necessary, and urgent — job loss, medical bills, essential repairs. Not sales, gifts, or upgrades.",
            },
          ],
          challenge: {
            kind: "decide",
            prompt:
              "Priya has a $4,000 emergency fund. This month, three things happened: the laptop she needs for freelance work died and costs $800 to replace, her favorite band announced a $300 reunion show, and her annual car insurance bill of $1,100 arrived like it does every June. For each one, decide: emergency fund or not? Justify each call.",
            rubric: [
              "Approves the laptop as a legitimate emergency (unexpected, necessary for income, urgent)",
              "Rejects the concert as a want that should come from regular spending money",
              "Identifies the insurance bill as predictable — a budgeting miss rather than an emergency — even if the fund bridges it this once",
              "Applies a consistent test (unexpected, necessary, urgent) rather than ad-hoc reasoning",
            ],
            sampleAnswer:
              "The laptop qualifies: it was unexpected, it's urgent, and Priya's income depends on it, so spending $800 from the fund is exactly what it's for. The concert fails every test — it's a want, so it comes from her regular spending money or not at all this month. The insurance bill is trickier: it's necessary but completely predictable, arriving every June, so it's really a budgeting miss rather than an emergency. If there's no other option she can bridge it from the fund this once, but the durable fix is setting aside about $92 a month so next June's bill is already waiting in cash.",
          },
        },
      ],
    },
    {
      title: "Debt & Credit",
      nodes: [
        {
          title: "Good Debt, Bad Debt & Payoff Strategies",
          description: "Sort your debts by what they really cost, then choose a payoff strategy you'll actually finish.",
          difficulty: "intermediate",
          estimatedMinutes: 11,
          lesson: {
            hook: "Not all debt deserves the same panic. A 3% mortgage and a 24% credit card are different animals, and treating them identically wastes both money and willpower.",
            concepts: [
              {
                term: "Interest rate (APR)",
                definition:
                  "The single most important dimension of any debt: the annual percentage you pay to borrow. A 24% credit card costs eight times more per dollar owed than a 3% mortgage, so rate — not balance size — determines urgency.",
              },
              {
                term: "Good debt vs bad debt",
                definition:
                  "Good debt is low-rate borrowing that funds something that grows in value or earning power, like a reasonable mortgage or many student loans; bad debt is high-rate borrowing for things that don't, like carried credit card balances. Even 'good' debt turns bad if the payments don't fit your budget.",
              },
              {
                term: "Debt avalanche",
                definition:
                  "Pay minimums on everything, then throw every extra dollar at the highest-rate debt first. Mathematically optimal — it minimizes total interest paid.",
              },
              {
                term: "Debt snowball",
                definition:
                  "Pay minimums on everything, then attack the smallest balance first for a quick win. It costs somewhat more in interest, but the early victories keep many people motivated enough to actually finish.",
              },
            ],
            example:
              "Carlos owes $5,000 on a card at 24% APR, which accrues about $100 of interest each month — so a $100 payment is a treadmill that never reduces the balance. At $250 a month, he'd be debt-free in about 26 months, paying roughly $1,450 in interest. That's the minimum payment trap in numbers: minimums are sized to keep you borrowing, not to get you out.",
            commonMistakes: [
              "Paying only the minimum on high-rate cards — minimums mostly cover interest, so the balance barely moves.",
              "Spreading extra payments evenly across all debts instead of concentrating them by rate (avalanche) or by balance (snowball).",
              "Rushing to prepay a 3% mortgage or 4% student loan while a 24% credit card balance sits there compounding.",
            ],
            whyItMatters:
              "High-interest debt is compound interest working against you — the same force that builds wealth, pointed at your wallet. Killing it is often the highest guaranteed 'return' available anywhere.",
            summary:
              "Rank debts by interest rate, pick avalanche for math or snowball for motivation, and never trust a minimum payment to get you out.",
          },
          quiz: [
            {
              type: "mcq",
              question: "What is the most important factor when deciding which debt is most urgent to pay off?",
              options: [
                "Which lender calls most often",
                "The interest rate",
                "The age of the debt",
                "Whether it's a card or a loan",
              ],
              answerIndex: 1,
              explanation:
                "The interest rate determines what each borrowed dollar costs you per year. A 24% balance does eight times the damage of a 3% one, regardless of who's calling.",
            },
            {
              type: "mcq",
              question: "Which describes the debt avalanche method?",
              options: [
                "Paying the smallest balance first for quick wins",
                "Paying all debts equally each month",
                "Paying the highest interest rate first to minimize total interest",
                "Paying the largest balance first",
              ],
              answerIndex: 2,
              explanation:
                "Avalanche targets the highest rate first, which is mathematically optimal. Snowball is the one that targets the smallest balance for psychological momentum.",
            },
            {
              type: "mcq",
              question: "What is the real tradeoff between avalanche and snowball?",
              options: [
                "Avalanche saves more interest; snowball's quick wins help more people stick with the plan",
                "Avalanche only works for student loans; snowball only works for cards",
                "Snowball saves more interest; avalanche is more motivating",
                "There is no practical difference between them",
              ],
              answerIndex: 0,
              explanation:
                "Avalanche wins on math, snowball wins on psychology. The best method is the one you'll follow to the end — a finished snowball beats an abandoned avalanche.",
            },
            {
              type: "short",
              question: "Explain the minimum payment trap using the lesson's credit card example.",
              answerText:
                "On a $5,000 balance at 24% APR, about $100 of interest accrues each month, so paying only $100 covers the interest and nothing else — the balance never falls. Paying $250 instead clears the debt in about 26 months, because minimums are sized to keep you in debt, not to free you.",
              explanation:
                "Minimum payments are calibrated so most of your money services interest rather than principal. Escaping requires paying meaningfully more than the minimum, every month.",
            },
          ],
          flashcards: [
            {
              front: "Debt avalanche",
              back: "Extra payments go to the highest interest rate first. Mathematically optimal — minimizes total interest paid.",
            },
            {
              front: "Debt snowball",
              back: "Extra payments go to the smallest balance first. Costs a bit more in interest, but quick wins keep you motivated.",
            },
            {
              front: "Good debt vs bad debt",
              back: "Good: low-rate, funds appreciating assets or earning power (mortgage, many student loans). Bad: high-rate consumer debt. Affordability matters either way.",
            },
            {
              front: "Minimum payment trap",
              back: "On $5,000 at 24% APR, a $100 minimum just covers the ~$100 of monthly interest — the balance never shrinks.",
            },
          ],
          challenge: {
            kind: "compare",
            prompt:
              "Dana has three debts: a $9,000 car loan at 6%, a $2,000 credit card at 22%, and an $800 store card at 27%. She has $400 a month available beyond minimums, and she has quit two payoff attempts before out of discouragement. Compare how avalanche and snowball would order these debts, then recommend one approach for Dana specifically.",
            rubric: [
              "Correctly orders avalanche by rate: store card (27%), then credit card (22%), then car loan (6%)",
              "Correctly orders snowball by balance: store card ($800), then credit card ($2,000), then car loan ($9,000)",
              "Notices the two orders nearly coincide here, with the $800 at 27% first either way",
              "Ties the recommendation to Dana's history of quitting, not just abstract math",
            ],
            sampleAnswer:
              "Avalanche orders by rate — store card (27%), credit card (22%), car loan (6%) — while snowball orders by balance: store card ($800), credit card ($2,000), car loan ($9,000). Happily, the two methods nearly agree for Dana, since her smallest debt is also her highest-rate one. Given that she has quit twice before, I'd frame the plan as a snowball: at $400 a month the store card dies in about two months, a fast win that builds momentum for the longer fight. Here the math and the psychology point the same direction, which makes this an easy call.",
          },
        },
        {
          title: "Credit Scores Demystified",
          description: "Understand the five factors behind your FICO score and the surprisingly boring habits that move it.",
          difficulty: "intermediate",
          estimatedMinutes: 10,
          lesson: {
            hook: "Three digits help decide your mortgage rate, your apartment application, sometimes even your insurance bill. The good news: the formula isn't secret, and the biggest levers are boring habits, not tricks.",
            concepts: [
              {
                term: "FICO score",
                definition:
                  "The most widely used credit score, ranging from 300 to 850, built from five weighted factors: payment history 35%, amounts owed (utilization) 30%, length of credit history 15%, credit mix 10%, and new credit 10%.",
              },
              {
                term: "Payment history (35%)",
                definition:
                  "The largest factor: whether you pay at least the minimum on time, every time. A single payment reported 30+ days late can dent a good score significantly and linger for years.",
              },
              {
                term: "Credit utilization (30%)",
                definition:
                  "Your balances divided by your credit limits. The common guideline is to stay under 30% — and lower is better — because high utilization signals you're stretched thin.",
              },
              {
                term: "Hard vs soft inquiries",
                definition:
                  "A hard pull (applying for new credit) can shave a few points temporarily; a soft pull (checking your own score, background pre-approvals) has zero effect. Checking your own score never hurts it.",
              },
            ],
            example:
              "Lena carries a $600 balance across cards with $2,000 in total limits — 30% utilization, right at the guideline's edge. She pays off and closes her oldest card, which had a $1,000 limit, and her utilization instantly jumps to $600 of $1,000, or 60%, while her average account age starts shrinking too. Same spending, same habits, lower score — which is why the standard advice is to leave old no-fee cards open.",
            commonMistakes: [
              "Carrying a balance and paying interest because you've heard it 'builds credit' — on-time payments build credit; the interest is pure waste.",
              "Closing your oldest card after paying it off, which raises utilization immediately and shortens your credit history over time.",
              "Avoiding checking your own score for fear of damaging it — self-checks are soft pulls and cost exactly zero points.",
            ],
            whyItMatters:
              "A strong score can mean a mortgage rate a full percentage point lower, which saves tens of thousands of dollars over the life of a loan. The inputs are mundane — pay on time, keep utilization low, let accounts age — but the payoff is real money.",
            summary:
              "Pay every bill on time, keep utilization under 30% (lower is better), let old accounts age, and check your own score freely — that's most of the game.",
          },
          quiz: [
            {
              type: "mcq",
              question: "What is the largest factor in a FICO score, and what is its weight?",
              options: [
                "Credit utilization, at 35%",
                "Payment history, at 35%",
                "Length of credit history, at 30%",
                "New credit, at 20%",
              ],
              answerIndex: 1,
              explanation:
                "Payment history is the heavyweight at 35%, followed by utilization at 30%, length of history at 15%, and credit mix and new credit at 10% each.",
            },
            {
              type: "mcq",
              question: "What is the common guideline for credit utilization?",
              options: [
                "Keep it under 30% of your limits, and lower is better",
                "Keep it above 50% to show you use credit",
                "Keep it at exactly 0% by never using cards",
                "Utilization doesn't affect your score",
              ],
              answerIndex: 0,
              explanation:
                "Staying under 30% of your combined limits is the standard guideline, and people with the best scores typically run even lower. Utilization is worth 30% of your score, so it pays to manage it.",
            },
            {
              type: "mcq",
              question: "What happens to your credit score when you check it yourself?",
              options: [
                "It drops a few points each time",
                "It drops, but only if you check monthly",
                "Nothing — it's a soft pull with zero effect",
                "It increases slightly",
              ],
              answerIndex: 2,
              explanation:
                "Checking your own score is a soft inquiry, which never affects your score. Hard inquiries — actual applications for new credit — are the ones that can cost a few points temporarily.",
            },
            {
              type: "short",
              question: "Why can closing an old, paid-off credit card lower your score even though your habits haven't changed?",
              answerText:
                "Closing the card removes its limit from your total available credit, so the same balances become a larger share of what's available and utilization jumps. Over time it also shrinks the length of your credit history, a second factor working against you.",
              explanation:
                "In the lesson's example, closing a $1,000-limit card doubled utilization from 30% to 60% overnight. Keeping old no-fee cards open preserves both your limits and your account age.",
            },
          ],
          flashcards: [
            {
              front: "FICO factor weights",
              back: "Payment history 35%, utilization 30%, length of history 15%, credit mix 10%, new credit 10%.",
            },
            {
              front: "Utilization guideline",
              back: "Keep balances under 30% of total limits — and lower is better. Utilization is 30% of your score.",
            },
            {
              front: "Closing an old card",
              back: "Shrinks total limits (utilization jumps immediately) and eventually your average account age. Keep no-fee cards open.",
            },
            {
              front: "Hard vs soft pull",
              back: "Hard: an application for new credit; may cost a few points briefly. Soft: checking your own score; costs nothing, ever.",
            },
          ],
          challenge: {
            kind: "explain",
            prompt:
              "Your friend Marcus paid off his oldest credit card last month and proudly closed it. His score then dropped 40 points, and he's convinced the system is rigged. Using the FICO factors and their weights, explain to Marcus what actually happened and what he should do going forward.",
            rubric: [
              "Explains the utilization effect: closing the card removed its limit, raising the balance-to-limit ratio (30% of the score)",
              "Explains the length-of-history effect (15%) of losing his oldest account over time",
              "Cites the major factor weights accurately, at least payment history 35% and utilization 30%",
              "Gives constructive next steps, such as keeping remaining no-fee cards open, paying balances down, and continuing on-time payments",
            ],
            sampleAnswer:
              "Marcus, nothing is rigged — closing that card deleted its limit from your total available credit, so your existing balances instantly became a bigger fraction of the credit you have, and utilization is 30% of your FICO score. Because it was your oldest account, you've also started a slow clock against the length-of-history factor, worth another 15%. The good news is that payment history, the biggest factor at 35%, is untouched and still working for you. Going forward, keep your remaining no-fee cards open and pay balances down so utilization sits well under 30%, and the score should recover within months. Next time a card hits zero, just leave it open with a small occasional purchase instead of closing it.",
          },
        },
      ],
    },
    {
      title: "Growing Wealth",
      nodes: [
        {
          title: "Compound Interest: The Eighth Wonder",
          description: "See how money that earns money on its own earnings turns time into your most valuable financial asset.",
          difficulty: "beginner",
          estimatedMinutes: 10,
          lesson: {
            hook: "Einstein probably never called compound interest the eighth wonder of the world — but the misquote survives because the math really is that startling. Money that earns money, which then earns money itself, snowballs in a way human intuition reliably underestimates.",
            concepts: [
              {
                term: "Compound interest",
                definition:
                  "Earning returns not just on your original money but on all the returns it has already generated. Growth feeds growth, which is why the curve starts flat and ends steep.",
              },
              {
                term: "Rule of 72",
                definition:
                  "A mental shortcut: divide 72 by your annual return percentage to estimate the years needed to double your money. At 8%, that's 72 ÷ 8 = 9 years; at 6%, about 12 years.",
              },
              {
                term: "Time horizon",
                definition:
                  "How long your money stays invested — the single most powerful variable in compounding, because the dramatic growth happens in the later doublings.",
              },
              {
                term: "Average annual return",
                definition:
                  "The long-run yearly growth rate you assume. Diversified stock portfolios have historically averaged roughly 7-10% per year before inflation over long periods, though any single year swings wildly.",
              },
            ],
            example:
              "Ava invests $300 a month starting at age 25; Ben starts the same $300 a month at 35. Assuming a 7% average annual return, Ava has roughly $787,000 at 65 after contributing $144,000, while Ben has about $366,000 after contributing $108,000. Ava's extra $36,000 of contributions turned into an extra $421,000 — the decade of compounding did the heavy lifting, not the deposits.",
            commonMistakes: [
              "Waiting to invest until you can afford 'meaningful' amounts — small money plus long time beats big money plus short time surprisingly often.",
              "Cashing out early and interrupting the curve right before its steep part — the final doublings are where most of the growth lives.",
              "Spending months hunting for the perfect investment while your money sits in cash earning nothing; a good-enough start today outruns a perfect start in two years.",
            ],
            whyItMatters:
              "Every year you delay is a year subtracted from the steep end of the curve, where compounding does its most dramatic work. Starting young — even tiny — is the closest thing to a cheat code that finance offers.",
            summary:
              "Compounding means returns earn returns, the rule of 72 estimates doubling time, and starting early matters more than starting big.",
          },
          quiz: [
            {
              type: "mcq",
              question: "Using the rule of 72, how long will money take to double at an 8% annual return?",
              options: ["About 6 years", "About 9 years", "About 12 years", "About 16 years"],
              answerIndex: 1,
              explanation:
                "Divide 72 by the return: 72 ÷ 8 = 9 years. The same shortcut says 6% doubles in about 12 years and 12% in about 6.",
            },
            {
              type: "mcq",
              question: "What makes compound interest different from simple interest?",
              options: [
                "It's only available in retirement accounts",
                "You earn returns on your past returns, not just your original money",
                "It's calculated only once per year",
                "It only applies to amounts over $10,000",
              ],
              answerIndex: 1,
              explanation:
                "With simple interest, only your principal earns. With compounding, every dollar of past growth joins the workforce too — that's why the curve accelerates over time.",
            },
            {
              type: "mcq",
              question:
                "In the lesson's example, Ava (starting at 25) contributed only $36,000 more than Ben (starting at 35). Why did she end up about $421,000 ahead?",
              options: [
                "She picked better investments than Ben",
                "She earned a higher interest rate",
                "Her money had ten extra years to compound, including more of the steep late doublings",
                "She paid lower taxes than Ben",
              ],
              answerIndex: 2,
              explanation:
                "Both earned the same 7% — the only difference was time. Those ten extra years gave Ava's money more doublings, and the later doublings are the big ones.",
            },
            {
              type: "short",
              question: "Why does the lesson argue that starting to invest beats optimizing your investments?",
              answerText:
                "Time in the market is the most powerful variable in compounding, and lost time can never be recovered. A decent investment made today compounds longer than a perfect one made after two years of deliberating, so the cost of delay usually exceeds the benefit of optimization.",
              explanation:
                "The 25-versus-35 example shows the price of delay: ten years cost Ben roughly $421,000 despite nearly equal contributions. Tweaks to fund choice rarely move results that much; starting earlier reliably does.",
            },
          ],
          flashcards: [
            {
              front: "Rule of 72",
              back: "Years to double ≈ 72 ÷ annual return %. At 8%: about 9 years. At 6%: about 12 years.",
            },
            {
              front: "Compound vs simple interest",
              back: "Compound: returns earn returns, so growth accelerates. Simple: only the original principal earns.",
            },
            {
              front: "Start at 25 vs 35 ($300/month, 7%)",
              back: "Age 25: ~$787,000 by 65 on $144,000 contributed. Age 35: ~$366,000 on $108,000. The decade of delay cost ~$421,000.",
            },
            {
              front: "The biggest compounding lever",
              back: "Time. The dramatic growth lives in the later doublings, so starting early beats starting big.",
            },
          ],
          challenge: {
            kind: "solve",
            prompt:
              "Noor invests $10,000 at age 29 and earns an average 6% annual return. Using only the rule of 72, estimate how many years one doubling takes, how many doublings she gets by age 65, and roughly how much she'll have — no compound interest calculator allowed.",
            rubric: [
              "Applies the rule of 72 correctly: 72 ÷ 6 = 12 years per doubling",
              "Counts the doublings over 36 years: three (around ages 41, 53, and 65)",
              "Computes the result by doubling: $10,000 → $20,000 → $40,000 → $80,000",
              "Notes the answer is an estimate and/or that one more doubling (more time or return) would double the final figure again",
            ],
            sampleAnswer:
              "At a 6% return, the rule of 72 says each doubling takes about 72 ÷ 6 = 12 years. From age 29 to 65 is 36 years, which fits exactly three doublings — around ages 41, 53, and 65. So $10,000 becomes $20,000, then $40,000, then roughly $80,000 by retirement, without Noor adding another cent. It's an estimate, but it lands strikingly close to the exact math — and it shows why one more doubling, from starting earlier or retiring later, would mean $160,000 instead.",
          },
        },
        {
          title: "Index Funds & Why Most People Shouldn't Stock-Pick",
          description: "Learn why owning the whole market at rock-bottom cost quietly beats most professionals — and nearly all amateurs.",
          difficulty: "intermediate",
          estimatedMinutes: 11,
          lesson: {
            hook: "Here's an uncomfortable fact for Wall Street: over long periods, roughly nine in ten professional fund managers fail to beat the plain market index they're paid to outsmart. The boring strategy — own everything, pay almost nothing, keep buying — is also the winning one.",
            concepts: [
              {
                term: "Index fund",
                definition:
                  "A fund that simply buys and holds every stock in a market index, like the S&P 500, instead of paying managers to guess winners. You get the market's return, minus only a tiny fee.",
              },
              {
                term: "Diversification",
                definition:
                  "Spreading money across hundreds or thousands of companies so no single disaster sinks you. One bankrupt company might be 20% of a stock-picker's portfolio but a rounding error inside a broad index.",
              },
              {
                term: "Expense ratio",
                definition:
                  "The annual fee a fund charges, as a percentage of your money. Broad index funds charge as little as 0.03%; many actively managed funds charge 1% or more — a gap that compounds into staggering sums.",
              },
              {
                term: "Dollar-cost averaging (DCA)",
                definition:
                  "Investing a fixed amount on a fixed schedule regardless of headlines. You automatically buy more shares when prices are low, fewer when they're high, and never have to guess the 'right' moment.",
              },
            ],
            example:
              "Take $100,000 growing at 7% a year before fees for 30 years. With a 0.03% expense ratio it compounds to roughly $755,000; with a 1% fee, the same portfolio reaches only about $574,000. That 'tiny' one percent quietly consumed around $180,000 — and per S&P's long-running SPIVA scorecards, the expensive active managers usually deliver worse raw performance over long horizons, not better.",
            commonMistakes: [
              "Dismissing a 1% fee as too small to matter — over decades it can devour a six-figure chunk of your ending balance.",
              "Chasing last year's hottest fund or stock; yesterday's winners are already expensive, and performance rarely repeats on schedule.",
              "Treating market dips as a reason to stop buying, when dollar-cost averaging works precisely because you keep purchasing through them.",
            ],
            whyItMatters:
              "Buying the index means accepting the market's return, which sounds like settling — until you realize most professionals, with research teams and Bloomberg terminals, fail to do better after fees. Settling for 'average' here puts you ahead of the vast majority of investors.",
            summary:
              "Buy broad, low-cost index funds on an automatic schedule, ignore the noise, and let the market's return — minus almost no fees — do the work.",
          },
          quiz: [
            {
              type: "mcq",
              question: "What does an index fund do?",
              options: [
                "Hires star managers to pick winning stocks",
                "Holds all the stocks in a market index for a very low fee",
                "Guarantees a fixed return every year",
                "Invests only in technology companies",
              ],
              answerIndex: 1,
              explanation:
                "An index fund passively holds everything in its index — the S&P 500, for example — for a minimal fee. No guessing, no stars, no guarantees: just the market's return.",
            },
            {
              type: "mcq",
              question: "In the lesson's example, what difference did fees make on $100,000 over 30 years at 7% growth?",
              options: [
                "About $1,000 — fees barely matter",
                "About $180,000 less with the 1% fee than with the 0.03% fee",
                "The higher fee earned more, thanks to better managers",
                "Both portfolios ended up identical",
              ],
              answerIndex: 1,
              explanation:
                "The 0.03% portfolio reached roughly $755,000 while the 1% portfolio reached about $574,000. Small-looking fees compound into enormous differences — in the wrong direction.",
            },
            {
              type: "mcq",
              question: "Over long periods, how do most professional active fund managers perform against their benchmark index?",
              options: [
                "Most beat it comfortably",
                "About half beat it consistently",
                "Roughly nine in ten fail to beat it",
                "They all match it exactly",
              ],
              answerIndex: 2,
              explanation:
                "S&P's SPIVA scorecards consistently find that over 15+ years, roughly 90% of U.S. large-cap active funds underperform their index — largely because their fees compound against them.",
            },
            {
              type: "short",
              question: "What is dollar-cost averaging, and what problem does it solve?",
              answerText:
                "Dollar-cost averaging means investing a fixed amount on a regular schedule — say $500 every month — regardless of market conditions. It solves the timing problem: you never have to guess the right moment, you automatically buy more shares when prices drop, and you keep investing through scary headlines.",
              explanation:
                "Humans are wired to buy when markets feel euphoric and freeze when they fall — exactly backwards. A fixed schedule removes the decision entirely and turns volatility into a quiet advantage.",
            },
          ],
          flashcards: [
            {
              front: "Index fund",
              back: "A fund that holds an entire market index (like the S&P 500) for a tiny fee — the market's return without picking stocks.",
            },
            {
              front: "Expense ratio impact",
              back: "$100,000 at 7% for 30 years: ~$755,000 with a 0.03% fee vs ~$574,000 with a 1% fee. The 'small' fee ate ~$180,000.",
            },
            {
              front: "Active manager track record",
              back: "Per S&P's SPIVA scorecards, roughly 90% of U.S. large-cap active funds trail their index over 15+ years, mostly because fees compound against them.",
            },
            {
              front: "Dollar-cost averaging",
              back: "Invest a fixed amount on a fixed schedule. Buys more shares when cheap, removes market timing, keeps you investing through dips.",
            },
          ],
          challenge: {
            kind: "decide",
            prompt:
              "Your coworker Theo just received a $12,000 bonus and plans to split it across five stocks he 'has a good feeling about,' arguing that index funds are for people who can't do research. Decide whether to endorse his plan or propose an alternative, using diversification, fees, and the professional track record as your evidence.",
            rubric: [
              "Takes a clear position rather than hedging both ways",
              "Uses the active-management evidence correctly (roughly 90% of professionals trail the index over long periods)",
              "Explains the concentration risk of five stocks versus broad diversification",
              "Acknowledges the appeal of stock-picking or offers a reasonable compromise, such as a small fun-money allocation",
            ],
            sampleAnswer:
              "I'd talk Theo out of it — not because research is worthless, but because the evidence is brutal: roughly nine in ten professional managers, armed with analyst teams and Bloomberg terminals, fail to beat the index over 15-plus years, and Theo has a feeling and a lunch break. Five stocks also means one blowup can vaporize 20% of his bonus, while a broad index fund spreads the $12,000 across hundreds of companies for a fee near 0.03%. The honest compromise is a fun-money carve-out: $11,000 into a low-cost index fund, $1,000 to scratch the stock-picking itch. If his picks beat the index over five years, he earns the bragging rights cheaply — and if not, the lesson cost $1,000 instead of $12,000.",
          },
        },
        {
          title: "Retirement Accounts & The Free Money Rule",
          description: "Capture every dollar of employer match, choose between traditional and Roth without the jargon, and put your dollars in the right order.",
          difficulty: "intermediate",
          estimatedMinutes: 12,
          lesson: {
            hook: "Somewhere in your benefits paperwork may sit the only guaranteed 100% return in all of finance: the employer match. Skipping it is turning down a raise you already earned.",
            concepts: [
              {
                term: "Employer match",
                definition:
                  "Money your employer adds to your 401(k) when you contribute — commonly dollar-for-dollar on the first 3-5% of salary. A full dollar-for-dollar match is an instant, guaranteed 100% return, which nothing else in finance offers.",
              },
              {
                term: "Traditional vs Roth",
                definition:
                  "Traditional accounts give you a tax break now and tax the withdrawals in retirement; Roth accounts tax you now and make qualified withdrawals tax-free later. Rough guide: Roth shines if you expect higher tax rates later (common early in a career); traditional shines in high-earning years.",
              },
              {
                term: "IRA (Individual Retirement Account)",
                definition:
                  "A tax-advantaged account you open yourself at any brokerage — no employer required — in traditional or Roth flavors. Annual limits adjust over time ($7,500 in 2026, versus $24,500 for 401(k)s), and the money must actually be invested once it's in.",
              },
              {
                term: "The priority order",
                definition:
                  "A widely used sequence for each new dollar: capture the full employer match, then crush high-interest debt, then fill tax-advantaged accounts like IRAs and the rest of your 401(k), and only then invest in regular taxable accounts.",
              },
            ],
            example:
              "Rosa earns $60,000 and her employer matches contributions dollar-for-dollar up to 4% of salary. By contributing $2,400 a year, she receives another $2,400 free — an instant 100% return before the market even moves. Compounding at 7%, the employer's contributions alone grow to roughly $480,000 over a 40-year career. Skipping the match wouldn't be caution; it would be declining part of her own paycheck.",
            commonMistakes: [
              "Contributing less than the full match — or aggressively prepaying a 4% car loan first — and leaving a guaranteed 100% return on the table.",
              "Cashing out a 401(k) when changing jobs, which triggers taxes plus a 10% early-withdrawal penalty and amputates years of compounding; roll it over instead.",
              "Funding an IRA and forgetting to invest it — contributions can sit in cash by default, compounding at approximately nothing.",
            ],
            whyItMatters:
              "The order you deploy dollars in matters as much as how hard you save: nothing else pays a guaranteed, instant 100% like the match, and the logic travels worldwide even when the account names become RRSPs, ISAs, or superannuation. (This is education, not personalized financial advice — though 'take the free money' is about as uncontroversial as money guidance gets.)",
            summary:
              "Take every dollar of match first, then kill high-interest debt, then fill tax-advantaged accounts, then invest the rest — free money waits for no one.",
          },
          quiz: [
            {
              type: "mcq",
              question: "Why is capturing the full employer match considered the first priority for new savings dollars?",
              options: [
                "It's required by law",
                "A dollar-for-dollar match is an instant, guaranteed 100% return",
                "Matched money earns higher stock returns than other money",
                "It lowers your credit utilization",
              ],
              answerIndex: 1,
              explanation:
                "When your employer matches your contribution dollar-for-dollar, your money doubles immediately and risk-free. No investment, and almost no debt payoff, can promise that.",
            },
            {
              type: "mcq",
              question: "What is the core difference between traditional and Roth accounts?",
              options: [
                "Traditional is for stocks, Roth is for bonds",
                "Traditional taxes you now; Roth taxes you in retirement",
                "Traditional gives a tax break now and taxes withdrawals later; Roth taxes you now and withdrawals are tax-free later",
                "Only employers can open Roth accounts",
              ],
              answerIndex: 2,
              explanation:
                "It's all about when the tax bill arrives: traditional defers it to retirement, while Roth settles it today in exchange for tax-free withdrawals later. Expecting higher tax rates later favors Roth; peak-earning years favor traditional.",
            },
            {
              type: "mcq",
              question: "According to the priority order, where should a new dollar go after the full employer match is captured?",
              options: [
                "Straight into a taxable brokerage account",
                "Toward high-interest debt",
                "Into individual stocks",
                "Into checking, for flexibility",
              ],
              answerIndex: 1,
              explanation:
                "The sequence is match, then high-interest debt, then tax-advantaged accounts like IRAs and the rest of the 401(k), then taxable investing. A 24% credit card outranks everything except free money.",
            },
            {
              type: "short",
              question:
                "Your friend has a 24% credit card balance, a 5% car loan, and an unclaimed dollar-for-dollar employer match. Using the priority order, where should her next dollars go, and why?",
              answerText:
                "First capture the full match, since a dollar-for-dollar match is an instant, guaranteed 100% return — better than even the 24% saved by paying down the card. Then attack the 24% credit card, while paying just the minimums on the 5% car loan until the bigger fires are out.",
              explanation:
                "The priority order ranks by guaranteed return: 100% from the match beats 24% from the card, which crushes 5% from the car loan. Tax-advantaged investing comes next, once the expensive debt is gone.",
            },
          ],
          flashcards: [
            {
              front: "The free money rule",
              back: "Always contribute enough to capture the full employer match — a dollar-for-dollar match is an instant, guaranteed 100% return.",
            },
            {
              front: "Traditional vs Roth in one line",
              back: "Traditional: tax break now, taxed in retirement. Roth: taxed now, tax-free in retirement. Expect higher taxes later? Roth tends to win.",
            },
            {
              front: "Priority order for each dollar",
              back: "1) Full employer match, 2) high-interest debt, 3) tax-advantaged accounts (IRA, rest of the 401(k)), 4) taxable investing.",
            },
            {
              front: "401(k) vs IRA",
              back: "401(k): through your employer, higher limits ($24,500 in 2026), where matches live. IRA: you open it yourself, $7,500 limit in 2026, traditional or Roth.",
            },
          ],
          challenge: {
            kind: "apply",
            prompt:
              "Sketch a plan for Amara: she takes home $4,500 a month with $600 unallocated, carries a $3,000 credit card balance at 23%, has a student loan at 4.5%, and her employer matches 100% of 401(k) contributions up to 3% of her $66,000 salary — she currently contributes 0%. Apply the priority order: where do her dollars go first, second, and third, and roughly how much to each?",
            rubric: [
              "Puts the match first: contributing 3% (about $165/month) to capture the full ~$165/month employer match",
              "Directs the bulk of the remaining surplus (~$435/month) at the 23% credit card rather than the 4.5% student loan",
              "Keeps the student loan at minimum payments while high-rate debt exists, with tax-advantaged investing as the step after payoff",
              "Quantifies the plan with reasonable numbers instead of staying abstract",
            ],
            sampleAnswer:
              "First, Amara should immediately contribute 3% to her 401(k) — about $165 a month on her $66,000 salary — because the dollar-for-dollar match adds another $165, an instant 100% return she's currently forfeiting. Second, the remaining roughly $435 of monthly surplus goes at the $3,000 credit card, since 23% debt is compound interest working against her; at that pace it's gone in about seven months. The 4.5% student loan just gets its minimums for now — it's cheap debt, and every spare dollar does more elsewhere. Once the card hits zero, that $435 redirects to tax-advantaged accounts like a Roth IRA, and only after those are filled does regular taxable investing enter the picture.",
          },
        },
      ],
    },
  ],
};
