export type ProgramPage = {
  slug: string;
  title: string;
  summary: string;
  body: string[];
  sections?: { title: string; body: string }[];
};

export const programsIndex = {
  title: 'Programs',
  intro:
    'A research-based core curriculum paired with phonics, character education, Spanish, sign language for our youngest learners, and enrichment beyond the classroom.',
};

export const programs: ProgramPage[] = [
  {
    slug: 'curriculum',
    title: 'Curriculum',
    summary:
      'Learn Every Day and Letterland form the academic foundation of our education-based preschool program.',
    body: [
      'At Oakcrest Preparatory Academy, we are an academic, education-based preschool where curriculum choice is central to our program. Learn Every Day was developed from current research on how children learn best. Principles outlined by the National Association for the Education of Young Children (NAEYC) as essential to best practice guided its design. Each of the 36 thematic units is developmentally appropriate.',
      'Learn Every Day is flexible, so teachers can adapt lessons to the needs and academic levels of children in their classroom. It recognizes that teachers are innovative and creative—able to select books, songs, or games that fit a particular group. Every child learns differently, so teachers can plan activities that meet individual needs. Each day includes opportunities for sensory play, music, movement, math, science, social studies, self-help skills, social development, gross-motor development, literacy, art, and more.',
      'The goal is a positive classroom community filled with meaningful learning. Teachers introduce key concepts and related ideas that invite open-ended, child-directed thinking. Through questions and exploration, children are guided toward deeper understanding while actively constructing their own learning.',
      'Learn Every Day is paired with Letterland, our phonics program, for a well-rounded experience. Letterland teaches phonics through a story-based approach that engages children with story logic, music, actions, alliteration, movement, art, songs, sensory play, games, and role-playing. Systematic instruction strengthens decoding and word recognition. Letterland aligns with the Common Core and is widely used in public schools across North and South Carolina. Children ages one and up enjoy Letterland in the classroom—characters are introduced early so that by Pre-Kindergarten, children recognize characters, letters, and sounds, creating a smooth path toward blending sounds and reading.',
      'The award-winning Letterland program was created more than 50 years ago and has proven effective in classrooms in 111 countries around the world.',
    ],
  },
  {
    slug: 'enrichment',
    title: 'Enrichment Programs',
    summary:
      'Resource rooms, chef-prepared healthy meals, gardens, and specialty enrichments expand learning beyond a single classroom.',
    body: [
      'Oakcrest Preparatory Academy offers additional resource rooms for students, including an Art Studio, Technology Center, Atrium, and Sensory/Tactile Room. These spaces supplement classroom lessons so children do not spend the entire day in one room. Moving between spaces also helps children practice skills such as walking in the hall and following directions. Enrichment activities introduce extracurricular experiences so children can discover interests and strengths. We invest in our students, families, staff, and community.',
      'Together with our chef and a focus on solid, home-cooked, healthy meals, we help families connect early childhood education with healthy choices and physical activity. As part of our Healthy Kids Initiative, our Outdoor Learning Center includes Classroom Gardens where children select, plant, cultivate, and harvest vegetables—and enjoy making a salad from produce they grew themselves.',
    ],
    sections: [
      {
        title: 'Yoga Kids',
        body: 'Yoga Kids is an innovative approach that reduces stress and engages mind and body for better learning. Yoga helps children develop emotional intelligence, communication skills, trust, and empathy, and supports teamwork and leadership. Sessions integrate fitness, social-emotional learning, and cognitive skills into age-appropriate activities lasting 5 to 30 minutes, accessible at all skill levels. Oakcrest offers Yoga for Kids in the spring for students ages 3 and up.',
      },
      {
        title: 'In-House Enrichments',
        body: 'Children enjoy a rotation of in-house enrichments including Art, Cooking, Science, and Physical Education. Art explores materials and process-art approaches. Cooking builds math, science, sensory, cooperation, and following-directions skills. Science rotations turn classrooms into labs for hypothesizing, predicting, experimenting, and observing. Physical Education practices gross-motor skills—jump rope, balance, basketball, and hula hoop—outdoors or in the Atrium when weather interferes.',
      },
      {
        title: 'Oakcrest Tumblers',
        body: 'Tumbling is a non-competitive program that teaches basic tumbling and gymnastic skills. It helps children develop motor coordination, flexibility, strength, listening skills, and the ability to follow directions. One- and two-year-old classrooms enjoy music and tumbling in our Atrium throughout the school year.',
      },
      {
        title: 'Charitable Community Investment Fund',
        body: 'The Oakcrest Preparatory Academy Charitable Community Investment Fund is developed through our after-school program to support local arts and science and deepen student civic engagement. Character traits such as compassion, citizenship, generosity, giving, and gratefulness are practiced through giving back. Students help organize time, gifts, efforts, and events. Through Pink Sunshine and sponsored events, proceeds support local charities focused on the welfare of children in our community.',
      },
      {
        title: 'Mr. Music',
        body: 'Mr. Music has been part of Oakcrest enrichment since we opened. The Mr. Music Man Company was established in 2000 by Robert and Cynthia Lowery. Music professionals deliver high-energy lessons that develop gross- and fine-motor skills, social health, and cognition through a play-while-you-learn approach covering scales, chords, note recognition, and tempo using games, music, and dance.',
      },
      {
        title: 'TotStart Tennis',
        body: 'TotStart Tennis combines fun with structured athletic movement, hand-eye skills, and an introduction to tennis. Designed for ages roughly 2–5, it builds on children’s ability to catch and throw while channeling energy into learning.',
      },
      {
        title: 'Alpha Soccer',
        body: 'Alpha Soccer Enrichment introduces soccer beginning at age two. Soccer builds social skills, physical ability, confidence, character, and leadership through age-adjusted scenarios that encourage critical thinking and problem-solving—with an emphasis on fun.',
      },
    ],
  },
  {
    slug: 'character-education',
    title: 'Character Education Initiatives',
    summary:
      'Character education is foundational at Oakcrest—Responsibility, Respect, Caring, Fairness, Trustworthiness, and Citizenship.',
    body: [
      'Character education is a foundational building block at Oakcrest Preparatory Academy. Our character components are Responsibility, Respect, Caring, Fairness, Trustworthiness, and Citizenship. The 7 Habits of Happy Kids is a core part of our character education programs.',
      'The 7 Habits of Happy Kids by Sean Covey helps students ages 2 and up learn time-tested principles of good character. The program uses characters and stories to teach children to be proactive, positive, and broad thinkers—and to look for win-win outcomes. It is discussion-driven, with interactive group conversation. Themes include having a plan, work before play, everyone can win, listen before speaking, together is better, and balance is best.',
      'Character education for after-school students is more comprehensive than our preschool program. School-age children work with Cooperation, Responsibility, Dealing with Feelings, Saying No, Doing the Right Thing, Disappointment, Appreciating Yourself, Asking for Help, Being a Good Friend, and Resolving Conflicts. Teachers reference character components during homework, free play, and social interactions.',
    ],
  },
  {
    slug: 'spanish',
    title: 'Spanish',
    summary:
      'Children experience Spanish in everyday contexts—calendar, games, songs, and routines—throughout the day.',
    body: [
      'All children at Oakcrest Preparatory Academy experience Spanish in context each day. We introduce Spanish naturally in everyday language so children retain information and understand how it is used. Teachers present the calendar in both Spanish and English; we play games that replace English color words with Spanish; and we line up by counting in Spanish.',
      'Children learn songs such as Cabeza, Hombros, Rodillas, y Pies (Head, Shoulders, Knees, and Toes), as well as months of the year and days of the week in Spanish. Spanish is woven into lesson plans and activities throughout the day. Introducing Spanish repeatedly in daily routines helps children absorb the language more naturally than traditional stand-alone Spanish programs.',
    ],
  },
  {
    slug: 'explorers-sign-language',
    title: 'Explorers Sign Language',
    summary:
      'Sign language for our youngest students—ages 6 weeks through 2 years—to communicate needs and build early literacy foundations.',
    body: [
      'Explorers Sign Language is designed for our youngest students, ages 6 weeks through 2 years. The program teaches simple signs for eat, milk, more, all done, thank you, and many others. By reinforcing key spoken words with sign, educators share messages both orally and visually, helping focus attention while strengthening understanding of words and concepts.',
      'When young children can communicate their needs, they can express themselves more clearly and with less frustration. Infants learn not only to communicate basic needs, but also that symbols and signs can represent other things—an understanding that is essential before beginning to read.',
    ],
  },
];

export function getProgram(slug: string) {
  return programs.find((p) => p.slug === slug);
}
