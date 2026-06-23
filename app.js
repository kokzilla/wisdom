// Global State
let currentLang = 'th';
let currentTheme = 'default';
let currentUserRole = 'user';
let leafletMap = null;
let mapMarkers = [];
let activePinTypes = {
  wisdom: true,
  product: true,
  course: true
};

// Mock Databases
const mockWisdoms = [
  {
    id: "w_1",
    titleTh: "ผ้าซิ่นตีนแดงบุรีรัมย์ (ไหมหางกระรอกคู่)",
    titleEn: "Buriram Tin Daeng Silk (Double Squirrel-tail)",
    taxonomyType: "weaving",
    descriptionTh: "ภูมิปัญญาสิ่งทอที่มีเอกลักษณ์สูงโดยทอผ้าด้วยด้ายไหมสีแดงในส่วนเชิงและหัว ส่วนกลางทอลายหางกระรอก พัฒนาเทคนิคปรับปรุงการตกสี",
    descriptionEn: "Highly unique textile wisdom woven with red silk yarn on borders, and squirrel-tail patterns in the center. Researched to prevent color bleeding.",
    districtId: "na_pho",
    sageNameTh: "นางประนอม ลายไหม",
    sageNameEn: "Mrs. Pranom Laimai",
    facultyCode: "human",
    fiscalYear: "2567",
    icon: "fa-shirt"
  },
  {
    id: "w_2",
    titleTh: "เครื่องจักสานตระกร้าเถาวัลย์สตรีมลายู",
    titleEn: "Malay-styled Basketry & Vines",
    taxonomyType: "basketry",
    descriptionTh: "งานฝีมือจักสานเถาวัลย์ป่าที่ขึ้นรอบเขาภูเขาไฟโบราณ ผสานลวดลายอัตลักษณ์ขอมและมลายูดั้งเดิมในการขึ้นรูปเครื่องใช้ในครัวเรือน",
    descriptionEn: "Wild vine basketry crafts found around ancient volcanoes, fusing Khmer motifs with traditional Malay forms for modern home decor.",
    districtId: "lahan_sai",
    sageNameTh: "นายสมชาย สานยาว",
    sageNameEn: "Mr. Somchai Sanyao",
    facultyCode: "ind",
    fiscalYear: "2568",
    icon: "fa-basket-shopping"
  },
  {
    id: "w_3",
    titleTh: "ชาสมุนไพรกระทุ่มน้ำและตำรับยาผ่อนคลาย",
    titleEn: "Kratum-Nam Herbal Tea Formulation",
    taxonomyType: "herbs",
    descriptionTh: "การรวบรวมพืชสมุนไพรพื้นบ้านกระทุ่มน้ำในแหล่งชุ่มน้ำ เพื่อทำตำรับยาลดความตึงเครียดและบรรเทาความเมื่อยล้าทางกล้ามเนื้อ",
    descriptionEn: "Collection of indigenous Kratum-Nam herbs in wetlands, formulated as a stress-relief tea and muscle recovery compound.",
    districtId: "satuek",
    sageNameTh: "หมอยาปลาแก้ว นามดี",
    sageNameEn: "Herb Specialist Plakaew Namdee",
    facultyCode: "nurse",
    fiscalYear: "2567",
    icon: "fa-leaf"
  },
  {
    id: "w_4",
    titleTh: "การแสดงกันตรึมประยุกต์และซอพื้นบ้าน",
    titleEn: "Applied Kantrum & Local Violin Performance",
    taxonomyType: "arts",
    descriptionTh: "ศิลปะดนตรีและการร่ายรำพื้นบ้านอีสานใต้ ผสมผสานดนตรีคลาสสิกและจังหวะกลองเพื่อใช้จัดแสดงต้อนรับนักท่องเที่ยวเชิงวัฒนธรรม",
    descriptionEn: "Southern Isan folk music and dance performance, blending classical orchestration with local drum beats for cultural tourism shows.",
    districtId: "mueang_buriram",
    sageNameTh: "อาจารย์ริน ชินกานต์",
    sageNameEn: "Master Rin Chinkan",
    facultyCode: "human",
    fiscalYear: "2569",
    icon: "fa-music"
  },
  {
    id: "w_5",
    titleTh: "กล้วยฉาบสมุนไพรสามรสบ้านสวายจีก",
    titleEn: "Sawai-Jik Three-Flavor Herbal Banana Chips",
    taxonomyType: "food",
    descriptionTh: "กล้วยน้ำว้าปลูกบนดินภูเขาไฟ นำมาฉาบด้วยสมุนไพรพื้นบ้าน เช่น ใบมะกรูด พริกแห้ง และข่าอ่อน เพื่อเพิ่มมูลค่า",
    descriptionEn: "Bananas grown on volcanic soil, glazed with local herbs like kaffir lime, dried chili, and galangal for value addition.",
    districtId: "mueang_buriram",
    sageNameTh: "นางกัญญา ค้ากล้วย",
    sageNameEn: "Mrs. Kanya Kakluay",
    facultyCode: "agri",
    fiscalYear: "2567",
    icon: "fa-bowl-food"
  },
  {
    id: "w_6",
    titleTh: "ทอเสื่อกกย้อมสีธรรมชาติลายขอพระราชทาน",
    titleEn: "Natural Dye Reed Mat with Royal Pattern",
    taxonomyType: "basketry",
    descriptionTh: "เสื่อกกแปรรูปย้อมสีธรรมชาติต้นยูคาลิปตัสและดินภูเขาไฟ ทอลายขอเจ้าฟ้าสิริวัณณวรีฯ เพื่อยกระดับสู่สากล",
    descriptionEn: "Processed reed mat dyed using eucalyptus leaves and volcanic soil, woven with royal patterns for premium export.",
    districtId: "prakhon_chai",
    sageNameTh: "แม่ทัศนีย์ ทอกก",
    sageNameEn: "Mother Tassanee Tokok",
    facultyCode: "manage",
    fiscalYear: "2568",
    icon: "fa-border-all"
  }
];

const mockProducts = [
  // 2 products per faculty (7 faculties = 14 items)
  {
    id: "p_1",
    productNameTh: "ผ้าซิ่นตีนแดงบุรีรัมย์ระดับพรีเมียม",
    productNameEn: "Premium Buriram Tin Daeng Silk",
    storyTextTh: "สืบสานจากภูมิปัญญาการทอผ้าตีนแดงขยายความยาวเส้นด้ายและแก้ปัญหาเรื่องสีตกด้วยนาโนซิลิกา ช่วยให้เส้นไหมนุ่มเงางามและทนทาน",
    storyTextEn: "Traditional Tin Daeng silk upgraded with nano-silica treatment to prevent color bleeding, ensuring maximum sheen and longevity.",
    keyIngredientsTh: "เส้นไหมแท้, ย้อมครั่งแดง, โคลนภูเขาไฟ",
    keyIngredientsEn: "Genuine Silk, Red Lac Dye, Volcanic Mud",
    standardsTh: "มผช. 55/2567, มาตรฐานมรดกสิ่งทอไทย",
    standardsEn: "tcps. 55/2024, Thai Textile Heritage Standard",
    researchTeamTh: "ดร.นพกร วิเศษศรี และคณะมนุษยศาสตร์ฯ",
    researchTeamEn: "Dr. Nopakorn Wisetsri & Humanities Faculty",
    facultyCode: "human",
    districtId: "na_pho",
    year: "2567",
    icon: "fa-shirt"
  },
  {
    id: "p_2",
    productNameTh: "กระเป๋าเสื่อกกตกแต่งหนังเทียม",
    productNameEn: "Reed Mat Bag with Vegan Leather",
    storyTextTh: "แปรรูปเสื่อกกทอมือท้องถิ่นผสมผสานงานออกแบบทันสมัยและตกแต่งด้วยหนังรักษ์โลก เหมาะสำหรับเป็นของฝากพรีเมียมจากบุรีรัมย์",
    storyTextEn: "Upcycled handwoven reed mats integrated with eco-friendly vegan leather, styled for modern urban lifestyles.",
    keyIngredientsTh: "ต้นกกธรรมชาติ, หนังวีแกน, ด้ายทอไนลอน",
    keyIngredientsEn: "Natural Reed, Vegan Leather, Nylon Wefts",
    standardsTh: "OTOP 4 ดาว, มผช. 2568",
    standardsEn: "OTOP 4 Star, tcps. 2025",
    researchTeamTh: "รศ.ดร. นลินี ทองคำ และคณะมนุษยศาสตร์ฯ",
    researchTeamEn: "Assoc. Prof. Dr. Nalinee Thongkam & Humanities Faculty",
    facultyCode: "human",
    districtId: "ban_gruat",
    year: "2568",
    icon: "fa-bag-shopping"
  },
  {
    id: "p_3",
    productNameTh: "สบู่สมุนไพรสารสกัดหอมแดงภูเขาไฟ",
    productNameEn: "Volcanic Shallot Herbal Soap",
    storyTextTh: "การสกัดสาร Quercetin จากหอมแดงดินภูเขาไฟเพื่อลดสิวและกระชับผิวหน้า โดยงานวิจัยคณะวิทยาศาสตร์พัฒนาสูตรไม่ให้ระคายเคืองตา",
    storyTextEn: "Quercetin extract from volcanic soil shallots, formulated into a facial soap that reduces blemishes with non-irritating technology.",
    keyIngredientsTh: "หอมแดงสกัด, น้ำมันรำข้าว, น้ำผึ้งป่า",
    keyIngredientsEn: "Shallot Extract, Rice Bran Oil, Wild Honey",
    standardsTh: "อย. 31-1-6700021, GMP Cosmetic",
    standardsEn: "FDA 31-1-6700021, GMP Cosmetic",
    researchTeamTh: "ผศ.ดร. อรอนงค์ ขยันเรียน และคณะวิทยาศาสตร์",
    researchTeamEn: "Asst. Prof. Dr. Onanong Khayanrian & Science Faculty",
    facultyCode: "sci",
    districtId: "nong_ki",
    year: "2567",
    icon: "fa-soap"
  },
  {
    id: "p_4",
    productNameTh: "เซรั่มใบหม่อนไฮโดรเจลเพิ่มความชุ่มชื้น",
    productNameEn: "Mulberry Leaf Hydrogel Serum",
    storyTextTh: "เซรั่มบำรุงลึกกักเก็บสารสกัดจากใบหม่อนพันธุ์บุรีรัมย์ 60 ด้วยนาโนเทคโนโลยีไฮโดรเจล ปลดปล่อยคุณค่าชุ่มชื้นตลอด 24 ชั่วโมง",
    storyTextEn: "Deep nourishing facial serum utilizing mulberry leaf active compounds encapsulated in hydrogel nanoparticles.",
    keyIngredientsTh: "ใบหม่อนสกัด, กรดไฮยาลูรอนิค, คอลลาเจนปลาทะเล",
    keyIngredientsEn: "Mulberry Leaf Extract, Hyaluronic Acid, Marine Collagen",
    standardsTh: "อย. 31-1-6800102",
    standardsEn: "FDA 31-1-6800102",
    researchTeamTh: "ดร.วิชาญ นักเคมี และคณะวิทยาศาสตร์",
    researchTeamEn: "Dr. Wichan Chemistry Team & Science Faculty",
    facultyCode: "sci",
    districtId: "phutthaisong",
    year: "2568",
    icon: "fa-prescription-bottle"
  },
  {
    id: "p_5",
    productNameTh: "ข้าวกล้องเม็ดฝ้ายออร์แกนิกอบกรอบ",
    productNameEn: "Organic Crispy Cotton-grain Brown Rice",
    storyTextTh: "การแปรรูปข้าวสายพันธุ์พื้นเมืองโภชนาการสูง ปลูกบนระบบเกษตรอินทรีย์โดยใช้ปุ๋ยชีวภาพ อบกรอบด้วยอุณหภูมิคงที่เพื่อลดการเสียคุณค่าอาหาร",
    storyTextEn: "Nutritious local brown rice variety, organically grown and dehydrated at optimal temperatures to preserve antioxidants.",
    keyIngredientsTh: "ข้าวเม็ดฝ้ายกล้อง, เกลือชมพู, งาขาวออร์แกนิก",
    keyIngredientsEn: "Brown Cotton Rice, Pink Salt, Organic Sesame",
    standardsTh: "อย. 31-2-00167-2-0002, Halal",
    standardsEn: "FDA 31-2-00167-2-0002, Halal",
    researchTeamTh: "ผศ. สมพงษ์ เกษตรกร และคณะเทคโนโลยีการเกษตร",
    researchTeamEn: "Asst. Prof. Sompong Kasetkon & Agricultural Faculty",
    facultyCode: "agri",
    districtId: "ban_mai_chaiyaphot",
    year: "2567",
    icon: "fa-cookie"
  },
  {
    id: "p_6",
    productNameTh: "ปุ๋ยชีวภาพเหลวนาโนสกัดจากมูลค้างคาว",
    productNameEn: "Bat Guano Nano-Bio Liquid Fertilizer",
    storyTextTh: "การใช้เทคโนโลยีนาโนผสานจุลินทรีย์ท้องถิ่น ช่วยย่อยฟอสฟอรัสในดินภูเขาไฟบุรีรัมย์ กระตุ้นการออกดอกผลของผลไม้ท้องถิ่น",
    storyTextEn: "Nano-enhanced bio-fertilizer from bat guano and local microbes, optimizing phosphorus uptake in volcanic farming.",
    keyIngredientsTh: "มูลค้างคาวถ้ำ, จุลินทรีย์สังเคราะห์แสง, ฮอร์โมนไข่",
    keyIngredientsEn: "Cave Guano, Photosynthetic Microbes, Egg Hormone",
    standardsTh: "มาตรฐานปุ๋ยอินทรีย์ กรมวิชาการเกษตร",
    standardsEn: "Organic Fertilizer Standard, Dept. of Agriculture",
    researchTeamTh: "รศ.ดร. นคร พืชทอง และคณะเทคโนโลยีการเกษตร",
    researchTeamEn: "Assoc. Prof. Dr. Nakorn Puechthong & Agricultural Faculty",
    facultyCode: "agri",
    districtId: "non_din_daeng",
    year: "2569",
    icon: "fa-flask-vial"
  },
  {
    id: "p_7",
    productNameTh: "ชุดบอร์ดเกมท่องเที่ยวทุนวัฒนธรรมบุรีรัมย์",
    productNameEn: "Buriram Cultural Boardgame Kit",
    storyTextTh: "บอร์ดเกมส่งเสริมการเรียนรู้ สำหรับนักเรียนและนักท่องเที่ยวเชิงประวัติศาสตร์ แนะนำแหล่งโบราณคดีขอม อาหารท้องถิ่น และคำศัพท์บุรีรัมย์",
    storyTextEn: "Educational board game kit mapping Buriram's historical ruins, local delicacies, and cultural vocabulary for interactive learning.",
    keyIngredientsTh: "กระดาษรีไซเคิลเคลือบเงา, ไม้ฉลุชิ้นเดิน, การ์ดสีสวย",
    keyIngredientsEn: "Coated Recycled Board, Laser-cut wood tokens, Glossy cards",
    standardsTh: "มาตรฐานความปลอดภัย มอก. 685-2540",
    standardsEn: "TIS Safety Standard 685-2540",
    researchTeamTh: "ผศ. นิตยา ครูไทย และคณะครุศาสตร์",
    researchTeamEn: "Asst. Prof. Nittaya Kruthai & Education Faculty",
    facultyCode: "edu",
    districtId: "mueang_buriram",
    year: "2567",
    icon: "fa-gamepad"
  },
  {
    id: "p_8",
    productNameTh: "หนังสือการ์ตูนนิทานสองภาษาและโมเดลกระดาษ 3D",
    productNameEn: "Bilingual Tales Comic & 3D Paper Model",
    storyTextTh: "นิทานภาพเล่าประวัติศาสตร์พนมรุ้งและเมืองต่ำพร้อมคิวอาร์โค้ดสแกนโมเดลสามมิติเสมือนจริง ออกแบบเพื่อส่งเสริมทักษะภาษาอังกฤษของเยาวชน",
    storyTextEn: "Illustrated comic book explaining Phanom Rung history, containing QR codes for interactive AR 3D paper models.",
    keyIngredientsTh: "กระดาษถนอมสายตา, ลิงก์ระบบ AR",
    keyIngredientsEn: "Eye-care Paper, Embedded AR Web Link",
    standardsTh: "ลิขสิทธิ์วรรณกรรม กรมทรัพย์สินฯ",
    standardsEn: "Literary Copyright, DIP Thailand",
    researchTeamTh: "อาจารย์ วรรณา เขียนดี และคณะครุศาสตร์",
    researchTeamEn: "Master Wanna Khiandee & Education Faculty",
    facultyCode: "edu",
    districtId: "chaloem_phra_kiat",
    year: "2568",
    icon: "fa-book"
  },
  {
    id: "p_9",
    productNameTh: "แบรนด์โฮมสเตย์ชุมชนสนวนนอกคราฟท์",
    productNameEn: "Sanuan Nok Craft Homestay Kit",
    storyTextTh: "แพ็กเกจการท่องเที่ยวเชิงประสบการณ์ ประกอบด้วยคู่มือ แผนที่ท่องเที่ยว สบู่น้ำผึ้งดักแด้ และถุงย่ามทอมือผูกใจ",
    storyTextEn: "Experiential tourism box containing travel guide, local maps, cocoon honey soap, and handwoven bags.",
    keyIngredientsTh: "คู่มือท่องเที่ยว, เส้นไหมทอผ้า, ผลิตภัณฑ์สมุนไพร",
    keyIngredientsEn: "Travel Guide, Woven Silk Threads, Herbal Products",
    standardsTh: "มาตรฐานชุมชนท่องเที่ยว OTOP นวัตวิถี",
    standardsEn: "OTOP Nawatwithi Tourism Standard",
    researchTeamTh: "ดร.สรวิชญ์ บริหาร และคณะวิทยาการจัดการ",
    researchTeamEn: "Dr. Sorawit Borihan & Management Science Faculty",
    facultyCode: "manage",
    districtId: "huai_rat",
    year: "2567",
    icon: "fa-hotel"
  },
  {
    id: "p_10",
    productNameTh: "ทองม้วนข้าวสังข์หยดดักแด้ไหมใบเตย",
    productNameEn: "Crispy Pandan Silk-Cocoon Rice Roll",
    storyTextTh: "การประยุกต์ดักแด้ไหมอบแห้งบดละเอียดและข้าวสังข์หยดคุณภาพดีทำเป็นขนมทองม้วน ได้รับรสชาติหวานมันธรรมชาติ โปรตีนไหมสูง",
    storyTextEn: "Traditional crispy rolls enriched with protein from ground organic silk cocoons and Sangyod rice starch.",
    keyIngredientsTh: "ข้าวสังข์หยด, ดักแด้ไหมป่น, กะทิสด, ใบเตย",
    keyIngredientsEn: "Sangyod Rice, Silkworm Powder, Fresh Coconut Milk, Pandan",
    standardsTh: "อย. 31-2-00568-6-0004",
    standardsEn: "FDA 31-2-00568-6-0004",
    researchTeamTh: "ผศ. จันทนา พัฒนาชิม และคณะวิทยาการจัดการ",
    researchTeamEn: "Asst. Prof. Jantana Pattanachim & Management Science Faculty",
    facultyCode: "manage",
    districtId: "khu_mueang",
    year: "2569",
    icon: "fa-bowl-rice"
  },
  {
    id: "p_11",
    productNameTh: "อิฐประสานดินภูเขาไฟผสมแกลบเผา",
    productNameEn: "Volcanic Soil Interlocking Bricks",
    storyTextTh: "อิฐก่อสร้างน้ำหนักเบาผสมดินภูเขาไฟบุรีรัมย์และแกลบแช่น้ำปูน ช่วยป้องกันความร้อนได้ดีกว่าอิฐทั่วไป 30% และลดคาร์บอนในการผลิต",
    storyTextEn: "Eco-friendly interlocking construction bricks mixing local volcanic soils and rice husk ash, reducing thermal heat by 30%.",
    keyIngredientsTh: "ดินภูเขาไฟ, แกลบเผา, ซีเมนต์พอร์ตแลนด์",
    keyIngredientsEn: "Volcanic Soil, Rice Husk Ash, Portland Cement",
    standardsTh: "มอก. 58-2568 (อิฐประสานรับน้ำหนัก)",
    standardsEn: "TIS 58-2025 (Load-bearing Interlocking Bricks)",
    researchTeamTh: "ดร.วิโรจน์ โยธา และคณะเทคโนโลยีอุตสาหกรรม",
    researchTeamEn: "Dr. Wirot Yotha & Industrial Technology Faculty",
    facultyCode: "ind",
    districtId: "prakhon_chai",
    year: "2568",
    icon: "fa-cubes"
  },
  {
    id: "p_12",
    productNameTh: "โคมไฟเซรามิกดินเผาฉลุลายโบราณขอม",
    productNameEn: "Khmer Engraved Ceramic Lamp",
    storyTextTh: "โคมไฟตกแต่งบ้านจากดินเหนียวแม่น้ำมูลผสมดินสระน้ำโบราณ แกะสลักลวดลายกลีบบัวและซุ้มประตูขอม ปรับปรุงอุณหภูมิการเผาเพื่อให้แกร่งดุจหิน",
    storyTextEn: "Decorative home lamp sculpted from local riverbed clay, engraved with ancient Khmer temple architectural motifs.",
    keyIngredientsTh: "ดินเหนียวแม่น้ำมูล, โคมไฟ LED, น้ำเคลือบดินเผา",
    keyIngredientsEn: "Moon River Clay, LED Bulb, Clay Glaze",
    standardsTh: "มผช. 1109/2567",
    standardsEn: "tcps. 1109/2024",
    researchTeamTh: "ผศ. พิพัฒน์ ช่างปั้น และคณะเทคโนโลยีอุตสาหกรรม",
    researchTeamEn: "Asst. Prof. Pipat Changpan & Industrial Technology Faculty",
    facultyCode: "ind",
    districtId: "satuek",
    year: "2567",
    icon: "fa-lightbulb"
  },
  {
    id: "p_13",
    productNameTh: "ชาสมุนไพรแห้งสูตรบำรุงธาตุลมอุ่น",
    productNameEn: "Warm-Wind Traditional Herbal Tea Bag",
    storyTextTh: "ชาสมุนไพรไทยตามตำราโบราณ ผสานขิงป่า ดีปลี และชะเอมเทศ ช่วยขับลมในกระเพาะ บรรเทาอาการท้องอืด เหมาะสำหรับวัยผู้ใหญ่และผู้สูงอายุ",
    storyTextEn: "Traditional herbal tea formulated with wild ginger, long pepper, and licorice, designed to aid digestion in seniors.",
    keyIngredientsTh: "ขิงป่าแห้ง, ดีปลี, ดอกกานพลู, ชะเอมเทศ",
    keyIngredientsEn: "Dry Wild Ginger, Long Pepper, Cloves, Licorice",
    standardsTh: "อย. 31-2-00968-1-0005, ผลิตภัณฑ์สมุนไพรทางเลือก",
    standardsEn: "FDA 31-2-00968-1-0005, Herbal Product License",
    researchTeamTh: "อาจารย์ กรกมล รักษาสุข และคณะพยาบาลศาสตร์",
    researchTeamEn: "Master Korakamon Raksasook & Nursing Faculty",
    facultyCode: "nurse",
    districtId: "lam_plai_mat",
    year: "2568",
    icon: "fa-mug-hot"
  },
  {
    id: "p_14",
    productNameTh: "สเปรย์สมุนไพรเย็นบรรเทากล้ามเนื้อสด",
    productNameEn: "Fresh Herbal Muscle Relief Cool Spray",
    storyTextTh: "สเปรย์สูตรนาโนละอองฝอย สกัดจากไพลสดเสลดพังพอน ยี่หร่าดำ บรรเทาการปวดเมื่อยล้าเฉียบพลันของนักท่องเที่ยวเดินเขาพนมรุ้ง",
    storyTextEn: "Fast-acting nanotech cooling spray made from fresh plai ginger and barleria extract for joint and muscle recovery.",
    keyIngredientsTh: "ไพลสดสกัด, พญายอ, น้ำมันยูคาลิปตัส, เมนทอล",
    keyIngredientsEn: "Plai Extract, Barleria Extract, Eucalyptus Oil, Menthol",
    standardsTh: "อย.จดแจ้ง 31-1-6700445",
    standardsEn: "FDA Notification 31-1-6700445",
    researchTeamTh: "รศ. สุพรรณษา สุขใจ และคณะพยาบาลศาสตร์",
    researchTeamEn: "Assoc. Prof. Supansa Sukjai & Nursing Faculty",
    facultyCode: "nurse",
    districtId: "prakhon_chai",
    year: "2567",
    icon: "fa-spray-can"
  }
];

const mockCourses = [
  {
    id: "c_1",
    courseNameTh: "หลักสูตรนักพัฒนาเทคโนโลยีทอผ้าสีธรรมชาติระดับสากล",
    courseNameEn: "Natural Dye Textile Developer Certificate",
    facultyCode: "human",
    districtId: "na_pho",
    hours: 36,
    trainees: 65,
    creditStatus: true,
    outcomesTh: "ผู้เข้าอบรม 90% นำความรู้ไปผลิตคอลเลกชันผ้าตีนแดงพรีเมียม ส่งผลให้ชุมชนมีรายได้เพิ่มขึ้นเฉลี่ย 3,500 บาทต่อเดือน",
    outcomesEn: "90% of graduates launched premium silk products, raising community income by 3,500 THB/month on average.",
    icon: "fa-award"
  },
  {
    id: "c_2",
    courseNameTh: "หลักสูตรวิทยาศาสตร์เครื่องสำอางและการควบคุมการผลิตสมุนไพร",
    courseNameEn: "Cosmetics Science & Herb Production Standards",
    facultyCode: "sci",
    districtId: "nong_ki",
    hours: 45,
    trainees: 42,
    creditStatus: true,
    outcomesTh: "เกิดกลุ่มสตรีผู้ผลิตสบู่หอมแดงและแชมพูใบหม่อน ได้รับมาตรฐาน อย. 2 แบรนด์",
    outcomesEn: "Created 2 women-led cosmetic cooperatives that acquired national FDA approvals.",
    icon: "fa-microscope"
  },
  {
    id: "c_3",
    courseNameTh: "หลักสูตรผู้ประกอบการปุ๋ยอินทรีย์และการปรับปรุงดินภูเขาไฟ",
    courseNameEn: "Organic Fertilizer Entrepreneurship & Soil Management",
    facultyCode: "agri",
    districtId: "non_din_daeng",
    hours: 30,
    trainees: 80,
    creditStatus: false,
    outcomesTh: "ลดค่าใช้จ่ายซื้อปุ๋ยเคมีในพื้นที่เกษตรกรรม 400 ไร่ ทดแทนด้วยปุ๋ยมูลค้างคาวประดิษฐ์",
    outcomesEn: "Chemical fertilizer costs reduced across 400 acres using bat-guano organic compounds.",
    icon: "fa-seedling"
  },
  {
    id: "c_4",
    courseNameTh: "หลักสูตรครูนวัตกรรมวัฒนธรรมและบอร์ดเกมท้องถิ่น",
    courseNameEn: "Cultural Game-Based Learning Instruction for Teachers",
    facultyCode: "edu",
    districtId: "mueang_buriram",
    hours: 24,
    trainees: 110,
    creditStatus: true,
    outcomesTh: "มีการแจกจ่ายบอร์ดเกมวัฒนธรรมบุรีรัมย์ไปใช้สอนในโรงเรียนสังกัด สพฐ. 25 แห่ง",
    outcomesEn: "Cultural board games deployed to 25 primary schools to boost active learning.",
    icon: "fa-chalkboard-user"
  },
  {
    id: "c_5",
    courseNameTh: "หลักสูตรดิจิทัลมาร์เก็ตติ้งและสตอรี่เทลลิ่งยกระดับ OTOP",
    courseNameEn: "Digital Marketing & Storytelling for OTOP Products",
    facultyCode: "manage",
    districtId: "huai_rat",
    hours: 40,
    trainees: 75,
    creditStatus: true,
    outcomesTh: "สร้างเพจเฟซบุ๊กและร้านค้าออนไลน์ให้วิสาหกิจชุมชน 12 กลุ่ม มียอดขายรวมโตขึ้น 25%",
    outcomesEn: "Launched 12 online storefronts for local weavers, boosting cumulative sales by 25%.",
    icon: "fa-share-nodes"
  },
  {
    id: "c_6",
    courseNameTh: "หลักสูตรเทคนิคเตาเผาอุณหภูมิสูงอิฐดินภูเขาไฟ",
    courseNameEn: "High-Temperature Volcanic Interlocking Brick Construction",
    facultyCode: "ind",
    districtId: "prakhon_chai",
    hours: 30,
    trainees: 50,
    creditStatus: true,
    outcomesTh: "ผู้เข้าอบรมได้ร่วมกันสร้างโรงเรือนอเนกประสงค์ต้านความร้อนให้ชุมชนวัดพนมรุ้ง 1 หลัง",
    outcomesEn: "Trainees constructed a low-carbon heat-insulated community hall at Phanom Rung.",
    icon: "fa-trowel-bricks"
  },
  {
    id: "c_7",
    courseNameTh: "หลักสูตรผู้ดูแลสุขภาพชุมชนด้วยแพทย์แผนไทยและลูกประคบสด",
    courseNameEn: "Community Healthcare via Traditional Thai Medicine & Compress",
    facultyCode: "nurse",
    districtId: "lam_plai_mat",
    hours: 50,
    trainees: 95,
    creditStatus: true,
    outcomesTh: "เกิดเครือข่ายจิตอาสาบริบาลผู้สูงอายุติดเตียงและนวดประคบเพื่อบำบัดกล้ามเนื้อ 8 ชุมชน",
    outcomesEn: "Formed 8 homecare volunteer networks caring for bedridden patients with herbal formulations.",
    icon: "fa-heart-pulse"
  }
];

// Bilingual Dictionary
const dictionary = {
  th: {
    // Menu
    "menu-home": "หน้าหลัก & แผนที่",
    "menu-wisdom": "คลังปัญญา & ทุนวัฒนธรรม",
    "menu-products": "ผลิตภัณฑ์พรีเมียม",
    "menu-courses": "หลักสูตรระยะสั้น",
    "menu-exhibition": "นิทรรศการ & สื่อ",
    "menu-system": "ฐานข้อมูล & API",
    "btn-theme": "สลับธีม",
    "btn-login": "เข้าสู่ระบบ",
    "btn-logout": "ออกจากระบบ",
    "login-modal-title": "เข้าสู่ระบบฐานข้อมูลภูมิปัญญาบุรีรัมย์",
    "login-label-username": "ชื่อผู้ใช้งาน (อีเมล)",
    "login-label-password": "รหัสผ่าน",
    "btn-login-confirm": "ยืนยันการเข้าสู่ระบบ",
    "label-role": "สิทธิ์การเข้าถึง:",
    "role-user": "ผู้ใช้ทั่วไป (Guest)",
    "role-writer": "ผู้บันทึกข้อมูล (Faculty Staff)",
    "role-admin": "ผู้ดูแลระบบ (Admin)",

    // Home / Stats
    "hero-title": "ศูนย์นวัตกรรมและเทคโนโลยีภูมิปัญญาบุรีรัมย์",
    "hero-subtitle": "ระบบสารสนเทศคลังปัญญา ทุนวัฒนธรรม และผลิตภัณฑ์ชุมชนพรีเมียม เพื่อการพัฒนาเศรษฐกิจสร้างสรรค์และการเรียนรู้ตลอดชีวิต ภายใต้โครงการพัฒนาปีงบประมาณ 2567 - 2569",
    "stat-label-wisdom": "ภูมิปัญญา & ทุนวัฒนธรรม",
    "stat-label-product": "ผลิตภัณฑ์พรีเมียม",
    "stat-label-course": "หลักสูตรฝึกอบรม",
    "stat-label-impact": "ผู้ได้รับประโยชน์ (ราย)",
    "banner-title": "ผลิตภัณฑ์ไฮไลท์เด่นประจำปี",
    "banner-desc": "พัฒนาและวิจัยโดย คณะมนุษยศาสตร์และสังคมศาสตร์ ร่วมกับ ชุมชนบ้านนาโพธิ์",

    // Map Panel
    "map-card-title": "แผนที่สารสนเทศภูมิปัญญาบุรีรัมย์",
    "map-card-subtitle": "แสดงหมุดคลังปัญญา ผลิตภัณฑ์พรีเมียม และหลักสูตรรายอำเภอ",
    "legend-wisdom": "คลังปัญญา",
    "legend-product": "ผลิตภัณฑ์",
    "legend-course": "หลักสูตร",
    "filter-panel-title": "ตัวกรองแผนที่ขั้นสูง",
    "filter-search-label": "คำค้นหาหลัก",
    "filter-district-label": "เลือกอำเภอ / พื้นที่",
    "filter-type-label": "ประเภทข้อมูล",
    "filter-taxonomy-label": "หมวดหมู่ภูมิปัญญา",
    "filter-faculty-label": "คณะผู้รับผิดชอบ",
    "filter-year-label": "ปีงบประมาณดำเนินโครงการ",
    "btn-reset-filters": "ล้างตัวเลือกทั้งหมด",
    "opt-all-districts": "ทุกอำเภอในจังหวัดบุรีรัมย์",
    "opt-all-datatypes": "แสดงประเภทข้อมูลทั้งหมด",
    "opt-datatype-wisdom": "ภูมิปัญญา & ทุนวัฒนธรรม",
    "opt-datatype-product": "ผลิตภัณฑ์ชุมชนพรีเมียม",
    "opt-datatype-course": "หลักสูตรระยะสั้น",
    "opt-all-taxonomies": "ทุกหมวดหมู่ (Taxonomy)",
    "opt-tax-weaving": "ผ้าทอ / สิ่งทอ",
    "opt-tax-basketry": "เครื่องจักสาน",
    "opt-tax-food": "อาหาร / เครื่องดื่มแปรรูป",
    "opt-tax-herbs": "สมุนไพร / ยาโบราณ",
    "opt-tax-arts": "ศิลปะการแสดง / ดนตรี",
    "opt-all-faculties": "ทุกคณะ / หน่วยงาน",
    "opt-all-years": "ทุกปีงบประมาณ (67 - 69)",
    "opt-year-67": "ปีงบประมาณ 2567",
    "opt-year-68": "ปีงบประมาณ 2568",
    "opt-year-69": "ปีงบประมาณ 2569",

    // Wisdom Section
    "wisdom-header-title": "คลังปัญญาและทุนวัฒนธรรมบุรีรัมย์",
    "wisdom-header-subtitle": "บันทึกองค์ความรู้ เทคโนโลยีชุมชน และปราชญ์ชาวบ้านที่มีค่าของบุรีรัมย์",
    "btn-add-wisdom": "บันทึกข้อมูลภูมิปัญญาใหม่",
    "form-wisdom-title": "เพิ่มรายการภูมิปัญญาท้องถิ่น",
    "btn-cancel": "ยกเลิก",
    "btn-save": "บันทึกข้อมูล",

    // Products Section
    "products-header-title": "ผลิตภัณฑ์ชุมชนระดับพรีเมียม (Premium Products)",
    "products-header-subtitle": "คลังข้อมูลผลิตภัณฑ์นวัตกรรมยกระดับ พร้อมคุณสมบัติ สตอรี่ และข้อมูลการพัฒนา",
    "btn-add-product": "เพิ่มผลิตภัณฑ์พรีเมียมใหม่",
    "form-product-title": "เพิ่มข้อมูลผลิตภัณฑ์และเรื่องราว",

    // Courses Section
    "courses-header-title": "ฐานข้อมูลหลักสูตรระยะสั้นและบริการวิชาการ",
    "courses-header-subtitle": "ข้อมูลหลักสูตรพัฒนาทักษะอาชีพ เทคโนโลยีชุมชน และสถิติความก้าวหน้า",
    "btn-add-course": "เพิ่มหลักสูตรใหม่",
    "form-course-title": "เพิ่มข้อมูลหลักสูตรฝึกอบรม",
    "reg-title": "เชื่อมโยงระบบบริหารการศึกษาและทะเบียนราษฎร์ฝึกอบรม",
    "reg-desc": "ระบบเชื่อมโยงผ่าน Rest API อัตโนมัติกับสำนักส่งเสริมวิชาการและงานทะเบียนเพื่อส่งเกรดหรือใบรับรองวิชาชีพทางเลือก (Credit Bank)",
    "reg-btn-sync": "ตรวจสอบการซิงค์ข้อมูล (API)",
    "stats-table-title": "สถิติการให้บริการวิชาการและประโยชน์ชุมชน",
    "th-course": "ชื่อหลักสูตรอบรม",
    "th-faculty": "คณะผู้ดูแล",
    "th-location": "พื้นที่จัดอบรม",
    "th-graduates": "จำนวนผู้จบหลักสูตร",
    "th-status": "สถานะเครดิตแบงก์",
    "th-outcomes": "การนำองค์ความรู้ไปใช้",

    // Exhibition Section
    "exhibit-header-title": "คลังนิทรรศการเสมือนจริงและการเผยแพร่ (CMS)",
    "exhibit-header-subtitle": "บริหารจัดการเนื้อหาการจัดนิทรรศการ ณ เรือนไทย สำนักศิลปะและวัฒนธรรม บุรีรัมย์",
    "exhibit-cms-title": "ตั้งค่านิทรรศการจัดแสดง",
    "exhibit-label-name": "ชื่อนิทรรศการปัจจุบัน",
    "exhibit-label-type": "รูปแบบการจัดแสดง",
    "exhibit-label-desc": "รายละเอียดห้องแสดงนิทรรศการ",
    "exhibit-btn-edit": "แก้ไขเนื้อหานิทรรศการ (CMS)",
    "vr-title": "เปิดนิทรรศการเสมือนจริง 3D Virtual",
    "vr-subtitle": "สำรวจสถาปัตยกรรมเรือนไทยและผ้าโบราณบุรีรัมย์ 360°",
    "pr-title": "คลังจัดเก็บสื่อดิจิทัล & ข่าวประชาสัมพันธ์ (PR Media Hub)",
    "m1-title": "วิดีโอ Storytelling: ปราชญ์ทอผ้าตีนแดงแห่งนาโพธิ์",
    "m1-desc": "รูปแบบไฟล์: MP4 วิดีโอสารคดีสั้นบอกเล่าวิถีชุมชนและนวัตกรรมเคมีสีธรรมชาติ",
    "m2-title": "แผ่นพับดิจิทัล: แผนที่ท่องเที่ยวเชิงทุนวัฒนธรรมบุรีรัมย์",
    "m2-desc": "รูปแบบไฟล์: PDF รวมข้อมูลโฮมสเตย์ แหล่งทอผ้า และสัญญะทางประวัติศาสตร์",
    "m3-title": "วิดีโอสัมภาษณ์พิเศษ: ปราชญ์จักสานไม้ไผ่อำเภอพุทไธสง",
    "m3-desc": "รูปแบบไฟล์: MP4 กระบวนการขึ้นรูปตระกร้าลายประยุกต์ร่วมสมัย",
    "m4-title": "ข่าวประชาสัมพันธ์: นิทรรศการเรือนไทยก้าวเข้าสู่ระบบดิจิทัล",
    "m4-desc": "รูปแบบไฟล์: HTML บันทึกงานสัมมนาเทคโนโลยีชุมชนและทุนวัฒนธรรม",

    // System info
    "sys-title": "สถาปัตยกรรมระบบฐานข้อมูล และ Rest APIs Integration",
    "sys-subtitle": "การออกแบบโครงสร้างตารางข้อมูลเชิงสัมพันธ์และโมดูลการเชื่อมต่อระบบ",
    "sys-db-title": "โครงสร้างฐานข้อมูล Relational (PostgreSQL Schema)",
    "sys-api-title": "เครื่องมือทดสอบ API Integration Playground",
    "sys-api-desc": "ทดลองเรียก REST API เพื่อซิงโครไนซ์ข้อมูลกับระบบทะเบียนมหาลัยฯ หรือระบบภายนอกอื่นๆ",
    "api-btn-send": "ส่ง Request",
    "api-label-headers": "HTTP Headers (Simulated):",
    "api-label-response": "Response Body (JSON):",

    // Faculties translation
    "fac-edu": "คณะครุศาสตร์",
    "fac-sci": "คณะวิทยาศาสตร์",
    "fac-agri": "คณะเทคโนโลยีการเกษตร",
    "fac-human": "คณะมนุษยศาสตร์และสังคมศาสตร์",
    "fac-manage": "คณะวิทยาการจัดการ",
    "fac-ind": "คณะเทคโนโลยีอุตสาหกรรม",
    "fac-nurse": "คณะพยาบาลศาสตร์"
  },
  en: {
    // Menu
    "menu-home": "Home & Interactive Map",
    "menu-wisdom": "Wisdom & Culture Library",
    "menu-products": "Premium Products",
    "menu-courses": "Short Courses",
    "menu-exhibition": "Exhibitions & CMS",
    "menu-system": "Database Schema & API",
    "btn-theme": "Switch Theme",
    "btn-login": "Login",
    "btn-logout": "Logout",
    "login-modal-title": "Login to Buriram Wisdom Database Portal",
    "login-label-username": "Username (Email)",
    "login-label-password": "Password",
    "btn-login-confirm": "Sign In",
    "label-role": "Access Role:",
    "role-user": "Guest User",
    "role-writer": "Faculty Staff (Writer)",
    "role-admin": "Administrator",

    // Home / Stats
    "hero-title": "Buriram Wisdom & Innovation Center Portal",
    "hero-subtitle": "Digital database library mapping local wisdom, cultural capital, and premium research-driven products developed under BRU university fiscal projects 2024 - 2026.",
    "stat-label-wisdom": "Wisdom & Cultural Capital",
    "stat-label-product": "Premium Products",
    "stat-label-course": "Short Courses",
    "stat-label-impact": "Beneficiaries Impacted",
    "banner-title": "Highlighted Product of the Year",
    "banner-desc": "Researched and developed by the Faculty of Humanities & Social Sciences and Na Pho community.",

    // Map Panel
    "map-card-title": "Buriram Interactive Wisdom Map",
    "map-card-subtitle": "Displaying geolocation pins of recorded local wisdom, premium products, and training courses.",
    "legend-wisdom": "Local Wisdom",
    "legend-product": "Product",
    "legend-course": "Course",
    "filter-panel-title": "Advanced Map Filter",
    "filter-search-label": "Search Keywords",
    "filter-district-label": "Select District / Area",
    "filter-type-label": "Data Type",
    "filter-taxonomy-label": "Wisdom Taxonomy",
    "filter-faculty-label": "Responsible Faculty",
    "filter-year-label": "Fiscal Project Year",
    "btn-reset-filters": "Clear All Filters",
    "opt-all-districts": "All Districts in Buriram",
    "opt-all-datatypes": "Display All Types",
    "opt-datatype-wisdom": "Wisdom & Cultural Capital",
    "opt-datatype-product": "Premium Products",
    "opt-datatype-course": "Short Training Courses",
    "opt-all-taxonomies": "All Categories (Taxonomy)",
    "opt-tax-weaving": "Textiles & Weaving",
    "opt-tax-basketry": "Basketry & Woven Crafts",
    "opt-tax-food": "Processed Foods & Drinks",
    "opt-tax-herbs": "Traditional Herbs & Medicine",
    "opt-tax-arts": "Performing Arts & Music",
    "opt-all-faculties": "All Faculties / Offices",
    "opt-all-years": "All Project Years",
    "opt-year-67": "Fiscal Year 2024 (2567)",
    "opt-year-68": "Fiscal Year 2025 (2568)",
    "opt-year-69": "Fiscal Year 2026 (2569)",

    // Wisdom Section
    "wisdom-header-title": "Buriram Local Wisdom & Cultural Capital",
    "wisdom-header-subtitle": "Documenting community technology, indigenous knowledge, and local heritage masters.",
    "btn-add-wisdom": "Add New Wisdom Entry",
    "form-wisdom-title": "Add New Local Wisdom Record",
    "btn-cancel": "Cancel",
    "btn-save": "Save Record",

    // Products Section
    "products-header-title": "Premium Local Products (Research-driven)",
    "products-header-subtitle": "Repository of innovative products with storytelling metadata, ingredient lists, and standards.",
    "btn-add-product": "Add Premium Product",
    "form-product-title": "Add New Product & Storytelling",

    // Courses Section
    "courses-header-title": "Short Courses & Training Programs",
    "courses-header-subtitle": "Vocational training courses, community development programs, and impact analytics.",
    "btn-add-course": "Create Training Course",
    "form-course-title": "Add New Short Training Course",
    "reg-title": "Academic Registry & Credit Bank Connection Hub",
    "reg-desc": "Automated Rest API synchronization with the Office of Academic Promotion and Registrar for transferring credentials.",
    "reg-btn-sync": "Test Connection Status (API)",
    "stats-table-title": "Public Services & Community Impact Database",
    "th-course": "Course Title",
    "th-faculty": "Faculty Lead",
    "th-location": "District Venue",
    "th-graduates": "Certified Graduates",
    "th-status": "Credit Bank Status",
    "th-outcomes": "Outcome / Community Impact",

    // Exhibition Section
    "exhibit-header-title": "Virtual Exhibition & Digital CMS Hub",
    "exhibit-header-subtitle": "Manage virtual and physical exhibits hosted at Ruan Thai, Arts and Culture Center.",
    "exhibit-cms-title": "Exhibitions Content Manager",
    "exhibit-label-name": "Current Active Exhibition Name",
    "exhibit-label-type": "Exhibition Mediums",
    "exhibit-label-desc": "Hall Exhibition Description",
    "exhibit-btn-edit": "Edit Exhibition Details (CMS)",
    "vr-title": "Launch 3D Virtual Tour",
    "vr-subtitle": "Explore Ruan Thai architecture and ancient textiles 360°",
    "pr-title": "Digital Assets Library & PR Hub",
    "m1-title": "Storytelling Video: Silk Masters of Na Pho",
    "m1-desc": "File type: MP4 documentary of community natural-dye innovations.",
    "m2-title": "Digital Brochure: Buriram Cultural Travel Map",
    "m2-desc": "File type: PDF compiling homestays, weave centers, and historical sites.",
    "m3-title": "Interview Video: Bamboo Weave Masters of Phutthaisong",
    "m3-desc": "File type: MP4 showing construction of contemporary baskets.",
    "m4-title": "Press Release: Ruan Thai Arts Center Goes Digital",
    "m4-desc": "File type: HTML recording community tech symposia.",

    // System info
    "sys-title": "Database Architecture & Rest Integration Playground",
    "sys-subtitle": "Relational structural designs and API integration nodes for central networks.",
    "sys-db-title": "Relational PostgreSQL Schema Definition",
    "sys-api-title": "REST API Integration Simulator",
    "sys-api-desc": "Simulate and inspect API endpoint requests connecting with the central university network.",
    "api-btn-send": "Send Request",
    "api-label-headers": "HTTP Headers (Simulated):",
    "api-label-response": "Response Body (JSON):",

    // Faculties translation
    "fac-edu": "Faculty of Education",
    "fac-sci": "Faculty of Science",
    "fac-agri": "Faculty of Agricultural Tech",
    "fac-human": "Faculty of Humanities & Social Sciences",
    "fac-manage": "Faculty of Management Science",
    "fac-ind": "Faculty of Industrial Tech",
    "fac-nurse": "Faculty of Nursing"
  }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  populateFilterOptions();
  initLeafletMap();
  updateMapFilters();
  renderWisdomGrid();
  renderProductGrid();
  renderCourseGrid();
  renderTrainingTable();
  applyLanguage(currentLang);
  updateLoginButtonUI();
});

// Setup Navigation Tab Swapper
function setupNavigation() {
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section-container');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('data-target');

      links.forEach(l => l.classList.remove('active'));
      sections.forEach(s => s.classList.remove('active'));

      link.classList.add('active');
      document.getElementById(targetId).classList.add('active');
      closeMapPopover();
      
      // Invalidate map size so Leaflet renders correctly after tab changes
      if (targetId === 'dashboard-sec' && leafletMap) {
        setTimeout(() => {
          leafletMap.invalidateSize();
        }, 150);
      }

      // Close mobile navigation menu if open
      const menu = document.getElementById('navigation-links-menu');
      if (menu && menu.classList.contains('mobile-open')) {
        menu.classList.remove('mobile-open');
        const hamburgerBtn = document.getElementById('hamburger-toggle');
        const icon = hamburgerBtn ? hamburgerBtn.querySelector('i') : null;
        if (icon) {
          icon.className = 'fa-solid fa-bars';
        }
      }
    });
  });
}

// Populate District Dropdowns
function populateFilterOptions() {
  const districtDropdowns = [
    document.getElementById('filter-map-district'),
    document.getElementById('w-district'),
    document.getElementById('p-district'),
    document.getElementById('c-district')
  ];

  districtDropdowns.forEach((dropdown) => {
    if (!dropdown) return;
    
    // Clear dynamic options if any, keeping first option for filters
    const isFilter = dropdown.id === 'filter-map-district';
    dropdown.innerHTML = isFilter 
      ? `<option value="all" data-key="opt-all-districts">${dictionary[currentLang]['opt-all-districts']}</option>`
      : '';

    BURIRAM_DISTRICTS.forEach(district => {
      const option = document.createElement('option');
      option.value = district.id;
      option.textContent = currentLang === 'th' ? district.nameTh : district.nameEn;
      dropdown.appendChild(option);
    });
  });
}

// Initialize Leaflet Map
function initLeafletMap() {
  if (!leafletMap) {
    leafletMap = L.map('buriram-leaflet-map', {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView([15.0008, 103.1078], 9.5); // Center of Buriram

    // Use Google Maps Hybrid Tiles (Real satellite imagery + district/road overlay)
    L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
      maxZoom: 20,
      attribution: 'Map data &copy; <a href="https://maps.google.com">Google Maps</a>'
    }).addTo(leafletMap);

    // Draw Buriram province boundary line
    if (typeof BURIRAM_BORDER !== 'undefined') {
      L.polygon(BURIRAM_BORDER, {
        color: 'var(--accent-color)', // Dynamic gold border color
        weight: 3.5,
        fillColor: 'var(--accent-color)',
        fillOpacity: 0.06,
        dashArray: '8, 8', // Professional dashed boundary style
        interactive: false
      }).addTo(leafletMap);
    }
  }
}

// Update Map Pins and Popover Filters for Leaflet.js
function updateMapFilters() {
  const query = document.getElementById('map-search-query').value.toLowerCase();
  const district = document.getElementById('filter-map-district').value;
  const dataType = document.getElementById('filter-map-datatype').value;
  const taxonomy = document.getElementById('filter-map-taxonomy').value;
  const faculty = document.getElementById('filter-map-faculty').value;
  const year = document.getElementById('filter-map-year').value;

  // Center/Zoom map relative to district selection
  if (district !== 'all') {
    const distData = BURIRAM_DISTRICTS.find(d => d.id === district);
    if (distData && leafletMap) {
      leafletMap.setView([distData.lat, distData.lng], 12);
    }
  } else {
    if (leafletMap) {
      leafletMap.setView([15.0008, 103.1078], 9.5);
    }
  }

  // Clear existing Leaflet markers
  mapMarkers.forEach(marker => {
    if (leafletMap) {
      leafletMap.removeLayer(marker);
    }
  });
  mapMarkers = [];

  const pinsData = [];

  // 1. Gather Wisdom Pins
  if ((dataType === 'all' || dataType === 'wisdom') && activePinTypes.wisdom) {
    mockWisdoms.forEach(w => {
      if (district !== 'all' && w.districtId !== district) return;
      if (taxonomy !== 'all' && w.taxonomyType !== taxonomy) return;
      if (faculty !== 'all' && w.facultyCode !== faculty) return;
      if (year !== 'all' && w.fiscalYear !== year) return;
      
      const matchQuery = w.titleTh.toLowerCase().includes(query) || 
                         w.titleEn.toLowerCase().includes(query) || 
                         w.sageNameTh.toLowerCase().includes(query) || 
                         w.sageNameEn.toLowerCase().includes(query);
      if (query && !matchQuery) return;

      pinsData.push({
        type: 'wisdom',
        id: w.id,
        title: currentLang === 'th' ? w.titleTh : w.titleEn,
        desc: currentLang === 'th' ? w.descriptionTh : w.descriptionEn,
        district: w.districtId,
        faculty: getFacultyName(w.facultyCode),
        year: w.fiscalYear,
        raw: w
      });
    });
  }

  // 2. Gather Product Pins
  if ((dataType === 'all' || dataType === 'product') && activePinTypes.product) {
    mockProducts.forEach(p => {
      if (district !== 'all' && p.districtId !== district) return;
      if (faculty !== 'all' && p.facultyCode !== faculty) return;
      if (year !== 'all' && p.year !== year) return;

      const matchQuery = p.productNameTh.toLowerCase().includes(query) || 
                         p.productNameEn.toLowerCase().includes(query) || 
                         p.keyIngredientsTh.toLowerCase().includes(query) || 
                         p.researchTeamTh.toLowerCase().includes(query);
      if (query && !matchQuery) return;

      pinsData.push({
        type: 'product',
        id: p.id,
        title: currentLang === 'th' ? p.productNameTh : p.productNameEn,
        desc: currentLang === 'th' ? p.storyTextTh : p.storyTextEn,
        district: p.districtId,
        faculty: getFacultyName(p.facultyCode),
        year: p.year,
        raw: p
      });
    });
  }

  // 3. Gather Course Pins
  if ((dataType === 'all' || dataType === 'course') && activePinTypes.course) {
    mockCourses.forEach(c => {
      if (district !== 'all' && c.districtId !== district) return;
      if (faculty !== 'all' && c.facultyCode !== faculty) return;

      const matchQuery = c.courseNameTh.toLowerCase().includes(query) || 
                         c.courseNameEn.toLowerCase().includes(query) || 
                         c.outcomesTh.toLowerCase().includes(query);
      if (query && !matchQuery) return;

      pinsData.push({
        type: 'course',
        id: c.id,
        title: currentLang === 'th' ? c.courseNameTh : c.courseNameEn,
        desc: currentLang === 'th' ? c.outcomesTh : c.outcomesEn,
        district: c.districtId,
        faculty: getFacultyName(c.facultyCode),
        year: "2567-2569",
        raw: c
      });
    });
  }

  // Render Pins using Leaflet markers with scatter offsets
  const districtCounts = {};

  pinsData.forEach(pin => {
    const distData = BURIRAM_DISTRICTS.find(d => d.id === pin.district);
    if (!distData) return;

    if (!districtCounts[pin.district]) {
      districtCounts[pin.district] = 0;
    }
    const offsetIndex = districtCounts[pin.district];
    districtCounts[pin.district]++;

    // Compute spiral offsets (approx. 500-1000m coordinates scatter)
    const angle = offsetIndex * 1.2;
    const radius = offsetIndex * 0.007;
    const lat = distData.lat + Math.cos(angle) * radius;
    const lng = distData.lng + Math.sin(angle) * radius;

    const pinColor = pin.type === 'wisdom' ? '#f59e0b' : pin.type === 'product' ? '#8b5cf6' : '#10b981';
    
    // Create Premium Custom DivIcon pin
    const pinIcon = L.divIcon({
      className: `custom-leaflet-pin pin-${pin.type}`,
      html: `
        <div style="position: relative; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center;">
          <svg width="30" height="40" viewBox="0 0 30 40" style="position: absolute; filter: drop-shadow(0px 3px 6px rgba(0,0,0,0.3));">
            <path d="M15,0 C6.7,0 0,6.7 0,15 C0,26.25 15,40 15,40 C15,40 30,26.25 30,15 C30,6.7 23.3,0 15,0 Z" fill="${pinColor}" stroke="#ffffff" stroke-width="2"/>
            <circle cx="15" cy="15" r="5" fill="#ffffff"/>
          </svg>
        </div>
      `,
      iconSize: [30, 40],
      iconAnchor: [15, 40]
    });

    if (leafletMap) {
      const marker = L.marker([lat, lng], { icon: pinIcon }).addTo(leafletMap);
      
      // Bind Tooltip on hover
      marker.bindTooltip(pin.title, {
        direction: 'top',
        offset: [0, -35]
      });

      // Bind Click to show detail card at bottom
      marker.on('click', () => {
        showMapPopover(pin);
      });

      mapMarkers.push(marker);
    }
  });
}

// Show/Close Popover Card at bottom of Map
function showMapPopover(pin) {
  const popover = document.getElementById('map-detail-popover');
  const badge = document.getElementById('popover-badge');
  const title = document.getElementById('popover-title');
  const desc = document.getElementById('popover-description');
  const district = document.getElementById('popover-district');
  const faculty = document.getElementById('popover-faculty');
  const year = document.getElementById('popover-year');

  // Badge styles and texts
  badge.className = `popover-type ${pin.type}`;
  badge.textContent = pin.type === 'wisdom' 
    ? dictionary[currentLang]['legend-wisdom'] 
    : pin.type === 'product' 
      ? dictionary[currentLang]['legend-product'] 
      : dictionary[currentLang]['legend-course'];

  title.textContent = pin.title;
  desc.textContent = pin.desc;
  
  const distObj = BURIRAM_DISTRICTS.find(d => d.id === pin.district);
  district.textContent = distObj ? (currentLang === 'th' ? distObj.nameTh : distObj.nameEn) : pin.district;
  faculty.textContent = pin.faculty;
  year.textContent = pin.year;

  popover.style.display = 'block';
}

function closeMapPopover() {
  document.getElementById('map-detail-popover').style.display = 'none';
}

// Reset Map Filters
function resetMapFilters() {
  document.getElementById('map-search-query').value = '';
  document.getElementById('filter-map-district').value = 'all';
  document.getElementById('filter-map-datatype').value = 'all';
  document.getElementById('filter-map-taxonomy').value = 'all';
  document.getElementById('filter-map-faculty').value = 'all';
  document.getElementById('filter-map-year').value = 'all';
  
  const paths = document.querySelectorAll('.district-path');
  paths.forEach(p => p.classList.remove('selected'));
  
  updateMapFilters();
  closeMapPopover();
}

// Render Wisdom Grid
function renderWisdomGrid() {
  const container = document.getElementById('wisdom-grid-container');
  container.innerHTML = '';

  const search = document.getElementById('wisdom-search').value.toLowerCase();
  const taxonomy = document.getElementById('wisdom-tax-filter').value;

  const filtered = mockWisdoms.filter(w => {
    if (taxonomy !== 'all' && w.taxonomyType !== taxonomy) return false;
    if (search) {
      const match = w.titleTh.toLowerCase().includes(search) || 
                    w.titleEn.toLowerCase().includes(search) || 
                    w.sageNameTh.toLowerCase().includes(search) || 
                    w.descriptionTh.toLowerCase().includes(search);
      if (!match) return false;
    }
    return true;
  });

  filtered.forEach(w => {
    const card = document.createElement('div');
    card.className = 'wisdom-card';

    const distObj = BURIRAM_DISTRICTS.find(d => d.id === w.districtId);
    const distName = distObj ? (currentLang === 'th' ? distObj.nameTh : distObj.nameEn) : w.districtId;

    card.innerHTML = `
      <div class="card-image-placeholder">
        <span class="card-tag">${dictionary[currentLang][`opt-tax-${w.taxonomyType}`] || w.taxonomyType}</span>
        <i class="fa-solid ${w.icon || 'fa-lightbulb'} card-image-icon"></i>
      </div>
      <div class="card-body">
        <h3 class="card-title">${currentLang === 'th' ? w.titleTh : w.titleEn}</h3>
        <p class="card-desc">${currentLang === 'th' ? w.descriptionTh : w.descriptionEn}</p>
        <div class="card-metadata">
          <div class="metadata-item"><i class="fa-solid fa-user-ninja"></i> <span>${currentLang === 'th' ? w.sageNameTh : w.sageNameEn}</span></div>
          <div class="metadata-item"><i class="fa-solid fa-map-location-dot"></i> <span>${distName}</span></div>
          <div class="metadata-item"><i class="fa-solid fa-building-columns"></i> <span>${currentLang === 'th' ? getFacultyName(w.facultyCode) : w.facultyCode.toUpperCase()}</span></div>
          <div class="metadata-item"><i class="fa-solid fa-calendar-days"></i> <span>${w.fiscalYear}</span></div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  document.getElementById('stat-wisdoms').textContent = mockWisdoms.length;
}

// Render Premium Product Grid
function renderProductGrid() {
  const container = document.getElementById('product-grid-container');
  container.innerHTML = '';

  const search = document.getElementById('product-search').value.toLowerCase();
  const faculty = document.getElementById('product-faculty-filter').value;

  const filtered = mockProducts.filter(p => {
    if (faculty !== 'all' && p.facultyCode !== faculty) return false;
    if (search) {
      const match = p.productNameTh.toLowerCase().includes(search) || 
                    p.productNameEn.toLowerCase().includes(search) || 
                    p.keyIngredientsTh.toLowerCase().includes(search) || 
                    p.storyTextTh.toLowerCase().includes(search);
      if (!match) return false;
    }
    return true;
  });

  filtered.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';

    const distObj = BURIRAM_DISTRICTS.find(d => d.id === p.districtId);
    const distName = distObj ? (currentLang === 'th' ? distObj.nameTh : distObj.nameEn) : p.districtId;

    card.innerHTML = `
      <div class="card-image-placeholder" style="background: linear-gradient(135deg, var(--card-bg) 0%, rgba(139, 92, 246, 0.2) 100%)">
        <span class="card-tag" style="background: var(--accent-color); color: #000;">Premium</span>
        <i class="fa-solid ${p.icon || 'fa-box'} card-image-icon"></i>
      </div>
      <div class="card-body">
        <h3 class="card-title">${currentLang === 'th' ? p.productNameTh : p.productNameEn}</h3>
        <div class="card-story">“ ${currentLang === 'th' ? p.storyTextTh : p.storyTextEn} ”</div>
        <p class="card-desc">
          <strong>${currentLang === 'th' ? 'วัตถุดิบหลัก' : 'Ingredients'}:</strong> ${currentLang === 'th' ? p.keyIngredientsTh : p.keyIngredientsEn}<br>
          <strong>${currentLang === 'th' ? 'มาตรฐาน' : 'Standards'}:</strong> ${currentLang === 'th' ? p.standardsTh : p.standardsEn}
        </p>
        <div class="card-metadata">
          <div class="metadata-item"><i class="fa-solid fa-microscope"></i> <span>${currentLang === 'th' ? p.researchTeamTh : p.researchTeamEn}</span></div>
          <div class="metadata-item"><i class="fa-solid fa-map-location-dot"></i> <span>${distName}</span></div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  document.getElementById('stat-products').textContent = mockProducts.length;
}

// Render Short Courses Grid
function renderCourseGrid() {
  const container = document.getElementById('course-grid-container');
  container.innerHTML = '';

  mockCourses.forEach(c => {
    const card = document.createElement('div');
    card.className = 'course-card';

    const distObj = BURIRAM_DISTRICTS.find(d => d.id === c.districtId);
    const distName = distObj ? (currentLang === 'th' ? distObj.nameTh : distObj.nameEn) : c.districtId;

    card.innerHTML = `
      <div class="card-image-placeholder" style="height: 120px; background: linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(0,0,0,0.6) 100%)">
        <i class="fa-solid ${c.icon || 'fa-graduation-cap'} card-image-icon" style="font-size: 2.25rem; color:#10b981;"></i>
      </div>
      <div class="card-body" style="padding: 1.25rem;">
        <h3 class="card-title" style="font-size: 1.1rem; height: 50px; overflow: hidden;">${currentLang === 'th' ? c.courseNameTh : c.courseNameEn}</h3>
        <p class="card-desc" style="font-size: 0.8rem;">${currentLang === 'th' ? c.outcomesTh : c.outcomesEn}</p>
        <div class="card-metadata" style="padding-top: 0.75rem;">
          <div class="metadata-item"><i class="fa-solid fa-clock"></i> <span>${c.hours} Hrs</span></div>
          <div class="metadata-item"><i class="fa-solid fa-users"></i> <span>${c.trainees} Trainees</span></div>
          <div class="metadata-item"><i class="fa-solid fa-school"></i> <span>${c.facultyCode.toUpperCase()}</span></div>
          <div class="metadata-item"><i class="fa-solid fa-map-pin"></i> <span>${distName}</span></div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  document.getElementById('stat-courses').textContent = mockCourses.length;
}

// Render Short Training Records Table
function renderTrainingTable() {
  const tbody = document.getElementById('training-stats-tbody');
  tbody.innerHTML = '';

  mockCourses.forEach(c => {
    const tr = document.createElement('tr');
    
    const distObj = BURIRAM_DISTRICTS.find(d => d.id === c.districtId);
    const distName = distObj ? (currentLang === 'th' ? distObj.nameTh : distObj.nameEn) : c.districtId;

    const creditBadge = c.creditStatus 
      ? `<span class="badge badge-success">${currentLang === 'th' ? 'รองรับ' : 'Supported'}</span>`
      : `<span class="badge badge-warning">${currentLang === 'th' ? 'กำลังพิจารณา' : 'Pending'}</span>`;

    tr.innerHTML = `
      <td><strong>${currentLang === 'th' ? c.courseNameTh : c.courseNameEn}</strong></td>
      <td>${currentLang === 'th' ? getFacultyName(c.facultyCode) : c.facultyCode.toUpperCase()}</td>
      <td>${distName}</td>
      <td style="text-align: center;">${c.trainees}</td>
      <td style="text-align: center;">${creditBadge}</td>
      <td style="font-size: 0.8rem; max-width: 300px;">${currentLang === 'th' ? c.outcomesTh : c.outcomesEn}</td>
    `;
    tbody.appendChild(tr);
  });
}

// Helper: Faculty Names Mapping
function getFacultyName(code) {
  const facKey = `fac-${code}`;
  if (dictionary[currentLang][facKey]) {
    return dictionary[currentLang][facKey];
  }
  return code.toUpperCase();
}

// Language Switcher Toggle
function toggleLanguage() {
  currentLang = currentLang === 'th' ? 'en' : 'th';
  
  // Update toggle button labels
  const btn = document.getElementById('lang-toggle-btn');
  btn.querySelector('span').textContent = currentLang === 'th' ? 'EN' : 'TH';

  applyLanguage(currentLang);
  
  // Re-populate options (since district lists translate)
  populateFilterOptions();
  
  // Re-render components with translated databases
  updateMapFilters();
  renderWisdomGrid();
  renderProductGrid();
  renderCourseGrid();
  renderTrainingTable();
  closeMapPopover();
  updateLoginButtonUI();
}

// Translate DOM Nodes
function applyLanguage(lang) {
  document.documentElement.lang = lang;
  
  const elements = document.querySelectorAll('[data-key]');
  elements.forEach(el => {
    const key = el.getAttribute('data-key');
    if (dictionary[lang][key]) {
      el.textContent = dictionary[lang][key];
    }
  });

  // Dynamic titles and inputs
  document.getElementById('nav-title-main').textContent = lang === 'th' 
    ? "ศูนย์นวัตกรรมและเทคโนโลยีภูมิปัญญา"
    : "Wisdom & Innovation Center";
  document.getElementById('nav-title-sub').textContent = lang === 'th'
    ? "มหาวิทยาลัยราชภัฏบุรีรัมย์"
    : "Buriram Rajabhat University";

  document.getElementById('hero-title').textContent = dictionary[lang]['hero-title'];
  document.getElementById('hero-subtitle').textContent = dictionary[lang]['hero-subtitle'];

  // Input Placeholders
  const mapSearch = document.getElementById('map-search-query');
  if (mapSearch) mapSearch.placeholder = lang === 'th' ? "ระบุภูมิปัญญา ชุมชน หรือชื่อผู้พัฒนา..." : "Search wisdom, communities, or researchers...";
  
  const wSearch = document.getElementById('wisdom-search');
  if (wSearch) wSearch.placeholder = lang === 'th' ? "ค้นหาภูมิปัญญา ปราชญ์ชุมชน หรือคณะวิจัย..." : "Search wisdom, masters, or research groups...";

  const pSearch = document.getElementById('product-search');
  if (pSearch) pSearch.placeholder = lang === 'th' ? "ค้นหาผลิตภัณฑ์ ชุมชน วัตถุดิบ..." : "Search premium products, ingredients...";
}

// Theme Switcher Toggle (BRU Light -> BRU Navy Dark -> Heritage Purple/Gold -> BRU Light)
function toggleTheme() {
  if (currentTheme === 'default') {
    currentTheme = 'dark';
  } else if (currentTheme === 'dark') {
    currentTheme = 'heritage';
  } else {
    currentTheme = 'default';
  }
  document.body.setAttribute('data-theme', currentTheme);
  
  // Log message to simulate visual confirmation
  console.log(`Theme toggled to: ${currentTheme}`);
}

// Toggle showing/hiding specific pin categories on legend click
function togglePinLegend(type) {
  activePinTypes[type] = !activePinTypes[type];
  
  // Update Legend visual state in UI
  const legendElement = document.getElementById(`legend-${type}`);
  if (legendElement) {
    if (activePinTypes[type]) {
      legendElement.classList.remove('inactive');
    } else {
      legendElement.classList.add('inactive');
    }
  }
  
  // Close any open popover since pins are changing
  closeMapPopover();
  
  // Refresh Map pins
  updateMapFilters();
}

// Toggle mobile slide-out filter drawer
function toggleMobileFilters() {
  const bar = document.getElementById('filters-container-bar');
  if (bar) {
    bar.classList.toggle('mobile-show');
  }
}

// Toggle mobile hamburger menu
function toggleMobileMenu() {
  const menu = document.getElementById('navigation-links-menu');
  const hamburgerBtn = document.getElementById('hamburger-toggle');
  if (menu) {
    menu.classList.toggle('mobile-open');
    
    // Change icon of hamburger to close (xmark) if open
    const icon = hamburgerBtn ? hamburgerBtn.querySelector('i') : null;
    if (icon) {
      if (menu.classList.contains('mobile-open')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    }
  }
}

// User Role Simulator
function changeUserRole(role) {
  currentUserRole = role;
  document.body.setAttribute('data-role', role);
  
  // Sync the login modal role dropdown selection
  const loginSelect = document.getElementById('login-role-select');
  if (loginSelect && loginSelect.value !== role) {
    loginSelect.value = role;
  }
  
  // Update button labels & styles
  updateLoginButtonUI();
  
  // Close any open entry panels
  document.getElementById('wisdom-form').style.display = 'none';
  document.getElementById('product-form').style.display = 'none';
  document.getElementById('course-form').style.display = 'none';
}

// Updates the Login button text & icon based on current role
function updateLoginButtonUI() {
  const isTh = currentLang === 'th';
  let roleText = '';
  let iconClass = 'fa-solid fa-right-to-bracket';
  
  if (currentUserRole === 'user') {
    roleText = isTh ? 'เข้าสู่ระบบ' : 'Login';
  } else if (currentUserRole === 'writer') {
    roleText = isTh ? 'สิทธิ์: บันทึกข้อมูล' : 'Role: Staff';
    iconClass = 'fa-solid fa-user-pen';
  } else if (currentUserRole === 'admin') {
    roleText = isTh ? 'สิทธิ์: ผู้ดูแลระบบ' : 'Role: Admin';
    iconClass = 'fa-solid fa-user-shield';
  }
  
  // Desktop Button
  const btnDesktop = document.getElementById('login-btn-desktop');
  if (btnDesktop) {
    const icon = btnDesktop.querySelector('i');
    const label = btnDesktop.querySelector('span');
    if (icon) icon.className = iconClass;
    if (label) {
      label.textContent = roleText;
      label.removeAttribute('data-key');
    }
    // Highlight if not guest
    if (currentUserRole !== 'user') {
      btnDesktop.style.borderColor = 'var(--accent-color)';
      btnDesktop.style.color = 'var(--accent-color)';
    } else {
      btnDesktop.style.borderColor = '';
      btnDesktop.style.color = '';
    }
  }

  // Mobile Button
  const btnMobile = document.getElementById('login-btn-mobile');
  if (btnMobile) {
    const icon = btnMobile.querySelector('i');
    const label = btnMobile.querySelector('span');
    if (icon) icon.className = iconClass;
    if (label) {
      label.textContent = roleText;
      label.removeAttribute('data-key');
    }
    if (currentUserRole !== 'user') {
      btnMobile.style.borderColor = 'var(--accent-color)';
      btnMobile.style.color = 'var(--accent-color)';
    } else {
      btnMobile.style.borderColor = '';
      btnMobile.style.color = '';
    }
  }
}

// Modal open/close and submit functions
function openLoginModal() {
  const modal = document.getElementById('login-modal');
  if (modal) {
    modal.style.display = 'flex';
    const loginSelect = document.getElementById('login-role-select');
    if (loginSelect) {
      loginSelect.value = currentUserRole;
    }
  }
}

function closeLoginModal() {
  const modal = document.getElementById('login-modal');
  if (modal) {
    modal.style.display = 'none';
  }
}

function handleLoginSubmit(event) {
  event.preventDefault();
  const selectedRole = document.getElementById('login-role-select').value;
  changeUserRole(selectedRole);
  closeLoginModal();
  
  // Show successful login toast
  const roleNames = {
    'user': currentLang === 'th' ? 'ผู้ใช้ทั่วไป (Guest)' : 'Guest User',
    'writer': currentLang === 'th' ? 'ผู้บันทึกข้อมูล (Faculty Staff)' : 'Faculty Staff',
    'admin': currentLang === 'th' ? 'ผู้ดูแลระบบ (Admin)' : 'Administrator'
  };
  
  const msg = currentLang === 'th'
    ? `เข้าสู่ระบบสำเร็จในฐานะ ${roleNames[selectedRole]}!`
    : `Logged in successfully as ${roleNames[selectedRole]}!`;
  
  showToast(msg);
}

// Toast Notification
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--success-color);"></i> <span>${message}</span>`;
  
  container.appendChild(toast);
  
  // Trigger entry animation
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);
  
  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// Toggle Add-Forms (Permission Specific)
function toggleDataEntryForm(formId) {
  const form = document.getElementById(formId);
  form.style.display = form.style.display === 'none' ? 'block' : 'none';
}

// Append new local wisdom record (Interactive Mock)
function addNewWisdom(event) {
  event.preventDefault();
  
  const titleTh = document.getElementById('w-title-th').value;
  const titleEn = document.getElementById('w-title-en').value;
  const taxonomyType = document.getElementById('w-taxonomy').value;
  const descriptionTh = document.getElementById('w-desc').value;
  const descriptionEn = descriptionTh; // Mirror for mock
  const districtId = document.getElementById('w-district').value;
  const sageNameTh = document.getElementById('w-sage').value;
  const sageNameEn = sageNameTh;
  const facultyCode = document.getElementById('w-faculty').value;
  const fiscalYear = document.getElementById('w-year').value;

  const newItem = {
    id: `w_${mockWisdoms.length + 1}`,
    titleTh,
    titleEn,
    taxonomyType,
    descriptionTh,
    descriptionEn,
    districtId,
    sageNameTh,
    sageNameEn,
    facultyCode,
    fiscalYear,
    icon: taxonomyType === 'weaving' ? 'fa-shirt' : taxonomyType === 'basketry' ? 'fa-basket-shopping' : 'fa-leaf'
  };

  mockWisdoms.unshift(newItem); // Add to beginning of database
  
  // Re-render
  renderWisdomGrid();
  updateMapFilters();
  toggleDataEntryForm('wisdom-form');
  alert(currentLang === 'th' ? "บันทึกข้อมูลภูมิปัญญาใหม่สำเร็จ!" : "New local wisdom record saved successfully!");
  event.target.reset();
}

// Append new product record (Interactive Mock)
function addNewProduct(event) {
  event.preventDefault();

  const productNameTh = document.getElementById('p-title-th').value;
  const productNameEn = document.getElementById('p-title-en').value;
  const facultyCode = document.getElementById('p-faculty').value;
  const storyTextTh = document.getElementById('p-story').value;
  const storyTextEn = storyTextTh;
  const keyIngredientsTh = document.getElementById('p-ingredients').value;
  const keyIngredientsEn = keyIngredientsTh;
  const districtId = document.getElementById('p-district').value;
  const researchTeamTh = document.getElementById('p-researcher').value;
  const researchTeamEn = researchTeamTh;
  const standardsTh = document.getElementById('p-standards').value || "มผช.";
  const standardsEn = standardsTh;

  const newItem = {
    id: `p_${mockProducts.length + 1}`,
    productNameTh,
    productNameEn,
    storyTextTh,
    storyTextEn,
    keyIngredientsTh,
    keyIngredientsEn,
    standardsTh,
    standardsEn,
    researchTeamTh,
    researchTeamEn,
    facultyCode,
    districtId,
    year: "2568",
    icon: "fa-box-archive"
  };

  mockProducts.unshift(newItem);
  
  renderProductGrid();
  updateMapFilters();
  toggleDataEntryForm('product-form');
  alert(currentLang === 'th' ? "บันทึกผลิตภัณฑ์ใหม่สำเร็จ!" : "New premium product saved successfully!");
  event.target.reset();
}

// Append new course record (Interactive Mock)
function addNewCourse(event) {
  event.preventDefault();

  const courseNameTh = document.getElementById('c-title-th').value;
  const courseNameEn = document.getElementById('c-title-en').value;
  const facultyCode = document.getElementById('c-faculty').value;
  const outcomesTh = document.getElementById('c-target').value;
  const outcomesEn = outcomesTh;
  const districtId = document.getElementById('c-district').value;
  const hours = parseInt(document.getElementById('c-hours').value) || 30;
  const trainees = parseInt(document.getElementById('c-trainees').value) || 25;

  const newItem = {
    id: `c_${mockCourses.length + 1}`,
    courseNameTh,
    courseNameEn,
    facultyCode,
    districtId,
    hours,
    trainees,
    creditStatus: true,
    outcomesTh,
    outcomesEn,
    icon: "fa-graduation-cap"
  };

  mockCourses.unshift(newItem);
  
  renderCourseGrid();
  renderTrainingTable();
  updateMapFilters();
  toggleDataEntryForm('course-form');
  alert(currentLang === 'th' ? "บันทึกข้อมูลหลักสูตรใหม่สำเร็จ!" : "New short course saved successfully!");
  event.target.reset();
}

// API Playground Simulator
function triggerApiCall() {
  const endpoint = document.getElementById('api-endpoint-selector').value;
  testApiEndpoint(endpoint);
}

function testApiEndpoint(endpoint) {
  const responseBox = document.getElementById('api-response-body');
  responseBox.textContent = currentLang === 'th' ? "กำลังเชื่อมต่อกับระบบเครือข่ายกลาง..." : "Connecting to network registrar...";

  setTimeout(() => {
    let mockResponse = {};

    if (endpoint === '/api/wisdoms?district=na_pho') {
      const naPhoWisdoms = mockWisdoms.filter(w => w.districtId === 'na_pho');
      mockResponse = {
        status: "success",
        timestamp: new Date().toISOString(),
        requestPath: endpoint,
        resultsCount: naPhoWisdoms.length,
        data: naPhoWisdoms.map(w => ({
          id: w.id,
          wisdomName: w.titleTh,
          sage: w.sageNameTh,
          faculty: w.facultyCode.toUpperCase(),
          year: w.fiscalYear
        }))
      };
    } else if (endpoint === '/api/products/premium') {
      mockResponse = {
        status: "success",
        timestamp: new Date().toISOString(),
        requestPath: endpoint,
        resultsCount: mockProducts.length,
        data: mockProducts.slice(0, 3).map(p => ({
          productId: p.id,
          name: p.productNameTh,
          researcher: p.researchTeamTh,
          standards: p.standardsTh,
          originDistrict: p.districtId
        })),
        note: "Showing top 3 items for preview"
      };
    } else if (endpoint === '/api/registrar/sync') {
      const totalTrainees = mockCourses.reduce((sum, c) => sum + c.trainees, 0);
      mockResponse = {
        status: "sync_complete",
        timestamp: new Date().toISOString(),
        connectedSystem: "BRU Academic Promotion & Registrar Central Database",
        synchronizedRecords: mockCourses.length,
        totalTraineesSyncedCount: totalTrainees,
        networkLatencyMs: 42,
        integrityHash: "sha256-e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
      };
    }

    responseBox.textContent = JSON.stringify(mockResponse, null, 2);
  }, 600);
}
