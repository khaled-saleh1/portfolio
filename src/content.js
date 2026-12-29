// All the text on the page lives here, so updating the site means editing one file.

export const links = {
  email: 'ksaleh10611@gmail.com',
  linkedin: 'https://www.linkedin.com/in/khaled-saleh6',
  github: 'https://github.com/khaled-saleh1',
  resume: `${import.meta.env.BASE_URL}Khaled_Saleh_Resume.pdf`,
}

// Same level of detail as the resume. Keep internal Matrox details (numbers, class names,
// bugs, unreleased work) out of this file, because the page is public.
export const jobs = [
  {
    company: 'Matrox',
    role: 'Software Developer',
    place: 'Montreal, QC',
    dates: 'July 2025 to present',
    about: 'Avio 2: devices that give remote access to a computer’s 4K/5K video, audio and USB over a network.',
    points: [
      'Develop features end to end, across C# .NET back-end services, REST APIs and Angular front-end interfaces.',
      'Built the C# connection layer for MultiView, which shows up to four live video sources on one screen.',
      'Built the REST API and core back end that let one device send two video streams at once.',
      'Built admin settings such as automatic login and turning off the on-screen menu.',
      'Added real-time warnings that tell users which video source was lost and why.',
      {
        text: 'Contributed a fix to net-dns, an open-source .NET library, so devices with accented names can be found on the network.',
        link: { label: 'Pull request', href: 'https://github.com/jdomnitz/net-dns/pull/62' },
      },
      'Write unit tests and functional specs, review code, and work with the firmware and QA teams to track down bugs.',
    ],
    stack: 'C#, .NET, ASP.NET Core, SignalR, Angular, TypeScript, NgRx, xUnit, Jasmine, Linux',
  },
  {
    company: 'CAE',
    role: 'Full Stack Developer, Training Center Experience Team (co-op, then student employee)',
    place: 'Montreal, QC',
    dates: 'May 2024 to May 2025',
    points: [
      'Developed full-stack features, designing back-end logic and SQL database tables using C# .NET.',
      'Built and maintained front-end interfaces with HTML, CSS and JavaScript for responsive designs.',
      'Held meetings with clients to gather requirements and confirm the implementation matched their expectations.',
      'Set up the testing environment for projects that had none, using xUnit, raising code coverage from 0% to 60–80% and refactoring legacy code so it could be tested.',
      'Modernized over 20 web pages to work with modern browsers and be easier to use.',
    ],
    stack: 'C#, .NET, SQL, JavaScript, HTML, CSS, xUnit',
  },
  {
    company: 'Concordia University',
    role: 'Teaching Assistant, Object-Oriented Programming I and II, Data Structures and Algorithms',
    place: 'Montreal, QC',
    dates: 'January 2024 to May 2025',
    points: [
      'Held one-on-one sessions for a class of 100 students, helping with course material and assignments.',
      'Worked with professors to evaluate assignments and exams, ensuring accurate assessment and fair grading.',
    ],
    stack: 'Java',
  },
  {
    company: 'Genetec',
    role: 'Software Developer, AutoVu (internship)',
    place: 'Montreal, QC',
    dates: 'September to December 2023',
    points: [
      'Maintained and enhanced C# .NET desktop applications.',
      'Diagnosed and resolved complex bugs with debugging tools, improving the applications’ reliability.',
      'Increased the automated test pass rate from 95% to 100%, using MSTest for unit tests and SpecFlow for automated tests.',
    ],
    stack: 'C#, .NET, MSTest, SpecFlow',
  },
  {
    company: 'Healthcare Systems Research & Analysis Inc.',
    role: 'Software Engineering Research Assistant (internship)',
    place: 'Waterloo, ON',
    dates: 'September to December 2022',
    points: [
      'Built machine learning models for patient data, raising accuracy from 65% to about 80% and cutting processing time from about 6 minutes to about 4.',
      'Specialized in neural networks, using Python to predict health measures such as blood pressure from five inputs.',
    ],
    stack: 'Python, neural networks',
  },
]

export const projects = [
  {
    id: 'onyva',
    name: 'Onyva: Outdoor Trip Planning Application',
    note: 'Capstone project, Backend Lead, 2024 to 2025. Won the People’s Choice Award.',
    text: 'An outdoor trip planning application designed to streamline group collaboration, expense tracking and itinerary management, with real-time weather, booking suggestions and an AI assistant. Built in a team of ten.',
    points: [
      'Built and maintained back-end services using NestJS and Prisma, ensuring efficient database workflows.',
      'Developed APIs for user profiles, trip planning and group collaboration, including group voting, to-do items and password reset.',
    ],
    stack: 'NestJS, Prisma, PostgreSQL, TypeScript, Jest',
    image: `${import.meta.env.BASE_URL}media/onyva.jpg`,
    alt: 'Onyva home page with a hiker looking at mountains',
    links: [],
  },
  {
    id: 'seethrough',
    name: 'SeeThrough: AI Assistive Technology',
    note: 'ConUHacks IX, 2025',
    text: 'A voice-controlled object detection system with 95% accuracy for visually impaired users. Built in a team of four.',
    points: [
      'Used YOLOv8 for real-time object recognition and ElevenLabs for text-to-speech feedback.',
      'Integrated ESP32-CAM for image capture and Python-based processing to detect and read text.',
      'Added a safety mode that warns the user when something is too close.',
    ],
    stack: 'Python, YOLOv8, EasyOCR, Vosk, ElevenLabs, ESP32-CAM',
    video: 'UXCNhUV6nDE',
    links: [{ label: 'Code', href: 'https://github.com/TarekElalfi/hackthon-2025' }],
  },
  {
    id: 'flight',
    name: 'Hand-Controlled Flight Simulator',
    note: 'ConUHacks VII, 2023. 1st place in the CAE-sponsored challenge.',
    text: 'A flight simulator controlled through hand gestures, built in 24 hours in a team of four.',
    points: [
      'Developed a physics-based flight controller in Unity that responds to hand and finger gestures.',
      'Built an optimized environment using Unity terrain tools, with features like respawning and sound control.',
    ],
    stack: 'Unity, C#, Python',
    video: 'vDmcx5VmGMY',
    links: [{ label: 'Code', href: 'https://github.com/AbdallahSaid01/ConUHacks-2023' }],
  },
  {
    id: 'condofy',
    name: 'Condofy: Condominium Management System',
    note: 'Course project, Backend Team Lead, 2024',
    text: 'A platform for managing condominium operations, including property profiles, reservations, request handling and finances.',
    points: [
      'Led back-end development using NestJS and MongoDB, including buildings, units and user accounts.',
      'Built APIs for features such as property profiles and facility reservations, with unit tests.',
    ],
    stack: 'NestJS, MongoDB, TypeScript, Jest',
    video: 'YPnIT_WDVWg',
    links: [{ label: 'Code', href: 'https://github.com/Condofy24/CondoManagement' }],
  },
  {
    id: 'jobify',
    name: 'Jobify: Career Service Application',
    note: 'Course project, 2023',
    text: 'A career service platform where students apply to jobs and employers post them. Built in a team of six.',
    points: [
      'Worked on the front end in React: sign-up and sign-in, profile editing, and creating and editing job postings.',
      'Connected those pages to the REST API.',
    ],
    stack: 'React, Node.js, Express, MongoDB',
    video: 'lMcfmNYJRcQ',
    links: [{ label: 'Code', href: 'https://github.com/ramy-att/trivial-soen341project2023' }],
  },
  {
    id: 'shooter',
    name: 'Spacecraft Shooting Game',
    note: 'Personal project, 2023',
    text: 'A shooting game developed in C++ using the SFML library. Built in a team of two.',
    points: ['Worked on the bullets, the randomized enemies, collisions with the window and the scoring.'],
    stack: 'C++, SFML, CMake',
    video: 'HvIWgTVydIc',
    links: [{ label: 'Code', href: 'https://github.com/TarekElalfi/Shooting-Game' }],
  },
]

export const skills = [
  ['Languages', 'C#, TypeScript, JavaScript, Java, Python, SQL, C, C++, HTML, CSS'],
  ['Back end', '.NET, ASP.NET Core, REST APIs, OpenAPI, SignalR, Node.js, NestJS, Prisma'],
  ['Front end', 'Angular, RxJS, NgRx, React'],
  ['Databases', 'PostgreSQL, MySQL, MongoDB'],
  ['Machine learning', 'PyTorch, TensorFlow'],
  ['Testing', 'xUnit, NSubstitute, MSTest, SpecFlow, Jasmine, Jest'],
  ['Tools', 'Git, Jenkins, Jira, Linux, GitHub Copilot, Claude Code'],
  ['Spoken languages', 'English, French, Arabic'],
]

export const education = {
  school: 'Concordia University',
  degree: 'Bachelor of Engineering in Software Engineering',
  place: 'Montreal, QC',
  dates: 'September 2021 to May 2025',
  points: [
    'GPA 3.61, Dean’s List.',
    'Member of the software development team in the Concordia SAE club, 2023 to 2024.',
  ],
}
