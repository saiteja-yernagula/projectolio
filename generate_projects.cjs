const fs = require('fs');
const path = require('path');

const rawData = `1	JavaScript / General Projects	Madhari Tarunsai	travel / tour	https://madhari-tarunsai.github.io/Travel-Guide-Creator/home.html	Travel & Exploration
2	JavaScript / General Projects	Birthday Celebration App	birthday	https://happy-birthday-production-f932.up.railway.app/	JavaScript Application
3	JavaScript / General Projects	Suprajakothamasu	gemini ai	https://suprajakothamasu.github.io/gemini/	AI & Productivity
4	JavaScript / General Projects	Pagadalabharat	ai assistant	https://pagadalabharat.github.io/Virtual-Assistant/	Communication & Collaboration
5	JavaScript / General Projects	Andirajugayathri	meditation	https://andirajugayathri.github.io/Javascript-Project-MeditationApp/index.html	Health & Wellness
6	JavaScript / General Projects	Chaitraseemakurthi	shooping cart ui	https://chaitraseemakurthi.github.io/FashionApp/	E-commerce & Shopping
7	JavaScript / General Projects	Bhavanikummitha12 Ctrl	trave /country	https://bhavanikummitha12-ctrl.github.io/js-tour-planer/main.html#package	Travel & Exploration
8	JavaScript / General Projects	Sriposhma21	ecoomerce	https://sriposhma21.github.io/Fusion-Fits/	JavaScript Application
9	JavaScript / General Projects	Himavarsha2810	book store	https://himavarsha2810.github.io/project2/	Books & Library
10	JavaScript / General Projects	Mangadilip	music	https://mangadilip.github.io/Music-player-App-Project/music.html	Entertainment
11	JavaScript / General Projects	Abhilashthanniru	linkedin	https://abhilashthanniru.github.io/JobVest/homepage.html	Career & Jobs
12	JavaScript / General Projects	Mprasad1611	review platform	https://mprasad1611.github.io/Js-Project/home.html	JavaScript Application
13	JavaScript / General Projects	Saitejaswiniaal73	ecommerce	https://saitejaswiniaal73.github.io/H-M-Fashion-project-/login/loginPage.html	E-commerce & Shopping
14	JavaScript / General Projects	Raghuram27R	redbus	https://raghuram27r.github.io/Redbus-js_project/	Transport & Travel
15	JavaScript / General Projects	Dictionary Explorer	dictionary	https://dictionary-app-dinathreddy.up.railway.app/	Utilities & Tools
16	JavaScript / General Projects	Swethabura	games	https://swethabura.github.io/js-project/#about	Games & Quiz
17	JavaScript / General Projects	Gouthamsomaraju	food reciepe	https://gouthamsomaraju.github.io/Foodie-Recipe-Page/	Food & Restaurant
18	JavaScript / General Projects	Shashavali 11	train	https://shashavali-11.github.io/Train-Information-System/	Transport & Travel
19	JavaScript / General Projects	Jayakrishna1509	travel / tour	https://jayakrishna1509.github.io/23R-JS-Project-2/main.html#home	Travel & Exploration
20	JavaScript / General Projects	Vinaygandra7777	starbucks	https://vinaygandra7777.github.io/onlinefooddelivery/	Food & Restaurant
21	JavaScript / General Projects	Viswanadhapallivennela19	quiz	https://viswanadhapallivennela19.github.io/Quiz-final-Project/index.html#services	Games & Quiz
22	JavaScript / General Projects	Paka Vamshi	chatgpt	https://paka-vamshi.github.io/ChatbotAPI_project/project.html	Communication & Collaboration
23	JavaScript / General Projects	Bhavana Frontendcoder1908	chess game	https://bhavana-frontendcoder1908.github.io/project_chess_by_js/	Games & Quiz
24	JavaScript / General Projects	Bharath820	meditation	https://bharath820.github.io/js-meditation-project/	Health & Wellness
25	JavaScript / General Projects	Bobbbrawler	car rentals	https://bobbbrawler.github.io/jS_projectt/index2.html#partners	E-commerce & Shopping
26	JavaScript / General Projects	Madhuri 2306	tour	https://madhuri-2306.github.io/-project-js/day.html#package	Travel & Exploration
27	JavaScript / General Projects	Kavitharanitamalapakula	reciepe	https://kavitharanitamalapakula.github.io/Kitchen_Rush/#	JavaScript Application
28	JavaScript / General Projects	Nik Web Frontend	Electronics E-commerce	https://nik-web-frontend.github.io/electronics-ecommerce/	E-commerce & Shopping
29	JavaScript / General Projects	Manisha Athili	crime safety	https://manisha-athili.github.io/Crime-Safety-System/	Safety & Emergency
30	JavaScript / General Projects	Nandini024	Online Food Ordering System	https://nandini024.github.io/Food-ordering-js-project/	Food & Restaurant
31	JavaScript / General Projects	Likhithakatla	AI Image Generator	https://likhithakatla.github.io/ai_image_generator/	AI & Productivity
32	JavaScript / General Projects	Serikarakhil1209	E-learning	https://serikarakhil1209.github.io/E-learning-Project-js-/register.html	Education & Learning
33	JavaScript / General Projects	Sandhya524	Share the meal	https://sandhya524.github.io/js_project_8-5-25/	JavaScript Application
34	JavaScript / General Projects	Revanth727	E - commerce website	https://revanth727.github.io/Ecommerce-Shoe-Site/	E-commerce & Shopping
35	JavaScript / General Projects	Vineeth1512	blood donation	https://vineeth1512.github.io/blood-donation/index.html	Safety & Emergency
36	JavaScript / General Projects	Look Up Team	Look Up Portal	https://look-up-ashen.vercel.app/	JavaScript Application
37	JavaScript / General Projects	Job Talks Team	Job Talks Career	https://job-talks.vercel.app/	Career & Jobs
38	JavaScript / General Projects	QLog Creator	QLog Platform	https://qlog-ten.vercel.app/	JavaScript Application
39	JavaScript / General Projects	NextByte Dev	Next Byte Blog	https://next-byte-blog-app-seuk.vercel.app/	Blog & Content
40	JavaScript / General Projects	SkillSync Team	Skill Sync App	https://skill-sync-front-end-fisk.vercel.app/	Career & Jobs
41	JavaScript / General Projects	Mani Developer	Full Stack Mani	https://full-stack-project-mani.vercel.app/	JavaScript Application
42	JavaScript / General Projects	Mahesh 10k	Pod Listen	https://vercel.com/mahesh10ks-projects/pod-listen	Entertainment
43	JavaScript / General Projects	TalkSphere Team	Talk Sphere	https://talk-sphere-nine.vercel.app/	Communication & Collaboration
44	JavaScript / General Projects	Inspix Sagar	Inspix Visuals	https://inspix-sagar.vercel.app/	JavaScript Application
45	JavaScript / General Projects	Sai Kumar Reddy	Job Finder JS	https://job-finder-js-main-git-99c37c-sai-kumar-reddy-pyatlos-projects.vercel.app/	Career & Jobs
46	JavaScript / General Projects	Vetrix Health	Go Vetrix	https://go-vetrix-react-qxk4.vercel.app/	Health & Wellness
47	JavaScript / General Projects	StudyGrid Team	StudyGrid Edu	https://studygridedu.vercel.app/	Education & Learning
48	JavaScript / General Projects	DevConnect Team	DevConnect Portal	https://devconnect-reactproject.vercel.app/	Career & Jobs
49	JavaScript / General Projects	Vindhu Team	Vindhu Culinary	https://vindhu-project-su9c.vercel.app/	JavaScript Application
50	HTML / CSS Projects	Ramakrishnaa0424	CSS Web Studio	https://ramakrishnaa0424.github.io/project/	Web Design
51	HTML / CSS Projects	Jaideepsairaparthi	CSS Project	https://jaideepsairaparthi.github.io/CSSProject/	Web Design
52	HTML / CSS Projects	Sanjaygadha	Project 1 Design	https://sanjaygadha.github.io/project1/	Web Design
53	HTML / CSS Projects	Srivanivengala	HTML CSS Project	https://srivanivengala.github.io/html-css-project/	Web Design
54	HTML / CSS Projects	Kalpana Palusa	Project 1 Styling	https://palusakalpana.github.io/Project-1/	Web Design
55	HTML / CSS Projects	Padakanti Anoop	Mahabharat Epic	https://anoop-unq.github.io/Mahabharat/	Web Design
56	HTML / CSS Projects	Nayana	Sharon Web Project	https://nayana-sharon.github.io/project/	Web Design
57	HTML / CSS Projects	A.S.L.N.S.Kiran	Waterfall Project	https://surya-anumalasetty.github.io/Waterfall_Project/	Travel & Exploration
58	HTML / CSS Projects	Manisha Athili	ShakeSip Project	https://manisha-athili.github.io/ShakeSip_project/	Web Design
59	HTML / CSS Projects	D.Manisha	Document Portal	https://manisha-reddy-vihan.github.io	Web Design
60	HTML / CSS Projects	Nandyala Naveena	CSS Project Design	https://naveena-nandyala.github.io/CSS_Project/	Web Design
61	HTML / CSS Projects	V Janani	Life Insurance Project	https://jananiv6.github.io/Life_Insurance-Project/	Insurance & Finance
62	HTML / CSS Projects	Sofia Parvez	HTML CSS Project	https://sofia18-sofia.github.io/html_css_project/	Web Design
63	HTML / CSS Projects	D.PAVAN	TRAVEL WEBSITE	https://pavannani16s.github.io/HTML_CSS_PROJECT/	Travel & Exploration
64	HTML / CSS Projects	A.Jagadeesh Babu	CSS Project 10k	https://jagadeesh390.github.io/Cssproject10k/	Web Design
65	HTML / CSS Projects	Attili Teja Sri	Nature Website	https://attilitejasri.github.io/Nature_website/	Lifestyle & Design
66	HTML / CSS Projects	Ranjith	Book your Travel online booking	https://ranjith-travel.netlify.app/	Travel & Exploration
67	HTML / CSS Projects	M.Jagan	Projects 10k	https://jagan62.github.io/Projects-10k/	Web Design
68	HTML / CSS Projects	S.NIKHIL	HTML CSS Project Task	https://somarajunikhil.github.io/htmlcssproject/task.html	Web Design
69	HTML / CSS Projects	A.Rohan Sai	Car Rent Website Template	https://rohanadepu99.github.io/Project/car-rent-website-template/	E-commerce & Shopping
70	HTML / CSS Projects	RAGHU VARAN	Gardening Website Project	https://raghuvaran07.github.io/HTLM_CSS_PROJECT/	Lifestyle & Design
71	HTML / CSS Projects	N.Suresh Kumar	World Tour Website	https://suresh78783.github.io/project1/Project/task2.html	Travel & Exploration
72	HTML / CSS Projects	K.Bhavya	Online Shopping	https://bhav-dev-13.github.io/Online-shopping/	E-commerce & Shopping
73	HTML / CSS Projects	G swathi	Wedding Planner	https://swathigundra789.github.io/html-css-project/	Lifestyle & Design
74	HTML / CSS Projects	Vamshi Krishna.N	Make Your Home Design Website	https://vamshi-krishna-n.github.io/Furniture-Project-CSS/	Lifestyle & Design
75	HTML / CSS Projects	s.sashank	Star CSS Project	https://sashankstar.github.io/project/project.html	Web Design
76	HTML / CSS Projects	V.Ram Ganesh	Travel Website	https://ram-ganesh-git.github.io/project/	Travel & Exploration
77	JavaScript Mini Projects	Y Sagar Developer	OTP Generator	https://y-sagar-developer.github.io/otp/	JavaScript Mini Project
78	JavaScript Mini Projects	Dinathreddynarla	Calculator Using JS	https://dinathreddynarla.github.io/Calculator-Using-JS/	JavaScript Mini Project
79	JavaScript Mini Projects	Nagasai7772	Stopwatch App	https://nagasai7772.github.io/23R-Stopwatch/	JavaScript Mini Project
80	JavaScript Mini Projects	Nagasai7772	Digital Clock	https://nagasai7772.github.io/23R-Digital-clock/	JavaScript Mini Project
81	JavaScript Mini Projects	Nagasai7772	Age Calculator	https://nagasai7772.github.io/23R-Agecalculator/	JavaScript Mini Project
82	JavaScript Mini Projects	Dinathreddynarla	Personal Finance Manager	https://dinathreddynarla.github.io/Personal-Finance-Manager/	Insurance & Finance
83	JavaScript Mini Projects	Piduguramya	Text to Voice & Voice to Text	https://piduguramya.github.io/seminarwork/	JavaScript Mini Project
84	JavaScript Mini Projects	Suprajakothamasu	Tic Tac Toe Game	https://suprajakothamasu.github.io/tictactoe_game/	Games & Quiz
85	JavaScript Mini Projects	Kousar2002	Rock Paper Scissors	https://kousar2002.github.io/JSMINIPROJECTS/RockPaperScissor/index.html	Games & Quiz
86	JavaScript Mini Projects	Dinathreddynarla	Guess The Number	https://dinathreddynarla.github.io/Guess-The-Number/	Games & Quiz
87	JavaScript Mini Projects	Dinathreddynarla	Random Quotation Generator	https://dinathreddynarla.github.io/Random-Quotation-Generator-Using-API/	JavaScript Mini Project
88	JavaScript Mini Projects	Nagasai7772	Random Joke Generator	https://nagasai7772.github.io/23R-RandomJoke/	JavaScript Mini Project
89	JavaScript Mini Projects	Dinathreddynarla	ID Card Local Storage	https://dinathreddynarla.github.io/Id-card-Using-Local-Storage/id.html	JavaScript Mini Project
90	JavaScript Mini Projects	Nagasai7772	Weather App	https://nagasai7772.github.io/23R-WeatherApp/	JavaScript Mini Project
91	JavaScript Mini Projects	Nagasai7772	Food Recipe Finder	https://nagasai7772.github.io/23R-Food-receipe/	Food & Restaurant
92	JavaScript Mini Projects	Pravallika Narla	Movies API Explorer	https://pravallika-narla.github.io/javascript/movie/movieapi.html	Entertainment
93	JavaScript Mini Projects	Pagadalabharat	AI Image Generator API	https://pagadalabharat.github.io/image-generator-api/	AI & Productivity
94	JavaScript Mini Projects	Y Sagar Developer	Add to Cart Cards	https://y-sagar-developer.github.io/Display-Cards/	JavaScript Mini Project
95	React Projects	VADLAMUDI NARASIMHA AKASH	Moviefend Cinema	https://movieappcodegnan.netlify.app/	https://github.com/REDMI-9-PRIME/Moviefend	Entertainment
96	React Projects	Gali Sunny Gowtham	Restaurant Project	https://restaurant-project-pi-taupe.vercel.app/	https://github.com/gowtham-89/restaurant-project	Food & Restaurant
97	React Projects	BUDUMURU VAMSI	Cafe Vamsi	https://cafe-vamsi.netlify.app/	https://github.com/BUDUMURU-VAMSI	Food & Restaurant
98	React Projects	Musirana Chinni	EventHub Application	https://eventhubapplication.netlify.app/	https://github.com/Chinni-STAR/Eventhub_project	Event Management
99	React Projects	Draksharapu Rajesh	CodeCraft Studio	https://draksharapurajesh.netlify.app/	https://github.com/DraksharapuRajesh	React Application
100	React Projects	SAIKUMAR	Course Management	https://course-managementcode.netlify.app/	https://github.com/Saikumar2323235/Course-management	React Application
101	React Projects	Surya	Surya Web Space	https://suryadev.netlify.app/	https://github.com/SuryaDev	React Application
102	React Projects	Kavya Moyyi	Anime App 2006	https://anime-app-2006.netlify.app/	https://github.com/moyyikavya/ANIME-APP	Entertainment
103	React Projects	Gogu Kartheek	Kartheek Dev Portal	https://gogukartheek.netlify.app/	https://github.com/GoguKartheek	React Application
104	React Projects	Kosana Hema Teja Reddy	Space Explorer	https://space-explorer-gamma.vercel.app/	https://github.com/hemateja566/space-explorer	Travel & Exploration
105	React Projects	Gundubogula vidhyanjali	Vidhyanjali Web Suite	https://boisterous-figolla-2f7752.netlify.app/	https://github.com/vidhyanjali	React Application
106	React Projects	Suvarna Raju Vardhanapu	Job Explorer	https://job-explorerr.netlify.app/	https://github.com/suvarnaraju01/jobs-frontend	Career & Jobs
107	React Projects	Kakara Hema Varshini	Skincare Store	https://fascinating-bubblegum-bdd883.netlify.app/	https://github.com/Varahini123/skincare-frontend	Health & Wellness
108	React Projects	Vadarevu Sandeep	Sandy Movies	https://sandymovies.netlify.app/	https://github.com/vadarevusandeep/movie-frontend	Entertainment
109	React Projects	Karri Vasu	Vasu Web Project	https://karrivasu.netlify.app/	https://github.com/KarriVasu	React Application
110	React Projects	Dammu Mohan Shyam	Watch Store	https://watch-store-omega-seven.vercel.app/	https://github.com/Shyam-82/Watch-Store	E-commerce & Shopping
111	React Projects	Chirla Naga Sangeetha	FoodieHub App	https://taupe-torte-49ff60.netlify.app/	https://github.com/sangeethareddy9/foodiehub-frontend	Food & Restaurant
112	React Projects	Kandukuri Guru Sai Varun	Varun RomCom	https://varunromcom.netlify.app/	https://github.com/varunsarmab2205/Varun_RomCom	Entertainment
113	React Projects	Likhitha Kudipudi	Bakery Project	https://backery-project.vercel.app/	https://github.com/Likhitha-kudipudi/backery-project	E-commerce & Shopping
114	React Projects	Kodamanchili Jai Sri	Japan Explorer	https://japanexplorerapp.netlify.app/	https://github.com/jaisri4032/japan-frontend	Travel & Exploration
115	React Projects	Maharthi Sai Deepak	Vegfood Frontend	https://vegfood-frontend.netlify.app/	https://github.com/Msaideepak/Vegfood-frontend	Food & Restaurant
116	React Projects	Mannepalli Deekshith Kumar	CarZone Frontend	https://carzone-frontend.netlify.app/	https://github.com/MannepalliDeekshithkumar/carzone-frontend	React Application
117	React Projects	VELUDURTHI DIVYA SREE	PawNest Project	https://pawnest-project-woad.vercel.app/	https://github.com/divyasree10/pawnest-project	Health & Wellness
118	React Projects	Ijju Laxman Roy	Interview Explorer	https://interviewaceprep.netlify.app	https://github.com/LaxmanRoy14/interview-explorer	Career & Jobs
119	React Projects	Brundavana Pavan Sai	Best Manga	https://best-manga.vercel.app/mangas	https://github.com/Pavanzzzz/BestManga	Entertainment
120	React Projects	Neduri Jaichandra Dasaradha Ramayya	AnimeVerse 00Sky	https://animeverae00sky.netlify.app/	https://github.com/jaichandra0074/animeverse.git	Entertainment
121	React Projects	Chittimuju Dimple	PetPals App	https://petpalscodegnan.netlify.app/	https://github.com/Dimple0418/Petpals_app	Health & Wellness
122	React Projects	Talagana Tarun	Job Tracker	https://job-tracker-ecru-six.vercel.app/	https://github.com/Tarun071/job-tracker	Career & Jobs
123	React Projects	Surada Raghavendra	Fitness Guide React	https://fitnessguide-project-react.netlify.app/	https://github.com/Raghu457/fitness_guide-project-using-react	Health & Wellness
124	React Projects	G.Harshith Varma	SkillPort Tech	https://skillport.netlify.app/	https://github.com/Harshithvarma1075/techn-frontend	Career & Jobs
125	React Projects	Mallarapu Sarathkumar	Sarathkumar Digital	https://sarathkumar.netlify.app/	https://github.com/Sarathkumar	React Application
126	React Projects	Dalli Kundhana	BookVerse Project	https://bookverse-project-virid.vercel.app/	https://github.com/kundanad2102-ui/bookverse-project	Books & Library
127	React Projects	Venkatesh Doddi	Venkatesh Tech Solutions	https://venkateshdoddi.netlify.app/	https://github.com/VenkateshDoddi	React Application
128	React Projects	Mortha Navaneeth	Navaneeth Interactive	https://morthanavaneeth.netlify.app/	https://github.com/MorthaNavaneeth	React Application
129	React Projects	Gandaboina Jaya Sri	Jaya Sri Creative	https://gandaboinajayasri.netlify.app/	https://github.com/JayaSri	React Application
130	React Projects	Edharapalli Ravi Varma	Shopping Zone	https://wonderful-kataifi-c211f2.netlify.app/	https://github.com/Edharapalliravivarma/shoppingzone	E-commerce & Shopping
131	React Projects	Gandreti Rudrateja	Gym App Fitness	https://gym-app-gym-app1.vercel.app/	https://github.com/Rudratej60/gym-app.git	Health & Wellness
132	React Projects	Vyda Hanisha	Books Library App	https://booklibraryappforyou.netlify.app/	https://github.com/Hanisha01/books-library	Books & Library
133	React Projects	Sathi Sreyahsri	StoryBook CD	https://storybookcd.netlify.app/	https://github.com/sreya-01/StoryBook	Entertainment
134	React Projects	Nimmakayala Mohan Bala	Wildlife Explorer	https://wildlife-explorer.netlify.app/	https://github.com/Mohan-Nimmakayala/wildlife-app	Travel & Exploration
135	React Projects	Aarefa	Fashion App Sigma	https://fashionapp-sigma.vercel.app/	https://github.com/Aarefa	E-commerce & Shopping
136	React Projects	Sownya	Electronics Store Frontend	https://electronics-frontend-chi.vercel.app/	https://github.com/Sownya	React Application
137	React Projects	Pavani	Furniture Store	https://furniture-store-teal-six.vercel.app/	https://github.com/Pavani	Lifestyle & Design
138	React Projects	Anusha	Mobile App Frontend	https://mobile-app-frontened.vercel.app/	https://github.com/Anusha	React Application
139	React Projects	Anish	Relive Movies App	https://relive-frontend-three.vercel.app/	https://github.com/Anish	Entertainment
140	React Projects	Koushik Varma	Inventory Management Six Sigma	https://inventory-management-frontend-six-sigma.vercel.app	https://github.com/KoushikVarma	React Application
141	React Projects	Mahima	Mahima App	https://mahima-app.netlify.app/	https://github.com/Mahima	React Application
142	React Projects	Nived	Library Management Books	https://library-management-six-silk.vercel.app/books	https://github.com/Nived	Books & Library
143	React Projects	NAMBALA SANTOSH KUMAR	Recruitment Management System	https://recruitment-management-system-app.netlify.app/	https://github.com/SantoshKumar	React Application
144	React Projects	Sai Kumar	Hotel Booking System	https://hotel-eta-olive.vercel.app/	https://github.com/SaiKumarHotel	Books & Library
145	React Projects	Mounika	Restaurant Management Lucent	https://lucent-nasturtium-84d7d9.netlify.app/	https://github.com/Mounika	Food & Restaurant
146	React Projects	Pujjitha	Grocery One Store	https://grocery-one-puce.vercel.app/	https://github.com/Pujjitha	React Application
147	React Projects	Yashwant	Job Portal	https://jobportal-yashwant.netlify.app/	https://github.com/Yashwant	Career & Jobs
148	Batch Projects	Ankam Veena Sree	RecruitPro Frontend	https://recruitpro-frontend.netlify.app/	https://github.com/AnkamVeenaSree	Career & Jobs
149	Batch Projects	Shaik Mohammed Haris	Job Portal Frontend	https://jobportal-frontend-chi-gray.vercel.app/	https://github.com/ShaikMohammedHaris	Career & Jobs
150	Batch Projects	Alapati Ratna Manasa	Recruitment Management System	https://recruitment-management-manasa.netlify.app/	https://github.com/AlapatiRatnaManasa	Career & Jobs
151	Batch Projects	U.Jagadeesh kumar	Recruiter App Jagadeesh	https://recruiterappjagadeesh.netlify.app/	https://github.com/JagadeeshKumar	Career & Jobs
152	Batch Projects	Aruri Sai Ram Shankar Koushik	Recruitment Management System	https://fluffy-stroopwafel-09a1bb.netlify.app/	https://github.com/AruriSaiRam	Career & Jobs
153	Batch Projects	Gundu Sri Laxmi Sai Purna Bhargavi	Fashion Design Fawn	https://fashion-design-fawn.vercel.app/	https://github.com/GunduBhargavi	E-commerce & Shopping
154	Batch Projects	Rakada Nirmala Orsu	Job Portal Nirmala	https://jobportal-nirmala.netlify.app/	https://github.com/RakadaNirmala	Career & Jobs
155	Batch Projects	Charmila Chokkarapu	Charmi Jewellery	https://charmi-jwellery.netlify.app/	https://github.com/Charmila	E-commerce & Shopping
156	Batch Projects	Mounika	Job Portal Pro 18	https://job-portal-18.netlify.app/	https://github.com/MounikaJobPortal	Career & Jobs
157	Batch Projects	Rahman	Logistics Courier System	https://logisticscourier.vercel.app/	https://github.com/RahmanLogistics	Marketplace & Tools
158	Batch Projects	Hakeem Rishika	Rishika Fashion Store	https://rishika-fashion-store.netlify.app/	https://github.com/HakeemRishika	E-commerce & Shopping
159	React Projects - Batch IDs	Karri Naga Sai Manikanta	Bus Booking Luxury	https://luxury-narwhal-aca530.netlify.app/	https://github.com/KarriNagaSaiManikanta/bus-frontend	Travel & Exploration
160	React Projects - Batch IDs	Boyapati Triveni	Webtoon Explorer	https://webtoonexplorer.netlify.app/	https://github.com/triveni-33/webtoonexplorer	Entertainment
161	React Projects - Batch IDs	S.KALEEM AQTHAR	Easy Rental Kaleem	https://easyrentalkaleemaqthar.netlify.app/	https://github.com/KaleemAqthar/Easyrental-frontend-	E-commerce & Shopping
162	React Projects - Batch IDs	Induja Bhanu Kodavati	Induja React App	https://indujabhanu.netlify.app/	https://github.com/IndujaBhanu	React Application
163	React Projects - Batch IDs	Pavani Rangu	Viki App Asian Drama	https://viki-app.netlify.app/	https://github.com/Rangupavani/viki-app	Entertainment
164	React Projects - Batch IDs	Duba Praveen	Movie Explorer React	https://quiet-cascaron-d8b5a9.netlify.app/	https://github.com/dubapraveen123/movieexplorerreact	Entertainment
165	React Projects - Batch IDs	Sreeja Ramgari	College Explorer React	https://react-collegeexplorer.netlify.app/	https://github.com/Sreejaramgari/College-Explorer-React	Education & Career
166	React Projects - Batch IDs	R. Jayapriya	Jayapriya React App	https://jayapriya.netlify.app/	https://github.com/Jayapriya	React Application
167	React Projects - Batch IDs	DASARI VIDYADHARI	Food Recipe Spectacular	https://spectacular-taiyaki-5b94ca.netlify.app/	https://github.com/vidya-arch/food-recipe-frontend	Food & Restaurant
168	React Projects - Batch IDs	Usurumarthi Roxy Patricia	Book Explorer Celadon	https://celadon-heliotrope-9301bd.netlify.app/	https://github.com/usurumarthiroxy123-cpu/Book-Explorer	Books & Library
169	React Projects - Batch IDs	Kunkalagunta Jyoshika	Interior Design Explorer	https://vermillion-praline-108790.netlify.app/	https://github.com/jyoshika1976/Interior-Design-Explorer	Lifestyle & Design
170	React Projects - Batch IDs	K Keerthana	E-Commerce React Sigma	https://ecomreact-sigma.vercel.app/	https://github.com/k9104983-bit/ecomreact	E-commerce & Shopping
171	React Projects - Batch IDs	Y Likhitha	Likhitha React App	https://ylikhitha.netlify.app/	https://github.com/YLikhitha	React Application
172	React Projects - Batch IDs	K.Lekha	GlowBloom Skincare	https://peaceful-pithivier-fd48c4.netlify.app/	https://github.com/Lekha-kanike/glowbloom	Health & Wellness
173	React Projects - Batch IDs	G.Shiva Reddy	Books React Salamander	https://rad-salamander-2b183e.netlify.app/	https://github.com/shi469/booksreact	Books & Library
174	React Projects - Batch IDs	P.Raja santha vardhan babu	Movies App Perumalla	https://movies-app-perumalla.netlify.app/	https://github.com/perumallaraja/moviesapp	Entertainment
175	React Projects - Batch IDs	Baddam Bhanu Reddy	Job Portal Hub	https://portaaalll.netlify.app/	https://github.com/bhanureddybaddam361-design/jobfrontend	Career & Jobs
176	React Projects - Batch IDs	Jayasheel Mulpuru	Car Project Vermillion	https://vermillion-maamoul-5c8990.netlify.app/	https://github.com/jolyjayasheel/CarProject	E-commerce & Shopping
177	React Projects - Batch IDs	Tumulury Lokesh	Travel Explorer Frontend	https://fastidious-dolphin-36060e.netlify.app/	https://github.com/Lokesh-git0/TravelExplorerFrontend	Travel & Exploration
178	Latest Projects	Sankalp Yanamandra	Carbon Tariff Estimator	https://tariff-estimator.netlify.app/	https://github.com/Sankalp-Yanamandra/Carbon-Tariff-Estimator	Finance & Sustainability
179	Latest Projects	Devarapalli Tejaswini Reddy	Books Explorer Frontend	https://books-explorer-frontend.netlify.app/	https://github.com/tejaswini0531/Books_Explorer	Books & Library
180	Latest Projects	Yaswanth kumar Sirigiri	Used Cars Market App	https://used-cars-market-app.netlify.app/	https://github.com/Yaswanthkumar-Sirigiri/Used-cars-Project.git	E-commerce & Shopping
181	Latest Projects	Amireddy Varshitha Reddy	Trending Movie App	https://trendingmovieapp.netlify.app/	https://github.com/VarshithaReddy-A/Movie-project.git	Entertainment
182	Latest Projects	Kocherlakota.Harshita	Emergency Rescue App	https://emergency-rescueapp.netlify.app/	https://github.com/Harshita-0103/Emergency-Resource	Safety & Emergency
183	Latest Projects	c.vamsi	SkillScan Resume Analyzer	https://skillscanapp.netlify.app/	https://github.com/Vamsi-063/resume-analyzer.git	Career & Jobs
184	Latest Projects	Battula.sai sahasra	Brew Cafe Online	https://agent-6a3552a3e477f8e5c55834ff--brew-cafeeonline.netlify.app/	https://github.com/sasabattula-cloud/online-brew-cafeereact	Food & Restaurant
185	Latest Projects	Kandula Bhanu Teja Sree	Memory Box App	https://agent-6a378686364eaa758891c09c--memory-box-app.netlify.app/	https://github.com/Bhanutejasree-hub/memory-box-app	Personal Productivity
186	Latest Projects	Janga Ujwala	CollabSpace Online	https://onlinespace.netlify.app/	https://github.com/ujwala666/collabspace	Communication & Collaboration
187	Latest Projects	Syed.Malfuse	Developer Showcase	https://syedmalfuse.netlify.app/	https://github.com/SyedMalfuse	Full-Stack Web`;

// Category normalization mapping
const CAT_MAP = {
  'Travel & Exploration': 'Travel & Exploration',
  'Transport & Travel': 'Travel & Exploration',
  'JavaScript Application': 'Full-Stack Web',
  'AI & Productivity': 'AI & Productivity',
  'Communication & Collaboration': 'Communication & Collaboration',
  'Health & Wellness': 'Health & Wellness',
  'E-commerce & Shopping': 'E-Commerce & Shopping',
  'Books & Library': 'Books & Education',
  'Entertainment': 'Entertainment & Media',
  'Career & Jobs': 'Career & Education',
  'Education & Learning': 'Career & Education',
  'Games & Quiz': 'Games & Quiz',
  'Food & Restaurant': 'Food & Dining',
  'Safety & Emergency': 'Safety & Tools',
  'Utilities & Tools': 'Safety & Tools',
  'Blog & Content': 'Full-Stack Web',
  'Web Design': 'Web Design & CSS',
  'Lifestyle & Design': 'Lifestyle & Design',
  'Insurance & Finance': 'Finance & Utilities',
  'Finance & Sustainability': 'Finance & Utilities',
  'JavaScript Mini Project': 'Mini JavaScript Tools',
  'React Application': 'React Web Apps',
  'Event Management': 'Lifestyle & Design',
  'Personal Productivity': 'AI & Productivity',
  'Uncategorized': 'Full-Stack Web'
};

const CATEGORIES_OBJ = {
  'Travel & Exploration': { id: 'travel', name: 'Travel & Exploration', color: '#10b981', glow: 'rgba(16, 185, 129, 0.6)' },
  'Entertainment & Media': { id: 'entertainment', name: 'Entertainment & Media', color: '#ec4899', glow: 'rgba(236, 72, 153, 0.6)' },
  'Food & Dining': { id: 'food', name: 'Food & Dining', color: '#f59e0b', glow: 'rgba(245, 158, 11, 0.6)' },
  'Career & Education': { id: 'career', name: 'Career & Education', color: '#3b82f6', glow: 'rgba(59, 130, 246, 0.6)' },
  'E-Commerce & Shopping': { id: 'ecom', name: 'E-Commerce & Shopping', color: '#a855f7', glow: 'rgba(168, 85, 247, 0.6)' },
  'Health & Wellness': { id: 'health', name: 'Health & Wellness', color: '#f43f5e', glow: 'rgba(244, 63, 94, 0.6)' },
  'AI & Productivity': { id: 'ai', name: 'AI & Productivity', color: '#06b6d4', glow: 'rgba(6, 182, 212, 0.6)' },
  'Games & Quiz': { id: 'games', name: 'Games & Quiz', color: '#8b5cf6', glow: 'rgba(139, 92, 246, 0.6)' },
  'Books & Education': { id: 'books', name: 'Books & Education', color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.6)' },
  'Web Design & CSS': { id: 'webdesign', name: 'Web Design & CSS', color: '#f97316', glow: 'rgba(249, 115, 22, 0.6)' },
  'Lifestyle & Design': { id: 'lifestyle', name: 'Lifestyle & Design', color: '#d946ef', glow: 'rgba(217, 70, 239, 0.6)' },
  'Safety & Tools': { id: 'tools', name: 'Safety & Tools', color: '#84cc16', glow: 'rgba(132, 204, 22, 0.6)' },
  'Finance & Utilities': { id: 'finance', name: 'Finance & Utilities', color: '#14b8a6', glow: 'rgba(20, 184, 166, 0.6)' },
  'Full-Stack Web': { id: 'fullstack', name: 'Full-Stack Web', color: '#6366f1', glow: 'rgba(99, 102, 241, 0.6)' },
  'React Web Apps': { id: 'react', name: 'React Web Apps', color: '#0284c7', glow: 'rgba(2, 132, 199, 0.6)' },
  'Mini JavaScript Tools': { id: 'mini', name: 'Mini JavaScript Tools', color: '#eab308', glow: 'rgba(234, 179, 8, 0.6)' },
  'Communication & Collaboration': { id: 'collab', name: 'Communication & Collaboration', color: '#2dd4bf', glow: 'rgba(45, 212, 191, 0.6)' },
};

const SECTOR_METADATA = [
  { id: 'all', name: 'All Sectors', emoji: '🌐', lat: 20, lng: 0, zoom: 5.8 },
  { id: 'html', name: 'HTML Projects', emoji: '📄', lat: 35, lng: -100, zoom: 4.5 },
  { id: 'css', name: 'CSS Projects', emoji: '🎨', lat: 45, lng: 10, zoom: 4.5 },
  { id: 'js', name: 'JavaScript Projects', emoji: '⚡', lat: 20, lng: 80, zoom: 4.5 },
  { id: 'react', name: 'React Projects', emoji: '⚛️', lat: -15, lng: 140, zoom: 4.5 },
];

const lines = rawData.trim().split('\n');
const parsedRaw = [];

lines.forEach((line) => {
  const parts = line.split('\t').map(p => p.trim());
  if (parts.length < 3) return;

  const sno = parseInt(parts[0], 10);
  const section = parts[1];
  const studentName = parts[2];
  const projectTitle = parts[3];
  
  let liveUrl = 'https://github.com';
  let githubUrl = '';
  let rawCategory = 'Full-Stack Web';

  if (parts.length >= 6) {
    liveUrl = parts[4];
    githubUrl = parts[5];
    rawCategory = parts[6] || parts[5] || 'Full-Stack Web';
  } else if (parts.length === 5) {
    liveUrl = parts[4];
    rawCategory = parts[5] || 'Full-Stack Web';
  }

  if (liveUrl.includes('github.com') && !liveUrl.includes('.github.io')) {
    githubUrl = liveUrl;
  }
  if (!githubUrl && liveUrl.includes('.github.io/')) {
    const p = liveUrl.replace('https://', '').split('/');
    const user = p[0].replace('.github.io', '');
    const repo = p[1] || '';
    githubUrl = 'https://github.com/' + user + '/' + repo;
  } else if (!githubUrl) {
    githubUrl = 'https://github.com/' + encodeURIComponent(studentName.replace(/\\s+/g, ''));
  }

  parsedRaw.push({
    sno,
    section,
    studentName,
    projectTitle,
    liveUrl,
    githubUrl,
    rawCategory,
  });
});

const TOTAL_COUNT = parsedRaw.length;
const finalProjects = [];

// True Global Fibonacci Sphere Spread across all 360° longitudes (-180 to +180) and latitudes (-75 to +75)
const goldenRatio = (1 + Math.sqrt(5)) / 2;

parsedRaw.forEach((p, idx) => {
  let secKey = 'react';
  let secName = 'React Projects';
  let secEmoji = '⚛️';
  let secLabel = 'React Hub';

  if (p.sno >= 50 && p.sno <= 62) {
    secKey = 'html';
    secName = 'HTML Projects';
    secEmoji = '📄';
    secLabel = 'HTML Hub';
  } else if (p.sno >= 63 && p.sno <= 76) {
    secKey = 'css';
    secName = 'CSS & Design Projects';
    secEmoji = '🎨';
    secLabel = 'CSS Hub';
  } else if (p.sno <= 49 || (p.sno >= 77 && p.sno <= 94)) {
    secKey = 'js';
    secName = p.sno >= 77 ? 'JavaScript Mini Projects' : 'JavaScript General Projects';
    secEmoji = '⚡';
    secLabel = 'JavaScript Hub';
  }

  // Calculate Fibonacci Sphere coordinate for whole globe
  const phi = Math.acos(1 - (2 * (idx + 0.5)) / TOTAL_COUNT);
  const theta = 2 * Math.PI * idx / goldenRatio;

  const lat = 90 - (phi * 180 / Math.PI);
  let lng = (theta * 180 / Math.PI) % 360;
  if (lng > 180) lng -= 360;

  const normCat = CAT_MAP[p.rawCategory] || 'Full-Stack Web';

  let techStack = ['JavaScript', 'HTML5', 'CSS3'];
  if (secKey === 'react') {
    techStack = ['React', 'JavaScript', 'CSS3', 'Vite'];
  } else if (secKey === 'css') {
    techStack = ['CSS3', 'HTML5', 'Flexbox / Grid', 'Animations'];
  } else if (secKey === 'html') {
    techStack = ['HTML5', 'Semantic Web', 'CSS3'];
  }

  finalProjects.push({
    id: 'proj-' + p.sno,
    sno: p.sno,
    studentName: p.studentName,
    section: secName,
    sectorKey: secKey,
    sectorLabel: secLabel,
    sectorEmoji: secEmoji,
    avatar: 'https://images.unsplash.com/photo-' + (1500000000000 + (p.sno * 234567) % 900000000) + '?w=150&auto=format&fit=crop&q=80',
    college: 'Codegnan Academy',
    city: 'Global Station ' + p.sno,
    country: secName,
    projectTitle: p.projectTitle,
    tagLine: secEmoji + ' ' + secName + ' • ' + p.studentName,
    category: normCat,
    description: 'A student project developed by ' + p.studentName + ' in ' + secName + '. Distributed across the global 3D network with live cloud deployment and source repository.',
    keyFeatures: [
      'Part of ' + secName + ' constellation',
      'Interactive component-based user interface',
      'Fully responsive cross-device layout',
      'Live cloud hosting with GitHub version control'
    ],
    techStack: techStack,
    liveUrl: p.liveUrl,
    githubUrl: p.githubUrl,
    likesCount: 20 + ((p.sno * 7) % 75),
    lat: parseFloat(lat.toFixed(4)),
    lng: parseFloat(lng.toFixed(4)),
  });
});

console.log('Successfully distributed ' + finalProjects.length + ' projects evenly across the ENTIRE 360° GLOBE!');

const outputJS = `// Categories and their visual theme colors
export const CATEGORIES = ${JSON.stringify(CATEGORIES_OBJ, null, 2)};

// Technology Sectors
export const TECH_SECTORS = ${JSON.stringify(SECTOR_METADATA, null, 2)};

// Complete Student Projects Database - Evenly distributed across the ENTIRE globe (Total: ${finalProjects.length} Projects)
export const INITIAL_PROJECTS = ${JSON.stringify(finalProjects, null, 2)};

// Generate evenly spaced points on sphere for projects lacking coordinates
export function calculateFibonacciSpherePosition(index, total, radius = 2.0) {
  const phi = Math.acos(1 - (2 * (index + 0.5)) / total);
  const goldenRatio = (1 + Math.sqrt(5)) / 2;
  const theta = 2 * Math.PI * index / goldenRatio;

  const x = radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);

  const lat = 90 - (phi * 180 / Math.PI);
  let lng = (theta * 180 / Math.PI) % 360;
  if (lng > 180) lng -= 360;

  return { x, y, z, lat, lng };
}

// Convert geographic lat/lng to 3D Cartesian coordinates
export function latLngToVector3(lat, lng, radius = 2.0) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return { x, y, z };
}

// Parse imported CSV or Tab-separated text
export function parseCSVProjects(csvText) {
  const lines = csvText.trim().split(/\\r?\\n/);
  if (lines.length < 2) return [];

  const headers = lines[0].split(/[,\\t]/).map(h => h.trim().toLowerCase().replace(/['"]/g, ''));
  const projects = [];

  const nameIdx = headers.findIndex(h => h.includes('name') || h.includes('student') || h.includes('author'));
  const titleIdx = headers.findIndex(h => h.includes('project') || h.includes('title') || h.includes('theme'));
  const urlIdx = headers.findIndex(h => h.includes('url') || h.includes('link') || h.includes('deploy') || h.includes('live') || h.includes('site'));
  const ghIdx = headers.findIndex(h => h.includes('git') || h.includes('repo'));
  const catIdx = headers.findIndex(h => h.includes('cat') || h.includes('type') || h.includes('domain'));
  const techIdx = headers.findIndex(h => h.includes('tech') || h.includes('stack') || h.includes('tools'));
  const cityIdx = headers.findIndex(h => h.includes('city') || h.includes('location'));

  for (let i = 1; i < lines.length; i++) {
    const rawLine = lines[i].trim();
    if (!rawLine) continue;

    const cols = rawLine.includes('\\t') 
      ? rawLine.split('\\t').map(c => c.trim().replace(/^["']|["']$/g, ''))
      : (rawLine.match(/(".*?"|[^",]+)(?=\\s*,|\\s*$)/g) || [rawLine]).map(c => c.trim().replace(/^["']|["']$/g, ''));

    const studentName = (nameIdx >= 0 && cols[nameIdx]) ? cols[nameIdx] : ('Student ' + i);
    const projectTitle = (titleIdx >= 0 && cols[titleIdx]) ? cols[titleIdx] : (cols[0] || ('Project ' + i));
    const liveUrl = (urlIdx >= 0 && cols[urlIdx]) ? (cols[urlIdx].startsWith('http') ? cols[urlIdx] : ('https://' + cols[urlIdx])) : 'https://github.com';
    const githubUrl = (ghIdx >= 0 && cols[ghIdx]) ? (cols[ghIdx].startsWith('http') ? cols[ghIdx] : ('https://' + cols[ghIdx])) : 'https://github.com';
    const category = (catIdx >= 0 && cols[catIdx]) ? cols[catIdx] : 'Full-Stack Web';
    const techStr = (techIdx >= 0 && cols[techIdx]) ? cols[techIdx] : 'React, JavaScript';
    const city = (cityIdx >= 0 && cols[cityIdx]) ? cols[cityIdx] : 'Global Hub';

    projects.push({
      id: 'imported-' + Date.now() + '-' + i,
      sno: i,
      studentName: studentName,
      avatar: 'https://images.unsplash.com/photo-' + (1500000000000 + (i * 123456) % 900000000) + '?w=150&auto=format&fit=crop&q=80',
      college: 'Codegnan Academy',
      city: city,
      country: 'India',
      projectTitle: projectTitle,
      tagLine: 'Interactive ' + category + ' application by ' + studentName,
      category: CATEGORIES[category] ? category : 'Full-Stack Web',
      description: 'Project built by ' + studentName + ' showcasing innovative web functionality.',
      keyFeatures: ['Interactive UI layout', 'Responsive design', 'Modern web architecture'],
      techStack: techStr.split(/[,;|]/).map(t => t.trim()).filter(Boolean),
      liveUrl: liveUrl,
      githubUrl: githubUrl,
      likesCount: Math.floor(Math.random() * 80) + 15,
      lat: (Math.random() * 140) - 70,
      lng: (Math.random() * 360) - 180,
    });
  }

  return projects;
}
`;

fs.writeFileSync(path.join(__dirname, 'src/data/studentProjects.js'), outputJS, 'utf-8');
console.log('src/data/studentProjects.js written successfully with full 360-degree globe distribution!');
