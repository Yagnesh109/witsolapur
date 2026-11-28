/**
 * ═════════════════════════════════════════════════════════════════════════
 * WIT Solapur — Innovation Entrepreneurship and IPR Portal
 * Department-style responsive navigation, verified static data, and pagination
 * Layout: 3 Cards per Row, Exactly 6 Records per Page
 * Original data from "Revised ED data required for website.docx"
 * ═════════════════════════════════════════════════════════════════════════
 */

// =========================================================================
// 1. ORIGINAL VERIFIED DATA REPOSITORY
// =========================================================================

// ── 1. Innovations by Students (Original Data) ────────────────────────────
const innovationsData = [
  {
    title: "ECOBRIXA (Turning Plastic Waste into Sustainable Bricks)",
    department: "Electronics & Telecommunication Engineering",
    mentor: "Dr. S. K. Kulkarni",
    team: "Student Innovation Team: Rohit Barbade (Mentor: Dr. S. K. Kulkarni)",
    students: "Rohit Barbade",
    description: "The proposed solution improves plastic waste management by converting suitable waste plastic into durable and useful construction bricks through an optimized processing and moulding method. The technical improvement focuses on achieving a better balance between strength, weight, cost and durability while reducing dependence on conventional clay-based bricks.",
    photo: "../assets/images/innovation_ipr/Eco Bricks.JPG",
    pdfUrl: "../assets/documents/innovation_enterprenurship_and_ipr/02_Ecobrixa_1Page_Report-v3.pdf"
  },
  {
    title: "BREW CREW (Converting Brewed Tea into Durable & Beautiful Boards)",
    department: "Information Technology",
    mentor: "Mr. Samprit Patel",
    team: "Student Innovation Team: Madhura Agnihotri, Yashraj Ingale (Mentor: Mr. Samprit Patel)",
    students: "Madhura Agnihotri, Yashraj Ingale",
    description: "A circular-economy material innovation project that transforms India's massive daily brewed tea waste into sustainable, durable furniture boards. The process collects, cleans, grinds, and compresses spent tea leaves with industrial binders and protective coatings to create eco-friendly boards as a cost-competitive alternative to conventional plywood and MDF.",
    photo: "../assets/images/innovation_ipr/BrewCrew.JPG",
    pdfUrl: "../assets/documents/innovation_enterprenurship_and_ipr/01_BrewBoard_1Page_Report-v3.pdf"
  },
  {
    title: "Design & Manufacturing of Back Pain Relief Mechanism for Manual Load Movement",
    department: "Mechanical Engineering",
    mentor: "Dr. N. S. Katikar & Dr. Bhagyesh Deshmukh",
    team: "Mentors: Dr. N. S. Katikar & Dr. Bhagyesh Deshmukh",
    students: "No students involved.",
    description: "Received Rs. 5 Lacs research funds from Rajiv Gandhi Science & Technology Commission. Addresses the widespread occupational hazard of lower back strain and musculoskeletal injuries among workers handling heavy loads by engineering an ergonomic, wearable assistive mechanism that reduces spinal load and physical fatigue.",
    photo: "../assets/images/innovation_ipr/Backpain.jpg",
    pdfUrl: "../assets/documents/innovation_enterprenurship_and_ipr/03_Back_Pain_Relief_Mechanism_1Page_Report-v3.pdf"
  },
  {
    title: "Powered Vacuum Aspirator for Post-Harvesting Grain and Waste Separation",
    department: "Mechanical Engineering",
    mentor: "Dr. N. S. Katikar",
    team: "Student Innovation Team: Abhishek Khamitkar, Atharva Chincholi, Pankaj Jadhav (Mentor: Dr. N. S. Katikar)",
    students: "Abhishek Khamitkar, Atharva Chincholi, Pankaj Jadhav",
    description: "Supported by a Rs. 50,000 grant from La Fondation Dassault Systèmes to overcome the labour-intensive nature, grain loss, and inconsistent quality of traditional winnowing. This mechanized system utilizes controlled vacuum aspiration to efficiently separate lightweight husks, dust, and impurities from harvested grains.",
    photo: "../assets/images/innovation_ipr/Grain Sorter.jpg",
    pdfUrl: "../assets/documents/innovation_enterprenurship_and_ipr/04_Powered_Vacuum_Aspirator_1Page_Report-v3.pdf"
  },
  {
    title: "Battery Thermal Management System (BTMS)",
    department: "Mechanical Engineering",
    mentor: "Mr. G. N. Samleti",
    team: "Student Innovation Team: Prathmesh Bhandare, Vinayak Shilwant, Ganesh Bhanji, Sarthak Metkari, Arya Chavare, Vijayalaxmi Kalshetti (Mentor: Mr. G. N. Samleti)",
    students: "Prathmesh Bhandare, Vinayak Shilwant, Ganesh Bhanji, Sarthak Metkari, Arya Chavare, Vijayalaxmi Kalshetti",
    description: "Addressing critical safety and performance degradation caused by battery overheating in electric scooters, this BTMS maintains optimal battery operating temperatures during charging and usage, significantly enhancing vehicle safety and lifespan. Secured a development grant of Rs. 50,000 from La Fondation Dassault Systèmes.",
    photo: "../assets/images/innovation_ipr/BTMS.png",
    pdfUrl: "../assets/documents/innovation_enterprenurship_and_ipr/07_Battery_Thermal_Management_System_1Page_Report.pdf"
  },
  {
    title: "CuroSyte – Wearable Smart Glasses",
    department: "Electronics Engineering (UG: Electronics & Computer Engineering)",
    mentor: "Dr. R. S. Khamitkar",
    team: "Student Innovation Team: Mr. Rithik Purohit, Mr. Padmanabh Kulkarni, Mr. Krishna Shingan (Mentor: Dr. R. S. Khamitkar)",
    students: "Mr. Rithik Purohit, Mr. Padmanabh Kulkarni, Mr. Krishna Shingan",
    description: "CuroSyte is a wearable smart-glasses prototype integrating custom electronic modules into an everyday eyeglass form factor for hands-free digital interaction. Features a compact visual display interface bringing context-aware computing and human-device interaction closer to the user in a lightweight form.",
    photo: "../assets/images/innovation_ipr/CuroSyte.png",
    pdfUrl: "../assets/documents/innovation_enterprenurship_and_ipr/06_CuroSyte_1Page_Report-v3.pdf"
  },
  {
    title: "Nimittam AI – An Offline LLM App for Large Gatherings",
    department: "Electronics Engineering (UG: Electronics & Computer Engineering)",
    mentor: "Dr. R. S. Khamitkar & Mr. Mahesh Lambe (Unify Dynamics LLC, USA)",
    team: "Student Innovation Team: Mr. Rithik Purohit, Mr. Padmanabh Kulkarni, Mr. Krishna Shingan (Mentors: Dr. R. S. Khamitkar, Mr. Mahesh Lambe)",
    students: "Mr. Rithik Purohit, Mr. Padmanabh Kulkarni, Mr. Krishna Shingan",
    description: "Nimittam AI is an offline-first, Large Language Model (LLM)-based conversational assistant designed to provide accessible information and assistance during large public gatherings such as Kumbh Mela and festivals. Operating on Google's Gemma 3n model on edge devices, it enables responsive AI interactions without requiring continuous cloud or internet connectivity.",
    photo: "../assets/images/innovation_ipr/Nimittam_AI.jpg",
    pdfUrl: "../assets/documents/innovation_enterprenurship_and_ipr/05_Nimittam_AI_1Page_Report-v3.pdf"
  }
];

// ── 2. Startups & Student Ventures (Original Data) ────────────────────────
const startupsData = [
  {
    name: "Avyuktam Innovation Pvt. Ltd.",
    category: "dpiit",
    students: "Rigvedi Patil, Varun Dornal, Ritesh Patil",
    branch: "Electronics & Computer Engineering",
    cin: "U72100PN2025PTC240022",
    dpiit: "DIPP209730",
    msmeNo: "DPIIT: DIPP209730 | CIN: U72100PN2025PTC240022",
    stage: "DPIIT Recognized & CIN Registered Startup",
    idea: "Autonomous Smart Pesticide Spraying Bot designed to modernize crop protection and reduce manual labor in farming. Navigates agricultural fields to deliver targeted pesticide spraying, minimizing chemical wastage and protecting farmers from direct exposure to toxic sprays.",
    photo: "../assets/images/innovation_ipr/Avyuktam Image.jpg",
    pdfUrl: "../assets/documents/innovation_enterprenurship_and_ipr/WIT-Innovation-Startup-Policy.pdf"
  },
  {
    name: "Siellium Global Labs Pvt. Ltd.",
    category: "dpiit",
    students: "Punit Hemkumar Kankariya",
    branch: "Electronics & Telecommunication Engineering",
    cin: "U62099PN2026PTC257087",
    dpiit: "DIPP273985",
    msmeNo: "DPIIT: DIPP273985 | CIN: U62099PN2026PTC257087",
    stage: "DPIIT Recognized & CIN Registered Startup",
    idea: "Building next-generation, reasoning-driven autonomous AI systems beyond standard LLMs. Combines deep learning with neuro-symbolic AI, probabilistic inference, and hybrid graph neural networks (GNNs) for explainable decision-making and reliable general-purpose adaptive intelligence.",
    photo: "../assets/images/innovation_ipr/siellium_ai_logo.jpg",
    pdfUrl: "../assets/documents/innovation_enterprenurship_and_ipr/NISP-2019-Guiding-Framework-By-AICTE.pdf"
  },
  {
    name: "Maurya Group",
    category: "student-venture",
    students: "Chirag Delikar",
    branch: "Computer Science & Engineering",
    initials: "MG",
    gradient: "linear-gradient(135deg, #0F4C81 0%, #1e3a8a 50%, #2563eb 100%)",
    stage: "Student Venture",
    msmeNo: "Student Venture",
    idea: "Student-led enterprise initiative founded by Chirag Delikar (Computer Science & Engineering), focusing on innovative software products, technical services, and scalable IT solutions.",
    photo: "",
    pdfUrl: ""
  },
  {
    name: "Aqua Tag Labels",
    category: "student-venture",
    students: "Saadat Ali Ahtesham Husain Nadaf",
    branch: "Information Technology",
    initials: "ATL",
    gradient: "linear-gradient(135deg, #0e7490 0%, #0284c7 50%, #06b6d4 100%)",
    stage: "Student Venture",
    msmeNo: "Student Venture",
    idea: "Innovative tagging, smart digital labeling, and inventory identification solution created by Saadat Ali Ahtesham Husain Nadaf (Information Technology) aimed at durable tracking, product authentication, and smart logistics.",
    photo: "",
    pdfUrl: ""
  },
  {
    name: "Nexentia",
    category: "student-venture",
    students: "Atharva Patange",
    branch: "Information Technology",
    initials: "NX",
    gradient: "linear-gradient(135deg, #4338ca 0%, #6366f1 50%, #8b5cf6 100%)",
    stage: "Student Venture",
    msmeNo: "Student Venture",
    idea: "Modern technological venture spearheaded by Atharva Patange (Information Technology) specializing in cutting-edge web platforms, cloud architecture, and intelligent software engineering services.",
    photo: "",
    pdfUrl: ""
  }
];

// ── 3. IPR & Patents Filed (Original Data) ────────────────────────────────
const patentsData = [
  {
    srNo: 1,
    title: "AI-Based Traffic Optimization System for Smart Cities",
    category: "Patent Publication",
    filledBy: "Dr. L. M. R. J Lobo, Dr. S.T. Patil, Mr. V V Pottigar, Mrs. S K Karpe",
    appNo: "202541085066",
    status: "Filed and Published",
    year: "2025"
  },
  {
    srNo: 2,
    title: "AI-Driven Smart Assistant for Personalized Mental Health Therapy",
    category: "Patent Publication",
    filledBy: "Dr. P.N.Kathavate, Dr. M.A.Nirgude, Ms. D.D.Awasekar",
    appNo: "202541085065",
    status: "Filed and Published",
    year: "2025"
  },
  {
    srNo: 3,
    title: "Deep Learning-Based Real-Time Facial Recognition System for Secure Access",
    category: "Patent Publication",
    filledBy: "Dr. Anita Pujar, Dr. Sunita Milind Dol, Babruvanramrao solunke, Mrs. Komal Rahul Pardeshi",
    appNo: "202541085060",
    status: "Filed and Published",
    year: "2025"
  },
  {
    srNo: 4,
    title: "Smart Water Management System for Precision Agriculture Using IoT Sensors",
    category: "Patent Publication",
    filledBy: "Dr. Pratibha C Kaladeep Yalagi, Dr. Rashmi K. Dixit, Vishwanath D Chavan, Mahesh A Mahant, Darshan P Pandit",
    appNo: "202541085063",
    status: "Filed and Published",
    year: "2025"
  },
  {
    srNo: 5,
    title: "AI-Driven Deep Learning Model for Predictive Healthcare Diagnostics",
    category: "Patent Publication",
    filledBy: "Dr. Rajesh Vyankatesh Argiddi, Dr. Prathibha Chidanand Kaldeep yalagi, Mrs. Kanchan A. Khedikar, Anil Rajendra Chinchawade, Shivappa M. Metagar, Samprit Tanuj Patel",
    appNo: "202541085067",
    status: "Filed and Published",
    year: "2025"
  },
  {
    srNo: 6,
    title: "Food Cooking Apparatus with Water Heating Arrangement",
    category: "Patent Publication",
    filledBy: "Mr. Akshaykumar N. Surde, Mr. Ganesh B. Agalave, Govind N Samleti, Dipak D. Maslekar",
    appNo: "202541085069",
    status: "Filed and Published",
    year: "2025"
  },
  {
    srNo: 7,
    title: "Solar Operable Speed Breaker Alerting Device",
    category: "Patent Publication",
    filledBy: "Dr. Bhagyesh B. Deshmukh, Dr. Siddheshwar B. Tuljapure, Dr. Sheelratan S. Bansode, Dr. Narendra S. Katikar, Pritish G. Chitte, Mr. Nagesh R. Tambake, Vaibhav P. Kulkarni, Sachin S. Rathod",
    appNo: "202541085068",
    status: "Filed and Published",
    year: "2025"
  },
  {
    srNo: 8,
    title: "Probabilistic Method in Applied Mathematics for Restructuring Power Systems",
    category: "Patent Publication",
    filledBy: "Mr. Falmari Ambadas Suryakant, Basargaon Mahantappa Sidramappa, Birajdar Balasaheb Morteppa, Balagaon Shivkumar Laxmikumar",
    appNo: "202541085062",
    status: "Filed and Published",
    year: "2025"
  },
  {
    srNo: 9,
    title: "Method of making noble metal nanoparticles formed by green chemistry techniques",
    category: "Patent Publication",
    filledBy: "Dr. Gramopadhye N.S., Dr. Sarsamkar S.K., Deshmukh R.D., Dr. Suryawanshi S.K.",
    appNo: "202541085064",
    status: "Filed and Published",
    year: "2025"
  },
  {
    srNo: 10,
    title: "Effectiveness of Developing Concepts and Principles in Physics Through Virtual Lab",
    category: "Patent Publication",
    filledBy: "Dr. Mrs. Joshi Preeti Sunil, Siddul Sanjeevkumar Swamidas, Dr. Mrs. Rupali Jayant Shelke, Dr. Rohini R. Mergu, Dr. Asha Vijaykumar Thalange",
    appNo: "202541085061",
    status: "Filed and Published",
    year: "2025"
  },
  {
    srNo: 11,
    title: "Gravity-Driven Autonomous Solar Panel Orientation System Without Electrical Components",
    category: "Patent Publication",
    filledBy: "Dr. M. G. Kalyanshetti, A.M. Angadi, A. N. Rajanavar, Dr. S. S. Kashid, S.B. Gosavi, S.B. Thalange",
    appNo: "202541115451",
    status: "Filed and Published",
    year: "2025"
  },
  {
    srNo: 12,
    title: "Innovative design of Hybrid Fiber Reinforced Concrete (HFRC) Deep Beam to improve its shear capacity",
    category: "Patent Publication",
    filledBy: "Sandeep Bansilal Javheri, Dr. Sunil Keshavrao Kulkarni, Dr. S.C.Deshmukh, Dr. Sunilkumar Shankarrao Patil, Bipin Pravin Patil, Supriya Konda",
    appNo: "202541115450",
    status: "Filed and Published",
    year: "2025"
  },
  {
    srNo: 13,
    title: "Carbon Footprint and Gradation Based Eco-efficient Concrete Mix Design Utilizing Gold Mine Waste",
    category: "Patent Publication",
    filledBy: "Mayur Ashok Ubale, Govind Nagnath Samleti, Dr. Bhagyesh Balawantrao Deshmukh, Prashant Vishwanath Dhanshetti, Nagesh Rajshekhar Tambake, Deepak D. Maslekar, Shrikrishna Avinash Gosavi, Bipin Pravin Patil",
    appNo: "202541113091",
    status: "Filed and Published",
    year: "2025"
  },
  {
    srNo: 14,
    title: "Protection of Underground Pipeline System Using Special Infused Soil Cushioning-Polystyrene Geofoam",
    category: "Patent Publication",
    filledBy: "Chetan G. Konapure, Shrikrishna A. Gosavi, Shailaja S. Doddi, Ashok kumar N. Rajanavar, Mayur A. Ubale, Bipin P. Patil",
    appNo: "202541113092",
    status: "Filed and Published",
    year: "2025"
  },
  {
    srNo: 15,
    title: "Object Detection in Advanced Driving Assistance System Using Novel Machine Learning Algorithms",
    category: "Patent",
    filledBy: "Dr. V. A. Athavale, Dr. S.R. Gengaje and Mr. B. R. Solunke",
    appNo: "2024",
    status: "Under Process of Grant",
    year: "2024"
  },
  {
    srNo: 16,
    title: "Malware Detection System And Method Thereof",
    category: "Patent",
    filledBy: "Dr. V. A. Athavale, Dr. S.R. Gengaje and Miss R.K. Gundla",
    appNo: "2024",
    status: "Under Process of Grant",
    year: "2024"
  },
  {
    srNo: 17,
    title: "Sensor Based On Hardware-In-The-Loop Framework",
    category: "Patent",
    filledBy: "Mr. Dinkar Raghu Patnaikuni, Dr. S.R. Gengaje",
    appNo: "441450-001",
    status: "Submitted",
    year: "2024"
  },
  {
    srNo: 18,
    title: "Hardware-In-The-Loop Based Generative Iot Sensor",
    category: "Patent",
    filledBy: "Mr. Dinkar Raghu Patnaikuni, Dr. S.R. Gengaje",
    appNo: "441520-001",
    status: "Submitted",
    year: "2024"
  },
  {
    srNo: 19,
    title: "A Device For Online Video Meetings And Inbuilt Emotion based Attendance Report",
    category: "Patent",
    filledBy: "Dr. P.N.Kathavate & et al.",
    appNo: "2024",
    status: "Granted",
    year: "2024"
  },
  {
    srNo: 20,
    title: "The Role Of Advanced Ai And Robotic Technology In Cardiovascular And Orthopaedics Surgery Which Is Revolutionizing Health Care/Medical Science - A Deep Analysis.",
    category: "Patent Publication",
    filledBy: "Dr. Mrs. P.C.Kaladeep (Yalagi)",
    appNo: "2024",
    status: "Published",
    year: "2024"
  },
  {
    srNo: 21,
    title: "A System and Method for ECGRS to Recommend the Course Grade in Education Sector",
    category: "Patent Publication",
    filledBy: "Dr. Mrs. S.M.Dol",
    appNo: "2024",
    status: "Published",
    year: "2024"
  },
  {
    srNo: 22,
    title: "IOT Based Rain Forcasting Along With Flood Detection And Automated Alert System Using Artificial Intelligence",
    category: "Patent Publication",
    filledBy: "Mr. Padmakant U. Dhage",
    appNo: "2024",
    status: "Published",
    year: "2024"
  },
  {
    srNo: 23,
    title: "A Vaccum Shield Cold Chamber for Efficient Insulation Technology and Sustainable Refrigerated Logistics",
    category: "Patent Publication",
    filledBy: "Dr. V.A.Athavale, Dr. B.B.Deshmukh, Mr. G.B.Agalave, Mr. V.P.Kulkarni, Mr. G.N.Samletti",
    appNo: "2024",
    status: "Published",
    year: "2024"
  },
  {
    srNo: 24,
    title: "Delivery Ai-Robotic",
    category: "Patent Publication",
    filledBy: "Mr. V.V. Pottigar, Mr. B.R.Sulunke",
    appNo: "2024",
    status: "Published",
    year: "2024"
  },
  {
    srNo: 25,
    title: "Secure Authorization And Deduplication Of Medical Record With Strong Cyber Security Enc/Dec Algorithms In Hybrid Cloud",
    category: "Patent Publication",
    filledBy: "Dr. Mrs. P. C. Kaladeep (Yalagi)",
    appNo: "2024",
    status: "Published",
    year: "2024"
  },
  {
    srNo: 26,
    title: "An Innovative Gadget For Controlling Wandering Animals To Enhance Road Safety",
    category: "Patent",
    filledBy: "Mr. Abhijit V. Mophare, Mr. Vinayak V.Pottigar & et al.",
    appNo: "2024",
    status: "Granted",
    year: "2024"
  },
  {
    srNo: 27,
    title: "A System for data encryption method by cloud cryptography and method thereof",
    category: "Patent",
    filledBy: "Dr. Mrs. R. K. Dixit & et al.",
    appNo: "2023",
    status: "Granted",
    year: "2023"
  },
  {
    srNo: 28,
    title: "System and Method For Monitoring Activities Of A Subject",
    category: "Patent Publication",
    filledBy: "Dr. V. A. Athavale & et al.",
    appNo: "2022",
    status: "Published",
    year: "2022"
  },
  {
    srNo: 29,
    title: "Data Science based machine leaning model on economic applications for health monitoring via wearables",
    category: "Patent Publication",
    filledBy: "Dr. Mrs. R. K. Dixit & et al.",
    appNo: "2022",
    status: "Published",
    year: "2022"
  },
  {
    srNo: 30,
    title: "A Technology-based system for the management and detection of ADHD and other behavioural disorders",
    category: "Patent",
    filledBy: "Dr. Ms. A.V. Thalange, Dr. Mrs. R. R. Mergu, Mrs. P. S. Shetgar & et al.",
    appNo: "2021",
    status: "Granted",
    year: "2021"
  },
  {
    srNo: 31,
    title: "A real-time computer-based system to detect mental health disorders and behaviour patterns.",
    category: "Patent",
    filledBy: "Dr. Ms. A.V. Thalange, Dr. Mrs. R.J. Shelke, Mrs. M.N. Shrigandhi & et al.",
    appNo: "2021",
    status: "Granted",
    year: "2021"
  },
  {
    srNo: 32,
    title: "Synthesis & Biological Activity (Anti Bacterial & Anti Fungal Base Metal Complexes)",
    category: "Patent Publication",
    filledBy: "Dr. S.K.Sarsamkar & et al.",
    appNo: "2013",
    status: "Published",
    year: "2013"
  },
  {
    srNo: 33,
    title: "Process And Device For Water Purification Using Novel Coagulant",
    category: "Patent Publication",
    filledBy: "Dr. S.A.Halkude & et al.",
    appNo: "2013",
    status: "Published",
    year: "2013"
  },
  {
    srNo: 34,
    title: "AI Based Asthma Detection Device",
    category: "Design Registration",
    filledBy: "Dr. Mrs. P. C. Kaladeep (Pratibha S. Yalagi)",
    appNo: "6417852",
    status: "Registered",
    year: "2024"
  },
  {
    srNo: 35,
    title: "AI Based Organic Waste Composter",
    category: "Design Registration",
    filledBy: "Dr. Mrs. P. C. Kaladeep (Pratibha S. Yalagi)",
    appNo: "6417850",
    status: "Registered",
    year: "2024"
  },
  {
    srNo: 36,
    title: "AI Based Athlete Stamina Measuring Device",
    category: "Design Registration",
    filledBy: "Dr. Mrs. P. C. Kaladeep (Pratibha S. Yalagi)",
    appNo: "6417694",
    status: "Registered",
    year: "2024"
  },
  {
    srNo: 37,
    title: "Tube Fixture for Improving Weld Quality",
    category: "Industrial Design",
    filledBy: "Dr. Siddheshwar B Tuljapure",
    appNo: "429320-001",
    status: "Registered",
    year: "2024"
  },
  {
    srNo: 38,
    title: "Prosthetic Leg",
    category: "Industrial Design",
    filledBy: "Dr. Sheelratan Shashikant Bansode",
    appNo: "452732-001",
    status: "Registered",
    year: "2024"
  },
  {
    srNo: 39,
    title: "Orthodontic Appliance for Correcting Jaw Position",
    category: "Industrial Design",
    filledBy: "Mr. Sachin Subhash Rathod",
    appNo: "452323-001",
    status: "Registered",
    year: "2024"
  },
  {
    srNo: 40,
    title: "Prayogshala 3D Virtual Physics Simulation Laboratory",
    category: "Copyrights",
    filledBy: "Dr. Mrs. Preeti Sunil Joshi, Mr. Sanjivkumar Swamidas Siddul",
    appNo: "SW-2026024432",
    status: "Registered",
    year: "2024"
  }
];

// ── 4. Awards & Achievements (Original Data) ──────────────────────────────
const awardsData = [
  {
    awardName: "International Pune Agri Hackathon, 2025",
    wardeName: "Rigvedi Patil, Varun Dornal, Ritesh Patil (Mentors: Ms. D. P. Wadkar, Mr. V. P. Kulkarni)",
    fund: "Rs. 25 Lakhs for Prototyping",
    innovationArea: "A smart pesticide sprayer"
  },
  {
    awardName: "La Fondation Dassault Systèmes Grant",
    wardeName: "Aryan Dindore, Vinay Burbure (Mentor: Dr. B. B. Deshmukh)",
    fund: "Rs. 1 Lakh for Prototyping",
    innovationArea: "Under Water Autonomous Vehicle"
  },
  {
    awardName: "REFCOLD-23 Hackathon First Prize (ISHRAE & NürnbergMesse India)",
    wardeName: "Abhishek Upadhye & Avinash Kore (Mentor: Prof. G. B. Agalave)",
    fund: "First Prize of Rs. 1 Lakh",
    innovationArea: "Design of vacuum shield for transportation of perishable products"
  },
  {
    awardName: "Maharashtra State Innovation Society's Student Challenge",
    wardeName: "Tassaduk Dafedar (Mentor: Prof. V. P. Kulkarni)",
    fund: "Rs. 1 Lakh Seed Money",
    innovationArea: "Knee Support for elderly to transfer body weight to shoe"
  },
  {
    awardName: "Maharashtra State Innovation Society's Student Challenge",
    wardeName: "Arudh Mhetre & Tushar Nair (Mentor: Prof. D. D. Maslekar)",
    fund: "Rs. 1 Lakh Seed Money",
    innovationArea: "Carbon Crusader"
  },
  {
    awardName: "Smart India Hackathon (SIH) 2023 - Joint Winner",
    wardeName: "Harsh Gugale, Snehal Ket (Mentor: Dr. S. S. Kashid)",
    fund: "First Prize of Rs. 1 Lakh",
    innovationArea: "Prediction of Inundation (submergence) corresponding to the forecast of flood Levels in a river"
  },
  {
    awardName: "Smart India Hackathon (SIH) 2024 Winner (DRDO RAC)",
    wardeName: "Peerampalli Abdul Basit Md. Idris, Yogesh Kulkarni, Shaikh Irfan Jakir Hossain, Gaurav Kulkarni, Nikhil Jain, Archita Yadav (Mentor: Mr. A. R. Chinchawade)",
    fund: "First Prize of Rs. 1 Lakh",
    innovationArea: "Extraction & Verification of Information from Semi-Categorized Data for RAC, DRDO-Ministry of Defense"
  },
  {
    awardName: "Smart India Hackathon (SIH) 2024 Winner",
    wardeName: "Rigvedi Patil, Varun Dornal, Omkar Awade, Ritesh Patil (Mentor: Mrs. D. P. Wadkar)",
    fund: "First Prize of Rs. 1 Lakh",
    innovationArea: "A smart pesticide sprayer"
  },
  {
    awardName: "Smart India Hackathon (SIH) 2024 Winner",
    wardeName: "Virag Nandgaonkar, Vedant Navale, Varad Nirgude, Ayush Sharkar, Shreya Chopda, Yeesga Bapana (Mentors: Ms. D. D. Awasekar & Dr. S. S. Kashid)",
    fund: "First Prize of Rs. 1 Lakh",
    innovationArea: "Development of educational game (web & mobile based) on groundwater conservation & management"
  },
  {
    awardName: "Maharashtra State Inter-University Research Convention - Aavishkar 2025-26",
    wardeName: "Mr. S. S. Hiremath (Mentor: Dr. S. B. Tuljapure)",
    fund: "Consolation Prize",
    innovationArea: "Novel Two Wheeler Muffler: Reducing Emission and Improving Thermal Safety of Rider and Pillion"
  },
  {
    awardName: "University Level Aavishkar 2025-26 (PAH Solapur University)",
    wardeName: "Mr. S. S. Birajdar (Mentor: Dr. S. S. Bansode)",
    fund: "First Prize",
    innovationArea: "Innovative Water Sprinkler"
  }
];

// ── 5. Official Policies & Framework (Vertical 3 Cards) ───────────────────
const policiesData = [
  {
    title: "Committee for Implementation of Innovation and Start Up Policy",
    desc: "Committee list and startup policy team for implementing the National Innovation and Start-up Policy (NISP) framework at the institute.",
    icon: "👥",
    pdfUrl: "../assets/documents/innovation_enterprenurship_and_ipr/Innovation-and-startup-policy-implementation-team.pdf"
  },
  {
    title: "NISP Guiding Framework by AICTE",
    desc: "National Innovation and Start-up Policy (NISP) guiding framework issued by the All India Council for Technical Education (AICTE).",
    icon: "🏛️",
    pdfUrl: "../assets/documents/innovation_enterprenurship_and_ipr/NISP-2019-Guiding-Framework-By-AICTE.pdf"
  },
  {
    title: "WIT Innovation and Start Up Policy 2021",
    desc: "The official Walchand Institute of Technology Innovation and Start-up Policy document enacted in 2021 to support incubation and ventures.",
    icon: "💡",
    pdfUrl: "../assets/documents/innovation_enterprenurship_and_ipr/WIT-Innovation-Startup-Policy.pdf"
  }
];


// =========================================================================
// 2. CONFIGURATION & STATE
// =========================================================================

const ITEMS_PER_PAGE = 6; // Exactly 6 cards per page (3 cards per row × 2 rows)

const TAB_CONFIG = {
  innovations: {
    title: "Innovation by Students",
    emoji: "💡",
    subtitle: "Showcasing student engineering innovations, sustainable technologies, and funded prototypes developed at Walchand Institute of Technology.",
    data: innovationsData,
    type: "innovation"
  },
  startups: {
    title: "Startups by Students Registered",
    emoji: "🚀",
    subtitle: "DPIIT-certified and CIN-registered student startups nurtured at WIT Solapur MSME-approved Business Incubator.",
    data: startupsData,
    type: "startup"
  },
  patents: {
    title: "IPR & Patents Filed",
    emoji: "📑",
    subtitle: "Official Industrial Design Registrations and Patents filed & granted to faculty and students of Walchand Institute of Technology.",
    data: patentsData,
    type: "patent"
  },
  awards: {
    title: "Awards & Achievements",
    emoji: "🏆",
    subtitle: "State & National level hackathon winners, SIH first prize achievements, and prototype development grants received by WIT teams.",
    data: awardsData,
    type: "award"
  },
  policies: {
    title: "Policies & Guidelines",
    emoji: "📜",
    subtitle: "Official institutional framework, implementation committees, and AICTE NISP guidelines governing innovation and incubation.",
    data: policiesData,
    type: "policy"
  }
};

let currentTab = "innovations";
let currentPage = 1;


// =========================================================================
// 3. CARD HTML BUILDERS (EXPLICIT LABELS, PROPORTIONAL SIZING & THEMES)
// =========================================================================

function escapeHtml(text) {
  if (!text) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// 1. Innovation by Students Card (Royal Blue Theme)
function createInnovationCard(item, index) {
  const safeTitle = escapeHtml(item.title);
  const safeDept = escapeHtml(item.department);
  const safeMentor = escapeHtml(item.mentor);
  const safeStudents = escapeHtml(item.students && item.students.trim() ? item.students.trim() : "No students involved.");
  const safeDesc = escapeHtml(item.description);

  return `
    <article class="ipr-item-card innovation-theme">
      <div class="ipr-item-card__media" onclick="openLightbox('${item.photo}', '${safeTitle.replace(/'/g, "\\'")}')" title="Click to view enlarged image">
        <img src="${item.photo}" alt="${safeTitle}" class="ipr-item-card__img" loading="lazy" onerror="this.src='../assets/images/campus/campus-bg.webp'">
        <span class="badge-dept-overlay" title="${safeDept}">
          <i class="fa-solid fa-graduation-cap"></i> ${safeDept}
        </span>
        <div class="image-zoom-overlay">
          <span class="zoom-hint-pill"><i class="fa-solid fa-magnifying-glass-plus"></i> View Image</span>
        </div>
      </div>
      <div class="ipr-item-card__body">
        <h3 class="ipr-item-card__title" title="${safeTitle}">${safeTitle}</h3>

        <div class="ipr-dept-banner" title="${safeDept}">
          <span class="dept-label"><i class="fa-solid fa-building-columns"></i> Department:</span>
          <span class="dept-name">${safeDept}</span>
        </div>

        <div class="ipr-field-stacked">
          <span class="ipr-field-label"><i class="fa-solid fa-user-tie"></i> Project team mentor / Innovator:</span>
          <span class="ipr-field-value ipr-field-value-block">${safeMentor}</span>
        </div>

        <div class="ipr-field-stacked">
          <span class="ipr-field-label"><i class="fa-solid fa-user-graduate"></i> Students Involved:</span>
          <span class="ipr-field-value ipr-field-value-block ${item.students && item.students.toLowerCase().includes('no students') ? 'text-muted' : ''}">${safeStudents}</span>
        </div>

        <div class="ipr-desc-section">
          <div class="ipr-desc-header"><i class="fa-solid fa-align-left"></i> Project Description</div>
          <p class="ipr-desc-body">${safeDesc}</p>
        </div>

        <div class="ipr-item-card__footer">
          <button type="button" class="ipr-card-btn btn-blue" onclick="openPdfModal('${item.pdfUrl}', '${safeTitle.replace(/'/g, "\\'")}')">
            <i class="fa-solid fa-file-pdf"></i> View Project Report (PDF)
          </button>
        </div>
      </div>
    </article>
  `;
}

// 2. Startups by Students Registered Card (Emerald Green Theme)
function createStartupCard(item, index) {
  const safeName = escapeHtml(item.name);
  const safeStudents = escapeHtml(item.students && item.students.trim() ? item.students.trim() : "-");
  const safeBranch = escapeHtml(item.branch && item.branch.trim() ? item.branch.trim() : "-");
  const safeMsme = escapeHtml(item.msmeNo);
  const safeIdea = escapeHtml(item.idea);
  const safeInitials = escapeHtml(item.initials || "SV");

  // Non-registered student ventures without images
  if (item.category === "student-venture") {
    return `
      <article class="ipr-item-card startup-theme">
        <div class="ipr-item-card__media monogram-media-banner" style="background: ${item.gradient || 'linear-gradient(135deg, #0F4C81, #2563eb)'};">
          <span class="badge-msme-overlay" style="background: rgba(15, 23, 42, 0.88); border: 1px solid rgba(255, 255, 255, 0.35);">
            <i class="fa-solid fa-seedling"></i> Student Venture
          </span>
          <div class="monogram-circle">
            ${safeInitials}
          </div>
          <div class="monogram-subtext">
            <i class="fa-solid fa-graduation-cap"></i> ${safeBranch}
          </div>
        </div>
        <div class="ipr-item-card__body">
          <h3 class="ipr-item-card__title" title="${safeName}">${safeName}</h3>

          <div class="ipr-field-row">
            <span class="ipr-field-label"><i class="fa-solid fa-user-graduate"></i> Name of Entrepreneur:</span>
            <span class="ipr-field-value">${safeStudents}</span>
          </div>

          <div class="ipr-field-row">
            <span class="ipr-field-label"><i class="fa-solid fa-code-branch"></i> Branch:</span>
            <span class="ipr-field-value">${safeBranch}</span>
          </div>

          <div class="ipr-field-row">
            <span class="ipr-field-label"><i class="fa-solid fa-circle-dot"></i> Venture Status:</span>
            <span class="msme-pill" style="background: #eff6ff; color: #1e40af; border: 1px solid #bfdbfe; white-space: nowrap;">
              <i class="fa-solid fa-rocket"></i> Student Venture
            </span>
          </div>

          <div class="ipr-desc-section">
            <div class="ipr-desc-header"><i class="fa-solid fa-lightbulb"></i> Venture Focus &amp; Idea</div>
            <p class="ipr-desc-body">${safeIdea}</p>
          </div>

          <div class="ipr-item-card__footer">
            <button type="button" class="ipr-card-btn btn-green" onclick="openDetailModal('startups', ${index})">
              <i class="fa-solid fa-circle-info"></i> View More Details
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // Registered startups with photo and CIN/DPIIT
  return `
    <article class="ipr-item-card startup-theme">
      <div class="ipr-item-card__media" onclick="openLightbox('${item.photo}', '${safeName.replace(/'/g, "\\'")}')" title="Click to view enlarged image">
        <img src="${item.photo}" alt="${safeName}" class="ipr-item-card__img" loading="lazy" onerror="this.src='../assets/images/campus/campus-bg.webp'">
        <span class="badge-dept-overlay" style="left: 12px; top: 12px; right: auto;">
          <i class="fa-solid fa-graduation-cap"></i> ${safeBranch}
        </span>
        <span class="badge-msme-overlay">
          <i class="fa-solid fa-certificate"></i> DPIIT / CIN Reg.
        </span>
        <div class="image-zoom-overlay">
          <span class="zoom-hint-pill"><i class="fa-solid fa-magnifying-glass-plus"></i> View Image</span>
        </div>
      </div>
      <div class="ipr-item-card__body">
        <h3 class="ipr-item-card__title" title="${safeName}">${safeName}</h3>

        <div class="ipr-field-row">
          <span class="ipr-field-label"><i class="fa-solid fa-user-graduate"></i> Name of Students:</span>
          <span class="ipr-field-value">${safeStudents}</span>
        </div>

        <div class="ipr-field-row">
          <span class="ipr-field-label"><i class="fa-solid fa-code-branch"></i> Branch:</span>
          <span class="ipr-field-value">${safeBranch}</span>
        </div>

        <div class="ipr-field-row" style="align-items: center;">
          <span class="ipr-field-label"><i class="fa-solid fa-id-card"></i> CIN:</span>
          <span class="msme-pill" style="white-space: nowrap;">${escapeHtml(item.cin)}</span>
        </div>

        <div class="ipr-field-row" style="align-items: center;">
          <span class="ipr-field-label"><i class="fa-solid fa-certificate"></i> DPIIT:</span>
          <span class="msme-pill" style="white-space: nowrap;">${escapeHtml(item.dpiit)}</span>
        </div>

        <div class="ipr-desc-section">
          <div class="ipr-desc-header"><i class="fa-solid fa-lightbulb"></i> Startup Idea</div>
          <p class="ipr-desc-body">${safeIdea}</p>
        </div>

        <div class="ipr-item-card__footer">
          <button type="button" class="ipr-card-btn btn-green" onclick="openDetailModal('startups', ${index})">
            <i class="fa-solid fa-circle-info"></i> View More Details
          </button>
        </div>
      </div>
    </article>
  `;
}

// 3. IPR & Patents Filed Card (Indigo Theme)
function createPatentCard(item, index) {
  const safeTitle = escapeHtml(item.title);
  const safeCategory = escapeHtml(item.category || "Patent Publication");
  const safeFilledBy = escapeHtml(item.filledBy);
  const safeAppNo = escapeHtml(item.appNo || (item.year ? item.year : "2025"));
  const safeStatus = escapeHtml(item.status);
  const statusSlug = item.status.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return `
    <article class="ipr-item-card patent-theme">
      <div class="patent-header-banner">
        <div class="patent-emblem-wrap">
          <div class="patent-emblem-icon">
            <i class="fa-solid fa-stamp"></i>
          </div>
          <div class="patent-emblem-text">
            <div class="patent-emblem-type">WIT Intellectual Property${item.year ? ` (${item.year})` : ''}</div>
            <div class="patent-emblem-cat">${safeCategory}</div>
          </div>
        </div>
        <span class="status-pill status-${statusSlug}">
          <span class="status-dot"></span> ${safeStatus}
        </span>
      </div>
      <div class="ipr-item-card__body">
        <h3 class="ipr-item-card__title" title="${safeTitle}">${safeTitle}</h3>

        <div class="ipr-field-row">
          <span class="ipr-field-label"><i class="fa-solid fa-bookmark"></i> Category:</span>
          <span class="dept-pill" style="color: #4f46e5; background: #eef2ff; border-color: #c7d2fe;">${safeCategory}</span>
        </div>

        <div class="ipr-field-row">
          <span class="ipr-field-label"><i class="fa-solid fa-user-pen"></i> Inventor/s Name:</span>
          <span class="ipr-field-value">${safeFilledBy}</span>
        </div>

        <div class="ipr-field-row">
          <span class="ipr-field-label"><i class="fa-solid fa-hashtag"></i> App No / Year:</span>
          <span class="ipr-field-value" style="font-family: monospace; font-weight: 700;">${safeAppNo}${item.year && safeAppNo !== item.year ? ` (${item.year})` : ''}</span>
        </div>

        <div class="ipr-field-row">
          <span class="ipr-field-label"><i class="fa-solid fa-circle-check"></i> Status:</span>
          <span class="status-pill status-${statusSlug}">
            <span class="status-dot"></span> ${safeStatus}
          </span>
        </div>

        <div class="ipr-item-card__footer">
          <button type="button" class="ipr-card-btn btn-indigo" onclick="openDetailModal('patents', ${index})">
            <i class="fa-solid fa-circle-info"></i> View More Details
          </button>
        </div>
      </div>
    </article>
  `;
}

// 4. Awards & Achievements Card (Gold & Amber Theme)
function createAwardCard(item, index) {
  const safeAwardName = escapeHtml(item.awardName);
  const safeWardeName = escapeHtml(item.wardeName);
  const safeArea = escapeHtml(item.innovationArea);
  const safeFund = escapeHtml(item.fund);

  return `
    <article class="ipr-item-card award-theme">
      <div class="award-header-banner">
        <div class="award-emblem-wrap">
          <div class="award-trophy-icon">
            <i class="fa-solid fa-trophy"></i>
          </div>
          <div class="award-emblem-text">
            <div class="award-emblem-tag">Innovation Recognition</div>
            <div class="award-emblem-title">${safeAwardName}</div>
          </div>
        </div>
      </div>
      <div class="ipr-item-card__body">
        <h3 class="ipr-item-card__title" title="${safeAwardName}">${safeAwardName}</h3>

        <div class="ipr-field-row">
          <span class="ipr-field-label"><i class="fa-solid fa-trophy"></i> Award Name:</span>
          <span class="ipr-field-value">${safeAwardName}</span>
        </div>

        <div class="ipr-field-row">
          <span class="ipr-field-label"><i class="fa-solid fa-user-graduate"></i> Awardee Name:</span>
          <span class="ipr-field-value">${safeWardeName}</span>
        </div>

        <div class="ipr-field-row" style="margin-top: 4px;">
          <span class="ipr-field-label"><i class="fa-solid fa-lightbulb"></i> Innovation:</span>
          <span class="ipr-field-value" style="font-style: italic;">${safeArea}</span>
        </div>

        <div class="fund-box-gold">
          <div class="fund-header"><i class="fa-solid fa-hand-holding-dollar"></i> Fund / Prize Amount</div>
          <div class="fund-val">${safeFund}</div>
        </div>

        <div class="ipr-item-card__footer">
          <button type="button" class="ipr-card-btn btn-amber" onclick="openDetailModal('awards', ${index})">
            <i class="fa-solid fa-circle-info"></i> View More Details
          </button>
        </div>
      </div>
    </article>
  `;
}

// 5. Policies & Guidelines (Vertical 3 Cards in a Row)
function createPolicyCard(item) {
  const safeTitle = escapeHtml(item.title);
  const safeDesc = escapeHtml(item.desc);

  return `
    <div class="policy-vertical-card">
      <div>
        <div class="policy-icon-circle">${item.icon}</div>
        <h3>${safeTitle}</h3>
        <p>${safeDesc}</p>
      </div>
      <a href="${item.pdfUrl}" class="ipr-card-btn btn-blue" target="_blank" rel="noopener">
        <i class="fa-solid fa-file-pdf"></i> Click to View Document
      </a>
    </div>
  `;
}


// =========================================================================
// 4. RENDERING & PAGINATION (3 CARDS IN A ROW, 6 RECORDS TOTAL)
// =========================================================================

let currentStartupFilter = "all";

function setStartupFilter(filter) {
  currentStartupFilter = filter;
  currentPage = 1;
  renderCards();
}

function renderCards() {
  const conf = TAB_CONFIG[currentTab];
  if (!conf) return;

  const cardsContainer = document.getElementById("cardsGrid");
  const paginationBar = document.getElementById("paginationBar");
  const sectionTitle = document.getElementById("sectionTitle");
  const sectionSubtitle = document.getElementById("sectionSubtitle");
  const sectionCountBadge = document.getElementById("sectionCountBadge");

  // Determine active data set (handling startup filtering)
  let activeData = conf.data;
  if (conf.type === "startup") {
    if (currentStartupFilter === "dpiit") {
      activeData = conf.data.filter(s => s.category === "dpiit");
    } else if (currentStartupFilter === "student-venture") {
      activeData = conf.data.filter(s => s.category === "student-venture");
    }
  }

  // Update header text
  if (sectionTitle) sectionTitle.innerHTML = `${conf.emoji} ${conf.title}`;
  if (sectionSubtitle) sectionSubtitle.textContent = conf.subtitle;
  if (sectionCountBadge) {
    if (conf.type === "startup" && currentStartupFilter !== "all") {
      sectionCountBadge.innerHTML = `<i class="fa-solid fa-layer-group"></i> Showing ${activeData.length} of ${conf.data.length} Records`;
    } else {
      sectionCountBadge.innerHTML = `<i class="fa-solid fa-layer-group"></i> Total ${conf.data.length} Records`;
    }
  }

  const totalItems = activeData.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  if (currentPage > totalPages) currentPage = 1;

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, totalItems);
  const pageItems = activeData.slice(startIndex, endIndex);

  // If this is the policies tab, render with 3 vertical cards layout
  if (conf.type === "policy") {
    cardsContainer.className = "ipr-grid-policies";
    cardsContainer.innerHTML = pageItems.map(createPolicyCard).join("");
  } else {
    cardsContainer.className = "ipr-cards-grid";

    let startupNotice = "";
    if (conf.type === "startup") {
      const totalAll = conf.data.length;
      const totalDpiit = conf.data.filter(s => s.category === "dpiit").length;
      const totalVentures = conf.data.filter(s => s.category === "student-venture").length;

      startupNotice = `
        <div style="grid-column: 1 / -1; background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 12px; padding: 14px 20px; display: flex; align-items: center; gap: 14px; margin-bottom: 4px;">
          <div style="font-size: 1.8rem; color: #059669;"><i class="fa-solid fa-building-circle-check"></i></div>
          <div style="font-size: 0.9rem; color: #065f46; line-height: 1.5;">
            <strong>MSME Approved Incubation Centre:</strong> Walchand Institute of Technology is an official <strong>MSME approved Incubation Centre (Host Institute / Business Incubator)</strong> with an active MoU with <strong>Uddyam PAHSUI Foundation</strong> (Incubation Centre of P. A. H. Solapur University, Solapur).
          </div>
        </div>

        <div class="startup-filter-bar">
          <button type="button" class="startup-filter-btn ${currentStartupFilter === 'all' ? 'active' : ''}" onclick="setStartupFilter('all')">
            <i class="fa-solid fa-layer-group"></i> All <span class="filter-count">(${totalAll})</span>
          </button>
          <button type="button" class="startup-filter-btn ${currentStartupFilter === 'dpiit' ? 'active' : ''}" onclick="setStartupFilter('dpiit')">
            <i class="fa-solid fa-certificate"></i> DPIIT / Incorporated <span class="filter-count">(${totalDpiit})</span>
          </button>
          <button type="button" class="startup-filter-btn ${currentStartupFilter === 'student-venture' ? 'active' : ''}" onclick="setStartupFilter('student-venture')">
            <i class="fa-solid fa-seedling"></i> Student Ventures <span class="filter-count">(${totalVentures})</span>
          </button>
        </div>
      `;
    }

    if (conf.type === "innovation") {
      cardsContainer.innerHTML = pageItems.map((item, idx) => createInnovationCard(item, startIndex + idx)).join("");
    } else if (conf.type === "startup") {
      cardsContainer.innerHTML = startupNotice + pageItems.map((item) => createStartupCard(item, startupsData.indexOf(item))).join("");
    } else if (conf.type === "patent") {
      cardsContainer.innerHTML = pageItems.map((item, idx) => createPatentCard(item, startIndex + idx)).join("");
    } else if (conf.type === "award") {
      cardsContainer.innerHTML = pageItems.map((item, idx) => createAwardCard(item, startIndex + idx)).join("");
    }
  }

  // Render pagination controls
  renderPagination(totalPages, totalItems, startIndex + 1, endIndex);
}

function renderPagination(totalPages, totalItems, fromItem, toItem) {
  const paginationBar = document.getElementById("paginationBar");
  if (!paginationBar) return;

  if (totalPages <= 1) {
    paginationBar.innerHTML = `
      <span class="pagination-counter">Showing all ${totalItems} records (3 cards in row)</span>
    `;
    return;
  }

  let html = `
    <button class="page-btn nav-btn" id="prevPageBtn" ${currentPage === 1 ? 'disabled' : ''} type="button">
      <i class="fa-solid fa-chevron-left"></i> Previous
    </button>
    <div class="pagination-numbers">
  `;

  for (let i = 1; i <= totalPages; i++) {
    html += `
      <button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}" type="button">
        ${i}
      </button>
    `;
  }

  html += `
    </div>
    <button class="page-btn nav-btn" id="nextPageBtn" ${currentPage === totalPages ? 'disabled' : ''} type="button">
      Next <i class="fa-solid fa-chevron-right"></i>
    </button>
    <span class="pagination-counter">Showing ${fromItem}–${toItem} of ${totalItems} records (6 per page)</span>
  `;

  paginationBar.innerHTML = html;

  // Add pagination event listeners
  const prevBtn = document.getElementById("prevPageBtn");
  const nextBtn = document.getElementById("nextPageBtn");
  const numberBtns = paginationBar.querySelectorAll(".pagination-numbers .page-btn");

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage--;
        renderCards();
        scrollToSection();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (currentPage < totalPages) {
        currentPage++;
        renderCards();
        scrollToSection();
      }
    });
  }

  numberBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const page = parseInt(btn.dataset.page, 10);
      if (page && page !== currentPage) {
        currentPage = page;
        renderCards();
        scrollToSection();
      }
    });
  });
}

function scrollToSection() {
  const target = document.getElementById("iprSection");
  if (target) {
    const isMobile = window.matchMedia("(max-width: 1024px)").matches;
    const offset = isMobile ? 140 : 100;
    const targetY = target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }
}


// =========================================================================
// 5. DETAIL MODAL & LIGHTBOX SYSTEM (SCROLLABLE & FULLY RESPONSIVE)
// =========================================================================

// Opens PDF directly inside the modal with fullscreen-capable viewer
function openPdfModal(pdfUrl, title) {
  const modal = document.getElementById("iprDetailModal");
  const modalDialog = modal ? modal.querySelector(".ipr-modal-dialog") : null;
  const modalHeader = document.getElementById("modalHeaderEl");
  const modalCategoryTag = document.getElementById("modalCategoryTag");
  const modalBody = document.getElementById("modalBodyContent");
  const modalFooter = document.getElementById("modalFooterContent");

  if (!modal || !modalBody) return;

  if (modalDialog) {
    modalDialog.classList.add("ipr-modal-dialog--pdf");
  }

  if (modalHeader) {
    modalHeader.style.background = "linear-gradient(135deg, #0F4C81, #2563EB)";
  }

  if (modalCategoryTag) {
    modalCategoryTag.innerHTML = `<i class="fa-solid fa-file-pdf"></i> Project Report (PDF)`;
  }

  modalBody.innerHTML = `
    <div style="width: 100%; height: 100%; min-height: 520px; display: flex; flex-direction: column;">
      <div style="padding: 10px 18px; background: #eff6ff; border-bottom: 1px solid #bfdbfe; font-size: 0.88rem; color: #1e40af; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
        <span style="font-weight: 700;"><i class="fa-solid fa-circle-check"></i> ${escapeHtml(title)}</span>
        <span style="font-size: 0.8rem; color: #2563eb; font-weight: 600;">Official 1-Page Summary Report</span>
      </div>
      <iframe src="${pdfUrl}#toolbar=1&navpanes=0&scrollbar=1" class="ipr-pdf-iframe" style="flex: 1; width: 100%; height: 100%; min-height: 520px; border: none;" title="${escapeHtml(title)}"></iframe>
    </div>
  `;

  if (modalFooter) {
    modalFooter.innerHTML = `
      <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap; width: 100%; justify-content: space-between;">
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <a href="${pdfUrl}" target="_blank" rel="noopener" class="modal-doc-btn" style="background: #2563EB;">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> Open PDF in New Tab
          </a>
          <a href="${pdfUrl}" download class="modal-doc-btn" style="background: #059669;">
            <i class="fa-solid fa-download"></i> Download Report
          </a>
        </div>
        <button type="button" class="modal-dismiss-btn" onclick="closeDetailModal()">
          <i class="fa-solid fa-xmark"></i> Close
        </button>
      </div>
    `;
  }

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function openDetailModal(tabKey, itemIndex) {
  const conf = TAB_CONFIG[tabKey];
  if (!conf || !conf.data[itemIndex]) return;
  const item = conf.data[itemIndex];

  const modal = document.getElementById("iprDetailModal");
  const modalDialog = modal ? modal.querySelector(".ipr-modal-dialog") : null;
  const modalHeader = document.getElementById("modalHeaderEl");
  const modalCategoryTag = document.getElementById("modalCategoryTag");
  const modalBody = document.getElementById("modalBodyContent");
  const modalFooter = document.getElementById("modalFooterContent");

  if (!modal || !modalBody) return;

  if (modalDialog) {
    modalDialog.classList.remove("ipr-modal-dialog--pdf");
  }

  let bodyHtml = "";
  let tagText = conf.title;
  let iconClass = "fa-circle-info";
  let headerColor = "linear-gradient(135deg, #0F4C81, #2563EB)";

  if (tabKey === "innovations") {
    iconClass = "fa-lightbulb";
    headerColor = "linear-gradient(135deg, #0F4C81, #2563EB)";
    bodyHtml = `
      <div class="ipr-modal-media-wrap" onclick="openLightbox('${item.photo}', '${escapeHtml(item.title).replace(/'/g, "\\'")}')" title="Click to view full image">
        <img src="${item.photo}" alt="${escapeHtml(item.title)}" class="ipr-modal-img" onerror="this.src='../assets/images/campus/campus-bg.webp'">
        <div class="modal-img-hint"><i class="fa-solid fa-magnifying-glass-plus"></i> View Full Image</div>
      </div>
      <h2 class="ipr-modal-title">${escapeHtml(item.title)}</h2>

      <div class="ipr-modal-field">
        <div class="ipr-modal-label"><i class="fa-solid fa-building-columns"></i> Department</div>
        <div class="ipr-modal-value">${escapeHtml(item.department)}</div>
      </div>

      <div class="ipr-modal-field">
        <div class="ipr-modal-label"><i class="fa-solid fa-user-tie"></i> Project team mentor / Innovator</div>
        <div class="ipr-modal-value">${escapeHtml(item.mentor)}</div>
      </div>

      <div class="ipr-modal-desc-box">
        <div class="ipr-modal-label" style="color: #2563eb;"><i class="fa-solid fa-align-left"></i> Comprehensive Project Description</div>
        <p class="ipr-modal-desc-text">${escapeHtml(item.description)}</p>
      </div>
    `;
  } else if (tabKey === "startups") {
    iconClass = "fa-rocket";
    headerColor = "linear-gradient(135deg, #065f46, #059669)";

    let mediaHtml = "";
    if (item.category === "student-venture") {
      mediaHtml = `
        <div class="monogram-media-banner" style="background: ${item.gradient || 'linear-gradient(135deg, #0F4C81, #2563eb)'}; border-radius: 14px; margin-bottom: 20px;">
          <div class="monogram-circle" style="width: 80px; height: 80px; font-size: 1.8rem;">
            ${escapeHtml(item.initials || "SV")}
          </div>
          <div class="monogram-subtext" style="font-size: 0.9rem; margin-top: 10px;">
            <i class="fa-solid fa-graduation-cap"></i> ${escapeHtml(item.branch)}
          </div>
        </div>
      `;
    } else {
      mediaHtml = `
        <div class="ipr-modal-media-wrap" onclick="openLightbox('${item.photo}', '${escapeHtml(item.name).replace(/'/g, "\\'")}')" title="Click to view full image">
          <img src="${item.photo}" alt="${escapeHtml(item.name)}" class="ipr-modal-img" onerror="this.src='../assets/images/campus/campus-bg.webp'">
          <div class="modal-img-hint"><i class="fa-solid fa-magnifying-glass-plus"></i> View Full Image</div>
        </div>
      `;
    }

    bodyHtml = `
      ${mediaHtml}
      <h2 class="ipr-modal-title">${escapeHtml(item.name)}</h2>

      <div class="ipr-modal-field">
        <div class="ipr-modal-label"><i class="fa-solid fa-user-graduate"></i> Name of Entrepreneur / Founders</div>
        <div class="ipr-modal-value">${escapeHtml(item.students)}</div>
      </div>

      <div class="ipr-modal-field">
        <div class="ipr-modal-label"><i class="fa-solid fa-code-branch"></i> Branch / Discipline</div>
        <div class="ipr-modal-value">${escapeHtml(item.branch && item.branch.trim() ? item.branch.trim() : "-")}</div>
      </div>

      ${item.category === 'student-venture' ? `
        <div class="ipr-modal-field">
          <div class="ipr-modal-label"><i class="fa-solid fa-circle-dot"></i> Venture Status</div>
          <div class="ipr-modal-value">
            <span class="msme-pill" style="background: #eff6ff; color: #1e40af; border: 1px solid #bfdbfe; white-space: nowrap;">
              <i class="fa-solid fa-rocket"></i> Student Venture
            </span>
          </div>
        </div>
      ` : `
        <div class="ipr-modal-field">
          <div class="ipr-modal-label"><i class="fa-solid fa-id-card"></i> Corporate Identification Number (CIN)</div>
          <div class="ipr-modal-value"><span class="msme-pill" style="white-space: nowrap; font-size: 0.88rem;">CIN: ${escapeHtml(item.cin)}</span></div>
        </div>

        <div class="ipr-modal-field">
          <div class="ipr-modal-label"><i class="fa-solid fa-certificate"></i> DPIIT Recognition Number</div>
          <div class="ipr-modal-value"><span class="msme-pill" style="white-space: nowrap; font-size: 0.88rem;">DPIIT: ${escapeHtml(item.dpiit)}</span></div>
        </div>

        <div class="ipr-modal-field" style="background: #ecfdf5; border-color: #a7f3d0;">
          <div class="ipr-modal-label" style="color: #065f46;"><i class="fa-solid fa-building-circle-check"></i> Incubation Centre</div>
          <div class="ipr-modal-value" style="color: #047857; font-size: 0.88rem;">MSME Approved Business Incubator, WIT Solapur | Active MoU with Uddyam PAHSUI Foundation</div>
        </div>
      `}

      <div class="ipr-modal-desc-box" style="border-left-color: #059669; background: #f0fdf4;">
        <div class="ipr-modal-label" style="color: #059669;"><i class="fa-solid fa-lightbulb"></i> Startup Core Innovation &amp; Market Solution</div>
        <p class="ipr-modal-desc-text">${escapeHtml(item.idea)}</p>
      </div>
    `;
  } else if (tabKey === "patents") {
    iconClass = "fa-stamp";
    headerColor = "linear-gradient(135deg, #312e81, #4f46e5)";
    const statusSlug = item.status.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const safeAppNo = escapeHtml(item.appNo || (item.year ? item.year : "2025"));
    bodyHtml = `
      <h2 class="ipr-modal-title">${escapeHtml(item.title)}</h2>

      <div class="ipr-modal-field">
        <div class="ipr-modal-label"><i class="fa-solid fa-bookmark"></i> Intellectual Property Category</div>
        <div class="ipr-modal-value">${escapeHtml(item.category || "Patent Publication")}</div>
      </div>

      <div class="ipr-modal-field">
        <div class="ipr-modal-label"><i class="fa-solid fa-user-pen"></i> Inventor/s Name</div>
        <div class="ipr-modal-value">${escapeHtml(item.filledBy)}</div>
      </div>

      <div class="ipr-modal-field">
        <div class="ipr-modal-label"><i class="fa-solid fa-hashtag"></i> Application No / Registration Year</div>
        <div class="ipr-modal-value" style="font-family: monospace; font-weight: 700;">${safeAppNo}${item.year && safeAppNo !== item.year ? ` (${escapeHtml(item.year)})` : ''}</div>
      </div>

      <div class="ipr-modal-field">
        <div class="ipr-modal-label"><i class="fa-solid fa-circle-check"></i> Current Legal Status</div>
        <div class="ipr-modal-value">
          <span class="status-pill status-${statusSlug}"><span class="status-dot"></span> ${escapeHtml(item.status)}</span>
        </div>
      </div>
    `;
  } else if (tabKey === "awards") {
    iconClass = "fa-trophy";
    headerColor = "linear-gradient(135deg, #78350f, #d97706)";
    bodyHtml = `
      <h2 class="ipr-modal-title">${escapeHtml(item.awardName)}</h2>

      <div class="ipr-modal-field">
        <div class="ipr-modal-label"><i class="fa-solid fa-trophy"></i> Award Name / Platform</div>
        <div class="ipr-modal-value">${escapeHtml(item.awardName)}</div>
      </div>

      <div class="ipr-modal-field">
        <div class="ipr-modal-label"><i class="fa-solid fa-user-graduate"></i> Awardee Name (Student &amp; Mentor Winners)</div>
        <div class="ipr-modal-value">${escapeHtml(item.wardeName)}</div>
      </div>

      <div class="ipr-modal-field" style="background: #fefce8; border-color: #fde047;">
        <div class="ipr-modal-label" style="color: #92400e;"><i class="fa-solid fa-hand-holding-dollar"></i> Fund / Prize Amount Received</div>
        <div class="ipr-modal-value" style="color: #78350f; font-size: 1.15rem; font-weight: 800;">${escapeHtml(item.fund)}</div>
      </div>

      <div class="ipr-modal-desc-box" style="border-left-color: #d97706; background: #fffbeb;">
        <div class="ipr-modal-label" style="color: #92400e;"><i class="fa-solid fa-lightbulb"></i> Innovation Area / Winning Technology</div>
        <p class="ipr-modal-desc-text" style="font-weight: 600; color: #451a03;">${escapeHtml(item.innovationArea)}</p>
      </div>
    `;
  }

  if (modalHeader) {
    modalHeader.style.background = headerColor;
  }

  if (modalCategoryTag) {
    modalCategoryTag.innerHTML = `<i class="fa-solid ${iconClass}"></i> ${tagText}`;
  }

  modalBody.innerHTML = bodyHtml;
  modalBody.scrollTop = 0;

  if (modalFooter) {
    let docBtn = "";
    if (item.pdfUrl && tabKey !== "patents" && tabKey !== "awards") {
      docBtn = `
        <a href="${item.pdfUrl}" target="_blank" rel="noopener" class="modal-doc-btn">
          <i class="fa-solid fa-file-pdf"></i> View Official Document
        </a>
      `;
    }

    modalFooter.innerHTML = `
      ${docBtn}
      <button type="button" class="modal-dismiss-btn" onclick="closeDetailModal()">
        <i class="fa-solid fa-xmark"></i> Close
      </button>
    `;
  }

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeDetailModal() {
  const modal = document.getElementById("iprDetailModal");
  if (modal) {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    const modalDialog = modal.querySelector(".ipr-modal-dialog");
    if (modalDialog) {
      modalDialog.classList.remove("ipr-modal-dialog--pdf");
    }
  }
  const lightbox = document.getElementById("iprImageLightbox");
  if (!lightbox || !lightbox.classList.contains("active")) {
    document.body.style.overflow = "";
  }
}

function openLightbox(imgSrc, caption) {
  const lightbox = document.getElementById("iprImageLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  if (!lightbox || !lightboxImg) return;

  lightboxImg.src = imgSrc;
  lightboxImg.alt = caption || "Enlarged Image";
  if (lightboxCaption) {
    lightboxCaption.textContent = caption || "";
  }

  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lightbox = document.getElementById("iprImageLightbox");
  if (lightbox) {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
  }
  const modal = document.getElementById("iprDetailModal");
  if (!modal || !modal.classList.contains("active")) {
    document.body.style.overflow = "";
  }
}


// =========================================================================
// 6. DEPARTMENT MENU & SIDEBAR LOGIC (MATCHES DEPT PAGES)
// =========================================================================

function initNavigation() {
  const sidebar = document.getElementById("deptSidebar");
  const collapseBtn = document.getElementById("collapseSidebar");
  const sidebarLinks = document.querySelectorAll(".dept-sidebar__link");
  const siteHeader = document.getElementById("siteHeader");

  const isMobile = () => window.matchMedia("(max-width: 1024px)").matches;

  // Header scroll appearance
  function updateHeader() {
    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", window.scrollY > 28);
    }
  }

  // Sidebar collapse toggle on desktop
  if (collapseBtn) {
    collapseBtn.addEventListener("click", () => {
      if (isMobile()) return;
      const collapsed = document.body.classList.toggle("dept-sidebar-collapsed");
      collapseBtn.setAttribute("aria-expanded", String(!collapsed));
      collapseBtn.setAttribute("aria-label", collapsed ? "Expand sidebar" : "Collapse sidebar");
    });
  }

  // Handle Menu clicks
  sidebarLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const tab = link.dataset.tab;
      if (!tab || !TAB_CONFIG[tab]) return;

      switchTab(tab);

      // On mobile, scroll chip container to center active link
      if (isMobile() && sidebar) {
        const navContainer = sidebar.querySelector(".dept-sidebar__nav");
        if (navContainer) {
          const linkLeft = link.offsetLeft;
          const linkWidth = link.offsetWidth;
          const containerWidth = navContainer.offsetWidth;
          navContainer.scrollTo({
            left: linkLeft - (containerWidth / 2) + (linkWidth / 2),
            behavior: "smooth"
          });
        }
      }
    });
  });

  // Modal & Lightbox global event bindings
  const closeDetailBtn = document.getElementById("closeDetailModalBtn");
  if (closeDetailBtn) {
    closeDetailBtn.addEventListener("click", closeDetailModal);
  }

  const detailModal = document.getElementById("iprDetailModal");
  if (detailModal) {
    detailModal.addEventListener("click", (e) => {
      if (e.target === detailModal) {
        closeDetailModal();
      }
    });
  }

  const closeLightboxBtn = document.getElementById("closeLightboxBtn");
  if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener("click", closeLightbox);
  }

  const lightbox = document.getElementById("iprImageLightbox");
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  // Keyboard accessibility (Escape key closes lightbox first, then modal)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const activeLightbox = document.getElementById("iprImageLightbox");
      if (activeLightbox && activeLightbox.classList.contains("active")) {
        closeLightbox();
        return;
      }
      const activeModal = document.getElementById("iprDetailModal");
      if (activeModal && activeModal.classList.contains("active")) {
        closeDetailModal();
      }
    }
  });

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // Listen for hash change in URL
  window.addEventListener("hashchange", checkHash);
  checkHash();
}

function switchTab(tabKey) {
  if (!TAB_CONFIG[tabKey]) return;

  currentTab = tabKey;
  currentPage = 1;
  currentStartupFilter = "all";

  // Update active state in sidebar links
  const sidebarLinks = document.querySelectorAll(".dept-sidebar__link");
  sidebarLinks.forEach(link => {
    const isActive = link.dataset.tab === tabKey;
    link.classList.toggle("active", isActive);
    link.setAttribute("aria-selected", String(isActive));
  });

  // Update URL hash without jumping
  if (history.pushState) {
    history.pushState(null, null, `#${tabKey}`);
  } else {
    location.hash = `#${tabKey}`;
  }

  renderCards();
}

function checkHash() {
  const hash = window.location.hash.replace("#", "").trim();
  if (hash && TAB_CONFIG[hash]) {
    switchTab(hash);
  } else {
    renderCards();
  }
}


// =========================================================================
// 7. INITIALIZATION
// =========================================================================

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  renderCards();

  // Update footer copyright year if exists
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});
