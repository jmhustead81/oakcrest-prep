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
    'Oakcrest combines a research-based core curriculum with phonics, character education, Spanish, sign language for our youngest learners, and enrichment beyond a single classroom.',
};

export const programs: ProgramPage[] = [
  {
    slug: 'curriculum',
    title: 'Curriculum',
    summary:
      'Learn Every Day and Letterland form the academic foundation of our educational preschool program.',
    body: [
      'At Oakcrest Preparatory Academy, we are an academic, educational based preschool where core curriculum choice is critical to the educational foundation of our program. Learn Every Day was developed based on the latest research of how children learn best. Principles outlined by the National Association for the Education of Young Children (NAEYC) as being crucial components of best practice were used as the cornerstone for this curriculum. Each of the 36 thematic units is developmentally appropriate.',
      'Learn Every Day is a flexible curriculum teachers can adapt to the needs and academic levels of children in their classroom. It recognizes that teachers are innovative and creative—able to select books, songs, or games that fit a particular group. Every child learns differently, so the program allows teachers to plan activities that meet individual needs. Each day includes opportunities for sensory play, music, movement, math, science, social studies, self-help skills, social development, gross motor development, literacy, art, and more.',
      'The goal is a positive classroom community filled with meaningful learning. A key concept is introduced and related ideas are presented to allow open-ended, child-directed thinking. Teachers guide children toward deeper vertical thinking patterns through open-ended questions and exploration. Students actively construct their own learning while being gently guided by their teacher.',
      'Learn Every Day is coupled with Letterland, our phonics program, for a well-rounded learning experience. Letterland teaches phonics using a story-based approach that engages students through story logic, music, actions, alliteration, movement, art, songs, sensory play, games, and role-playing. Systematic instruction increases accuracy in decoding and word recognition. Letterland aligns with the Common Core and is widely adopted by public school systems in North and South Carolina. All children ages one and up enjoy Letterland in their classroom—characters are introduced early so that by Pre-Kindergarten children recognize characters, letters, and sounds, creating an easy transition to blending sounds and reading.',
      'The award-winning Letterland program was created over 50 years ago and has proven its effectiveness in classrooms in 111 countries around the world.',
    ],
  },
  {
    slug: 'enrichment',
    title: 'Enrichment Programs',
    summary:
      'Resource rooms, chef-led healthy meals, gardens, and specialty enrichments expand learning beyond a single classroom.',
    body: [
      'Oakcrest Preparatory Academy offers additional resource rooms for students, including an Art Studio, Technology Center, Atrium, and Sensory/Tactile Room. With this enrichment space to supplement classroom lessons, students will not spend all day in one small room. Children practice skills such as walking in the hall and following directions when using these rooms. Enrichment activities introduce “extra curricular” experiences so children can discover interests and desires. We believe in investing in our students, families, staff, and community.',
      'Together with our chef and a philosophy of solid, home-cooked, healthy meals, we educate families about early childhood education as it relates to healthy choices and physical activity. As part of our Healthy Kids Initiative, our Outdoor Learning Center includes Classroom Gardens where children select, plant, cultivate, and harvest vegetables—and experience the joy of making a salad from their own veggies.',
    ],
    sections: [
      {
        title: 'Yoga Kids',
        body: 'Yoga Kids is an innovative child education method that reduces stress and engages mind and body for optimum learning. Yoga helps children develop emotional intelligence, communication skills, trust, and empathy, and nurtures teamwork and leadership. Yoga Kids integrates fitness, social/emotional, and cognitive learning into 5- to 30-minute age-appropriate processes, safe and accessible at all skill levels. Oakcrest offers Yoga For Kids in the spring to students ages 3+.',
      },
      {
        title: 'In-House Enrichments',
        body: 'Children enjoy a rotation of in-house enrichments including Art, Cooking, Science, and Physical Education. Art explores materials and process art with creative approaches. Cooking builds math, science, sensory, cooperation, and following-directions skills. Science rotations turn classrooms into labs for hypothesizing, predicting, experimenting, and observing. Physical Education practices gross motor skills—jump rope, balance, basketball, hula hoop—outdoors or in the Atrium when weather interferes.',
      },
      {
        title: 'Oakcrest Tumblers',
        body: 'Tumbling is a non-competitive program that teaches basic tumbling and gymnastic skills. It helps children develop motor coordination, flexibility, strength, listening skills, and following directions. One- and two-year-old classrooms enjoy listening to music and tumbling in our Atrium throughout the school year.',
      },
      {
        title: 'Charitable Community Investment Fund',
        body: 'The Oakcrest Preparatory Academy Charitable Community Investment Fund is developed through our Afterschool program to support local Arts and Science and deepen student civic engagement. Character traits such as compassion, citizenship, generosity, giving, and gratefulness are practiced through giving back. Students help organize time, gifts, efforts, and events. Through Pink Sunshine and sponsored events, proceeds support local charities relating to the welfare of children in our community.',
      },
      {
        title: 'Mr. Music',
        body: 'Mr. Music has been part of Oakcrest enrichment since we opened. The Mr. Music Man Company was established in 2000 by Robert and Cynthia Lowery. Music professionals deliver high-energy lessons that develop gross and fine motor skills, social health, and cognition through a play-while-you-learn approach covering scales, chords, note recognition, and tempo using games, music, and dance.',
      },
      {
        title: 'TotStart Tennis',
        body: 'TotStart Tennis is about having fun while giving children patterned direction for athletic movement, hand/eye skills, and an introduction to tennis. Designed for ages roughly 2–5, it builds on children’s ability to catch and throw while channeling energy into learning.',
      },
      {
        title: 'Alpha Soccer',
        body: 'Alpha Soccer Enrichment brings the joy of learning soccer starting at age two. Soccer builds social, physical, confidence, character, and leadership skills with age-adjusted scenarios that put critical thinking and problem-solving to the test—with a focus on fun.',
      },
    ],
  },
  {
    slug: 'character-education',
    title: 'Character Education Initiatives',
    summary:
      'Character education is a foundation building block at Oakcrest—Responsibility, Respect, Caring, Fairness, Trustworthiness, and Citizenship.',
    body: [
      'One of the foundation building blocks at Oakcrest Preparatory Academy is Character Education. Our character components are: Responsibility, Respect, Caring, Fairness, Trustworthiness, and Citizenship. Seven Habits of Happy Kids is a core component of our Character Education programs.',
      'The 7 Habits of Happy Kids by Sean Covey assists students ages 2+ with time-proven principles of good character. The program uses characters and stories to teach children to be proactive, positive, and broad thinkers and to look at each situation as a win-win. It is discussion-driven with interactive group conversation. Components include having a plan, work before play, everyone can win, listen before speaking, together is better, and balance is best.',
      'Character Education for after-schoolers is more comprehensive than our preschool program. School-age children work with Cooperation, Responsibility, Dealing with Feelings, Saying No, Doing the Right Thing, Disappointment, Appreciating Yourself, Asking for Help, Being a Good Friend, and Resolving Conflicts. Teachers reference character components during homework, free play, and social interactions.',
    ],
  },
  {
    slug: 'spanish',
    title: 'Spanish',
    summary:
      'Children experience Spanish in everyday context—calendar, games, songs, and routines—throughout the day.',
    body: [
      'All children at Oakcrest Preparatory Academy experience Spanish in context each day. We use Spanish in everyday language and introduce it naturally so children retain information and understand its use in context. Teachers teach the calendar in both Spanish and English; we play games and replace English color words with Spanish; we line up by counting in Spanish.',
      'Children learn fun songs such as Cabeza, Hombros, Rodillas, y Pies (Head, Shoulders, Knees, and Toes), Months of the Year, and Days of the Week in Spanish. Spanish is incorporated in lesson plans and activities throughout the day. We believe introducing Spanish repeatedly at various times helps children absorb the language better than traditional stand-alone Spanish programs.',
    ],
  },
  {
    slug: 'explorers-sign-language',
    title: 'Explorers Sign Language',
    summary:
      'Sign language for our youngest students—ages 6 weeks through 2 years—to communicate needs and build early literacy foundations.',
    body: [
      'Explorers Sign Language is designed specifically for our youngest students ages 6 weeks through 2 years. The program teaches simple signs for eat, milk, more, all done, thank you, and many others. By reinforcing key spoken words with sign, educators provide messages both orally and visually, helping focus attention while strengthening understanding of words and concepts.',
      'By arming young children with the power to communicate their needs, they can express themselves and reduce frustration from not being understood. Infants learn not only to communicate basic needs but also that symbols and signs can represent other things—an understanding essential before beginning to read.',
    ],
  },
];

export function getProgram(slug: string) {
  return programs.find((p) => p.slug === slug);
}
