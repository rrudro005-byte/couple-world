const games=[
["🧩","ধাঁধা","ধাঁধা চ্যালেঞ্জ","ইঙ্গিত শুনে উত্তর খুঁজে বের করো।"],
["💞","কাপল","একে অপরকে কতটা চেনো?","সঙ্গীর পছন্দ ও অভ্যাস অনুমান করো।"],
["❓","কুইজ","সাধারণ জ্ঞান কুইজ","নিজের জ্ঞান যাচাই করো।"],
["🧠","মজার","স্মৃতি পরীক্ষা","কত কিছু মনে রাখতে পারো দেখো।"],
["😂","কাপল","কে বেশি সম্ভবত?","দুজনের মধ্যে কাকে বেশি মানায়?"],
["💬","কাপল","সত্যি না মজার চ্যালেঞ্জ","হালকা মজার প্রশ্ন বেছে নাও।"],
["🔤","ধাঁধা","শব্দ খুঁজে বের করো","ইঙ্গিত থেকে সঠিক শব্দ বলো।"],
["🔢","ধাঁধা","সংখ্যার ধাঁধা","সংখ্যার ধারার পরের সংখ্যা বলো।"],
["❤️","কাপল","প্রথম পছন্দ","সঙ্গীর পছন্দ অনুমান করো।"],
["🎭","মজার","ইমোজি দিয়ে বোঝাও","ইমোজি দেখে শব্দ বা বাক্য ধরো।"],
["🗣️","কাপল","গল্প চালিয়ে যাও","একজন একটি লাইন, অন্যজন পরের লাইন বলো।"],
["🎯","মজার","দ্রুত উত্তর","ভাবার আগেই উত্তর দাও।"],
["🌍","কুইজ","বাংলাদেশ কুইজ","বাংলাদেশ সম্পর্কে জানো কতটা?"],
["🎬","কুইজ","সিনেমা ও গান","বিনোদন নিয়ে প্রশ্নের উত্তর দাও।"],
["🔎","ধাঁধা","কোনটি আলাদা?","দলের মধ্যে আলাদা জিনিসটি খুঁজে নাও।"],
["🧩","ধাঁধা","রহস্য সমাধান","ইঙ্গিত মিলিয়ে রহস্যের উত্তর দাও।"],
["🤔","কাপল","পছন্দের প্রশ্ন","সঙ্গীর পছন্দ অনুমান করো।"],
["📖","মজার","অসমাপ্ত গল্প","নিজের মতো করে গল্প শেষ করো।"],
["🧮","ধাঁধা","মাথার অঙ্ক","ছোট ছোট অঙ্ক সমাধান করো।"],
["🎲","মজার","এলোমেলো চ্যালেঞ্জ","একটি মজার কাজ বেছে নাও।"],
["💌","কাপল","প্রশংসার পালা","একে অপরের ভালো দিক বলো।"],
["🕵️","ধাঁধা","গোয়েন্দা খেলা","ইঙ্গিত দেখে রহস্যের সমাধান করো।"],
["🏆","কুইজ","সত্য না মিথ্যা","বাক্যটি সত্য না মিথ্যা বলো।"],
["🎨","মজার","কল্পনার খেলা","একটি বিষয় নিয়ে কল্পনা করো।"],
["🤝","কাপল","আমাদের মিল","দুজনের মিল খুঁজে বের করো।"],
["🎤","মজার","এক মিনিটের কথা","একটি বিষয় নিয়ে এক মিনিট বলো।"]
];
const questions={
"ধাঁধা চ্যালেঞ্জ":[["যার দাঁত আছে, কিন্তু কামড়াতে পারে না—সেটি কী?","চিরুনি"],["যতই শুকায়, ততই ভিজে—সেটি কী?","তোয়ালে"],["মাথা আছে, লেজ আছে, কিন্তু শরীর নেই—কী?","মুদ্রা"]],
"সাধারণ জ্ঞান কুইজ":[["বাংলাদেশের জাতীয় ফুল কোনটি?","শাপলা"],["বাংলাদেশের রাজধানী কী?","ঢাকা"],["বাংলাদেশের জাতীয় ফল কী?","কাঁঠাল"]],
"সংখ্যার ধাঁধা":[["২, ৪, ৮, ১৬—পরের সংখ্যা কত?","৩২"],["১, ১, ২, ৩, ৫—পরের সংখ্যা কত?","৮"]],
"শব্দ খুঁজে বের করো":[["বই পড়ার জায়গাকে কী বলে?","লাইব্রেরি"],["আকাশে উড়ে, কিন্তু পাখি নয়—কী?","বিমান"]],
"সত্য না মিথ্যা":[["পৃথিবী সূর্যের চারদিকে ঘোরে।","সত্য"],["বাংলাদেশের জাতীয় ফুল গোলাপ।","মিথ্যা"]],
"বাংলাদেশ কুইজ":[["বাংলাদেশের জাতীয় সংগীতের রচয়িতা কে?","রবীন্দ্রনাথ ঠাকুর"],["বাংলাদেশের স্বাধীনতা দিবস কবে?","২৬ মার্চ"]]
};
const grid=document.getElementById("gameGrid");
games.forEach((g,i)=>{const card=document.createElement("article");card.className="game-card";card.innerHTML=`<div class="game-icon">${g[0]}</div><small>${g[1]}</small><h3>${g[2]}</h3><p>${g[3]}</p><button type="button">খেলতে শুরু করো ↗</button>`;card.querySelector("button").addEventListener("click",()=>openGame(i));grid.appendChild(card)});
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));button.classList.add("active");const f=button.dataset.filter;[...grid.children].forEach((card,i)=>card.hidden=f!=="সব"&&games[i][1]!==f)}));
const modal=document.getElementById("modal");let activeGame=null,questionIndex=0;
function openGame(i){activeGame=games[i];questionIndex=0;document.getElementById("modalTitle").textContent=activeGame[2];document.getElementById("modalCategory").textContent=activeGame[1]+" · ডেমো";modal.classList.remove("hidden");showQuestion()}
function showQuestion(){const list=questions[activeGame[2]]||[[activeGame[3]+" নিজের মতো করে উত্তর দাও।",""],["এবার সঙ্গীকে একই প্রশ্ন করো, অথবা নিজের উত্তর লিখে রাখো।",""]];const q=list[questionIndex%list.length];document.getElementById("question").textContent=q[0];document.getElementById("answer").value="";document.getElementById("answerFeedback").textContent=q[1]?"উত্তর লিখে ‘উত্তর দেখো’ চাপো।":"নিজের উত্তর লিখে জমা দাও।";document.getElementById("checkAnswer").onclick=()=>{const val=document.getElementById("answer").value.trim();document.getElementById("answerFeedback").textContent=q[1]?"সঠিক উত্তর: "+q[1]:(val?"উত্তর জমা হয়েছে! এবার পালা বদল করো।":"আগে উত্তর লেখো।")}}
document.getElementById("nextQuestion").addEventListener("click",()=>{questionIndex++;showQuestion()});function closeModal(){modal.classList.add("hidden")}document.getElementById("modalClose").addEventListener("click",closeModal);modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
function makeCode(){const chars="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let out="";for(let i=0;i<6;i++)out+=chars[Math.floor(Math.random()*chars.length)];return out}
document.getElementById("createRoom").addEventListener("click",()=>{const code=makeCode();document.getElementById("roomNotice").textContent="তোমার নমুনা রুম কোড: "+code+" — এটি এখন শুধু এই পেজে দেখানো ডেমো কোড; অন্য ফোন থেকে যোগ দেওয়া এখনো চালু হয়নি।";document.getElementById("roomCode").value=code});
document.getElementById("joinForm").addEventListener("submit",e=>{e.preventDefault();const code=document.getElementById("roomCode").value.trim().toUpperCase();document.getElementById("roomNotice").textContent=code.length===6?"কোডটি পাওয়া গেছে: "+code+"। অনলাইন সার্ভার সংযোগ না থাকায় এখনো অন্য ফোনের রুমে যোগ দেওয়া সম্ভব নয়।":"অনুগ্রহ করে ৬ অক্ষরের রুম কোড লিখো।"});
