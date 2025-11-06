const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const pretty = n => n.toLocaleString('th-TH');
const rnd = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const shuffle = arr => {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]]
    }
    return arr
};

const baseQuestions = [
    // Level 1 questions
    { q: "พันธะไอออนิก (Ionic bond) เกิดจาก…", choices: ["การแบ่งปันอิเล็กตรอน", "การถ่ายโอนอิเล็กตรอน", "แรงวานเดอร์วาลส์", "แรงลอนดอน"], answer: 1, topic: "Ionic", level: 1, hint: "ลองนึกภาพการซื้อ-ขายแลกเปลี่ยนสินค้าแบบเด็ดขาด ไม่มีการแบ่งปัน" },
    { q: "พันธะโคเวเลนต์ (Covalent bond) คือ", choices: ["แลกเปลี่ยนอิเล็กตรอน", "แบ่งปันอิเล็กตรอน", "แรงดึงดูดระหว่างไอออน", "แรงดึงดูดระหว่างขั้วถาวร"], answer: 1, topic: "Covalent", level: 1, hint: "พันธะนี้เหมือนกับการที่เพื่อนสนิทแบ่งของเล่นกันเล่น" },
    { q: "ขั้วของพันธะโคเวเลนต์ขึ้นกับ", choices: ["จำนวนโปรตอน", "ความต่าง EN", "เลขมวล", "พลังงานไอออไนเซชัน"], answer: 1, topic: "Polarity", level: 1, hint: "ลองดูว่าอะตอมไหนดึงดูด 'แรงกว่า' กัน" },
    { q: "พันธะไฮโดรเจนพบเด่นชัดใน", choices: ["NaCl", "H2O", "CO2", "CH4"], answer: 1, topic: "H-bond", level: 1, hint: "โมเลกุลนี้เป็นต้นเหตุที่ทำให้จมน้ำไม่ได้และเป็นสารสำคัญของสิ่งมีชีวิต" },
    { q: "โลหะให้/รับอิเล็กตรอนกับอโลหะเพื่อสร้าง", choices: ["ไอออนบวก/ลบ", "ไอโซโทป", "ไอโซเมอร์", "เรโซแนนซ์"], answer: 0, topic: "Ionic", level: 1, hint: "เมื่อธาตุหนึ่งมีแต่ให้ อีกธาตุมีแต่รับ พวกมันจะสร้างตัวตนใหม่ที่ตรงข้ามกัน" },
    { q: "สารใดมีพันธะโลหะ?", choices: ["NaCl", "H2S", "Fe", "CO2"], answer: 2, topic: "Bond type", level: 1, hint: "Fe = เหล็ก" },
    { q: "การแตกตัวของสารประกอบไอออนิกเรียกว่าอะไร?", choices: ["การหลอมเหลว", "การระเหิด", "พลังงานพันธะ", "พลังงานแลตทิซ"], answer: 3, topic: "Ionic", level: 1, hint: "พลังงานที่ทำให้อะตอมในโครงสร้างผลึกแยกจากกัน" },
    { q: "โมเลกุลของก๊าซเฉื่อยมีการจัดเรียงอิเล็กตรอนอย่างไร?", choices: ["มีอิเล็กตรอนวงนอก 8 ตัว", "มีอิเล็กตรอนวงนอก 2 ตัว", "เป็นไปตามกฎออกเทต", "ถูกทุกข้อ"], answer: 3, topic: "Noble Gas", level: 1, hint: "ก๊าซเฉื่อยส่วนใหญ่เสถียรเพราะมีอิเล็กตรอนวงนอกเต็ม" },
    { q: "สารประกอบใดมีพันธะโคเวเลนต์?", choices: ["KCl", "HBr", "CaF2", "LiCl"], answer: 1, topic: "Covalent", level: 1, hint: "พันธะที่เกิดจากอโลหะกับอโลหะ" },
    { q: "โมเลกุลใดไม่มีขั้ว?", choices: ["NH3", "H2O", "CO2", "HCl"], answer: 2, topic: "Polarity", level: 1, hint: "รูปร่างโมเลกุลสมมาตร ทำให้โมเมนต์หักล้างกันหมด" },
    { q: "ธาตุที่มีค่า EN สูงที่สุดคือ?", choices: ["O", "N", "F", "Cl"], answer: 2, topic: "EN", level: 1, hint: "ธาตุที่อยู่บนสุดขวาของตารางธาตุ (ยกเว้นก๊าซเฉื่อย)" },
    { q: "สารที่อยู่ในรูปโครงผลึกร่างตาข่ายมีจุดเดือดสูงที่สุดคือ?", choices: ["NaCl", "SiO2", "CH4", "H2"], answer: 1, topic: "Structure", level: 1, hint: "เป็นสารที่มีโครงสร้างขนาดใหญ่และแข็งแรงมาก" },
    { q: "พันธะซิกมา (σ-bond) คือ", choices: ["พันธะเดี่ยว", "พันธะที่คู่", "พันธะที่สาม", "พันธะที่ไม่มีในโมเลกุล"], answer: 0, topic: "Hybridization", level: 1, hint: "ทุกพันธะเดี่ยวคือพันธะนี้" },
    { q: "ข้อใดเป็นพันธะภายในโมเลกุลทั้งหมด?", choices: ["พันธะโคเวเลนต์, พันธะไฮโดรเจน", "พันธะไอออนิก, พันธะโลหะ", "พันธะโคเวเลนต์, พันธะไอออนิก", "แรงลอนดอน, แรงระหว่างขั้ว"], answer: 2, topic: "Bond type", level: 1, hint: "ต้องเป็นแรงที่ยึดอะตอมเข้าด้วยกันเป็นโมเลกุล" },
    { q: "การละลายของ NaCl ในน้ำเกิดจากแรงใด?", choices: ["พันธะไฮโดรเจน", "แรงไอออน-ไดโพล", "แรงไดโพล-ไดโพล", "แรงลอนดอน"], answer: 1, topic: "IMF", level: 1, hint: "เกิดจากแรงดึงดูดระหว่างไอออนของเกลือกับโมเลกุลน้ำ" },

    // Level 2 questions
    { q: "พันธะโลหะ (Metallic bond) อธิบายได้ว่า", choices: ["ทะเลอิเล็กตรอนล้อมไอออนโลหะบวก", "การแบ่งปันอิเล็กตรอนแบบเจาะจง", "แรงระหว่างขั้วถาวร", "แรงลอนดอนชั่วขณะ"], answer: 0, topic: "Metallic", level: 2, hint: "ลองนึกถึงฝูงปลาอิเล็กตรอนที่ว่ายวนอยู่รอบๆ โขดหินไอออน" },
    { q: "โมเลกุลใดมีโมเมนต์ไดโพลเป็นศูนย์?", choices: ["H2O", "NH3", "CO2", "HF"], answer: 2, topic: "Geometry", level: 2, hint: "โมเลกุลนี้ดูสมมาตรมาก เหมือนไม้บรรทัดตรงๆ" },
    { q: "ระยะพันธะสั้นลงเมื่อ", choices: ["ลำดับพันธะสูงขึ้น", "ลำดับพันธะต่ำลง", "อะตอมใหญ่ขึ้น", "มีอิเล็กตรอนคู่โดดเดี่ยวมากขึ้น"], answer: 0, topic: "Bond order", level: 2, hint: "พันธะสามสั้นกว่าพันธะคู่ ซึ่งสั้นกว่าพันธะเดี่ยว" },
    { q: "แรงลอนดอน (London dispersion) เกี่ยวข้องกับ", choices: ["ไอออน", "ขั้วถาวร", "ไดโพลชั่วขณะ", "ไฮโดรเจน"], answer: 2, topic: "IMF", level: 2, hint: "แรงนี้เป็นแรงที่อ่อนแอที่สุด เกิดจากความบังเอิญ" },
    { q: "สารใดจุดเดือดสูงจากพันธะไฮโดรเจน", choices: ["H2S", "H2Se", "H2Te", "H2O"], answer: 3, topic: "H-bond", level: 2, hint: "สารที่คนดื่มกันบ่อยๆ" },
    { q: "ก๊าซเฉื่อย (Noble gas) มีพันธะประเภทใด?", choices: ["ไม่มีพันธะ", "ไอออนิก", "โคเวเลนต์", "พันธะโลหะ"], answer: 0, topic: "Bond type", level: 3, hint: "มันเป็นพวกที่ชอบอยู่คนเดียว ไม่ผูกมัดกับใคร" },
    { q: "พลังงานแลตทิซ (Lattice Energy) เป็นการวัดความแข็งแรงของพันธะใด?", choices: ["พันธะโคเวเลนต์", "พันธะไอออนิก", "พันธะโลหะ", "พันธะไฮโดรเจน"], answer: 1, topic: "Lattice", level: 3, hint: "เกี่ยวข้องกับการแตกตัวของเกลือแกง" },
    { q: "คาร์บอนไดออกไซด์ (CO2) มีรูปร่างโมเลกุลแบบใด?", choices: ["สามเหลี่ยมแบนราบ", "เชิงเส้น", "รูปตัว V", "พีระมิดฐานสามเหลี่ยม"], answer: 1, topic: "Geometry", level: 3, hint: "เป็นก๊าซที่เราหายใจออก รูปร่างจึงต้องเป็นแบบเรียบๆ ไม่ซับซ้อน" },
    { q: "แรงดึงดูดระหว่างขั้ว (Dipole-dipole force) พบในสารใด?", choices: ["CH4", "H2", "HCl", "N2"], answer: 2, topic: "IMF", level: 2, hint: "โมเลกุลนี้มีสองขั้วชัดเจน เหมือนขั้วแม่เหล็ก" },
    { q: "พันธะคู่ (Double bond) ประกอบด้วยพันธะซิกมาและไพร์กี่พันธะ?", choices: ["1 ซิกมา, 1 ไพร์", "2 ซิกมา, 1 ไพร์", "1 ซิกมา, 2 ไพร์", "2 ซิกมา, 2 ไพร์"], answer: 0, topic: "Hybridization", level: 4, hint: "พันธะแรกเป็นซิกมาเสมอ" },
    { q: "การผสมพันธุ์ออร์บิทัล (Hybridization) แบบ sp3 มีรูปร่างโมเลกุลแบบใด?", choices: ["เชิงเส้น", "สามเหลี่ยมแบนราบ", "ทรงสี่หน้า", "พีระมิดฐานสามเหลี่ยม"], answer: 2, topic: "Hybridization", level: 4, hint: "4 กลุ่มอิเล็กตรอนรอบอะตอมกลาง" },
    { q: "สารประกอบใดมีพันธะโลหะ?", choices: ["NaCl", "H2S", "Fe", "CO2"], answer: 2, topic: "Bond type", level: 1, hint: "Fe = เหล็ก" },
    { q: "พลังงานพันธะ (Bond Energy) คือพลังงานที่ใช้เพื่อ?", choices: ["สร้างพันธะ", "สลายพันธะ", "ทำให้สารเป็นไอออน", "ทำให้สารเป็นของแข็ง"], answer: 1, topic: "Bond", level: 2, hint: "ใช้เพื่อทำลายแรงยึดเหนี่ยวระหว่างอะตอม" },
    { q: "รูปร่างโมเลกุลของ NH3 คือ?", choices: ["สามเหลี่ยมแบนราบ", "ทรงสี่หน้า", "เชิงเส้น", "พีระมิดฐานสามเหลี่ยม"], answer: 3, topic: "Geometry", level: 2, hint: "อะตอม N มีอิเล็กตรอนคู่โดดเดี่ยว 1 คู่" },
    { q: "สารใดมีพันธะไฮโดรเจนระหว่างโมเลกุล?", choices: ["CH4", "C2H6", "CH3OH", "H2S"], answer: 2, topic: "H-bond", level: 2, hint: "โมเลกุลนี้มีหมู่ OH ซึ่งมีพันธะไฮโดรเจน" },
];

const advancedQuestions = [
    // Level 3 questions
    { q: "โมเลกุลของ $BF_3$ มีรูปร่างแบบใด?", choices: ["เชิงเส้น", "สามเหลี่ยมแบนราบ", "พีระมิดฐานสามเหลี่ยม", "ทรงสี่หน้า"], answer: 1, topic: "Structure", level: 3, hint: "อะตอมกลาง B มี 3 กลุ่มอิเล็กตรอนและไม่มีคู่โดดเดี่ยว" },
    { q: "โมเลกุลของ $CH_4$ มีรูปร่างแบบใด?", choices: ["ทรงสี่หน้า", "พีระมิดฐานสามเหลี่ยม", "รูปตัว V", "สามเหลี่ยมแบนราบ"], answer: 0, topic: "Structure", level: 3, hint: "อะตอมกลาง C มี 4 กลุ่มอิเล็กตรอนและไม่มีคู่โดดเดี่ยว" },
    { q: "ในโมเลกุลของ $H_2O$ มุมพันธะมีค่าประมาณเท่าใด?", choices: ["$180^\circ$", "$120^\circ$", "$109.5^\circ$", "$104.5^\circ$"], answer: 3, topic: "Structure", level: 3, hint: "อะตอมกลาง O มีอิเล็กตรอนคู่โดดเดี่ยว 2 คู่" },
    { q: "สารใดมีโครงสร้างแบบไอออนิก?", choices: ["$CO_2$", "$NaCl$", "$CH_4$", "$H_2O$"], answer: 1, topic: "Structure", level: 3, hint: "สารประกอบที่เกิดจากโลหะกับอโลหะ" },
    { q: "พันธะระหว่างโมเลกุลที่แข็งแรงที่สุดคือ?", choices: ["พันธะไฮโดรเจน", "แรงดึงดูดระหว่างขั้ว", "แรงลอนดอน", "พันธะโคเวเลนต์"], answer: 0, topic: "IMF", level: 3, hint: "พบในโมเลกุลที่มี H จับกับ F, O, N" },
    { q: "การผสมออร์บิทัล (Hybridization) แบบ sp2 พบในโมเลกุลใด?", choices: ["$CH_4$", "$NH_3$", "$BF_3$", "$CO_2$"], answer: 2, topic: "Hybridization", level: 3, hint: "รูปร่างโมเลกุลเป็นสามเหลี่ยมแบนราบ" },
    { q: "จำนวนอิเล็กตรอนคู่โดดเดี่ยว (Lone pairs) บนอะตอมกลางของโมเลกุล $NH_3$ คือ?", choices: ["0", "1", "2", "3"], answer: 1, topic: "Structure", level: 3, hint: "ไนโตรเจนมีเวเลนซ์อิเล็กตรอน 5 ตัว และสร้าง 3 พันธะ" },
    { q: "รูปร่างโมเลกุลของ $PCl_5$ คือ?", choices: ["ทรงสี่หน้า", "พีระมิดคู่ฐานสามเหลี่ยม", "สามเหลี่ยมแบนราบ", "เชิงเส้น"], answer: 1, topic: "Structure", level: 4, hint: "ฟอสฟอรัสมีอิเล็กตรอนรอบอะตอมกลาง 5 กลุ่ม" },
    { q: "มุมพันธะของโมเลกุล $BeCl_2$ คือ?", choices: ["$104.5^\circ$", "$109.5^\circ$", "$120^\circ$", "$180^\circ$"], answer: 3, topic: "Structure", level: 4, hint: "อะตอมกลางมี 2 กลุ่มอิเล็กตรอนและไม่มีคู่โดดเดี่ยว" },
];

const elements = [
    { sym: "H", en: 2.20, valence: 1, lonePairs: 0, color: "#92a8d1" }, { sym: "C", en: 2.55, valence: 4, lonePairs: 0, color: "#323232" }, { sym: "N", en: 3.04, valence: 3, lonePairs: 1, color: "#1b998b" }, { sym: "O", en: 3.44, valence: 2, lonePairs: 2, color: "#ffc288" }, { sym: "F", en: 3.98, valence: 1, lonePairs: 3, color: "#ff6f69" }, { sym: "Cl", en: 3.16, valence: 1, lonePairs: 3, color: "#c6b4ce" }, { sym: "S", en: 2.58, valence: 2, lonePairs: 2, color: "#b9e28c" }, { sym: "P", en: 2.19, valence: 3, lonePairs: 1, color: "#f7d794" }, { sym: "Si", en: 1.90, valence: 4, lonePairs: 0, color: "#b3cde0" }, { sym: "B", en: 2.04, valence: 3, lonePairs: 0, color: "#f9e0a2" }
];

function genENQuestions() {
    const out = [];
    const buckets = {
        "ไอออนิก": [],
        "โคเวเลนต์มีขั้ว": [],
        "โคเวเลนต์ไม่มีขั้ว": []
    };

    for (let i = 0; i < elements.length; i++) {
        for (let j = i + 1; j < elements.length; j++) {
            const a = elements[i], b = elements[j];
            const diff = Math.abs(a.en - b.en);

            let kind = diff > 1.7 ? "ไอออนิก"
                : diff > 0.9 ? "โคเวเลนต์มีขั้ว"
                    : diff > 0.2 ? "โคเวเลนต์มีขั้ว"
                        : "โคเวเลนต์ไม่มีขั้ว";

            let level = diff > 1.7 ? 3 :
                diff > 0.9 ? 3 :
                    diff > 0.2 ? 2 : 1;

            buckets[kind].push({
                q: `หากจับคู่ ${a.sym}-${b.sym} ความต่าง EN ≈ ${diff.toFixed(2)} แนวโน้มพันธะคืออะไร?`,
                choices: ["ไอออนิก", "โคเวเลนต์มีขั้ว", "โคเวเลนต์ไม่มีขั้ว", "โลหะ"],
                answer: ["ไอออนิก", "โคเวเลนต์มีขั้ว", "โคเวเลนต์ไม่มีขั้ว"].indexOf(kind),
                topic: "EN",
                level,
                hint: "อิงความต่าง EN"
            });
        }
    }

    function pickSome(arr, n) {
        return arr.sort(() => Math.random() - 0.5).slice(0, n);
    }

    out.push(...pickSome(buckets["ไอออนิก"], 10));
    out.push(...pickSome(buckets["โคเวเลนต์มีขั้ว"], 10));
    out.push(...pickSome(buckets["โคเวเลนต์ไม่มีขั้ว"], 10));
    return out;
}


const autoQuestions = genENQuestions();
const allQuestions = shuffle(baseQuestions.concat(autoQuestions).concat(advancedQuestions));
const achievements = [
    { id: 'first_blood', name: 'First Blood', description: 'ตอบคำถามข้อแรกถูก', condition: state => state.correct >= 1 },
    { id: 'streak_5', name: 'Hot Streak', description: 'ตอบถูกต่อเนื่อง 5 ข้อ', condition: state => state.bestStreak >= 5 },
    { id: 'time_master', name: 'Time Master', description: 'จบเกมด้วยคะแนนเกิน 10,000', condition: state => state.score >= 10000 },
    { id: 'perfect_round', name: 'Perfect Round', description: 'ตอบถูก 10 ข้อติดกันโดยไม่ผิดเลย', condition: state => state.bestStreak >= 10 },
    { id: 'chem_wiz', name: 'Chem Wiz', description: 'ผ่านเลเวล 5', condition: state => state.level >= 5 },
];

const helpIntros = {
    '5050': 'ตัดตัวเลือกออก 2 ตัวที่ผิด ช่วยให้คุณมีโอกาสเลือกถูกมากขึ้น',
    'hint': 'ใบ้คำที่เกี่ยวข้องกับคำตอบ ช่วยให้คุณคิดออก',
    'freeze': 'หยุดเวลาชั่วคราว 5 วินาที ให้คุณมีเวลาคิดมากขึ้น',
    'skip': 'ข้ามคำถามนี้ไปเลย ถ้าคุณไม่แน่ใจ',
    'timeWarp': 'เพิ่มเวลา 10 วินาที ให้คุณมีเวลาคิดมากขึ้น',
    'pointMult': 'เพิ่มตัวคูณคะแนนเป็น 2 เท่าสำหรับคำถามถัดไป'
}

const KEY = {
    SETTINGS: 'cba_settings',
    LEADER: 'cba_leader',
    BEST: 'cba_best',
    ACHIEVEMENTS: 'cba_achievements',
    TUTORIAL: 'cba_tutorial'
};

const settings = (() => {
    const def = { music: 0.35, sfx: 0.8, theme: 'classic', startLevel: 1 };
    try {
        return Object.assign(def, JSON.parse(localStorage.getItem(KEY.SETTINGS) || '{}'));
    } catch {
        return def
    }
})();

document.body.classList.toggle('theme-sunset', settings.theme === 'sunset');
document.body.classList.toggle('theme-forest', settings.theme === 'forest');
const state = {
    running: false,
    paused: false,
    mode: 'quiz',
    level: settings.startLevel || 1,
    baseTime: 22,
    time: 0,
    timerId: null,
    index: 0,
    score: 0,
    mult: 1,
    streak: 0,
    bestStreak: 0,
    correct: 0,
    wrong: 0,
    lifelines: { '5050': 1, 'hint': 1, 'freeze': 1, 'skip': 1, 'timeWarp': 1, 'pointMult': 1 },
    answered: false,
    achievements: loadAchievements(),
    activePowerup: null,
    tutorialShown: loadTutorialState(),
    userId: localStorage.getItem('cba_user_id') || Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
};

async function syncAchievementsFromServer() {
    try {
        const userId = state.userId || localStorage.getItem('cba_user_id');
        if (!userId) return;
        const res = await fetch('api/get_achievements.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user_id: userId })
        });
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data)) {
            data.forEach(item => {
                const key = (typeof item === 'string') ? item : (item.key || item.achievement_key);
                if (key) state.achievements[key] = true;
            });
            saveAchievements();
            updateAchievementsUI();
        }
    } catch (err) {
        console.warn('syncAchievementsFromServer failed', err);
    }
}

localStorage.setItem('cba_user_id', state.userId);
syncAchievementsFromServer();

const getUI = () => {
    const uiElements = {
        wrap: $('.wrap'),
        startPanel: $('#startPanel'),
        modeSelectPanel: $('#modeSelectPanel'),
        startButtons: $('#startButtons'),
        gameGrid: $('#gameGrid'),
        btnPause: $('#btnPause'),
        btnResume: $('#btnResume'),
        btnBackToMenu: $('#btnBackToMenu'),
        btnSettings: $('#btnSettings'),
        btnHelp: $('#btnHelp'),
        btnReset: $('#btnReset'),
        startNow: $('#startNow'),
        startTimedQuiz: $('#startTimedQuiz'),
        startChapter3Quiz: $('#startChapter3Quiz'),
        pauseOverlay: $('#pauseOverlay'),
        quizModeUI: $('#quizModeUI'),
        qText: $('#qText'),
        qTopic: $('#qTopic'),
        qLevel: $('#qLevel'),
        qIndex: $('#qIndex'),
        qTotal: $('#qTotal'),
        answers: $('#answers'),
        time: $('#time'),
        timeBar: $('#timeBar'),
        score: $('#score'),
        streak: $('#streak'),
        mult: $('#mult'),
        level: $('#level'),
        remain: $('#remain'),
        correct: $('#correct'),
        wrong: $('#wrong'),
        best: $('#best'),
        log: $('#log'),
        ll5050: $('#ll5050'),
        llHint: $('#llHint'),
        llFreeze: $('#llFreeze'),
        llSkip: $('#llSkip'),
        llTimeWarp: $('#llTimeWarp'),
        llPointMult: $('#llPointMult'),
        dlgHelp: $('#dlgHelp'),
        dlgSettings: $('#dlgSettings'),
        dlgLeaderboard: $('#dlgLeaderboard'),
        dlgGameover: $('#dlgGameover'),
        finalSummary: $('#finalSummary'),
        finalScore: $('#finalScore'),
        finalTime: $('#finalTime'),
        finalBestStreak: $('#finalBestStreak'),
        finalCorrect: $('#finalCorrect'),
        finalWrong: $('#finalWrong'),
        playerName: $('#playerName'),
        saveScore: $('#saveScore'),
        playAgain: $('#playAgain'),
        leaderMini: $('#leaderMini'),
        dlgNextLevel: $('#dlgNextLevel'),
        nextLevelSummary: $('#nextLevelSummary'),
        levelScore: $('#levelScore'),
        levelBestStreak: $('#levelBestStreak'),
        levelCorrect: $('#levelCorrect'),
        btnContinue: $('#btnContinue'),
        btnEndGame: $('#btnEndGame'),
        comboMessage: $('#combo-message'),
        achievementsPanel: $('#achievements'),
        customAlertDialog: $('#customAlertDialog'),
        alertTitle: $('#alertTitle'),
        alertMessage: $('#alertMessage'),
        customConfirmDialog: $('#customConfirmDialog'),
        confirmTitle: $('#confirmTitle'),
        confirmMessage: $('#confirmMessage'),
        confirmCancel: $('#confirmCancel'),
        confirmOk: $('#confirmOk'),
    };
    return new Proxy(uiElements, {
        get: (target, name) => target[name] || document.getElementById(name)
    });
};
const ui = getUI();
(function attachNormalModeRedirect() {
    const trySelectors = [
        '#normalModeBtn',
        '.mode-normal',
        'button[data-mode="normal"]',
        'a.mode-normal',
        'a[href="#normal"]'
    ];

    for (const sel of trySelectors) {
        const el = document.querySelector(sel);
        if (el) {
            el.addEventListener('click', (ev) => {
                ev.preventDefault();
                window.location.href = 'tutorial.html';
            });
            return;
        }
    }

    let target = null;
    const byId = document.getElementById('startChapter3Quiz');
    if (byId && ((byId.innerText || byId.value || '').includes('ธรรมดา') || (byId.dataset && byId.dataset.mode === 'normal'))) {
        target = byId;
    } else {
        const candidates = Array.from(document.querySelectorAll('button, a, input[type="button"], label'));
        for (const el of candidates) {
            const text = (el.innerText || el.value || '').trim();
            if (!text) continue;
            if (text.includes('โหมดธรรมดา') || /\bธรรมดา\b/.test(text)) {
                if (!(/\bควิซ\b/.test(text) || /\bQuiz\b/.test(text))) {
                    target = el;
                    break;
                }
            }
        }
    }
    if (target) {
        try { target.removeAttribute && target.removeAttribute('onclick'); } catch (e) { }
        try { target.onclick = null; } catch (e) { }
        const clone = target.cloneNode(true);
        target.parentNode.replaceChild(clone, target);
        clone.addEventListener('click', ev => {
            ev.preventDefault();
            window.location.href = 'tutorial.html';
        });
    }
})();

document.getElementById("saveScore").addEventListener("click", async () => {
    const name = document.getElementById("playerName").value.trim() || "Player";
    const score = state.score;
    const correct = state.correct;
    const userId = state.userId;
    try {
        const res = await fetch("api/save_score.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user_id: userId, name, score, correct })
        });
        const data = await res.json();
        if (data.status === "success") {
            alert("บันทึกคะแนนเรียบร้อย!");
        } else {
            alert("ผิดพลาด: " + data.message);
        }
    } catch (err) {
        console.error(err);
        alert("เชื่อมต่อเซิร์ฟเวอร์ไม่ได้");
    }
});
async function loadLeaderboard() {
    try {
        const res = await fetch("api/get_leader.php");
        const data = await res.json();
        ui.leaderBoard.innerHTML = "";
        const header = document.createElement("div");
        header.className = "row header";
        header.innerHTML = `
                <span>อันดับ</span>
                <span>ชื่อผู้เล่น</span>
                <span>คะแนน</span>
                <span>วันที่</span>
            `;
        ui.leaderBoard.appendChild(header);

        data.forEach((row, idx) => {
            const div = document.createElement("div");
            div.className = "row";
            div.innerHTML = `
                    <span>${idx + 1}</span>
                    <span>${row.name}</span>
                    <span>${row.score}</span>
                    <span>${row.date}</span>
                `;
            ui.leaderBoard.appendChild(div);
        });
    } catch (err) {
        console.error(err);
        ui.leaderBoard.innerHTML = "<p>โหลดอันดับไม่สำเร็จ</p>";
    }
}

const audios = {
    bgm: $('#bgm'),
    sfxRight: $('#sfxRight'),
    sfxWrong: $('#sfxWrong'),
    sfxTick: $('#sfxTick'),
    sfxTimeWarp: $('#sfxTimeWarp'),
    sfxPowerup: $('#sfxPowerup'),
};

function playSfx(audioElement) {
    if (audioElement && settings.sfx > 0) {
        audioElement.volume = settings.sfx;
        audioElement.currentTime = 0;
        audioElement.play();
    }
}
function playBgm() {
    if (audios.bgm && settings.music > 0) {
        audios.bgm.volume = settings.music;
        audios.bgm.play();
    }
}

function stopBgm() {
    if (audios.bgm) {
        audios.bgm.pause();
    }
}

const isOnline = window.location.protocol.startsWith('http');
function getLocalLeaderboard() {
    try {
        return JSON.parse(localStorage.getItem(KEY.LEADER) || '[]');
    } catch {
        return []
    }
}

function saveLocalLeaderboard(data) {
    localStorage.setItem(KEY.LEADER, JSON.stringify(data));
}

async function saveOnlineLeaderboardEntry(name, score, correct) {
    if (!isOnline) {
        console.warn('Offline: Skipping online leaderboard save.');
        return;
    }

    try {
        const name = state.name || document.getElementById('playerName')?.value || 'Player';
        const score = state.score;
        const correct = state.correct || state.correct_answers || 0;
        const userId = state.userId || localStorage.getItem('userId') || null;
        let email = localStorage.getItem('email') || document.getElementById('email')?.value || '';
        if (!email) {
            email = window.prompt('กรุณาใส่อีเมลเพื่อบันทึกคะแนน (จะใช้เป็นบัญชีเดียวต่ออีเมล):', '');
            if (email) {
                localStorage.setItem('email', email);
            } else {
                log('⚠️ ยกเลิกการบันทึก: ต้องการอีเมลเพื่อบันทึกคะแนน');
                throw new Error('Email required for leaderboard');
            }
        }

        const payload = {
            name: name,
            score: score,
            userId: userId,
            correct_answers: correct,
            email: email
        };

        const response = await fetch('api/submit_score.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error('Server responded with an error');
        }
        const result = await response.json();
        if (result.status === 'success') {
            log(`🎉 บันทึกคะแนนออนไลน์สำเร็จ: ${name} ได้ ${score}`);
            updateLeaderboardUI();
        } else {
            console.error('API Error:', result.message);
            log(`⚠️ บันทึกคะแนนออนไลน์ไม่สำเร็จ: ${result.message}`);
        }
    } catch (error) {
        console.error('Failed to save score online:', error);
        log(`⚠️ บันทึกคะแนนออนไลน์ไม่สำเร็จ: ${error.message}`);
    }
}

async function getOnlineLeaderboard() {
    if (isOnline) {
        try {
            const response = await fetch('api/get_leaderboard.php');
            if (!response.ok) {
                throw new Error('Failed to fetch online leaderboard');
            }
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error fetching online leaderboard:', error);
            return getLocalLeaderboard();
        }
    } else {
        return getLocalLeaderboard();
    }
}

function saveLocalLeaderboardEntry(name, score, correct) {
    let leaderboard = getLocalLeaderboard();
    const existing = leaderboard.find(entry => entry.userId === state.userId);
    if (existing) {
        if (score > existing.score) {
            existing.score = score;
            existing.name = name;
            existing.date = new Date().toISOString();
            existing.correct = correct;
        }
    } else {
        leaderboard.push({
            userId: state.userId,
            name: name,
            score: score,
            date: new Date().toISOString(),
            correct: correct
        });
    }
    saveLocalLeaderboard(leaderboard);
    updateLeaderboardUI();
}

function saveSettings() {
    localStorage.setItem(KEY.SETTINGS, JSON.stringify(settings));
}

function saveBestScore(score) {
    if (score > (localStorage.getItem(KEY.BEST) || 0)) {
        localStorage.setItem(KEY.BEST, score);
        if (ui.best) ui.best.textContent = pretty(score);
    }
}

async function loadAchievements() {
    try {
        const userId = state.userId || localStorage.getItem('cba_user_id');
        if (userId) {
            try {
                const res = await fetch('api/get_achievements.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ user_id: userId })
                });
                if (res.ok) {
                    const data = await res.json();
                    const out = {};
                    if (Array.isArray(data)) {
                        data.forEach(item => {
                            const key = (typeof item === 'string') ? item : (item.key || item.achievement_key);
                            if (key) out[key] = true;
                        });
                        return out;
                    }
                }
            } catch (err) {
                console.warn('get_achievements fetch failed:', err);
            }
        }
        return JSON.parse(localStorage.getItem(KEY.ACHIEVEMENTS) || '{}');
    } catch (e) {
        return {};
    }
}

function saveAchievements() {
    localStorage.setItem(KEY.ACHIEVEMENTS, JSON.stringify(state.achievements));
}

function loadTutorialState() {
    try {
        return JSON.parse(localStorage.getItem(KEY.TUTORIAL) || '{}');
    } catch {
        return {}
    }
}

function saveTutorialState() {
    localStorage.setItem(KEY.TUTORIAL, JSON.stringify(state.tutorialShown));
}

async function checkAchievements() {
    for (const ach of achievements) {
        try {
            if (!state.achievements[ach.id] && ach.condition(state)) {
                state.achievements[ach.id] = true;
                log(`🏆 ปลดล็อกความสำเร็จ: ${ach.name}`);
                showAlertDialog('ปลดล็อกความสำเร็จ!', `คุณได้รับรางวัล "${ach.name}" แล้ว!`);
                saveAchievements();
                updateAchievementsUI();
                (async () => {
                    try {
                        const userId = state.userId || localStorage.getItem('cba_user_id');
                        if (!userId) return;
                        await fetch('api/save_achievement.php', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                user_id: userId,
                                achievement_key: ach.id,
                                name: ach.name
                            })
                        });
                    } catch (err) {
                        console.warn('Failed to save achievement to server:', err);
                    }
                })();
            }
        } catch (err) {
            console.error('checkAchievements error for', ach && ach.id, err);
        }
    }
}

async function updateLeaderboardUI() {
    const leaderboard = await getOnlineLeaderboard();
    if (ui.leaderMini) ui.leaderMini.innerHTML = '';
    if (ui.leaderBoard) ui.leaderBoard.innerHTML = '';

    const renderLeaderboard = (board, container) => {
        if (container) {
            const headerRow = document.createElement('div');
            headerRow.classList.add('row', 'header');
            headerRow.innerHTML = `<span>อันดับ</span><span>ชื่อ</span><span>คะแนน</span>`;
            container.appendChild(headerRow);
        }

        board.forEach((entry, i) => {
            const row = document.createElement('div');
            row.classList.add('row');
            const name = entry.nickname || entry.name || entry.user_name || 'Guest';
            const score = (entry.score !== null && entry.score !== undefined && !isNaN(entry.score)) ? pretty(entry.score) : 'N/A';
            const correct_answers = entry.correct_answers ? `(${entry.correct_answers} ข้อ)` : '';
            const date = entry.date ? new Date(entry.date).toLocaleDateString() : 'N/A';

            row.innerHTML = `<span>${i + 1}.</span><span>${name}</span><span>${score} ${correct_answers}</span>`;
            if (container) container.appendChild(row);
        });
    };

    if (ui.leaderMini) {
        renderLeaderboard(leaderboard.slice(0, 5), ui.leaderMini);
    }
    if (ui.leaderBoard) {
        renderLeaderboard(leaderboard, ui.leaderBoard);
    }
}

function updateAchievementsUI() {
    if (!ui.achievementsPanel) return;
    ui.achievementsPanel.innerHTML = '';
    achievements.forEach(ach => {
        const isUnlocked = state.achievements[ach.id];
        const item = document.createElement('div');
        item.classList.add('achievement-item');
        if (isUnlocked) {
            item.classList.add('unlocked');
        }
        item.innerHTML = `
                        <span>${isUnlocked ? '✅' : '🔒'}</span>
                        <div>
                            <strong>${ach.name}</strong>
                            <p class="muted">${ach.description}</p>
                        </div>
                    `;
        if (ui.achievementsPanel) ui.achievementsPanel.appendChild(item);
    });
}

function updateUI() {
    if (state.mode === 'quiz') {
        if (ui.time) ui.time.textContent = state.time.toFixed(1);
        const timeRatio = (state.time / state.baseTime);
        if (ui.timeBar) {
            ui.timeBar.style.width = `${clamp(timeRatio, 0, 1) * 100}%`;
            if (timeRatio < 0.25 && timeRatio > 0.1) {
                ui.timeBar.classList.add('low-time');
            } else {
                ui.timeBar.classList.remove('low-time');
            }
        }
        if (ui.score) ui.score.textContent = pretty(state.score);
        if (ui.streak) {
            if (state.streak > 0) {
                ui.streak.classList.add('pop');
                ui.streak.addEventListener('animationend', () => ui.streak.classList.remove('pop'), { once: true });
            }
            ui.streak.textContent = state.streak;
        }
        if (ui.mult) ui.mult.textContent = `${state.mult.toFixed(2)}x`;
        if (ui.level) ui.level.textContent = state.level;
        const currentLevelQuestions = allQuestions.filter(q => q.level === state.level);
        if (ui.remain) ui.remain.textContent = currentLevelQuestions.length - state.index;
        if (ui.correct) ui.correct.textContent = state.correct;
        if (ui.wrong) ui.wrong.textContent = state.wrong;
        if (ui.ll5050) ui.ll5050.disabled = state.lifelines['5050'] <= 0;
        if (ui.llHint) ui.llHint.disabled = state.lifelines['hint'] <= 0;
        if (ui.llFreeze) ui.llFreeze.disabled = state.lifelines['freeze'] <= 0;
        if (ui.llSkip) ui.llSkip.disabled = state.lifelines['skip'] <= 0;
        if (ui.llTimeWarp) ui.llTimeWarp.disabled = state.lifelines['timeWarp'] <= 0;
        if (ui.llPointMult) ui.llPointMult.disabled = state.lifelines['pointMult'] <= 0 || state.activePowerup === 'pointMult';
        if (state.activePowerup === 'pointMult') {
            if (ui.llPointMult) ui.llPointMult.classList.add('pulse');
        } else {
            if (ui.llPointMult) ui.llPointMult.classList.remove('pulse');
        }
    }
}

function showUI(mode) {
    if (ui.startPanel) ui.startPanel.style.display = 'none';
    if (ui.gameGrid) ui.gameGrid.style.display = 'grid';
    if (ui.btnPause) ui.btnPause.style.display = 'inline-block';
    if (ui.btnBackToMenu) ui.btnBackToMenu.style.display = 'inline-block';
    if (ui.startTimedQuiz) ui.startTimedQuiz.disabled = false;
    if (ui.quizModeUI) ui.quizModeUI.style.display = 'block';
    if ($('#quizHudDetails')) $('#quizHudDetails').style.display = 'block';
}

function showStartMenu() {
    clearInterval(state.timerId);
    state.running = false;
    state.paused = false;
    if (ui.startPanel) ui.startPanel.style.display = 'flex';
    if (ui.gameGrid) ui.gameGrid.style.display = 'none';
    if (ui.btnPause) ui.btnPause.style.display = 'none';
    if (ui.btnBackToMenu) ui.btnBackToMenu.style.display = 'none';
    if (ui.modeSelectPanel) ui.modeSelectPanel.style.display = 'flex';
    if (ui.startButtons) ui.startButtons.style.display = 'flex';
    updateLeaderboardUI();
    updateAchievementsUI();
    startFallingAnimation();
    stopBgm();
}

function newGame() {
    state.running = true;
    state.paused = false;
    state.time = state.baseTime;
    state.index = 0;
    state.score = 0;
    state.mult = 1;
    state.streak = 0;
    state.bestStreak = 0;
    state.correct = 0;
    state.wrong = 0;
    state.lifelines = { '5050': 1, 'hint': 1, 'freeze': 1, 'skip': 1, 'timeWarp': 1, 'pointMult': 1 };
    state.answered = false;
    state.activePowerup = null;
    if (ui.log) ui.log.innerHTML = '';
    showUI('quiz');
    nextQuizQuestion();
    playBgm();
    stopFallingAnimation();
}

function nextQuizQuestion() {
    state.answered = false;
    state.time = state.baseTime;
    const currentLevelQuestions = allQuestions.filter(q => q.level === state.level);
    if (state.index >= currentLevelQuestions.length) {
        showNextLevelModal();
        return;
    }

    const currentQ = currentLevelQuestions[state.index];
    if (ui.qText) ui.qText.textContent = currentQ.q;
    if (ui.qTopic) ui.qTopic.textContent = currentQ.topic;
    if (ui.qLevel) ui.qLevel.textContent = state.level;
    if (ui.qIndex) ui.qIndex.textContent = state.index + 1;
    if (ui.qTotal) ui.qTotal.textContent = currentLevelQuestions.length;

    if (ui.answers) ui.answers.innerHTML = '';
    const shuffledChoices = shuffle([...currentQ.choices]);
    shuffledChoices.forEach((choice, i) => {
        const answerDiv = document.createElement('div');
        answerDiv.classList.add('answer');
        answerDiv.textContent = choice;
        answerDiv.dataset.index = currentQ.choices.indexOf(choice);
        answerDiv.addEventListener('click', (ev) => {
            if (answerDiv.classList.contains('eliminated')) return;
            handleAnswer(parseInt(answerDiv.dataset.index));
        });
        if (ui.answers) ui.answers.appendChild(answerDiv);
    });

    startTimer();
    updateUI();
}

function pauseGame() {
    if (!state.running || state.paused) return;
    state.paused = true;
    clearInterval(state.timerId);
    if (ui.pauseOverlay) ui.pauseOverlay.classList.add('active');
    stopBgm();
}

function resumeGame() {
    if (!state.running || !state.paused) return;
    state.paused = false;
    startTimer();
    if (ui.pauseOverlay) ui.pauseOverlay.classList.remove('active');
    playBgm();
}

function startTimer() {
    if (state.timerId) clearInterval(state.timerId);
    state.timerId = setInterval(() => {
        if (state.time > 0) {
            state.time -= 0.1;
            updateUI();
        } else {
            gameOver();
        }
    }, 100);
}

function log(text) {
    const p = document.createElement('p');
    p.textContent = `[${new Date().toLocaleTimeString()}] ${text}`;
    if (ui.log) ui.log.prepend(p);
}

function handleAnswer(choiceIndex) {
    if (state.answered) return;
    state.answered = true;
    const currentLevelQuestions = allQuestions.filter(q => q.level === state.level);
    const currentQ = currentLevelQuestions[state.index];
    const answerDiv = Array.from(ui.answers.children).find(el => parseInt(el.dataset.index) === choiceIndex);

    clearInterval(state.timerId);

    if (choiceIndex === currentQ.answer) {
        playSfx(audios.sfxRight);
        if (answerDiv) answerDiv.classList.add('correct');
        state.score += Math.floor(100 * state.mult);
        state.streak++;
        state.mult = 1 + (state.streak * 0.1);
        state.correct++;
        log(`✅ ถูกต้อง! "${currentQ.q}"`);
    } else {
        playSfx(audios.sfxWrong);
        if (answerDiv) answerDiv.classList.add('wrong');
        const correctDiv = Array.from(ui.answers.children).find(el => parseInt(el.dataset.index) === currentQ.answer);
        if (correctDiv) correctDiv.classList.add('correct');
        state.streak = 0;
        state.mult = 1;
        state.wrong++;
        log(`❌ ผิด! คำตอบคือ "${correctDiv ? correctDiv.textContent : ''}"`);
    }
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    updateUI();
    checkAchievements();

    if (state.activePowerup === 'pointMult') {
        state.mult = state.mult / 2;
        state.activePowerup = null;
        updateUI();
    }

    setTimeout(() => {
        state.index++;
        nextQuizQuestion();
    }, 1500);
}

function showNextLevelModal() {
    clearInterval(state.timerId);
    state.running = false;
    if (ui.nextLevelSummary) ui.nextLevelSummary.textContent = `คุณทำคะแนนได้ ${pretty(state.score)} คะแนน`;
    if (ui.levelScore) ui.levelScore.textContent = pretty(state.score);
    if (ui.levelBestStreak) ui.levelBestStreak.textContent = state.bestStreak;
    if (ui.levelCorrect) ui.levelCorrect.textContent = state.correct;
    if (ui.dlgNextLevel) ui.dlgNextLevel.showModal();
    pauseGame();
}

function continueNextLevel() {
    state.level++;
    state.index = 0;
    state.time = state.baseTime;
    state.running = true;
    state.answered = false;
    if (ui.dlgNextLevel) ui.dlgNextLevel.close();
    nextQuizQuestion();
    resumeGame();
}

function endGame() {
    if (ui.dlgNextLevel) ui.dlgNextLevel.close();
    gameOver();
}

function gameOver() {
    clearInterval(state.timerId);
    state.running = false;
    showGameoverModal();
    stopBgm();
}

function showGameoverModal() {
    const summary = `คุณตอบถูก ${state.correct} ข้อ และผิด ${state.wrong} ข้อ`;
    if (ui.finalSummary) ui.finalSummary.textContent = summary;
    if (ui.finalScore) ui.finalScore.textContent = pretty(state.score);
    if (ui.finalTime) ui.finalTime.textContent = `${state.time.toFixed(1)}s`;
    if (ui.finalBestStreak) ui.finalBestStreak.textContent = state.bestStreak;
    if (ui.finalCorrect) ui.finalCorrect.textContent = state.correct;
    if (ui.finalWrong) ui.finalWrong.textContent = state.wrong;
    if (ui.dlgGameover) ui.dlgGameover.showModal();
    pauseGame();
}

function saveScore() {
    const playerName = ui.playerName.value.trim() || 'นิรนาม';
    if (playerName) {
        const scoreToSave = state.score;
        const correctAnswers = state.correct;
        saveOnlineLeaderboardEntry(playerName, scoreToSave, correctAnswers);
        if (ui.dlgGameover) ui.dlgGameover.close();
        showStartMenu();
    }
}

function handleLifeline(type) {
    if (state.lifelines[type] <= 0 || state.answered) {
        showAlertDialog('ไม่สามารถใช้ได้', 'คุณไม่มีตัวช่วยนี้เหลือแล้ว หรือกำลังอยู่ในระหว่างตอบคำถาม');
        return;
    }

    if (!state.tutorialShown[type]) {
        const introMessage = helpIntros[type];
        showAlertDialog(type, introMessage);
        state.tutorialShown[type] = true;
        saveTutorialState();
        return;
    }

    state.lifelines[type]--;
    playSfx(audios.sfxPowerup);
    log(`🌟 ใช้ตัวช่วย: ${type}`);

    const currentLevelQuestions = allQuestions.filter(q => q.level === state.level);
    const currentQ = currentLevelQuestions[state.index];
    switch (type) {
        case '5050':
            const wrongAnswers = Array.from(ui.answers.children)
                .filter(el => parseInt(el.dataset.index) !== currentQ.answer && !el.classList.contains('eliminated'));
            shuffle(wrongAnswers).slice(0, 2).forEach(el => {
                el.classList.add('eliminated');
                el.style.pointerEvents = 'none';
                el.style.opacity = '0.3';
                el.setAttribute('aria-disabled', 'true');
            });
            break;
        case 'hint':
            showAlertDialog('คำใบ้', currentQ.hint);
            break;
        case 'freeze':
            clearInterval(state.timerId);
            log('⏳ เวลาถูกหยุดชั่วคราว!');
            setTimeout(() => {
                startTimer();
                log('▶ เวลาเดินต่อแล้ว!');
            }, 5000);
            break;
        case 'skip':
            clearInterval(state.timerId);
            state.index++;
            nextQuizQuestion();
            break;
        case 'timeWarp':
            playSfx(audios.sfxTimeWarp);
            state.time += 10;
            if (state.time > state.baseTime) {
                state.time = state.baseTime;
            }
            updateUI();
            break;
        case 'pointMult':
            state.mult *= 2;
            state.activePowerup = 'pointMult';
            log('⚡ ตัวคูณคะแนน 2x ถูกเปิดใช้งานสำหรับคำถามถัดไป!');
            updateUI();
            break;
    }
    updateUI();
}

function showAlertDialog(title, message, isConfirm = false, onConfirm = null) {
    if (isConfirm && ui.customConfirmDialog) {
        if (ui.confirmTitle) ui.confirmTitle.textContent = title;
        if (ui.confirmMessage) ui.confirmMessage.textContent = message;
        const wasRunning = !!(state.running && !state.paused);
        if (wasRunning) pauseGame();

        ui.customConfirmDialog.showModal();
        const handleConfirm = () => {
            if (onConfirm) onConfirm();
            if (ui.customConfirmDialog) ui.customConfirmDialog.close();
            if (wasRunning) resumeGame();
        };

        const handleCancel = () => {
            if (ui.customConfirmDialog) ui.customConfirmDialog.close();
            if (wasRunning) resumeGame();
        };

        const confirmOkBtn = ui.customConfirmDialog ? ui.customConfirmDialog.querySelector('#confirmOk') : null;
        const confirmCancelBtn = ui.customConfirmDialog ? ui.customConfirmDialog.querySelector('#confirmCancel') : null;

        if (confirmOkBtn) {
            const oldConfirmOk = confirmOkBtn.cloneNode(true);
            confirmOkBtn.parentNode.replaceChild(oldConfirmOk, confirmOkBtn);
            oldConfirmOk.addEventListener('click', handleConfirm, { once: true });
        }

        if (confirmCancelBtn) {
            const oldConfirmCancel = confirmCancelBtn.cloneNode(true);
            confirmCancelBtn.parentNode.replaceChild(oldConfirmCancel, confirmCancelBtn);
            oldConfirmCancel.addEventListener('click', handleCancel, { once: true });
        }

    } else if (ui.customAlertDialog) {
        if (ui.alertTitle) ui.alertTitle.textContent = title;
        if (ui.alertMessage) ui.alertMessage.textContent = message;
        const wasRunning = !!(state.running && !state.paused);

        if (wasRunning) pauseGame();
        ui.customAlertDialog.showModal();

        const closeBtn = ui.customAlertDialog.querySelector('[data-close]');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                if (ui.customAlertDialog) ui.customAlertDialog.close();
                if (wasRunning) {
                    const remaining = (state && typeof state.time === 'number') ? state.time : 1;
                    if (remaining > 0) resumeGame();
                }
            }, { once: true });
        }
    }
}

function createFallingElement(content) {
    const el = document.createElement('div');
    el.classList.add('falling-element');
    el.textContent = content;
    el.style.left = `${Math.random() * 100}vw`;
    el.style.animationDuration = `${Math.random() * 5 + 5}s`;
    el.style.animationDelay = `${Math.random() * 5}s`;
    if (ui.startPanel) ui.startPanel.appendChild(el);

    el.addEventListener('animationend', () => el.remove());
    return el;
}

let fallingElementInterval;
let fallingElementCount = 0;
const maxFallingElements = 10;

function startFallingAnimation() {
    stopFallingAnimation();
    const elementsToFall = ['C', 'H', 'O', 'N', 'F', 'Cl', 'B', 'P'];
    fallingElementInterval = setInterval(() => {
        if (state.running || fallingElementCount >= maxFallingElements) return;
        const randomIndex = Math.floor(Math.random() * elementsToFall.length);
        const newElement = createFallingElement(elementsToFall[randomIndex]);
        fallingElementCount++;
        newElement.addEventListener('animationend', () => fallingElementCount--);
    }, 1000);
}

function stopFallingAnimation() {
    clearInterval(fallingElementInterval);
    $$('.falling-element').forEach(el => el.remove());
    fallingElementCount = 0;
}

window.addEventListener('load', () => {
    updateLeaderboardUI();
    updateAchievementsUI();
    startFallingAnimation();
    let isBgmPlayed = false;
    const firstInteractionHandler = () => {
        if (!isBgmPlayed) {
            playBgm();
            isBgmPlayed = true;
        }
    };

    if (ui.startNow) {
        ui.startNow.addEventListener('click', () => {
            firstInteractionHandler();
            state.mode = 'quiz';
            newGame();
            stopFallingAnimation();
        });
    }
    if (ui.startTimedQuiz) {
        ui.startTimedQuiz.addEventListener('click', () => {
            firstInteractionHandler();
            state.mode = 'quiz';
            newGame();
            stopFallingAnimation();
        });
    }

    if (ui.startChapter3Quiz) {
        ui.startChapter3Quiz.addEventListener('click', () => {
            window.location.href = 'chapter3.html';
        });
    }
    if (ui.btnPause) ui.btnPause.addEventListener('click', pauseGame);
    if (ui.btnResume) ui.btnResume.addEventListener('click', resumeGame);
    if (ui.btnBackToMenu) ui.btnBackToMenu.addEventListener('click', showStartMenu);
    if (ui.btnSettings) ui.btnSettings.addEventListener('click', () => {
        if (ui.dlgSettings) ui.dlgSettings.showModal();
        pauseGame();
    });
    if (ui.btnHelp) ui.btnHelp.addEventListener('click', () => {
        if (ui.dlgHelp) ui.dlgHelp.showModal();
        pauseGame();
    });
    if (ui.btnReset) ui.btnReset.addEventListener('click', () => {
        showAlertDialog(
            'ยืนยันการลบข้อมูล',
            'กลับไปใช้การตั้งค่าเริ่มต้น',
            true,
            () => {
                localStorage.clear();
                showAlertDialog('สำเร็จ', 'ข้อมูลถูกรีเซ็ตแล้ว กรุณารีเฟรชหน้าเว็บ');
                setTimeout(() => window.location.reload(), 2000);
            }
        );
    });

    if (ui.ll5050) ui.ll5050.addEventListener('click', () => handleLifeline('5050'));
    if (ui.llHint) ui.llHint.addEventListener('click', () => handleLifeline('hint'));
    if (ui.llFreeze) ui.llFreeze.addEventListener('click', () => handleLifeline('freeze'));
    if (ui.llSkip) ui.llSkip.addEventListener('click', () => handleLifeline('skip'));
    if (ui.llTimeWarp) ui.llTimeWarp.addEventListener('click', () => handleLifeline('timeWarp'));
    if (ui.llPointMult) ui.llPointMult.addEventListener('click', () => handleLifeline('pointMult'));
    if (ui.saveScore) ui.saveScore.addEventListener('click', saveScore);
    if (ui.playAgain) ui.playAgain.addEventListener('click', () => {
        if (ui.dlgGameover) ui.dlgGameover.close();
        showStartMenu();
    });
    if (ui.openLeaderboard) ui.openLeaderboard.addEventListener('click', () => {
        if (ui.dlgLeaderboard) ui.dlgLeaderboard.showModal();
        pauseGame();
    });

    if (ui.btnContinue) ui.btnContinue.addEventListener('click', continueNextLevel);
    if (ui.btnEndGame) ui.btnEndGame.addEventListener('click', endGame);

    $$('dialog button[data-close]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const dialog = e.target.closest('dialog');
            if (dialog) dialog.close();
            if (!state.running && !state.paused) {
            } else if (dialog && dialog.id !== 'customAlertDialog' && dialog.id !== 'customConfirmDialog') {
                resumeGame();
            }
        });
    });

    if (ui.volMusic) ui.volMusic.addEventListener('input', e => {
        settings.music = e.target.value;
        if (audios.bgm) audios.bgm.volume = settings.music;
        saveSettings();
    });
    if (ui.volSfx) ui.volSfx.addEventListener('input', e => {
        settings.sfx = e.target.value;
        saveSettings();
    });
    if (ui.theme) ui.theme.addEventListener('change', e => {
        settings.theme = e.target.value;
        document.body.classList.remove('theme-classic', 'theme-sunset', 'theme-forest');
        document.body.classList.add(`theme-${settings.theme}`);
        saveSettings();
    });
    if (ui.startLevel) ui.startLevel.addEventListener('change', e => {
        settings.startLevel = parseInt(e.target.value);
        saveSettings();
    });

    document.addEventListener('keydown', e => {
        if (state.mode !== 'quiz' || !state.running || state.paused) return;
        const key = e.key.toLowerCase();
        if (key >= '1' && key <= '4' && !state.answered) {
            const choiceIndex = parseInt(key) - 1;
            const targetAnswer = ui.answers.children[choiceIndex];
            if (targetAnswer) {
                handleAnswer(parseInt(targetAnswer.dataset.index));
            }
        } else if (key === 'p') {
            pauseGame();
        } else if (key === 'x') {
            handleLifeline('5050');
        } else if (key === 'h') {
            handleLifeline('hint');
        } else if (key === 'f') {
            handleLifeline('freeze');
        } else if (key === 's') {
            handleLifeline('skip');
        }
    });
});