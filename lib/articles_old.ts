
export type Article = {
  id: number;
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  excerpt: string;
  audience: string;
  readTime: string;
  accent: string;
  icon: string;
  intro: string;
  sections: {
    heading: string;
    body: string;
    bullets?: string[];
  }[];
  activity: string;
  game: string;
  gameDescription: string;
  keywords: string[];
};

export const categories = [
  {
    name: "Mathematics & Learning",
    slug: "mathematics",
    icon: "∑",
    color: "blue",
    description: "Build strong foundations, mathematical understanding and problem-solving skills.",
  },
  {
    name: "Parenting & Child Development",
    slug: "parenting",
    icon: "♡",
    color: "pink",
    description: "Support children's confidence, curiosity and positive learning habits.",
  },
  {
    name: "AI, Coding & Future Skills",
    slug: "ai-coding",
    icon: "⌘",
    color: "violet",
    description: "Prepare young learners for a world shaped by technology and innovation.",
  },
  {
    name: "International Education & Singapore Curriculum",
    slug: "international-education",
    icon: "◎",
    color: "cyan",
    description: "Explore Singapore education, curriculum pathways and international learning.",
  },
  {
    name: "Thought Leadership & Future Education",
    slug: "future-education",
    icon: "✧",
    color: "indigo",
    description: "Discover how AI, technology and new approaches are shaping education.",
  },
];

export const articles: Article[] = [
  {
    id: 1,
    slug: "maths-memorisation-vs-understanding",
    title: "7 Signs Your Child Is Memorising Maths — Not Actually Understanding It",
    category: categories[0].name,
    categorySlug: "mathematics",
    excerpt: "Getting the right answer is not always the same as understanding the concept. Discover seven signs of maths memorisation and how to build deeper understanding.",
    audience: "Parents · Teachers",
    readTime: "7 min read",
    accent: "blue",
    icon: "∑",
    intro: "A child may complete a worksheet perfectly but hesitate when a familiar question is presented differently. This can happen when they remember a procedure without fully understanding why it works. Mathematical learning needs memorisation, procedural fluency and conceptual understanding.",
    sections: [
      {
        heading: "Memorisation vs Understanding: What's the Difference?",
        body: "Memorisation means remembering facts, formulas and rules. Procedural fluency means applying mathematical methods accurately. Conceptual understanding means knowing why a method works and how mathematical ideas connect.",
      },
      {
        heading: "7 Signs Your Child Is Memorising Maths",
        body: "Look for repeated patterns rather than judging a child from one incorrect answer.",
        bullets: [
          "They get the right answer but cannot explain why.",
          "They freeze when questions change.",
          "They do not question unreasonable answers.",
          "They depend on just one method.",
          "They forget concepts quickly.",
          "They rely heavily on worked examples.",
          "They become uncomfortable with why questions.",
        ],
      },
      {
        heading: "Why Does Conceptual Understanding Matter?",
        body: "Mathematics is cumulative. New concepts build on previously learned ideas. Understanding foundations helps children apply knowledge to unfamiliar problems, recognise connections and develop independent problem-solving skills.",
      },
      {
        heading: "4 Ways Parents Can Help Children Understand Maths",
        body: "You do not need to be a mathematics expert to support your child's learning.",
        bullets: [
          "Ask children to explain how they reached an answer.",
          "Connect maths with shopping, cooking and everyday routines.",
          "Use objects, drawings, number lines and diagrams.",
          "Encourage exploration, mistakes and meaningful practice.",
        ],
      },
      {
        heading: "Can Technology Make Mathematics More Meaningful?",
        body: "Interactive lessons, visual explanations, educational games and personalised practice can make mathematical concepts more approachable when they encourage children to think and explore.",
      },
    ],
    activity: "Ask your child to explain why two halves make one whole. Let them use paper, drawings or objects to demonstrate their answer.",
    game: "Math Runner",
    gameDescription: "Practise mathematical thinking through short, interactive challenges.",
    keywords: ["maths memorisation vs understanding", "conceptual maths understanding", "math learning for kids"],
  },

  {
    id: 2,
    slug: "maths-anxiety-in-children",
    title: "Smart Kids Fear Maths Too: Why It Happens and How to Help",
    category: categories[1].name,
    categorySlug: "parenting",
    excerpt: "Maths anxiety is not a measure of intelligence. Understand why children fear maths and discover practical ways to build confidence.",
    audience: "Parents · Teachers",
    readTime: "8 min read",
    accent: "pink",
    icon: "♡",
    intro: "A child may do well in other subjects yet become nervous when maths homework begins. They may avoid questions, freeze during tests or worry about making mistakes. This could be maths anxiety rather than a lack of ability.",
    sections: [
      {
        heading: "What Is Maths Anxiety?",
        body: "Maths anxiety is the fear, stress or nervousness a child feels when dealing with numbers or solving maths problems. A child may understand a concept during a lesson but struggle to recall it under pressure.",
      },
      {
        heading: "Why Do Children Develop a Fear of Maths?",
        body: "There is no single cause. Fear of mistakes, test pressure, constant comparison, negative experiences and weak foundations can all contribute. Even negative comments about maths can influence a child's confidence.",
      },
      {
        heading: "5 Signs Your Child May Have Maths Anxiety",
        body: "Look beyond marks and notice how your child behaves when faced with mathematical tasks.",
        bullets: [
          "Avoids maths homework or activities.",
          "Freezes during tests.",
          "Frequently expresses a lack of confidence.",
          "Gets upset after making mistakes.",
          "Needs constant reassurance before answering.",
        ],
      },
      {
        heading: "5 Ways Parents Can Build Maths Confidence",
        body: "Create a supportive learning environment where children feel safe to explore and make mistakes.",
        bullets: [
          "Make mistakes feel normal.",
          "Give children time to think instead of rushing.",
          "Bring maths into everyday life.",
          "Appreciate effort and improvements, not just marks.",
          "Make learning enjoyable through puzzles and games.",
        ],
      },
      {
        heading: "The Goal Is Confidence, Not Perfection",
        body: "Children do not need to love every maths problem. They should feel comfortable trying, asking questions and making mistakes. If fear persists or seriously affects daily life, speak with their teacher or a qualified professional.",
      },
    ],
    activity: "Try one maths puzzle together without a timer. Focus on discussing different approaches rather than getting the answer quickly.",
    game: "Clock Station",
    gameDescription: "Explore relaxed, game-based practice with time-reading challenges.",
    keywords: ["maths anxiety in children", "maths fear", "math confidence for kids"],
  },

  {
    id: 3,
    slug: "coding-for-kids-before-13",
    title: "Why Kids Should Learn to Code Before 13 (Even If They Won’t Be Programmers)",
    category: categories[2].name,
    categorySlug: "ai-coding",
    excerpt: "Coding helps children develop logical thinking, creativity and problem-solving skills, even if they never choose programming as a career.",
    audience: "Parents · Teachers · Schools",
    readTime: "8 min read",
    accent: "violet",
    icon: "⌘",
    intro: "Children use technology every day through games, apps and smart devices. Learning to code helps them move from simply using technology to understanding and creating it. They do not need to become software engineers to benefit.",
    sections: [
      {
        heading: "5 Reasons Children Should Learn Coding",
        body: "Coding introduces useful thinking habits that extend beyond computers.",
        bullets: [
          "Better problem-solving through breaking tasks into smaller steps.",
          "Stronger logical thinking and pattern recognition.",
          "More creativity through games, animations and stories.",
          "Patience and persistence through debugging.",
          "A better understanding of the technology they use.",
        ],
      },
      {
        heading: "What Is the Right Age to Start Coding?",
        body: "There is no fixed age. Children aged 5–7 can explore patterns and simple instructions; ages 8–10 can try visual coding, animations and basic games; ages 11–13 can explore more complex projects and beginner programming.",
      },
      {
        heading: "How Can Parents Introduce Coding?",
        body: "Getting started does not have to be complicated. Try logic puzzles, visual coding blocks and small creative projects. Encourage experimentation and let children discover how to fix mistakes.",
      },
      {
        heading: "Does Every Child Need to Learn Coding?",
        body: "Not every child will become a programmer, and that is not the point. Coding can develop computational logic, structured problem-solving and the ability to give clear instructions.",
      },
    ],
    activity: "Write step-by-step instructions for a friend to move from one side of a room to another. Test the instructions and fix any missing steps.",
    game: "Math Merge",
    gameDescription: "Explore number patterns and strategic combinations while practising logical thinking.",
    keywords: ["coding for kids", "programming for children", "computational thinking"],
  },

  {
    id: 4,
    slug: "why-singapore-maths-is-effective",
    title: "What Makes Singapore Maths Click? 5 Principles Every Parent Can Use",
    category: categories[3].name,
    categorySlug: "international-education",
    excerpt: "Discover five principles behind Singapore Maths, from visual learning to conceptual understanding and real-world problem-solving.",
    audience: "Parents · Teachers · Schools",
    readTime: "8 min read",
    accent: "cyan",
    icon: "◎",
    intro: "Singapore Maths focuses on building understanding, developing problem-solving skills and helping children apply mathematical concepts in real situations. Its strength lies not only in what children learn, but how they learn it.",
    sections: [
      {
        heading: "1. Understanding Before Memorising",
        body: "Children explore why mathematical concepts work instead of simply memorising formulas. For example, they can understand multiplication through objects and groups before learning multiplication tables.",
      },
      {
        heading: "2. Learning Through Visuals",
        body: "Pictures, diagrams and number models help children understand difficult concepts. A divided shape, for example, can make fractions easier to understand.",
      },
      {
        heading: "3. Moving from Simple to Complex",
        body: "The Concrete–Pictorial–Abstract approach moves from physical objects to pictures and diagrams, and finally to numbers and mathematical symbols.",
      },
      {
        heading: "4. Focus on Problem-Solving",
        body: "Children learn to understand questions, identify useful information and explore different ways to reach an answer.",
      },
      {
        heading: "5. Connecting Maths to Real Life",
        body: "Shopping, cooking, measuring and sharing objects can help children understand mathematical concepts through everyday experiences.",
      },
      {
        heading: "What Can Parents Learn from Singapore Maths?",
        body: "Use everyday objects, drawings and real-life examples. Ask children how they reached an answer and encourage them to explore different methods.",
      },
    ],
    activity: "Use 12 counters to show one-half, one-third and one-quarter of a group. Ask your child to draw each representation.",
    game: "Chef's Pizza Fraction Adventure",
    gameDescription: "Explore fractions through a visual, food-themed learning challenge.",
    keywords: ["Singapore Maths", "Singapore mathematics method", "CPA approach"],
  },

  {
    id: 5,
    slug: "aeis-exam-preparation-guide",
    title: "Moving to Singapore? A Straightforward Guide to the AEIS Exam",
    category: categories[3].name,
    categorySlug: "international-education",
    excerpt: "Understand the AEIS pathway, examination requirements and practical preparation steps for international students moving to Singapore.",
    audience: "Parents · Teachers",
    readTime: "9 min read",
    accent: "cyan",
    icon: "◎",
    intro: "For families moving to Singapore, securing a place in a local school can be an important concern. The Admissions Exercise for International Students, or AEIS, is a pathway eligible international students should understand before planning their child's school transition.",
    sections: [
      {
        heading: "What Is the AEIS Exam?",
        body: "AEIS is conducted by Singapore's Ministry of Education, with registration and test administration handled by the Singapore Examinations and Assessment Board. It allows eligible international students to seek admission to Singapore government primary and secondary schools. Check the latest eligibility and timelines on the official MOE and SEAB websites.",
      },
      {
        heading: "What Does the AEIS Exam Test?",
        body: "Requirements differ between primary and secondary applicants. Primary applicants must meet the relevant Cambridge English Qualifications requirement before applying and take a Mathematics test. Secondary applicants take English and Mathematics tests.",
      },
      {
        heading: "5 Ways to Prepare Your Child for AEIS",
        body: "A structured preparation plan can help children become familiar with the curriculum and examination format.",
        bullets: [
          "Understand the official syllabus for the relevant level.",
          "Strengthen mathematics foundations and reasoning.",
          "Improve English skills where required.",
          "Practise under timed conditions.",
          "Track progress and review mistakes regularly.",
        ],
      },
      {
        heading: "Common AEIS Preparation Mistakes",
        body: "Avoid starting too late, ignoring the previous-level syllabus, focusing only on memorisation, neglecting English requirements or practising without reviewing mistakes.",
      },
      {
        heading: "How Can Parents Support Their Children?",
        body: "Set realistic daily goals, encourage independent learning and make time for breaks. Children need academic preparation as well as emotional support during a school transition.",
      },
    ],
    activity: "Create a weekly study map with topics your child already understands, topics they need to practise and questions to discuss with a teacher.",
    game: "Math Runner",
    gameDescription: "Use short mental-maths challenges to reinforce arithmetic skills alongside exam preparation.",
    keywords: ["AEIS exam preparation", "AEIS Singapore", "Singapore school admission"],
  },

  {
    id: 6,
    slug: "ai-gamified-learning-for-kids",
    title: "Beyond Boring Worksheets: How AI and Games Are Changing How Kids Learn",
    category: categories[4].name,
    categorySlug: "future-education",
    excerpt: "Explore how AI-powered personalisation and game-based learning can make practice more engaging while supporting meaningful understanding.",
    audience: "Parents · Teachers · Schools",
    readTime: "9 min read",
    accent: "indigo",
    icon: "✧",
    intro: "What if children could practise at their own pace and receive feedback while solving interactive challenges? Artificial intelligence and educational games are creating new ways for children to explore concepts and stay involved in learning.",
    sections: [
      {
        heading: "What Is AI-Powered Gamified Learning?",
        body: "It combines artificial intelligence, which can help personalise activities and feedback, with gamification, which uses challenges, points, rewards and levels to make learning interactive.",
      },
      {
        heading: "5 Ways AI and Gamification Can Improve Learning",
        body: "When connected to meaningful learning goals, these approaches can support a more responsive learning experience.",
        bullets: [
          "Activities that respond to a child's learning pace.",
          "Interactive challenges that encourage participation.",
          "Immediate feedback to help children understand mistakes.",
          "Problem-solving through experimentation.",
          "Progress insights for parents and educators.",
        ],
      },
      {
        heading: "Why Is This Different from Traditional Learning?",
        body: "Traditional practice may use fixed activities and delayed feedback. AI-powered gamified learning can offer adaptive activities, immediate feedback, interactive challenges and digital progress insights. Both approaches can work together.",
      },
      {
        heading: "Does Gamified Learning Actually Work?",
        body: "Gamification can improve motivation and engagement, but it does not automatically guarantee better academic results. The real value comes when games support meaningful learning goals rather than rewards alone.",
      },
      {
        heading: "What Should Parents Look for in an AI Learning Platform?",
        body: "Look for age-appropriate content, useful feedback, meaningful progress tracking, privacy protection and activities that encourage understanding rather than guessing.",
      },
    ],
    activity: "Choose a learning topic and compare a worksheet activity with an interactive challenge. Discuss which one helped you understand the concept and why.",
    game: "Intellia360 Learning Experiences",
    gameDescription: "Explore interactive learning journeys, game-based practice and guided learning activities.",
    keywords: ["AI gamified learning", "AI in education", "educational games for children"],
  },

  {
    id: 7,
    slug: "why-children-struggle-with-mathematics",
    title: "5 Hidden Maths Gaps Holding Your Child Back (Even When They Practise)",
    category: categories[0].name,
    categorySlug: "mathematics",
    excerpt: "Regular practice does not always solve a maths difficulty. Discover five foundational gaps that may be affecting your child's progress.",
    audience: "Parents · Teachers",
    readTime: "8 min read",
    accent: "blue",
    icon: "∑",
    intro: "Mathematics works like a staircase: each new topic rests on the steps underneath it. When an earlier concept is unclear, later topics such as percentages, algebra and multi-step problems can become overwhelming, even for children who practise regularly.",
    sections: [
      {
        heading: "1. Weak Number Sense",
        body: "Children may count confidently but struggle to estimate quantities, compare numbers or recognise number patterns. Bring estimation into everyday routines to strengthen number sense.",
      },
      {
        heading: "2. Difficulty Understanding Place Value",
        body: "Children need to understand that a digit's position determines its value. Use blocks, number charts and grouped objects to demonstrate hundreds, tens and ones.",
      },
      {
        heading: "3. Memorising Operations Without Understanding Them",
        body: "Knowing multiplication tables is useful, but children should understand what multiplication and division mean. Use practical sharing examples to explain groups and equal distribution.",
      },
      {
        heading: "4. Confusion About Fractions and Decimals",
        body: "Children need to understand that fractions represent parts of a whole. Pizza slices, paper folding, measuring cups and number lines can make these ideas easier to visualise.",
      },
      {
        heading: "5. Struggling with Mathematical Word Problems",
        body: "A child may know how to calculate but struggle to understand what a question is asking. Ask them to identify the information given, what needs to be found and which operation fits.",
      },
      {
        heading: "More Practice Isn't Always the Answer",
        body: "Extra worksheets rarely fix an unclear concept on their own. Focus on understanding, visual models and gradual confidence-building.",
      },
    ],
    activity: "Ask your child to show the number 352 using hundreds, tens and ones, then draw it and write it in expanded form.",
    game: "Math Runner",
    gameDescription: "Revisit mathematical foundations through short and engaging practice rounds.",
    keywords: ["why children struggle with mathematics", "math learning gaps", "math foundations"],
  },

  {
    id: 8,
    slug: "growth-mindset-in-children",
    title: "From “I Can’t” to “Not Yet”: How to Raise Kids Who Enjoy a Challenge",
    category: categories[1].name,
    categorySlug: "parenting",
    excerpt: "Help children develop a growth mindset by making mistakes useful, celebrating progress and encouraging effective learning strategies.",
    audience: "Parents · Teachers",
    readTime: "8 min read",
    accent: "pink",
    icon: "♡",
    intro: "Children sometimes avoid difficult tasks because they fear mistakes or believe their abilities cannot change. A growth mindset helps them see that skills can develop through learning, effective strategies, practice and support.",
    sections: [
      {
        heading: "What Is a Growth Mindset?",
        body: "A growth mindset is the belief that skills and abilities improve through learning, effective strategies, practice and support. It encourages children to see mistakes as opportunities to learn.",
      },
      {
        heading: "5 Ways Parents Can Build a Growth Mindset",
        body: "Children learn positive attitudes when adults respond constructively to challenges.",
        bullets: [
          "Praise strategies and progress, not only correct answers.",
          "Make mistakes a normal part of learning.",
          "Introduce small, achievable challenges.",
          "Encourage the phrase 'not yet'.",
          "Lead by example when learning something unfamiliar.",
        ],
      },
      {
        heading: "What Should Parents Avoid?",
        body: "Avoid comparing children with others, expecting instant results, praising effort without helping improve strategies or turning every learning activity into a competition.",
      },
      {
        heading: "Can Interactive Learning Encourage a Growth Mindset?",
        body: "Games and interactive challenges give children a safe space to test ideas, retry and notice progress. Effective learning still needs guidance, feedback and support.",
      },
    ],
    activity: "Choose a small puzzle that feels challenging. After trying it, discuss what worked, what did not and what strategy you might try next.",
    game: "Tug of War",
    gameDescription: "Take on a friendly maths challenge and learn from every attempt.",
    keywords: ["growth mindset in children", "raising resilient children", "children enjoy challenges"],
  },

  {
    id: 9,
    slug: "ai-for-kids-essential-skills",
    title: "Kids Already Use AI Every Day — Here Are 5 Skills They Actually Need",
    category: categories[2].name,
    categorySlug: "ai-coding",
    excerpt: "Help children understand artificial intelligence, question its answers, protect their privacy and use digital tools responsibly.",
    audience: "Children · Parents · Teachers · Schools",
    readTime: "9 min read",
    accent: "violet",
    icon: "⌘",
    intro: "From voice assistants and recommendation systems to educational apps and AI chatbots, children interact with artificial intelligence more often than they may realise. They need more than the ability to use these tools: they need to understand and question them.",
    sections: [
      {
        heading: "What Is AI? A Simple Explanation for Children",
        body: "Artificial intelligence refers to technology that performs tasks such as recognising patterns, understanding language, generating content and making predictions. Familiar examples include voice assistants, recommendation systems and image recognition.",
      },
      {
        heading: "5 Important AI Skills Children Should Learn",
        body: "AI literacy helps children become thoughtful and responsible users of technology.",
        bullets: [
          "Understand how AI uses data and patterns.",
          "Think critically and fact-check AI responses.",
          "Use AI to support creativity and problem-solving.",
          "Protect personal information and practise digital safety.",
          "Understand fairness, responsibility and AI ethics.",
        ],
      },
      {
        heading: "How Can Parents Introduce AI to Children?",
        body: "Explore voice assistants, classification games, age-appropriate creative tools and AI answers together. Ask children to compare responses with trusted references and discuss limitations.",
      },
      {
        heading: "AI Literacy Isn't the Same as Coding",
        body: "Coding teaches children how to instruct computers and build software. AI literacy helps them understand, question and responsibly navigate intelligent tools. Children can develop AI literacy without writing code.",
      },
    ],
    activity: "Ask an AI tool a simple factual question with adult supervision. Compare its answer with a trusted source and discuss any differences.",
    game: "Vector Sky",
    gameDescription: "Explore structured challenges and spatial thinking alongside future-skills learning.",
    keywords: ["AI for kids", "artificial intelligence for children", "AI literacy"],
  },

  {
    id: 10,
    slug: "singapore-maths-curriculum-guide-parents",
    title: "New to Singapore Schools? How to Help Your Child Adapt to Singapore Maths",
    category: categories[3].name,
    categorySlug: "international-education",
    excerpt: "Help your child adjust to Singapore's mathematics curriculum with practical advice on learning methods, foundational skills and school transitions.",
    audience: "Parents · Teachers",
    readTime: "9 min read",
    accent: "cyan",
    icon: "◎",
    intro: "Moving to a new country can be exciting, but adjusting to a different school curriculum takes planning. For families relocating to Singapore, understanding the mathematics curriculum can make the transition smoother.",
    sections: [
      {
        heading: "Understanding Singapore's Mathematics Curriculum",
        body: "Singapore's mainstream primary education spans six years, from Primary 1 to Primary 6. The mathematics syllabus covers numbers and algebra, measurement, geometry and statistics, alongside reasoning, communication and problem-solving.",
      },
      {
        heading: "Signature Methods Your Child Will Meet",
        body: "The Concrete–Pictorial–Abstract approach introduces ideas through hands-on activities, diagrams and finally mathematical symbols. Bar models help children visualise quantities and relationships in word problems.",
      },
      {
        heading: "Common Challenges for New Arrivals",
        body: "Children may encounter different topic sequences, unfamiliar problem-solving methods, new mathematical vocabulary and greater emphasis on explaining their reasoning. These differences do not automatically mean a child is behind.",
      },
      {
        heading: "How Parents Can Prepare Before Moving",
        body: "Review foundational concepts and help children become familiar with visual methods.",
        bullets: [
          "Review number sense, multiplication, division, fractions and place value.",
          "Practise drawing simple bar models.",
          "Encourage children to explain their reasoning.",
          "Use everyday situations to practise maths.",
          "Allow time to adjust to a new school and routine.",
        ],
      },
      {
        heading: "Mainstream MOE vs International Schools",
        body: "Singapore offers mainstream government-funded schools and international schools with different curricula and admission processes. Review official MOE guidance and discuss your child's transition with the school.",
      },
    ],
    activity: "Create a learning map with three columns: concepts your child knows, concepts they are practising and questions to ask the teacher.",
    game: "Chef's Pizza Fraction Adventure",
    gameDescription: "Practise visual fractions at a pace that suits your child's current learning goals.",
    keywords: ["Singapore Maths curriculum", "moving to Singapore with children", "Singapore school maths"],
  },

  {
    id: 11,
    slug: "future-of-education-classroom-2030",
    title: "What Will Your Child’s Classroom Look Like in 2030? 5 Big Shifts Ahead",
    category: categories[4].name,
    categorySlug: "future-education",
    excerpt: "Explore five possible changes in future classrooms, from personalised learning and AI assistants to immersive experiences and the evolving role of teachers.",
    audience: "Parents · Teachers · Schools",
    readTime: "10 min read",
    accent: "indigo",
    icon: "✧",
    intro: "By 2030, technology could reshape how children practise, how teachers guide classrooms and how parents follow progress. The future classroom will depend on more than devices: it will need thoughtful teaching, human connection and equal access.",
    sections: [
      {
        heading: "1. Seamless Home-to-School Personalisation",
        body: "Connected learning platforms may help identify where students need support and adapt activities to their progress, while teachers use learning insights to guide instruction.",
      },
      {
        heading: "2. AI as an Everyday Learning Assistant",
        body: "AI tools may help students unpack unfamiliar concepts, test their reasoning and brainstorm project ideas. Children will also need to question AI-generated answers and think independently.",
      },
      {
        heading: "3. Collaborative Quests Replacing Solo Drills",
        body: "Interactive simulations, puzzles and team challenges can connect curriculum goals with collaborative problem-solving.",
      },
      {
        heading: "4. Virtual and Augmented Reality Classrooms",
        body: "Virtual and augmented reality may allow children to explore the solar system, inspect three-dimensional geometry, visit historical sites and experience interactive science simulations.",
      },
      {
        heading: "5. Teachers Will Become Even More Important",
        body: "Technology can support explanations, practice and progress tracking, but it cannot replace human understanding, encouragement, mentorship and emotional support.",
      },
      {
        heading: "Challenges We Cannot Ignore",
        body: "A technology-rich future needs careful attention to digital inequality, privacy, screen time and overdependence on AI. Technology should complement offline play and real-world interaction.",
      },
    ],
    activity: "Imagine a classroom activity combining a hands-on task, a digital resource and a group discussion. Explain what each part adds to learning.",
    game: "Intellia360 Learning Experiences",
    gameDescription: "Explore interactive learning activities and game-based practice.",
    keywords: ["future of education", "classroom of 2030", "technology in education"],
  },
];

// --------------------------------------------------
// ARTICLE THUMBNAILS
// Unique image mapping for all 11 blog articles.
// Image files must be placed in public/images/discover/
// --------------------------------------------------

export const articleThumbnails: Record<
  string,
  {
    src: string;
    alt: string;
  }
> = {
  "maths-memorisation-vs-understanding": {
    src: "/images/discover/maths-understanding.webp",
    alt: "Child exploring mathematical concepts on a tablet with glowing mathematical symbols",
  },

  "maths-anxiety-in-children": {
    src: "/images/discover/maths-anxiety.webp",
    alt: "Child learning mathematics in a calm and supportive environment",
  },

  "coding-for-kids-before-13": {
    src: "/images/discover/coding-kids.webp",
    alt: "Young learner exploring coding and programming through an interactive screen",
  },

  "why-singapore-maths-is-effective": {
    src: "/images/discover/singapore-maths.webp",
    alt: "Child learning mathematics using visual models and mathematical objects",
  },

  "aeis-exam-preparation-guide": {
    src: "/images/discover/aeis-guide.webp",
    alt: "Student preparing for an academic examination with books and study materials",
  },

  "ai-gamified-learning-for-kids": {
    src: "/images/discover/ai-gamified-learning.webp",
    alt: "Child enjoying an interactive AI-powered educational game",
  },

  "why-children-struggle-with-mathematics": {
    src: "/images/discover/maths-gaps.webp",
    alt: "Child exploring number blocks and mathematical foundations",
  },

  "growth-mindset-in-children": {
    src: "/images/discover/growth-mindset.webp",
    alt: "Child confidently solving a challenging learning activity",
  },

  "ai-for-kids-essential-skills": {
    src: "/images/discover/ai-literacy.webp",
    alt: "Young learner exploring artificial intelligence technology",
  },

  "singapore-maths-curriculum-guide-parents": {
    src: "/images/discover/singapore-curriculum.webp",
    alt: "Child learning mathematics through diagrams and visual models",
  },

  "future-of-education-classroom-2030": {
    src: "/images/discover/future-classroom.webp",
    alt: "Children learning in a technology-enabled modern classroom",
  },
};

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
