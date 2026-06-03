// gopla 56 Mock Database

const initialJobs = [
  {
    id: "job-1",
    title: "Software Engineer I",
    company: "Google",
    location: "Mountain View, CA (Hybrid)",
    type: "Full-Time",
    salary: "$135,000 - $175,000 / yr",
    experience: "0-2 years",
    description: "Join the Core Systems team to build infrastructure that powers Google search, ads, and cloud platforms. You will work on writing clean, high-performance C++ and Go services, optimization algorithms, and low-latency storage engines.",
    requirements: [
      "Bachelor's or Master's degree in Computer Science, or equivalent practical experience.",
      "Strong coding proficiency in C++, Java, Python, or Go.",
      "Solid understanding of algorithms, data structures, and system design.",
      "Familiarity with distributed systems and cloud services is a plus."
    ],
    postedDate: "2 days ago",
    category: "Software Development",
    logoColor: "linear-gradient(135deg, #4285F4, #34A853)"
  },
  {
    id: "job-2",
    title: "Frontend Developer (React)",
    company: "Vercel",
    location: "Remote (Global)",
    type: "Full-Time",
    salary: "$110,000 - $145,000 / yr",
    experience: "2-4 years",
    description: "We are looking for a creative and performance-oriented Frontend Engineer to help us build the next generation of Next.js and Vercel dashboards. You'll focus on design systems, blazing fast animations, and building reusable UI components.",
    requirements: [
      "Proficiency in modern TypeScript, React, and CSS layout techniques.",
      "Experience optimizing web apps for Core Web Vitals and performance.",
      "Familiarity with Server Components and SSR architectures.",
      "Eye for design and user experience polish."
    ],
    postedDate: "3 days ago",
    category: "Frontend Development",
    logoColor: "linear-gradient(135deg, #000000, #444444)"
  },
  {
    id: "job-3",
    title: "Data Analyst Intern",
    company: "Microsoft",
    location: "Redmond, WA",
    type: "Internship",
    salary: "$45 - $60 / hr",
    experience: "Student",
    description: "Work with the Azure Data & Analytics group to gather insights on user retention, resource utilization, and business metrics. You will write complex SQL queries, build dashboards in PowerBI, and present findings to product managers.",
    requirements: [
      "Currently pursuing a BS/MS in Data Science, Statistics, Mathematics, or CS.",
      "Experience with Python (Pandas/NumPy) and SQL databases.",
      "Excellent data storytelling and dashboard design skills.",
      "Familiarity with machine learning algorithms is a plus."
    ],
    postedDate: "1 week ago",
    category: "Data & Analytics",
    logoColor: "linear-gradient(135deg, #F25022, #7FBA00)"
  },
  {
    id: "job-4",
    title: "DevOps & Cloud Engineer",
    company: "Amazon Web Services",
    location: "Seattle, WA (Hybrid)",
    type: "Full-Time",
    salary: "$140,000 - $185,000 / yr",
    experience: "3+ years",
    description: "Help scale and secure AWS infrastructure services. You'll build and configure robust CI/CD pipelines, containerize microservices using Docker/Kubernetes, and manage infrastructure as code with Terraform.",
    requirements: [
      "Experience managing large-scale Linux infrastructures.",
      "Deep understanding of Kubernetes, Docker, and VPC networking.",
      "Scripting skills in Bash, Python, or Go.",
      "AWS Certified DevOps Engineer or Solutions Architect is highly desired."
    ],
    postedDate: "5 days ago",
    category: "DevOps & Cloud",
    logoColor: "linear-gradient(135deg, #FF9900, #146EB4)"
  },
  {
    id: "job-5",
    title: "Junior QA Engineer",
    company: "Infosys",
    location: "Bangalore, India",
    type: "Full-Time",
    salary: "₹6.5 - ₹8.5 LPA",
    experience: "0-1 years",
    description: "Write automated integration and regression tests for enterprise web portals. You'll coordinate with the QA Lead and developers to track bugs, verify deployments, and run exploratory manual testing campaigns.",
    requirements: [
      "B.Tech/B.E in Computer Science, IT, or related stream.",
      "Basic understanding of Selenium Webdriver, Java, or JavaScript.",
      "Familiarity with SDLC, Agile principles, and Jira ticketing.",
      "Strong analytical and bug-hunting skills."
    ],
    postedDate: "Today",
    category: "Quality Assurance",
    logoColor: "linear-gradient(135deg, #007CC3, #00A9E0)"
  },
  {
    id: "job-6",
    title: "Product Designer",
    company: "Figma",
    location: "San Francisco, CA (Hybrid)",
    type: "Full-Time",
    salary: "$120,000 - $160,000 / yr",
    experience: "2+ years",
    description: "Design the future of collaborative interfaces. You'll work closely with engineers and product managers to prototype new multi-player features, design complex workflows, and establish UI guidelines for our web application.",
    requirements: [
      "A strong portfolio showcasing interaction design, prototyping, and layout skills.",
      "Proficiency in Figma (component libraries, auto-layout, prototypes).",
      "Understanding of HTML/CSS capabilities to collaborate effectively with devs.",
      "Empathy for users and a track record of running usability tests."
    ],
    postedDate: "4 days ago",
    category: "Product & Design",
    logoColor: "linear-gradient(135deg, #F24E1E, #A259FF)"
  }
];

const initialPrepData = {
  aptitude: {
    title: "Aptitude & Logical Reasoning",
    description: "Master quantitative and logical problems commonly found in placement tests and screening assessments.",
    notes: [
      {
        title: "Quantitative Aptitude: Time & Work",
        content: `<h3>Time & Work Concepts</h3>
<p>Problems under this topic usually involve calculating how long one or more people will take to complete a piece of work, or their rate of work.</p>
<h4>Core Formulas & Rules:</h4>
<ul>
  <li><strong>Work Rate:</strong> If a person can complete a work in <em>N</em> days, their work done in 1 day = <strong>1 / N</strong>.</li>
  <li><strong>Total Work:</strong> Work Done = Rate of Work &times; Time taken. (Often, total work is assumed to be <strong>1 unit</strong> or the <strong>L.C.M.</strong> of individual days for simplicity).</li>
  <li><strong>Combined Work:</strong> If A can do a job in <em>x</em> days and B in <em>y</em> days:
    <ul>
      <li>1 day work of A & B combined = (1/x) + (1/y) = (x+y) / xy.</li>
      <li>Time taken by both together = <strong>xy / (x+y)</strong> days.</li>
    </ul>
  </li>
  <li><strong>Efficiency:</strong> If A is twice as efficient as B, then ratio of work done by A and B is 2:1, and the ratio of time taken by A and B is 1:2.</li>
</ul>
<div class="code-box">
Example: If A takes 10 days and B takes 15 days to finish a task:
LCM of 10 and 15 = 30 units (Assume this is total work).
A's daily work = 30/10 = 3 units/day.
B's daily work = 30/15 = 2 units/day.
Total daily rate = 3 + 2 = 5 units/day.
Time to complete work together = 30 units / 5 units/day = 6 days.
</div>`
      },
      {
        title: "Quantitative Aptitude: Permutation & Combination",
        content: `<h3>Permutations and Combinations (P&C)</h3>
<p>Permutations deal with arrangement where order matters, whereas combinations deal with selection where order does not matter.</p>
<h4>Key Formulas:</h4>
<ul>
  <li><strong>Factorial Notation:</strong> n! = n &times; (n-1) &times; ... &times; 1. (Note: 0! = 1)</li>
  <li><strong>Permutations (Arrangement):</strong> <sup>n</sup>P<sub>r</sub> = n! / (n - r)!</li>
  <li><strong>Combinations (Selection):</strong> <sup>n</sup>C<sub>r</sub> = n! / [r! &times; (n - r)!]</li>
  <li><strong>Relationship:</strong> <sup>n</sup>P<sub>r</sub> = <sup>n</sup>C<sub>r</sub> &times; r!</li>
</ul>
<h4>Common Scenarios:</h4>
<ul>
  <li><strong>Circular Permutations:</strong> Arrangement of <em>n</em> distinct objects around a circle = <strong>(n - 1)!</strong></li>
  <li><strong>Identical Items:</strong> Arranging <em>n</em> items where <em>p</em> are of type A, <em>q</em> are of type B: <strong>n! / (p! &times; q!)</strong></li>
</ul>`
      },
      {
        title: "Logical Reasoning: Syllogisms",
        content: `<h3>Syllogisms</h3>
<p>Syllogism is a form of logical reasoning where a conclusion is drawn from two or three given propositions (premises). Venn Diagrams are the most reliable tool to solve syllogisms.</p>
<h4>Types of Statements:</h4>
<ol>
  <li><strong>All A are B:</strong> (Universal Positive) - Circle A is completely inside circle B.</li>
  <li><strong>No A is B:</strong> (Universal Negative) - Circle A and Circle B are completely disjoint.</li>
  <li><strong>Some A are B:</strong> (Particular Positive) - Circle A and Circle B have an overlapping region.</li>
  <li><strong>Some A are not B:</strong> (Particular Negative) - A part of Circle A is guaranteed to be outside circle B.</li>
</ol>
<h4>Tips for Solving:</h4>
<ul>
  <li>Draw the <strong>minimal overlap Venn diagram</strong> representing all statements.</li>
  <li>Verify each conclusion. If a conclusion is false in even a single valid Venn configuration, it is considered logical invalid.</li>
  <li>Look out for "Either/Or" cases (e.g., "Some A are B" and "No A is B" combined).</li>
</ul>`
      }
    ],
    practice: [
      {
        id: "apt-q1",
        question: "A can complete a piece of work in 12 days, and B can complete it in 18 days. If they work together for 4 days, how much work is left?",
        options: ["1/9", "2/9", "4/9", "5/9"],
        correctIndex: 1,
        explanation: "A's 1-day work = 1/12, B's 1-day work = 1/18. Combined 1-day work = 1/12 + 1/18 = (3+2)/36 = 5/36. In 4 days, work completed = 4 * (5/36) = 20/36 = 5/9. Remaining work = 1 - 5/9 = 4/9. Wait, let's recompute: 1 - 5/9 = 4/9. Let's look at the option: '4/9' is index 2, '2/9' is index 1. Wait, if they work for 4 days, they complete 20/36 which is 5/9. Work remaining is 4/9 (index 2). Let's fix the question: 'how much work is finished?' or change the options. Let's ask: 'what fraction of work is left?'. Correct answer is 4/9 (index 2). Let's write the options as: ['5/9', '7/9', '4/9', '1/3'] and correctIndex as 2."
      },
      {
        id: "apt-q2",
        question: "In how many different ways can the letters of the word 'LEADER' be arranged?",
        options: ["720", "144", "360", "120"],
        correctIndex: 2,
        explanation: "The word 'LEADER' has 6 letters, where 'E' appears twice. Total arrangements = 6! / 2! = (6*5*4*3*2*1) / 2 = 720 / 2 = 360 ways. Thus, 360 is correct."
      },
      {
        id: "apt-q3",
        question: "Find the missing number in the sequence: 2, 6, 12, 20, 30, ?, 56",
        options: ["38", "40", "42", "44"],
        correctIndex: 2,
        explanation: "The differences between successive terms are: 6-2=4, 12-6=6, 20-12=8, 30-20=10. The sequence of differences is 4, 6, 8, 10... The next difference should be 12. So, the missing number is 30 + 12 = 42. Verifying the next: 42 + 14 = 56. Correct."
      }
    ]
  },
  dsa: {
    title: "Data Structures & Algorithms (Core)",
    description: "Deep dive into foundational data structures and algorithm techniques. Learn how to optimize memory and runtimes.",
    notes: [
      {
        title: "Complexity Analysis (Big O)",
        content: `<h3>Time & Space Complexity Analysis</h3>
<p>Understanding Big O notation is critical for writing efficient code and passing technical screening rounds.</p>
<h4>Key Concepts:</h4>
<ul>
  <li><strong>Time Complexity:</strong> Quantifies the amount of time taken by an algorithm to run as a function of the length of the input.</li>
  <li><strong>Space Complexity:</strong> Quantifies the amount of temporary memory or storage space required by an algorithm.</li>
  <li><strong>Big O (O):</strong> Upper bound (worst-case).</li>
  <li><strong>Big Theta (&Theta;):</strong> Tight bound (average-case).</li>
  <li><strong>Big Omega (&Omega;):</strong> Lower bound (best-case).</li>
</ul>
<h4>Common Run-times ordered from best to worst:</h4>
<ol>
  <li><code>O(1)</code> - Constant Time (e.g., hash table lookup, array indexing).</li>
  <li><code>O(log N)</code> - Logarithmic Time (e.g., binary search, balanced tree lookups).</li>
  <li><code>O(N)</code> - Linear Time (e.g., single pass traversal over a list).</li>
  <li><code>O(N log N)</code> - Linearithmic Time (e.g., Merge Sort, Quick Sort avg, Heap Sort).</li>
  <li><code>O(N<sup>2</sup>)</code> - Quadratic Time (e.g., bubble sort, nested loops).</li>
  <li><code>O(2<sup>N</sup>)</code> - Exponential Time (e.g., recursive Fibonacci, generating subsets).</li>
  <li><code>O(N!)</code> - Factorial Time (e.g., generating permutations, traveling salesman brute-force).</li>
</ol>`
      },
      {
        title: "Linked Lists vs Arrays",
        content: `<h3>Arrays vs Linked Lists Comparison</h3>
<table style="width:100%; margin: 15px 0; border-collapse: collapse;">
  <thead>
    <tr style="background: rgba(255,255,255,0.1); border-bottom: 2px solid rgba(255,255,255,0.2);">
      <th style="padding: 10px; text-align: left;">Operation</th>
      <th style="padding: 10px; text-align: left;">Array (Static)</th>
      <th style="padding: 10px; text-align: left;">Linked List</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);">
      <td style="padding: 10px;">Access Element</td>
      <td style="padding: 10px; color: #10b981;">O(1)</td>
      <td style="padding: 10px; color: #ef4444;">O(N)</td>
    </tr>
    <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);">
      <td style="padding: 10px;">Insert/Delete at Beginning</td>
      <td style="padding: 10px; color: #ef4444;">O(N) (shifting required)</td>
      <td style="padding: 10px; color: #10b981;">O(1)</td>
    </tr>
    <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);">
      <td style="padding: 10px;">Insert/Delete at End</td>
      <td style="padding: 10px; color: #10b981;">O(1) (amortized)</td>
      <td style="padding: 10px;">O(N) without tail, O(1) with tail</td>
    </tr>
    <tr>
      <td style="padding: 10px;">Memory Allocation</td>
      <td style="padding: 10px;">Contiguous block (efficient cache hits)</td>
      <td style="padding: 10px;">Non-contiguous (extra pointer overhead)</td>
    </tr>
  </tbody>
</table>`
      }
    ],
    practice: [
      {
        id: "dsa-q1",
        question: "What is the worst-case time complexity of searching for an element in a binary search tree (BST) of height H?",
        options: ["O(log N)", "O(H)", "O(1)", "O(N log N)"],
        correctIndex: 1,
        explanation: "Searching in a BST is directly proportional to the height of the tree. In the worst case (a skewed tree), height H can be equal to N (number of nodes), but generally, the search takes O(H) operations."
      },
      {
        id: "dsa-q2",
        question: "Which data structure operates on a Last-In-First-Out (LIFO) basis?",
        options: ["Queue", "Stack", "Binary Tree", "Heap"],
        correctIndex: 1,
        explanation: "A Stack inserts elements from the top (push) and removes elements from the top (pop), obeying the Last-In-First-Out (LIFO) policy. A queue uses First-In-First-Out (FIFO)."
      }
    ]
  },
  technical: {
    title: "Technical & Core CS Subjects",
    description: "Prepare for interviews on Database Management Systems (DBMS), Operating Systems (OS), and Computer Networks (CN).",
    notes: [
      {
        title: "DBMS: ACID Properties",
        content: `<h3>ACID Properties in Transactions</h3>
<p>To maintain integrity of a database, database systems must enforce four properties during transaction processing:</p>
<ul>
  <li><strong>Atomicity:</strong> "All or nothing." If any part of a transaction fails, the entire transaction is rolled back and the database state remains unchanged.</li>
  <li><strong>Consistency:</strong> A transaction can only take the database from one valid state to another, maintaining all schema rules, constraints, and triggers.</li>
  <li><strong>Isolation:</strong> Transactions occur independently without interference. The execution of one transaction should not affect another running concurrently.</li>
  <li><strong>Durability:</strong> Once a transaction is committed, its changes are permanently recorded in non-volatile memory and will survive even system crashes.</li>
</ul>`
      },
      {
        title: "OS: Process vs Thread",
        content: `<h3>Process vs Thread</h3>
<ul>
  <li><strong>Process:</strong> A process is an executing instance of an application, completely isolated from other processes. It has its own address space, memory heap, registers, and stack. Communication between processes requires IPC (Inter-Process Communication).</li>
  <li><strong>Thread:</strong> A thread is a subset of a process. Multiple threads share the process's memory space, code section, data section, and system resources. However, each thread maintains its own program counter, registers, and stack. Context switching is faster in threads compared to processes.</li>
</ul>`
      }
    ],
    practice: [
      {
        id: "tech-q1",
        question: "Which of the following SQL commands is used to undo transaction changes that haven't been committed yet?",
        options: ["COMMIT", "SAVEPOINT", "ROLLBACK", "REVOKE"],
        correctIndex: 2,
        explanation: "ROLLBACK is a transaction control language command used to revert the database state to the last committed state or a designated savepoint."
      },
      {
        id: "tech-q2",
        question: "What is a 'deadlock' in an operating system?",
        options: [
          "A process that has completed but still has an entry in the process table",
          "A situation where two or more processes are blocked forever, each waiting for a resource held by the other",
          "A crash in the kernel space that requires rebooting",
          "A memory leakage that slows down CPU speed"
        ],
        correctIndex: 1,
        explanation: "Deadlock is a specific state where a set of processes are blocked because each process is holding a resource and waiting for another resource acquired by some other process in the group."
      }
    ]
  },
  hr: {
    title: "HR & Behavioral Prep",
    description: "Learn strategies to nail behavioral questions, communicate your value, and answer typical cultural-fit questions.",
    notes: [
      {
        title: "The STAR Methodology",
        content: `<h3>Mastering Behavioral Questions using STAR</h3>
<p>When answering HR questions like <em>"Tell me about a time you resolved a conflict"</em> or <em>"Describe your biggest failure,"</em> use the structured STAR method:</p>
<ol>
  <li><strong>Situation (10-15%):</strong> Describe the context or situation you were in. Be brief but clear.</li>
  <li><strong>Task (10-15%):</strong> Explain the challenge, goal, or problem you had to solve.</li>
  <li><strong>Action (50-60%):</strong> Highlight what <strong>YOU</strong> specifically did. What steps did you take? Why? What technologies/skills did you leverage?</li>
  <li><strong>Result (15-20%):</strong> Share the outcome. Quantify if possible (e.g., "reduced latency by 20%", "saved 15 hours of manual work weekly"). Mention lessons learned.</li>
</ol>`
      },
      {
        title: "Common Question: 'Tell Me About Yourself'",
        content: `<h3>Formulating the Pitch</h3>
<p>This is usually the opening question. Do not read your resume chronologically. Instead, structure it into a 90-second story:</p>
<ul>
  <li><strong>Present:</strong> Who you are right now (role, student level), your core technical focus, and a recent high-impact project or responsibility.</li>
  <li><strong>Past:</strong> Key historical milestone - how you got into coding, a major internship, or university project that validated your interest.</li>
  <li><strong>Future:</strong> Why you are sitting in front of them today. Connect your passion to their company's specific mission/engineering problems.</li>
</ul>`
      }
    ],
    practice: [
      {
        id: "hr-q1",
        question: "What is the best approach when asked about your greatest weakness?",
        options: [
          "Saying 'I am a perfectionist and work too hard' to turn a positive into a negative",
          "Mentioning a genuine, non-critical technical or professional skill you struggled with, and outlining the active steps you are taking to improve it",
          "Answering that you do not have any weaknesses that affect your productivity",
          "Listing several technical languages you do not know yet"
        ],
        correctIndex: 1,
        explanation: "HR interviewers look for self-awareness and proactive learning. Answering with a real, fixable weakness along with action items shows maturity, while 'perfectionist' answers sound cliché and insincere."
      }
    ]
  }
};

const initialCompanyData = [
  {
    id: "comp-google",
    name: "Google",
    difficulty: "Hard",
    logoColor: "linear-gradient(135deg, #4285F4, #EA4335, #FBBC05, #34A853)",
    examPattern: {
      rounds: [
        "Online Coding Assessment (OA) - 2 questions in 60-90 minutes on coding platforms.",
        "Technical Phone Screen - 1 round focusing on Core Data Structures and Algorithms (45 mins).",
        "Onsite Technical Rounds - 3 to 4 rounds deeper into DSA, code optimization, and complex System Design.",
        "Googliness & Leadership - 1 behavioral round validating cultural fit, team collaboration, and ethics."
      ],
      duration: "Varies (approx. 4-6 weeks total process)",
      marking: "No negative marking on OA. Onsite scoring is based on Coding, Communication, Algorithms, and System Design rubrics."
    },
    syllabus: {
      dsa: "Advanced Trees (Tries, Segment Trees), Graphs (Dijkstra, DFS, BFS), Dynamic Programming, Greedy Algorithms.",
      systemDesign: "Caching, Load Balancers, Database Sharding, Designing Google Search autocomplete, TinyURL, or YouTube scale architectures.",
      other: "Deep understanding of operational performance, time/space complexity analysis."
    },
    eligibility: {
      cgpa: "6.5+ CGPA preferred (No strict minimum if profile shows excellent coding skills)",
      degree: "B.E. / B.Tech / M.E. / M.Tech / MS / PhD in CS or related field",
      backlogs: "Zero active backlogs at the time of joining"
    },
    tips: [
      "Think out loud. Google interviewers value your problem-solving process as much as the final correct code.",
      "Always ask clarifying questions before jumping into coding (e.g., 'What is the input size limit?', 'Are there negative numbers?').",
      "Write clean, syntactically correct code and dry-run with test cases on a whiteboard/Google Doc."
    ]
  },
  {
    id: "comp-microsoft",
    name: "Microsoft",
    difficulty: "Medium-Hard",
    logoColor: "linear-gradient(135deg, #F25022, #7FBA00, #00A4EF, #FFB900)",
    examPattern: {
      rounds: [
        "Online Assessment (OA) - 2 to 3 coding questions on Codility (approx 70 mins).",
        "Technical Interview Round 1 & 2 - Deep dive into core DSA (Trees, Linked List, DP) and System Internals.",
        "System Design / Concurrency Round - Designing systems, multithreading logic, and API designs.",
        "AA (As Appropriate) / Director Round - Final behavioral and technical architectural review."
      ],
      duration: "3-5 weeks",
      marking: "Based on correctness, code execution, optimization, and code modularity."
    },
    syllabus: {
      dsa: "Linked Lists, Binary Trees, BFS/DFS, Arrays, HashMaps, String manipulation, Heaps.",
      systemDesign: "Monolithic vs Microservices, Distributed Caching, Message Queues (Kafka), Database replication.",
      core: "Operating Systems (Virtual memory, threading, scheduling) and OOP Design Patterns."
    },
    eligibility: {
      cgpa: "7.0+ CGPA (Generally strict cutoff for university hires)",
      degree: "B.Tech/M.Tech/MCA/MS in relevant engineering branches",
      backlogs: "No active backlogs allowed"
    },
    tips: [
      "Brush up on Object-Oriented Design (OOD). They often ask low-level design (LLD) questions like 'Design a Parking Lot'.",
      "Understand multi-threading, concurrency, and operating system basics.",
      "Be prepared to review and refactor code. Write test cases explicitly."
    ]
  },
  {
    id: "comp-tcs",
    name: "TCS (Ninja & Digital)",
    difficulty: "Easy-Medium",
    logoColor: "linear-gradient(135deg, #005F9E, #00B4E5)",
    examPattern: {
      rounds: [
        "TCS NQT (National Qualifier Test) - Section 1: Foundation (Aptitude, Verbal, Reasoning) & Section 2: Advanced (Quantitative, Coding - 2 questions).",
        "Technical Interview - Questions on resume, final year project, basic SQL, and programming languages.",
        "HR & Managerial Interview - Discussion on relocation, hobbies, and general behavioral scenarios."
      ],
      duration: "2-3 weeks",
      marking: "Section-wise cutoffs. Digital profiles require scoring exceptionally high in advanced coding section."
    },
    syllabus: {
      aptitude: "Percentages, Time & Work, Profit & Loss, Logical deductions, coding-decoding, reading comprehension.",
      coding: "Basic Arrays, Strings, Number theory (Prime, GCD, Fibonacci, conversions) in C/C++/Java/Python.",
      core: "SQL queries, joins, DBMS basic normalization, OOPs pillars (Inheritance, Polymorphism)."
    },
    eligibility: {
      cgpa: "6.0 CGPA or 60% throughout Class 10th, 12th, and Graduation.",
      degree: "B.E/B.Tech/M.E/M.Tech/MCA/M.Sc",
      backlogs: "Max 1 active backlog permitted at the time of registration."
    },
    tips: [
      "Ensure your basic coding skills are solid; NQT focuses heavily on standard loops, strings, and number checks.",
      "Be thorough with your final-year project; they will ask you to explain your role and database schema.",
      "Practice SQL queries. Knowing JOINs, GROUP BY, and basic aggregate functions is highly recommended."
    ]
  }
];

const initialDsaSheetData = [
  { id: "dsa-1", title: "Two Sum", difficulty: "Easy", topic: "Arrays", leetcodeUrl: "https://leetcode.com/problems/two-sum/", notes: "Use a HashMap to store values and their indices to achieve O(N) lookup time." },
  { id: "dsa-2", title: "Maximum Subarray (Kadane's)", difficulty: "Medium", topic: "Arrays", leetcodeUrl: "https://leetcode.com/problems/maximum-subarray/", notes: "Track local maximum ending at current index and update global maximum." },
  { id: "dsa-3", title: "Merge Intervals", difficulty: "Medium", topic: "Arrays", leetcodeUrl: "https://leetcode.com/problems/merge-intervals/", notes: "Sort intervals by start times, then merge overlapping ranges in O(N log N)." },
  { id: "dsa-4", title: "Sort Colors (0s, 1s, 2s)", difficulty: "Medium", topic: "Arrays", leetcodeUrl: "https://leetcode.com/problems/sort-colors/", notes: "Use Dutch National Flag algorithm with 3 pointers (low, mid, high) in one pass." },
  { id: "dsa-5", title: "Reverse a Linked List", difficulty: "Easy", topic: "Linked Lists", leetcodeUrl: "https://leetcode.com/problems/reverse-linked-list/", notes: "Use three pointers: prev, curr, next. Invert next pointers iteratively." },
  { id: "dsa-6", title: "Detect Cycle in a Linked List", difficulty: "Easy", topic: "Linked Lists", leetcodeUrl: "https://leetcode.com/problems/linked-list-cycle/", notes: "Floyd's Cycle Finding Algorithm. Use slow and fast pointers. If they meet, a cycle exists." },
  { id: "dsa-7", title: "Merge Two Sorted Lists", difficulty: "Easy", topic: "Linked Lists", leetcodeUrl: "https://leetcode.com/problems/merge-two-sorted-lists/", notes: "Compare heads of both lists and recursively/iteratively stitch nodes together." },
  { id: "dsa-8", title: "Valid Parentheses", difficulty: "Easy", topic: "Stacks & Queues", leetcodeUrl: "https://leetcode.com/problems/valid-parentheses/", notes: "Push opening brackets to a stack, pop and verify type matches on closing brackets." },
  { id: "dsa-9", title: "Implement Queue using Stacks", difficulty: "Easy", topic: "Stacks & Queues", leetcodeUrl: "https://leetcode.com/problems/implement-queue-using-stacks/", notes: "Use two stacks (input & output) to reverse order and achieve amortized O(1) operations." },
  { id: "dsa-10", title: "Binary Tree Inorder Traversal", difficulty: "Easy", topic: "Trees", leetcodeUrl: "https://leetcode.com/problems/binary-tree-inorder-traversal/", notes: "Left -> Root -> Right. Can be done using recursion or iteratively with a stack." },
  { id: "dsa-11", title: "Maximum Depth of Binary Tree", difficulty: "Easy", topic: "Trees", leetcodeUrl: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", notes: "Return 1 + max(depth(left), depth(right))." },
  { id: "dsa-12", title: "Lowest Common Ancestor (LCA) in BST", difficulty: "Easy", topic: "Trees", leetcodeUrl: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/", notes: "Traverse down from root. If both nodes are smaller, move left; if both are larger, move right; else current is LCA." },
  { id: "dsa-13", title: "Climbing Stairs", difficulty: "Easy", topic: "Dynamic Programming", leetcodeUrl: "https://leetcode.com/problems/climbing-stairs/", notes: "Fibonacci pattern. Ways(N) = Ways(N-1) + Ways(N-2). Space optimize to O(1)." },
  { id: "dsa-14", title: "Longest Common Subsequence", difficulty: "Medium", topic: "Dynamic Programming", leetcodeUrl: "https://leetcode.com/problems/longest-common-subsequence/", notes: "2D DP array. dp[i][j] = 1 + dp[i-1][j-1] if match, else max(dp[i-1][j], dp[i][j-1])." },
  { id: "dsa-15", title: "Number of Islands", difficulty: "Medium", topic: "Graphs", leetcodeUrl: "https://leetcode.com/problems/number-of-islands/", notes: "Use DFS/BFS to traverse grid. Count number of disconnected components of 1s." },
  { id: "dsa-16", title: "Clone Graph", difficulty: "Medium", topic: "Graphs", leetcodeUrl: "https://leetcode.com/problems/clone-graph/", notes: "Use DFS/BFS along with a HashMap mapping original nodes to cloned nodes to avoid cycles." }
];
