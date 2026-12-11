    const workspace = document.getElementById("workspace");
    const display = document.getElementById("numberDisplay");
    const wordDisplay = document.getElementById("wordDisplay");
    const hint = document.getElementById("hint");
    const categoryLayer = document.getElementById("categoryLayer");
    const categoryBoxes = document.querySelectorAll(".category-box");
    const additionLayer = document.getElementById("additionLayer");
    const additionBoxes = document.querySelectorAll(".add-box");
    const groupALabel = document.getElementById("groupALabel");
    const groupAValue = document.getElementById("groupAValue");
    const groupBLabel = document.getElementById("groupBLabel");
    const groupBValue = document.getElementById("groupBValue");
    const totalAnswerGroup = document.getElementById("totalAnswerGroup");
    const groupTLabel = document.getElementById("groupTLabel");
    const groupTValue = document.getElementById("groupTValue");
    const formulaBtn = document.getElementById("formulaBtn");
    const formulaModal = document.getElementById("formulaModal");
    const formulaTitle = document.getElementById("formulaTitle");
    const formulaCloseBtn = document.getElementById("formulaCloseBtn");
    const formulaStack = document.querySelector(".formula-stack");
    const formulaPvLabels = document.getElementById("formulaPvLabels");
    const formulaCarryDigits = document.getElementById("formulaCarryDigits");
    const formulaDigitsA = document.getElementById("formulaDigitsA");
    const formulaDigitsB = document.getElementById("formulaDigitsB");
    const formulaDigitsSum = document.getElementById("formulaDigitsSum");
    const formulaOperatorSign = document.getElementById("formulaOperatorSign");
    const formulaLine = document.getElementById("formulaLine");
    const formulaExplain = document.getElementById("formulaExplain");
    const resetBtn = document.getElementById("resetBtn");
    const speakBtn = document.getElementById("speakBtn");
    const answerBtn = document.getElementById("answerBtn");
    const sources = document.querySelectorAll(".source-card[data-type]");
    const languageSelect = document.getElementById("languageSelect");
    const modeSelect = document.getElementById("modeSelect");
    const modeLabel = document.getElementById("modeLabel");
    const freeInputRow = document.getElementById("freeInputRow");
    const additionInputRow = document.getElementById("additionInputRow");
    const freeNumberInput = document.getElementById("freeNumberInput");
    const clearFreeInputBtn = document.getElementById("clearFreeInputBtn");
    const addNumberAInput = document.getElementById("addNumberAInput");
    const addNumberBInput = document.getElementById("addNumberBInput");
    const clearAddInputsBtn = document.getElementById("clearAddInputsBtn");
    const buildFreeBtn = document.getElementById("buildFreeBtn");
    const freeChallengeBtn = document.getElementById("freeChallengeBtn");
    const checkFreeChallengeBtn = document.getElementById("checkFreeChallengeBtn");
    const buildAddBtn = document.getElementById("buildAddBtn");
    const regroupBtn = document.getElementById("regroupBtn");
    const practiceAddBtn = document.getElementById("practiceAddBtn");
    const checkPracticeBtn = document.getElementById("checkPracticeBtn");
    const clearPracticeBtn = document.getElementById("clearPracticeBtn");
    const questionLine = document.getElementById("questionLine");
    const inputError = document.getElementById("inputError");
    const teachingPanel = document.getElementById("teachingPanel");
    const freeNumberLabel = document.getElementById("freeNumberLabel");
    const addFirstLabel = document.getElementById("addFirstLabel");
    const addSecondLabel = document.getElementById("addSecondLabel");
    const operationSymbol = document.getElementById("operationSymbol");
    const soundToggle = document.getElementById("soundToggle");
    const difficultyLabel = document.getElementById("difficultyLabel");
    const difficultySelect = document.getElementById("difficultySelect");
    const randomQuestionBtn = document.getElementById("randomQuestionBtn");
    const exchangeCoach = document.getElementById("exchangeCoach");
    const coachBadge = document.getElementById("coachBadge");
    const coachText = document.getElementById("coachText");
    const coachVisual = document.getElementById("coachVisual");

    let total = 0;
    let currentDrag = null;
    let currentLang = "en";
    let currentMode = "free";
    let answerVisible = false;
    let currentAudio = null;
    let bmAudioToken = 0;
    const placedBlocks = [];

    const MAX_INPUT_NUMBER = 9999;
    const MAX_FREE_TOTAL = 9999;
    const MAX_ADDITION_TOTAL = 9999;

    let currentErrorKey = "";
    let additionBuilt = false;
    let additionPracticeBuilt = false;
    let additionFreeBuilt = false;
    let subtractionRegrouped = false;
    let subtractionStepCounts = null;
    let subtractionStepIndex = 0;
    let lastBorrowStepDetail = null;
    let teachingExpanded = false;
    let additionNumbers = { a: 0, b: 0 };
    let soundEnabled = true;
    let effectsAudioContext = null;
    let additionStepIndex = 0;
    let currentActivePlace = "";
    let coachTimer = null;
    let malayAudioPreloaded = false;
    let freeExchangeRunning = false;
    let freeChallengeActive = false;
    let freeChallengeSolved = false;
    let freeChallengeTarget = 0;

    const languageData = {
      en: { words: numberToEnglish, speechLang: "en-US" },
      zh: { words: numberToChinese, speechLang: "zh-CN" },
      bm: { words: numberToMalay, speechLang: "ms-MY" }
    };

    const buttonTextData = {
      en: { answer: "Answer", reset: "Reset", formula: "Formula", close: "Close" },
      zh: { answer: "答案", reset: "重置", formula: "直式", close: "关闭" },
      bm: { answer: "Jawapan", reset: "Mula Semula", formula: "Bentuk", close: "Tutup" }
    };

    const inputTextData = {
      en: { mode: "Mode", free: "Free", addition: "Addition (+)", subtraction: "Subtraction (−)", number: "Number", number1: "Number 1", number2: "Number 2", blocks: "Show Blocks", challenge: "Custom Question", regroup: "Step", practice: "Practice", check: "Check", clear: "Clear Blocks", question: "Question", clearInput: "Clear input" },
      zh: { mode: "模式", free: "自由", addition: "加法（+）", subtraction: "减法（−）", number: "数字", number1: "第一个数", number2: "第二个数", blocks: "显示方块", challenge: "自由出题", regroup: "步骤", practice: "练习", check: "检查", clear: "清空方块", question: "题目", clearInput: "清空输入" },
      bm: { mode: "Mod", free: "Bebas", addition: "Tambah (+)", subtraction: "Tolak (−)", number: "Nombor", number1: "Nombor 1", number2: "Nombor 2", blocks: "Papar Blok", challenge: "Soalan Sendiri", regroup: "Langkah", practice: "Latih", check: "Semak", clear: "Kosongkan Blok", question: "Soalan", clearInput: "Kosongkan input" }
    };

    const experienceTextData = {
      en: {
        soundOn: "🔊 Sound On", soundOff: "🔇 Sound Off", difficulty: "Difficulty",
        beginner: "Beginner · 0–99", intermediate: "Intermediate · 0–999", advanced: "Advanced · 0–9999", custom: "Custom question",
        random: "🎲 New Question", step: "Step", startAddition: "Start with the ones. Add the blocks in the two highlighted boxes.",
        addStep: (place, a, b, carry, total) => `${place}: ${a} + ${b}${carry ? ` + ${carry}` : ""} = ${total}.`,
        exchange: (from, to, write) => `Keep ${write} ${from}. Exchange 10 ${from} for 1 ${to}.`,
        noExchange: answer => `No exchange is needed. Write ${answer}.`,
        additionDone: "All place values are complete. Press Answer to see the total.",
        borrow: (from, to) => `Take 1 ${from} and open it into 10 ${to}.`,
        borrowingDone: "The borrowing is complete. Press Answer to see what is left.",
        needMore: (group, count, place) => `${group}: add ${count} more ${place} block${count === 1 ? "" : "s"}.`,
        tooMany: (group, count, place) => `${group}: remove ${count} extra ${place} block${count === 1 ? "" : "s"}.`,
        wrongPlace: "Match each block to the place with the same value.",
        correct: "Great work! Every block is in the correct place.",
        tapHint: "Match each block to its place, or tap a block to add it.",
        freeWrongPlace: place => `This block belongs in the ${place} place.`,
        freeExchange: (count, from, result, to) => `${count} ${from} blocks have the same value as ${result} ${to} block${result === 1 ? "" : "s"}. Watch the exchange!`,
        freeExchangeDone: "The blocks changed, but the total value stayed the same.",
        freeChallengeQuestion: number => `Build ${number} with the blocks.`,
        freeChallengeHint: number => `Build ${number}: tap or drag the correct blocks into each place.`,
        freeChallengeCorrect: number => `Excellent! Your blocks show ${number}.`,
        freeChallengeNeed: (count, place) => `Add ${count} more ${place} block${count === 1 ? "" : "s"}.`,
        freeChallengeExtra: (count, place) => `Remove ${count} extra ${place} block${count === 1 ? "" : "s"}.`
      },
      zh: {
        soundOn: "🔊 声音开", soundOff: "🔇 声音关", difficulty: "难度",
        beginner: "初级 · 0–99", intermediate: "中级 · 0–999", advanced: "高级 · 0–9999", custom: "自由出题",
        random: "🎲 随机出题", step: "步骤", startAddition: "从个位开始，把两个高亮框里的方块加起来。",
        addStep: (place, a, b, carry, total) => `${place}：${a} + ${b}${carry ? ` + ${carry}` : ""} = ${total}。`,
        exchange: (from, to, write) => `留下 ${write} 个${from}，把 10 个${from}换成 1 个${to}。`,
        noExchange: answer => `不需要进位，写下 ${answer}。`,
        additionDone: "所有位值都完成了。按“答案”查看总数。",
        borrow: (from, to) => `拿出 1 个${from}，拆成 10 个${to}。`,
        borrowingDone: "借位完成了。按“答案”看看还剩多少。",
        needMore: (group, count, place) => `${group}的${place}还需要 ${count} 个方块。`,
        tooMany: (group, count, place) => `${group}的${place}多了 ${count} 个方块。`,
        wrongPlace: "请把方块放进相同位值的格子。",
        correct: "做得好！所有方块都放对了。",
        tapHint: "把方块放进相同位值的格子，或点一下自动加入。",
        freeWrongPlace: place => `这个方块应该放在${place}。`,
        freeExchange: (count, from, result, to) => `${count} 个${from}和 ${result} 个${to}的值一样。看看它们怎样交换！`,
        freeExchangeDone: "方块的样子改变了，但是总数没有改变。",
        freeChallengeQuestion: number => `请用方块摆出 ${number}。`,
        freeChallengeHint: number => `请摆出 ${number}：点击或拖动正确的方块到每个位值。`,
        freeChallengeCorrect: number => `太棒了！你摆出的方块就是 ${number}。`,
        freeChallengeNeed: (count, place) => `${place}还需要 ${count} 个方块。`,
        freeChallengeExtra: (count, place) => `${place}多了 ${count} 个方块。`
      },
      bm: {
        soundOn: "🔊 Bunyi Hidup", soundOff: "🔇 Bunyi Tutup", difficulty: "Tahap",
        beginner: "Asas · 0–99", intermediate: "Sederhana · 0–999", advanced: "Lanjutan · 0–9999", custom: "Soalan sendiri",
        random: "🎲 Soalan Baharu", step: "Langkah", startAddition: "Mula dengan sa. Tambah blok dalam dua petak yang diserlahkan.",
        addStep: (place, a, b, carry, total) => `${place}: ${a} + ${b}${carry ? ` + ${carry}` : ""} = ${total}.`,
        exchange: (from, to, write) => `Simpan ${write} ${from}. Tukar 10 ${from} menjadi 1 ${to}.`,
        noExchange: answer => `Tidak perlu kumpul semula. Tulis ${answer}.`,
        additionDone: "Semua nilai tempat sudah siap. Tekan Jawapan untuk melihat jumlah.",
        borrow: (from, to) => `Ambil 1 ${from} dan pecahkan menjadi 10 ${to}.`,
        borrowingDone: "Proses pinjam selesai. Tekan Jawapan untuk melihat baki.",
        needMore: (group, count, place) => `${group}: tambah ${count} lagi blok ${place}.`,
        tooMany: (group, count, place) => `${group}: keluarkan ${count} blok ${place} yang berlebihan.`,
        wrongPlace: "Padankan setiap blok dengan nilai tempat yang sama.",
        correct: "Syabas! Semua blok berada di tempat yang betul.",
        tapHint: "Padankan blok dengan nilai tempatnya atau ketik untuk menambah.",
        freeWrongPlace: place => `Blok ini perlu diletakkan di tempat ${place}.`,
        freeExchange: (count, from, result, to) => `${count} blok ${from} sama nilainya dengan ${result} blok ${to}. Lihat pertukarannya!`,
        freeExchangeDone: "Bentuk blok berubah, tetapi jumlah nilainya tetap sama.",
        freeChallengeQuestion: number => `Bina ${number} dengan blok.`,
        freeChallengeHint: number => `Bina ${number}: ketik atau seret blok yang betul ke setiap nilai tempat.`,
        freeChallengeCorrect: number => `Bagus! Blok kamu menunjukkan ${number}.`,
        freeChallengeNeed: (count, place) => `Tambah ${count} lagi blok ${place}.`,
        freeChallengeExtra: (count, place) => `Keluarkan ${count} blok ${place} yang berlebihan.`
      }
    };

    const errorTextData = {
      en: {
        range: "Use a whole number from 0 to 9999.",
        whole: "Please enter a whole number without decimals.",
        freeTotal: "The total is more than 9999. Please use smaller numbers.",
        total: "The answer is more than 9999. Please use smaller numbers.",
        subtractOrder: "Number 1 must be greater than or equal to Number 2.",
        regroup: "Please press Step until the regrouping is complete before showing the answer.",
        correct: "Correct!",
        tryAgain: "Wrong answer, please try again."
      },
      zh: {
        range: "请输入 0 到 9999 的整数。",
        whole: "请输入整数，不要使用小数。",
        freeTotal: "总数超过 9999，请输入小一点的数字。",
        total: "答案超过 9999，请输入小一点的数字。",
        subtractOrder: "第一个数必须大过或等于第二个数。",
        regroup: "请先按步骤，完成换位后再显示答案。",
        correct: "正确！",
        tryAgain: "答案错误，请重新尝试。"
      },
      bm: {
        range: "Gunakan nombor bulat dari 0 hingga 9999.",
        whole: "Sila masukkan nombor bulat tanpa perpuluhan.",
        freeTotal: "Jumlah melebihi 9999. Sila gunakan nombor yang lebih kecil.",
        total: "Jawapan melebihi 9999. Sila gunakan nombor yang lebih kecil.",
        subtractOrder: "Nombor 1 mesti lebih besar atau sama dengan Nombor 2.",
        regroup: "Sila tekan Langkah sehingga kumpul semula selesai sebelum memaparkan jawapan.",
        correct: "Betul!",
        tryAgain: "Jawapan salah, sila cuba lagi."
      }
    };

    const categoryTextData = {
      en: { thousand: "thousand", hundred: "hundred", ten: "ten", one: "one" },
      zh: { thousand: "千", hundred: "百", ten: "十", one: "个" },
      bm: { thousand: "ribu", hundred: "ratus", ten: "puluh", one: "sa" }
    };

    const formulaTextData = {
      en: { title: "formula", groupA: "number 1", groupB: "number 2", total: "total", answer: "answer", pv: ["thousand", "hundred", "ten", "one"] },
      zh: { title: "直式", groupA: "第一个数", groupB: "第二个数", total: "总数", answer: "答案", pv: ["千", "百", "十", "个"] },
      bm: { title: "bentuk", groupA: "nombor 1", groupB: "nombor 2", total: "jumlah", answer: "jawapan", pv: ["ribu", "ratus", "puluh", "sa"] }
    };

    const teachingTextData = {
      en: {
        additionTitle: "Addition steps",
        additionRule: "Start from the right. If the answer is 10 or more, write the ones digit and carry 1 to the next place.",
        subtractionTitle: "Subtraction steps",
        subtractionRule: "Start from the right. If the top number is smaller, borrow 1 from the place on the left.",
        noBorrow: "No borrowing is needed. Subtract from right to left.",
        finalTitle: "Now calculate",
        step: "Step",
        addNoCarry: (place, top, bottom, answer) => `${place}: ${top} + ${bottom} = ${answer}. Write ${answer}.`,
        addWithCarryIn: (place, top, bottom, carry, total) => `${place}: ${top} + ${bottom} + carry ${carry} = ${total}.`,
        addCarry: (write, leftPlace) => `Write ${write}. Carry 1 to ${leftPlace}.`,
        addNoMoreCarry: write => `Write ${write}.`,
        subNormal: (place, top, bottom, answer) => `${place}: ${top} − ${bottom} = ${answer}.`,
        subNeedBorrow: (place, top, bottom) => `${place}: ${top} is smaller than ${bottom}, so we borrow.`,
        subBorrow: (source, target) => `Take 1 ${source} and change it into 10 ${target}.`,
        subChange: (source, beforeSource, afterSource, target, beforeTarget, afterTarget) => `${source}: ${beforeSource} becomes ${afterSource}. ${target}: ${beforeTarget} becomes ${afterTarget}.`,
        subAfterBorrow: (place, top, bottom, answer) => `Now ${place}: ${top} − ${bottom} = ${answer}.`,
        formulaCarryNote: "The grey row shows the carry.",
        formulaBorrowNote: "The grey row shows the top number after borrowing.",
        pressAnswer: "Press Answer to see the final answer.",
        pressFormula: "Press Formula to see the vertical method.",
        pressStep: total => `Step 0/${total}: Look at the original blocks first. Then press Step to start borrowing.`,
        stepDone: (current, total) => `Step ${current} of ${total} is done. Look at the blocks, then press Step again.`,
        borrowDone: "Borrowing is complete. Now press Answer.",
        statusLabel: "Guide",
        showGuide: "Show guide",
        hideGuide: "Hide guide",
        guideCollapsedNote: "Open the guide only when you need the steps."
      },
      zh: {
        additionTitle: "加法步骤",
        additionRule: "从右边开始算。如果加起来是 10 或以上，写个位数，把 1 进到左边。",
        subtractionTitle: "减法步骤",
        subtractionRule: "从右边开始算。如果上面的数比较小，就向左边借 1。",
        noBorrow: "这题不用借位，直接从右边开始减。",
        finalTitle: "现在开始算",
        step: "步骤",
        addNoCarry: (place, top, bottom, answer) => `${place}：${top} + ${bottom} = ${answer}，写 ${answer}。`,
        addWithCarryIn: (place, top, bottom, carry, total) => `${place}：${top} + ${bottom} + 进位 ${carry} = ${total}。`,
        addCarry: (write, leftPlace) => `写 ${write}，把 1 进到${leftPlace}。`,
        addNoMoreCarry: write => `写 ${write}。`,
        subNormal: (place, top, bottom, answer) => `${place}：${top} − ${bottom} = ${answer}。`,
        subNeedBorrow: (place, top, bottom) => `${place}：${top} 比 ${bottom} 小，所以要借位。`,
        subBorrow: (source, target) => `从${source}借 1，换成 10 个${target}。`,
        subChange: (source, beforeSource, afterSource, target, beforeTarget, afterTarget) => `${source}：${beforeSource} 变成 ${afterSource}。${target}：${beforeTarget} 变成 ${afterTarget}。`,
        subAfterBorrow: (place, top, bottom, answer) => `现在${place}：${top} − ${bottom} = ${answer}。`,
        formulaCarryNote: "灰色一行表示进位。",
        formulaBorrowNote: "灰色一行表示借位后的上面数字。",
        pressAnswer: "按答案，查看最后答案。",
        pressFormula: "按直式，查看直式做法。",
        pressStep: total => `步骤 0/${total}：先看原本的方块，然后按步骤开始借位。`,
        stepDone: (current, total) => `已完成第 ${current} / ${total} 步。请先看方块变化，再按下一步。`,
        borrowDone: "借位已经完成。现在可以按答案。",
        statusLabel: "学习提示",
        showGuide: "展开讲解",
        hideGuide: "收起讲解",
        guideCollapsedNote: "需要看步骤时，再展开讲解。"
      },
      bm: {
        additionTitle: "Langkah tambah",
        additionRule: "Mula dari kanan. Jika jumlah 10 atau lebih, tulis digit sa dan bawa 1 ke nilai tempat sebelah kiri.",
        subtractionTitle: "Langkah tolak",
        subtractionRule: "Mula dari kanan. Jika nombor atas lebih kecil, pinjam 1 daripada nilai tempat sebelah kiri.",
        noBorrow: "Soalan ini tidak perlu pinjam. Tolak dari kanan ke kiri.",
        finalTitle: "Sekarang kira",
        step: "Langkah",
        addNoCarry: (place, top, bottom, answer) => `${place}: ${top} + ${bottom} = ${answer}. Tulis ${answer}.`,
        addWithCarryIn: (place, top, bottom, carry, total) => `${place}: ${top} + ${bottom} + bawa ${carry} = ${total}.`,
        addCarry: (write, leftPlace) => `Tulis ${write}. Bawa 1 ke ${leftPlace}.`,
        addNoMoreCarry: write => `Tulis ${write}.`,
        subNormal: (place, top, bottom, answer) => `${place}: ${top} − ${bottom} = ${answer}.`,
        subNeedBorrow: (place, top, bottom) => `${place}: ${top} lebih kecil daripada ${bottom}, jadi perlu pinjam.`,
        subBorrow: (source, target) => `Pinjam 1 ${source} dan tukar menjadi 10 ${target}.`,
        subChange: (source, beforeSource, afterSource, target, beforeTarget, afterTarget) => `${source}: ${beforeSource} menjadi ${afterSource}. ${target}: ${beforeTarget} menjadi ${afterTarget}.`,
        subAfterBorrow: (place, top, bottom, answer) => `Sekarang ${place}: ${top} − ${bottom} = ${answer}.`,
        formulaCarryNote: "Baris kelabu menunjukkan bawa.",
        formulaBorrowNote: "Baris kelabu menunjukkan nombor atas selepas pinjam.",
        pressAnswer: "Tekan Jawapan untuk melihat jawapan akhir.",
        pressFormula: "Tekan Bentuk untuk melihat bentuk menegak.",
        pressStep: total => `Langkah 0/${total}: Lihat blok asal dahulu. Kemudian tekan Langkah untuk mula pinjam.`,
        stepDone: (current, total) => `Langkah ${current} daripada ${total} sudah siap. Lihat perubahan blok, kemudian tekan Langkah lagi.`,
        borrowDone: "Proses pinjam sudah selesai. Sekarang boleh tekan Jawapan.",
        statusLabel: "Panduan",
        showGuide: "Papar panduan",
        hideGuide: "Sembunyi panduan",
        guideCollapsedNote: "Buka panduan hanya apabila perlu melihat langkah."
      }
    };

    const teachingPlaceLabels = {
      en: { one: "ones", ten: "tens", hundred: "hundreds", thousand: "thousands" },
      zh: { one: "个位", ten: "十位", hundred: "百位", thousand: "千位" },
      bm: { one: "sa", ten: "puluh", hundred: "ratus", thousand: "ribu" }
    };

    const blockOriginalSize = {
      thousand: { pc: [172, 172], mobile: [140, 140] },
      hundred: { pc: [153, 153], mobile: [125, 125] },
      ten: { pc: [140, 38], mobile: [112, 32] },
      one: { pc: [58, 58], mobile: [50, 50] }
    };
    const baseBlockOriginalSize = JSON.parse(JSON.stringify(blockOriginalSize));

    languageSelect.addEventListener("change", () => setLanguage(languageSelect.value));
    modeSelect.addEventListener("change", () => setMode(modeSelect.value));
    buildFreeBtn.addEventListener("click", buildBlocksFromFreeInput);
    freeChallengeBtn.addEventListener("click", startFreeChallenge);
    checkFreeChallengeBtn.addEventListener("click", checkFreeChallenge);
    clearFreeInputBtn.addEventListener("click", () => clearSpecificInput("free"));
    buildAddBtn.addEventListener("click", buildBlocksFromAdditionInput);
    regroupBtn.addEventListener("click", advanceOperationStep);
    clearAddInputsBtn.addEventListener("click", () => clearSpecificInput("ab"));
    practiceAddBtn.addEventListener("click", buildPracticeFromAdditionInput);
    checkPracticeBtn.addEventListener("click", checkPracticeAnswer);
    clearPracticeBtn.addEventListener("click", clearPracticeBlocksButton);
    formulaBtn.addEventListener("click", openFormulaModal);
    formulaCloseBtn.addEventListener("click", closeFormulaModal);
    formulaModal.addEventListener("click", e => { if (e.target === formulaModal) closeFormulaModal(); });
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeFormulaModal(); });
    soundToggle.addEventListener("click", toggleSound);
    randomQuestionBtn.addEventListener("click", generateRandomPracticeQuestion);
    teachingPanel.addEventListener("click", e => {
      if (!e.target.closest("[data-guide-toggle]")) return;
      teachingExpanded = !teachingExpanded;
      updateTeachingPanel();
    });

    [freeNumberInput, addNumberAInput, addNumberBInput].forEach(input => {
      input.addEventListener("keydown", event => {
        if (event.key !== "Enter") return;
        if (isOperationMode()) buildBlocksFromAdditionInput();
        else buildBlocksFromFreeInput();
      });
    });

    [addNumberAInput, addNumberBInput].forEach(input => {
      input.addEventListener("input", () => {
        if (!isOperationMode()) return;
        difficultySelect.value = "custom";
        additionStepIndex = 0;
        clearActivePlace();
        hideExchangeCoach();
        updateAdditionButtonStates();
      });
    });

    freeNumberInput.addEventListener("input", () => {
      if (freeChallengeActive) stopFreeChallenge({ keepBlocks: true });
      clearInputError();
      updateQuestionLine();
      updateAdditionButtonStates();
    });

    function setLanguage(lang) {
      stopAllAudio();
      const languageChanged = currentLang !== lang;
      currentLang = lang;
      if (lang === "bm") preloadMalayAudio();
      if (languageChanged) hideExchangeCoach();

      languageSelect.value = lang;

      const buttonText = buttonTextData[lang];
      answerBtn.textContent = buttonText.answer;
      answerBtn.setAttribute("aria-label", buttonText.answer);
      resetBtn.textContent = buttonText.reset;
      formulaBtn.textContent = buttonText.formula;
      formulaTitle.textContent = formulaTextData[lang].title;
      formulaCloseBtn.textContent = buttonText.close === "Close" ? "✕" : "✕";

      updateInputLabels();
      updateExperienceLabels();
      updateCategoryLabels();
      updateAdditionLabels();
      updateFormulaView();
      updateQuestionLine();
      updateAdditionButtonStates();
      updateErrorMessage();
      updateDisplay();
    }

    function updateInputLabels() {
      const text = inputTextData[currentLang];
      modeLabel.textContent = text.mode;
      modeSelect.options[0].textContent = text.free;
      operationSymbol.textContent = getOperationSymbol();
      freeNumberLabel.textContent = text.number;
      addFirstLabel.textContent = text.number1;
      addSecondLabel.textContent = text.number2;
      buildFreeBtn.textContent = text.blocks;
      freeChallengeBtn.textContent = text.challenge;
      checkFreeChallengeBtn.textContent = text.check;
      buildAddBtn.textContent = text.blocks;
      regroupBtn.textContent = text.regroup;
      updateRegroupButtonLabel();
      practiceAddBtn.textContent = text.practice;
      checkPracticeBtn.textContent = text.check;
      clearPracticeBtn.textContent = text.clear;
      clearFreeInputBtn.setAttribute("aria-label", text.clearInput);
      clearFreeInputBtn.setAttribute("title", text.clearInput);
      clearAddInputsBtn.setAttribute("aria-label", text.clearInput);
      clearAddInputsBtn.setAttribute("title", text.clearInput);
      updateQuestionLine();
    }

    function updateExperienceLabels() {
      const text = experienceTextData[currentLang] || experienceTextData.en;
      soundToggle.textContent = soundEnabled ? text.soundOn : text.soundOff;
      soundToggle.setAttribute("aria-pressed", String(soundEnabled));
      difficultyLabel.textContent = text.difficulty;
      difficultySelect.options[0].textContent = text.beginner;
      difficultySelect.options[1].textContent = text.intermediate;
      difficultySelect.options[2].textContent = text.advanced;
      difficultySelect.options[3].textContent = text.custom;
      randomQuestionBtn.textContent = text.random;
      hint.textContent = freeChallengeActive ? text.freeChallengeHint(freeChallengeTarget) : text.tapHint;
      if (!exchangeCoach.classList.contains("hidden") && currentActivePlace) {
        coachBadge.textContent = `${text.step} ${Math.max(1, additionStepIndex)}`;
      }
    }

    function updateCategoryLabels() {
      const labels = categoryTextData[currentLang];
      categoryBoxes.forEach(box => box.querySelector(".category-title").textContent = labels[box.dataset.category]);
      additionBoxes.forEach(box => box.querySelector(".add-box-title").textContent = labels[box.dataset.category]);
    }

    function toggleSound() {
      soundEnabled = !soundEnabled;
      updateExperienceLabels();
      if (soundEnabled) playBlockSound(.9);
    }

    function getEffectsAudioContext() {
      if (!soundEnabled) return null;
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      if (!effectsAudioContext) effectsAudioContext = new AudioContextClass();
      if (effectsAudioContext.state === "suspended") effectsAudioContext.resume().catch(() => {});
      return effectsAudioContext;
    }

    function playBlockSound(strength = 1) {
      const context = getEffectsAudioContext();
      if (!context) return;
      const now = context.currentTime;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(420 * strength, now);
      oscillator.frequency.exponentialRampToValueAtTime(150, now + .055);
      gain.gain.setValueAtTime(.0001, now);
      gain.gain.exponentialRampToValueAtTime(.12, now + .004);
      gain.gain.exponentialRampToValueAtTime(.0001, now + .075);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + .08);
    }

    function playExchangeSound() {
      const context = getEffectsAudioContext();
      if (!context) return;
      [0, .055, .11].forEach((offset, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = index === 2 ? "sine" : "triangle";
        oscillator.frequency.setValueAtTime(index === 2 ? 620 : 260 + index * 80, context.currentTime + offset);
        gain.gain.setValueAtTime(.0001, context.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(.10, context.currentTime + offset + .006);
        gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + offset + .11);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start(context.currentTime + offset);
        oscillator.stop(context.currentTime + offset + .12);
      });
    }

    function playFeedbackSound(correct) {
      const context = getEffectsAudioContext();
      if (!context) return;
      const notes = correct ? [523.25, 659.25, 783.99] : [330, 247];
      notes.forEach((frequency, index) => {
        const start = context.currentTime + index * (correct ? .09 : .12);
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = correct ? "sine" : "triangle";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(.0001, start);
        gain.gain.exponentialRampToValueAtTime(correct ? .09 : .065, start + .012);
        gain.gain.exponentialRampToValueAtTime(.0001, start + .16);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start(start);
        oscillator.stop(start + .17);
      });
    }

    function animateBlockSequence(blocks, reverse = false) {
      if (!blocks.length) return;
      const order = reverse ? ["one", "ten", "hundred", "thousand"] : ["thousand", "hundred", "ten", "one"];
      const ordered = [...blocks].sort((a, b) => order.indexOf(a.dataset.type) - order.indexOf(b.dataset.type));
      ordered.forEach((block, index) => {
        block.style.setProperty("--block-delay", `${Math.min(index * 34, 420)}ms`);
        block.classList.remove("block-enter", "block-exit", "block-settle");
        void block.offsetWidth;
        block.classList.add(reverse ? "block-exit" : "block-enter");
        block.addEventListener("animationend", () => block.classList.remove(reverse ? "block-exit" : "block-enter"), { once: true });
      });
      const uniquePlaces = [...new Set(ordered.map(block => block.dataset.type))];
      uniquePlaces.forEach((place, index) => setTimeout(() => {
        if (soundEnabled) playBlockSound(1 - index * .08);
        pulsePlace(place);
      }, 80 + index * 105));
    }

    function settleBlock(block) {
      block.classList.remove("block-settle");
      void block.offsetWidth;
      block.classList.add("block-settle");
      block.addEventListener("animationend", () => block.classList.remove("block-settle"), { once: true });
      playBlockSound();
    }

    function clearActivePlace() {
      document.querySelectorAll(".active-place, .drop-target-active, .practice-error").forEach(element => {
        element.classList.remove("active-place", "drop-target-active", "practice-error");
      });
      currentActivePlace = "";
    }

    function pulsePlace(place, groups = []) {
      document.querySelectorAll(".active-place").forEach(element => element.classList.remove("active-place"));
      const selector = groups.length
        ? groups.map(group => `.add-box[data-group="${group}"][data-category="${place}"]`).join(",")
        : `.category-box[data-category="${place}"], .add-box[data-category="${place}"]`;
      document.querySelectorAll(selector).forEach(element => element.classList.add("active-place"));
      currentActivePlace = place;
    }

    function findFreeCategoryAt(clientX, clientY) {
      for (const box of categoryBoxes) {
        const rect = box.getBoundingClientRect();
        const inside = clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
        if (inside) return { category: box.dataset.category, box };
      }
      return null;
    }

    function findValidFreeTargetAt(clientX, clientY, type) {
      const target = findFreeCategoryAt(clientX, clientY);
      return target && target.category === type ? target : null;
    }

    function highlightDropTarget(clientX, clientY, type) {
      document.querySelectorAll(".drop-target-active, .practice-error").forEach(element => element.classList.remove("drop-target-active", "practice-error"));
      if (currentMode === "free") {
        const target = findFreeCategoryAt(clientX, clientY);
        if (!target) return;
        target.box.classList.add(target.category === type ? "drop-target-active" : "practice-error");
        return;
      }
      if (!isOperationMode()) return;
      const target = findValidAdditionTargetAt(clientX, clientY, type);
      if (!target) return;
      document.querySelector(`.add-box[data-group="${target.group}"][data-category="${target.category}"]`)?.classList.add("drop-target-active");
    }

    function rejectFreeDrop(type, actualCategory = "") {
      const text = experienceTextData[currentLang] || experienceTextData.en;
      const place = getPlaceLabelByType(type);
      showInputMessage(text.freeWrongPlace(place));
      playFeedbackSound(false);
      const wrongBox = actualCategory ? document.querySelector(`.category-box[data-category="${actualCategory}"]`) : null;
      wrongBox?.classList.add("practice-error");
      pulsePlace(type);
      setTimeout(() => wrongBox?.classList.remove("practice-error"), 700);
    }

    function showExchangeCoach(message, options = {}) {
      const text = experienceTextData[currentLang] || experienceTextData.en;
      const { from = "", to = "", equation = "", step = 1, sticky = false, direction = "bundle" } = options;
      clearTimeout(coachTimer);
      coachBadge.textContent = `${text.step} ${step}`;
      coachText.textContent = message;
      if (from && to) {
        coachVisual.innerHTML = direction === "split"
          ? `<span>1 ×</span><img src="assets/${from}.png" alt=""><span>→ 10 ×</span><img src="assets/${to}.png" alt="">`
          : `<span>10 ×</span><img src="assets/${from}.png" alt=""><span>→ 1 ×</span><img src="assets/${to}.png" alt="">`;
      } else {
        coachVisual.textContent = equation;
      }
      exchangeCoach.classList.remove("hidden");
      if (!sticky) coachTimer = setTimeout(hideExchangeCoach, 5200);
    }

    function hideExchangeCoach() {
      clearTimeout(coachTimer);
      exchangeCoach.classList.add("hidden");
      coachVisual.innerHTML = "";
    }

    function getAdditionLearningPlaces() {
      const order = ["one", "ten", "hundred", "thousand"];
      const digits = Math.min(4, Math.max(1, String(Math.max(additionNumbers.a, additionNumbers.b, getOperationResult())).length));
      return order.slice(0, digits);
    }

    function getCarryIntoAdditionStep(stepIndex) {
      const a = getExpectedCounts(additionNumbers.a);
      const b = getExpectedCounts(additionNumbers.b);
      const places = getAdditionLearningPlaces();
      let carry = 0;
      for (let i = 0; i < stepIndex; i++) {
        carry = Math.floor(((a[places[i]] || 0) + (b[places[i]] || 0) + carry) / 10);
      }
      return carry;
    }

    function advanceOperationStep() {
      if (currentMode === "addition") advanceAdditionStep();
      else regroupSubtraction();
    }

    function advanceAdditionStep() {
      if (!(currentMode === "addition" && additionBuilt)) return;
      const places = getAdditionLearningPlaces();
      if (additionStepIndex >= places.length) return;
      const place = places[additionStepIndex];
      const nextPlace = places[additionStepIndex + 1] || "";
      const countsA = getExpectedCounts(additionNumbers.a);
      const countsB = getExpectedCounts(additionNumbers.b);
      const carry = getCarryIntoAdditionStep(additionStepIndex);
      const sum = (countsA[place] || 0) + (countsB[place] || 0) + carry;
      const write = sum % 10;
      const label = getPlaceLabelByType(place);
      const nextLabel = nextPlace ? getPlaceLabelByType(nextPlace) : "";
      const text = experienceTextData[currentLang] || experienceTextData.en;

      pulsePlace(place, ["A", "B"]);
      let message = text.addStep(label, countsA[place] || 0, countsB[place] || 0, carry, sum);
      if (sum >= 10 && nextPlace) {
        message += ` ${text.exchange(label, nextLabel, write)}`;
        showExchangeCoach(message, { from: place, to: nextPlace, step: additionStepIndex + 1, sticky: true });
        playExchangeSound();
      } else {
        message += ` ${text.noExchange(write)}`;
        showExchangeCoach(message, { equation: `${countsA[place] || 0} + ${countsB[place] || 0}${carry ? ` + ${carry}` : ""} = ${sum}`, step: additionStepIndex + 1, sticky: true });
        playBlockSound(.9);
      }

      additionStepIndex += 1;
      if (additionStepIndex >= places.length) {
        setTimeout(() => showExchangeCoach(text.additionDone, { equation: `${additionNumbers.a} + ${additionNumbers.b} = ?`, step: places.length, sticky: true }), 900);
      }
      updateAdditionButtonStates();
      updateTeachingPanel();
    }

    function generateRandomPracticeQuestion() {
      if (!isOperationMode()) return;
      const limits = { beginner: 99, intermediate: 999, advanced: 9999, custom: 999 };
      const max = limits[difficultySelect.value] || 999;
      let a = Math.floor(Math.random() * (max + 1));
      let b;
      if (currentMode === "addition") {
        b = Math.floor(Math.random() * (max - a + 1));
      } else {
        b = Math.floor(Math.random() * (max + 1));
        if (b > a) [a, b] = [b, a];
      }
      if (a === 0 && b === 0) a = Math.min(1, max);
      addNumberAInput.value = String(a);
      addNumberBInput.value = String(b);
      additionStepIndex = 0;
      clearActivePlace();
      hideExchangeCoach();
      buildPracticeFromAdditionInput();
    }

    function isOperationMode() {
      return currentMode === "addition" || currentMode === "subtraction";
    }

    function getOperationSymbol() {
      return currentMode === "subtraction" ? "−" : "+";
    }

    function getOperationResult() {
      const a = Math.max(0, Math.floor(additionNumbers.a || 0));
      const b = Math.max(0, Math.floor(additionNumbers.b || 0));
      return currentMode === "subtraction" ? Math.max(0, a - b) : a + b;
    }

    function requiresRegroup(numberA, numberB) {
      let a = Math.max(0, Math.floor(numberA || 0));
      let b = Math.max(0, Math.floor(numberB || 0));
      while (a > 0 || b > 0) {
        if ((a % 10) < (b % 10)) return true;
        a = Math.floor(a / 10);
        b = Math.floor(b / 10);
      }
      return false;
    }

    function validateOperationNumbers(numberA, numberB) {
      if (currentMode === "addition") return validateAdditionTotal(numberA, numberB);
      if (currentMode === "subtraction") {
        if (numberA < numberB) {
          showInputError("subtractOrder");
          return false;
        }
      }
      return true;
    }

    function needsSubtractionRegroup() {
      return currentMode === "subtraction" &&
        additionNumbers.a >= additionNumbers.b &&
        requiresRegroup(additionNumbers.a, additionNumbers.b);
    }

    function canShowSubtractionAnswerNow() {
      if (currentMode !== "subtraction") return true;
      if (!validateOperationNumbers(additionNumbers.a, additionNumbers.b)) return false;
      if (needsSubtractionRegroup() && !subtractionRegrouped) {
        showInputError("regroup");
        updateAdditionButtonStates();
        return false;
      }
      return true;
    }

    function borrowToPlace(counts, index, order) {
      if (index >= order.length - 1) return false;
      const higher = order[index + 1];

      if (counts[higher] <= 0) {
        if (!borrowToPlace(counts, index + 1, order)) return false;
      }

      counts[higher] -= 1;
      counts[order[index]] += 10;
      return true;
    }

    function getRegroupedCountsForSubtraction(numberA, numberB) {
      const counts = getExpectedCounts(numberA);
      const subtractCounts = getExpectedCounts(numberB);
      const order = ["one", "ten", "hundred", "thousand"];

      for (let i = 0; i < order.length - 1; i++) {
        const place = order[i];
        if (counts[place] < subtractCounts[place]) {
          borrowToPlace(counts, i, order);
        }
      }

      return counts;
    }

    function createBlocksFromCounts(counts, group) {
      const valueMap = { thousand: 1000, hundred: 100, ten: 10, one: 1 };
      const created = [];
      ["thousand", "hundred", "ten", "one"].forEach(type => {
        for (let i = 0; i < (counts[type] || 0); i++) {
          const block = createBlockElement(type, valueMap[type], group);
          block.dataset.placeCategory = type;
          total += valueMap[type];
          created.push(block);
        }
      });
      return created;
    }

    function hasPendingBorrowFromCounts(counts, subtractCounts) {
      const order = ["one", "ten", "hundred", "thousand"];
      for (let i = 0; i < order.length - 1; i++) {
        const place = order[i];
        if ((counts[place] || 0) < (subtractCounts[place] || 0)) return true;
      }
      return false;
    }

    function doOneBorrowStep(counts, subtractCounts) {
      const order = ["one", "ten", "hundred", "thousand"];

      for (let i = 0; i < order.length - 1; i++) {
        const neededPlace = order[i];
        if ((counts[neededPlace] || 0) >= (subtractCounts[neededPlace] || 0)) continue;

        let sourceIndex = i + 1;
        while (sourceIndex < order.length && (counts[order[sourceIndex]] || 0) <= 0) {
          sourceIndex++;
        }
        if (sourceIndex >= order.length) return null;

        const sourcePlace = order[sourceIndex];
        const targetPlace = order[sourceIndex - 1];
        const beforeNeeded = counts[neededPlace] || 0;
        const beforeSource = counts[sourcePlace] || 0;
        const beforeTarget = counts[targetPlace] || 0;
        const subtractValue = subtractCounts[neededPlace] || 0;

        counts[sourcePlace] -= 1;
        counts[targetPlace] = (counts[targetPlace] || 0) + 10;

        return {
          neededPlace,
          sourcePlace,
          targetPlace,
          beforeNeeded,
          beforeSource,
          afterSource: counts[sourcePlace],
          beforeTarget,
          afterTarget: counts[targetPlace],
          subtractValue
        };
      }

      return null;
    }

    function rebuildSubtractionBlocksForStep() {
      stopAllAudio();
      closeFormulaModal();
      clearBlocks();

      const created = [
        ...createBlocksFromCounts(subtractionStepCounts || getExpectedCounts(additionNumbers.a), "A"),
        ...createBlocksFromCounts(getExpectedCounts(additionNumbers.b), "B")
      ];

      additionBuilt = true;
      additionPracticeBuilt = false;
      additionFreeBuilt = false;
      practiceAddBtn.classList.remove("selected");
      hideAnswer();
      updateAdditionLabels();
      updateFormulaView();
      updateAdditionButtonStates();
      updateDisplay();
      updateWorkspaceLayout();
      animateBlockSequence(created);
      if (lastBorrowStepDetail) {
        const text = experienceTextData[currentLang] || experienceTextData.en;
        const fromLabel = getPlaceLabelByType(lastBorrowStepDetail.sourcePlace);
        const toLabel = getPlaceLabelByType(lastBorrowStepDetail.targetPlace);
        pulsePlace(lastBorrowStepDetail.targetPlace, ["A"]);
        showExchangeCoach(text.borrow(fromLabel, toLabel), {
          from: lastBorrowStepDetail.sourcePlace,
          to: lastBorrowStepDetail.targetPlace,
          direction: "split",
          step: subtractionStepIndex,
          sticky: true
        });
        playExchangeSound();
        if (subtractionRegrouped) {
          setTimeout(() => showExchangeCoach(text.borrowingDone, {
            equation: `${additionNumbers.a} − ${additionNumbers.b} = ?`,
            step: subtractionStepIndex,
            sticky: true
          }), 1200);
        }
      }
    }

    function buildRegroupedSubtractionBlocks() {
      stopAllAudio();
      closeFormulaModal();
      clearBlocks();

      const regroupedA = getRegroupedCountsForSubtraction(additionNumbers.a, additionNumbers.b);
      const normalB = getExpectedCounts(additionNumbers.b);

      const created = [
        ...createBlocksFromCounts(regroupedA, "A"),
        ...createBlocksFromCounts(normalB, "B")
      ];

      additionBuilt = true;
      additionPracticeBuilt = false;
      additionFreeBuilt = false;
      subtractionRegrouped = true;
      practiceAddBtn.classList.remove("selected");
      hideAnswer();
      updateAdditionLabels();
      updateFormulaView();
      updateAdditionButtonStates();
      updateDisplay();
      updateWorkspaceLayout();
      animateBlockSequence(created);
    }

    function regroupSubtraction() {
      if (currentMode !== "subtraction") return;

      if (additionFreeBuilt) syncAdditionNumbersFromBlocks();

      if (!validateOperationNumbers(additionNumbers.a, additionNumbers.b)) return;
      clearInputError();

      if (!needsSubtractionRegroup()) {
        subtractionRegrouped = true;
        subtractionStepCounts = null;
        subtractionStepIndex = 0;
        lastBorrowStepDetail = null;
      teachingExpanded = false;
        updateAdditionButtonStates();
        updateDisplay();
        return;
      }

      if (!subtractionStepCounts) {
        subtractionStepCounts = getExpectedCounts(additionNumbers.a);
      }

      const subtractCounts = getExpectedCounts(additionNumbers.b);
      const stepDetail = doOneBorrowStep(subtractionStepCounts, subtractCounts);

      if (!stepDetail) {
        subtractionRegrouped = true;
        updateAdditionButtonStates();
        updateDisplay();
        return;
      }

      subtractionStepIndex += 1;
      lastBorrowStepDetail = stepDetail;
      subtractionRegrouped = !hasPendingBorrowFromCounts(subtractionStepCounts, subtractCounts);
      rebuildSubtractionBlocksForStep();
    }

    function updateAdditionLabels() {
      const text = formulaTextData[currentLang];
      groupALabel.textContent = text.groupA;
      groupBLabel.textContent = text.groupB;
      groupTLabel.textContent = currentMode === "subtraction" ? text.answer : text.total;
      groupAValue.innerHTML = `<span class="add-group-prefix"></span><span>${additionNumbers.a}</span>`;
      groupBValue.innerHTML = `<span class="add-group-prefix">${getOperationSymbol()}</span><span>${additionNumbers.b}</span>`;
      groupTValue.innerHTML = `<span class="add-group-prefix">=</span><span>${getOperationResult()}</span>`;
      updateQuestionLine();
      updateAdditionButtonStates();
    }

    function updateQuestionLine() {
      const text = inputTextData[currentLang];
      if (currentMode === "free" && freeChallengeActive) {
        const experienceText = experienceTextData[currentLang] || experienceTextData.en;
        questionLine.textContent = `${text.question}: ${experienceText.freeChallengeQuestion(freeChallengeTarget)}`;
        questionLine.classList.remove("hidden");
        return;
      }
      const hasQuestion = isOperationMode() && (additionBuilt || additionPracticeBuilt);
      questionLine.textContent = `${text.question}: ${additionNumbers.a} ${getOperationSymbol()} ${additionNumbers.b}`;
      questionLine.classList.toggle("hidden", !hasQuestion);
    }

    function stopFreeChallenge(options = {}) {
      const { keepBlocks = true } = options;
      freeChallengeActive = false;
      freeChallengeSolved = false;
      freeChallengeTarget = 0;
      freeChallengeBtn.classList.remove("selected");
      checkFreeChallengeBtn.disabled = true;
      document.querySelectorAll(".practice-error").forEach(element => element.classList.remove("practice-error"));
      if (!keepBlocks) clearBlocks();
      updateExperienceLabels();
      updateQuestionLine();
    }

    function startFreeChallenge() {
      const target = validateInputNumber(freeNumberInput);
      if (target === null) return;
      stopAllAudio();
      closeFormulaModal();
      clearBlocks();
      hideAnswer();
      clearInputError();
      clearActivePlace();
      hideExchangeCoach();
      freeChallengeActive = true;
      freeChallengeSolved = false;
      freeChallengeTarget = target;
      freeChallengeBtn.classList.add("selected");
      checkFreeChallengeBtn.disabled = false;
      updateExperienceLabels();
      updateQuestionLine();
      updateAdditionButtonStates();
      updateDisplay();
      updateWorkspaceLayout();
    }

    function getFreeChallengeFeedback() {
      const expected = getExpectedCounts(freeChallengeTarget);
      const actual = { thousand: 0, hundred: 0, ten: 0, one: 0 };
      placedBlocks.forEach(block => {
        if (!block.dataset.group && block.dataset.type in actual) actual[block.dataset.type] += 1;
      });
      for (const place of ["thousand", "hundred", "ten", "one"]) {
        const difference = actual[place] - expected[place];
        if (difference !== 0) return { correct: false, place, count: Math.abs(difference), reason: difference < 0 ? "need" : "extra" };
      }
      return { correct: true };
    }

    function checkFreeChallenge() {
      if (!freeChallengeActive || freeExchangeRunning) return;
      const feedback = getFreeChallengeFeedback();
      const text = experienceTextData[currentLang] || experienceTextData.en;
      document.querySelectorAll(".practice-error").forEach(element => element.classList.remove("practice-error"));

      if (feedback.correct) {
        freeChallengeSolved = true;
        const message = text.freeChallengeCorrect(freeChallengeTarget);
        showInputMessage(message, true);
        workspace.classList.remove("feedback-wrong");
        workspace.classList.add("feedback-correct");
        setTimeout(() => workspace.classList.remove("feedback-correct"), 700);
        playFeedbackSound(true);
        showExchangeCoach(message, { equation: `✓ ${freeChallengeTarget}`, step: 1 });
        showAnswer();
        updateAdditionButtonStates();
        return;
      }

      freeChallengeSolved = false;
      const placeLabel = getPlaceLabelByType(feedback.place);
      const message = feedback.reason === "need"
        ? text.freeChallengeNeed(feedback.count, placeLabel)
        : text.freeChallengeExtra(feedback.count, placeLabel);
      showInputMessage(message, false);
      const box = document.querySelector(`.category-box[data-category="${feedback.place}"]`);
      box?.classList.add("practice-error");
      workspace.classList.remove("feedback-correct");
      workspace.classList.add("feedback-wrong");
      setTimeout(() => workspace.classList.remove("feedback-wrong"), 500);
      playFeedbackSound(false);
      showExchangeCoach(message, { equation: "?", step: 1 });
      updateAdditionButtonStates();
    }

    function hasStudentBlocksInWorkspace() {
      return placedBlocks.some(block => block.dataset.group !== "T");
    }

    function hasOperationQuestionInputs() {
      return addNumberAInput.value.trim() !== "" && addNumberBInput.value.trim() !== "";
    }

    function clearOperationQuestionInputs() {
      addNumberAInput.value = "";
      addNumberBInput.value = "";
    }

    function switchOperationBuiltToFreeDrag() {
      closeFormulaModal();
      clearTotalAnswerBlocks();
      clearOperationQuestionInputs();
      additionBuilt = false;
      additionPracticeBuilt = false;
      additionFreeBuilt = true;
      subtractionRegrouped = false;
      subtractionStepCounts = null;
      subtractionStepIndex = 0;
      lastBorrowStepDetail = null;
      teachingExpanded = false;
      practiceAddBtn.classList.remove("selected");
      answerVisible = false;
      display.classList.add("hidden");
      wordDisplay.classList.add("hidden");
      speakBtn.disabled = true;
      clearInputError();
      syncAdditionNumbersFromBlocks();
      updateAdditionLabels();
      updateFormulaView();
      updateQuestionLine();
      updateAdditionButtonStates();
      updateWorkspaceLayout();
      updateDisplay();
    }

    function shouldDisableAnswerForSubtractionStep() {
      if (currentMode !== "subtraction") return false;
      if (!(additionBuilt || additionFreeBuilt)) return false;
      if (!hasStudentBlocksInWorkspace()) return false;
      if (additionNumbers.a < additionNumbers.b) return false;
      return needsSubtractionRegroup() && !subtractionRegrouped;
    }

    function updateAdditionButtonStates() {
      const isAdditionMode = isOperationMode();
      const isPractice = isAdditionMode && additionPracticeBuilt;
      const hasAdditionWork = isAdditionMode && (additionBuilt || additionPracticeBuilt || additionFreeBuilt);
      const canClearStudentBlocks = isAdditionMode && hasStudentBlocksInWorkspace();

      // Formula is only available after Answer is pressed.
      // If the user keys in again, enters Practice again, drags more blocks, or clears blocks,
      // hideAnswer() runs and Formula becomes grey again.
      const formulaReady = hasAdditionWork && answerVisible;

      const canRegroup = currentMode === "addition"
        ? additionBuilt && hasStudentBlocksInWorkspace() && !answerVisible && additionStepIndex < getAdditionLearningPlaces().length
        : currentMode === "subtraction" &&
          (additionBuilt || additionFreeBuilt) &&
          hasStudentBlocksInWorkspace() &&
          needsSubtractionRegroup() &&
          !subtractionRegrouped;

      buildAddBtn.disabled = isAdditionMode && !hasOperationQuestionInputs();
      practiceAddBtn.disabled = isAdditionMode && !hasOperationQuestionInputs();
      regroupBtn.classList.toggle("hidden", !isAdditionMode);
      regroupBtn.disabled = !canRegroup;
      formulaBtn.disabled = !formulaReady;
      checkPracticeBtn.disabled = !isPractice;
      clearPracticeBtn.disabled = !canClearStudentBlocks;
      const hasFreeQuestion = currentMode === "free" && freeNumberInput.value.trim() !== "";
      freeChallengeBtn.disabled = !hasFreeQuestion || freeExchangeRunning;
      checkFreeChallengeBtn.disabled = !freeChallengeActive || freeExchangeRunning || freeChallengeSolved;
      resetBtn.style.display = isAdditionMode ? "none" : "inline-flex";
      answerBtn.disabled = (freeChallengeActive && !freeChallengeSolved) || shouldDisableAnswerForSubtractionStep();
      updateRegroupButtonLabel();
    }

    function getGroupBlockTotal(group) {
      return placedBlocks
        .filter(block => block.dataset.group === group && block.dataset.group !== "T")
        .reduce((sum, block) => sum + Number(block.dataset.value || 0), 0);
    }

    function syncAdditionNumbersFromBlocks() {
      if (!(isOperationMode() && additionFreeBuilt)) return;
      additionNumbers = {
        a: getGroupBlockTotal("A"),
        b: getGroupBlockTotal("B")
      };
      updateAdditionLabels();
    }

    function updateFormulaView() {
      if (isOperationMode() && additionFreeBuilt) {
        syncAdditionNumbersFromBlocks();
      }

      const text = formulaTextData[currentLang];
      const a = Math.max(0, Math.floor(additionNumbers.a || 0));
      const b = Math.max(0, Math.floor(additionNumbers.b || 0));
      const result = getOperationResult();
      const length = Math.max(String(a).length, String(b).length, String(result).length, 1);

      formulaTitle.textContent = text.title;
      formulaOperatorSign.textContent = getOperationSymbol();
      formulaPvLabels.innerHTML = getPlaceValueLabels(length, currentLang).map(item => `<div>${item}</div>`).join("");
      setFormulaColumnLayout(length);

      const topHelperDigits = currentMode === "addition"
        ? getCarryDigits(a, b, length)
        : getSubtractionBorrowDigits(a, b, length);

      renderFormulaDigits(formulaCarryDigits, topHelperDigits, currentMode === "subtraction");
      renderFormulaDigits(formulaDigitsA, padDigits(a, length), true);
      renderFormulaDigits(formulaDigitsB, padDigits(b, length), true);
      renderFormulaDigits(formulaDigitsSum, padDigits(result, length), true);
      updateFormulaExplanation(a, b, result, length, topHelperDigits);
    }

    function setFormulaColumnLayout(length) {
      const minWidth = window.matchMedia("(max-width: 700px)").matches ? 72 : 82;
      const signWidth = window.matchMedia("(max-width: 700px)").matches ? 30 : 34;
      const gap = 8;
      const digitGap = 4;
      const columns = `repeat(${length}, minmax(${minWidth}px, 1fr))`;
      const digitsWidth = (length * minWidth) + ((length - 1) * digitGap);
      const fullWidth = signWidth + gap + digitsWidth;

      formulaStack.style.setProperty("--formula-sign-width", signWidth + "px");
      formulaStack.style.setProperty("--formula-gap", gap + "px");
      formulaStack.style.setProperty("--formula-digits-width", digitsWidth + "px");
      formulaStack.style.setProperty("--formula-full-width", fullWidth + "px");

      [formulaCarryDigits, formulaDigitsA, formulaDigitsB, formulaDigitsSum].forEach(element => {
        element.style.gridTemplateColumns = columns;
      });

      formulaLine.style.width = fullWidth + "px";
    }

    function padDigits(value, length) {
      return String(Math.max(0, Math.floor(value))).padStart(length, "0").split("");
    }

    function getCarryDigits(a, b, length) {
      const ad = padDigits(a, length).map(Number);
      const bd = padDigits(b, length).map(Number);
      const carryRow = Array(length).fill("");
      let carry = 0;

      for (let i = length - 1; i >= 0; i--) {
        const total = ad[i] + bd[i] + carry;
        const nextCarry = Math.floor(total / 10);
        if (nextCarry > 0 && i > 0) carryRow[i - 1] = String(nextCarry);
        carry = nextCarry;
      }

      return carryRow;
    }

    function getPlaceLabelByType(type) {
      return (teachingPlaceLabels[currentLang] || teachingPlaceLabels.en)[type] || type;
    }

    function getTypeForFormulaIndex(index, length) {
      const order = ["one", "ten", "hundred", "thousand", "ten-thousand", "hundred-thousand"];
      const positionFromRight = length - 1 - index;
      return order[positionFromRight] || "";
    }

    function getSubtractionBorrowTeachingSteps(a, b) {
      const order = ["one", "ten", "hundred", "thousand"];
      const counts = getExpectedCounts(a);
      const subtractCounts = getExpectedCounts(b);
      const steps = [];
      let guard = 0;

      function firstInsufficientIndex() {
        for (let i = 0; i < order.length - 1; i++) {
          if ((counts[order[i]] || 0) < (subtractCounts[order[i]] || 0)) return i;
        }
        return -1;
      }

      let neededIndex = firstInsufficientIndex();
      while (neededIndex !== -1 && guard < 12) {
        guard++;

        let sourceIndex = neededIndex + 1;
        while (sourceIndex < order.length && (counts[order[sourceIndex]] || 0) <= 0) {
          sourceIndex++;
        }
        if (sourceIndex >= order.length) break;

        const source = order[sourceIndex];
        const target = order[sourceIndex - 1];
        const needed = order[neededIndex];
        const beforeSource = counts[source] || 0;
        const beforeTarget = counts[target] || 0;
        const beforeNeeded = counts[needed] || 0;

        counts[source] = beforeSource - 1;
        counts[target] = beforeTarget + 10;

        steps.push({
          needed,
          source,
          target,
          beforeNeeded,
          beforeSource,
          afterSource: counts[source],
          beforeTarget,
          afterTarget: counts[target]
        });

        neededIndex = firstInsufficientIndex();
      }

      return steps;
    }

    function getWorkingTopDigitsForSubtraction(a, b, length, topHelperDigits) {
      const hasBorrowRow = topHelperDigits.some(item => String(item || "") !== "");
      return hasBorrowRow ? topHelperDigits.map(item => Number(item || 0)) : padDigits(a, length).map(Number);
    }

    function getRegroupStepText(totalSteps) {
      const text = teachingTextData[currentLang] || teachingTextData.en;
      if (!totalSteps) return "";
      if (subtractionStepIndex === 0) return text.pressStep(totalSteps);
      if (subtractionRegrouped) return text.borrowDone;
      return text.stepDone(subtractionStepIndex, totalSteps);
    }

    function updateRegroupButtonLabel() {
      const text = inputTextData[currentLang];
      if (currentMode === "addition") {
        const totalSteps = getAdditionLearningPlaces().length;
        const currentStep = Math.min(additionStepIndex, totalSteps);
        regroupBtn.textContent = `${text.regroup} ${currentStep}/${totalSteps}`;
        return;
      }
      const totalSteps = isOperationMode() && currentMode === "subtraction"
        ? getSubtractionBorrowTeachingSteps(additionNumbers.a, additionNumbers.b).length
        : 0;
      if (!totalSteps) {
        regroupBtn.textContent = text.regroup;
        return;
      }
      const currentStep = subtractionRegrouped ? totalSteps : Math.min(subtractionStepIndex, totalSteps);
      regroupBtn.textContent = `${text.regroup} ${currentStep}/${totalSteps}`;
    }

    function updateTeachingPanel() {
      const hasGuide = isOperationMode() && (additionBuilt || additionPracticeBuilt || additionFreeBuilt);
      if (!hasGuide) {
        teachingPanel.classList.add("hidden");
        teachingPanel.classList.remove("expanded");
        teachingPanel.innerHTML = "";
        return;
      }

      const text = teachingTextData[currentLang] || teachingTextData.en;
      const a = Math.max(0, Math.floor(additionNumbers.a || 0));
      const b = Math.max(0, Math.floor(additionNumbers.b || 0));
      const result = getOperationResult();
      const length = Math.max(String(a).length, String(b).length, String(result).length, 1);
      const topDigitsOriginal = padDigits(a, length).map(Number);
      const bottomDigits = padDigits(b, length).map(Number);
      const answerDigits = padDigits(result, length).map(Number);
      let status = "";
      let detailsHtml = "";

      if (currentMode === "addition") {
        status = text.additionRule;
        let carry = 0;
        const steps = [];

        for (let i = length - 1; i >= 0; i--) {
          const place = getPlaceLabelByType(getTypeForFormulaIndex(i, length));
          const leftPlace = i > 0 ? getPlaceLabelByType(getTypeForFormulaIndex(i - 1, length)) : "";
          const top = topDigitsOriginal[i];
          const bottom = bottomDigits[i];
          const totalHere = top + bottom + carry;
          const writeDigit = totalHere % 10;
          const nextCarry = Math.floor(totalHere / 10);
          const firstLine = carry > 0
            ? text.addWithCarryIn(place, top, bottom, carry, totalHere)
            : text.addNoCarry(place, top, bottom, totalHere);
          const secondLine = nextCarry > 0 && leftPlace
            ? text.addCarry(writeDigit, leftPlace)
            : text.addNoMoreCarry(writeDigit);

          steps.push(`
            <div class="borrow-step-card">
              <div class="borrow-step-head">${text.step} ${steps.length + 1}: ${place}</div>
              <div class="borrow-step-line">${firstLine}</div>
              <div class="borrow-step-line">${secondLine}</div>
            </div>
          `);

          carry = nextCarry;
        }

        detailsHtml = `
          ${steps.join("")}
          <div class="teaching-mini-note">${answerVisible ? text.pressFormula : text.pressAnswer}</div>
        `;
      } else {
        const borrowSteps = getSubtractionBorrowTeachingSteps(a, b);
        status = borrowSteps.length ? getRegroupStepText(borrowSteps.length) : text.noBorrow;

        if (borrowSteps.length) {
          detailsHtml += borrowSteps.map((step, index) => {
            const place = getPlaceLabelByType(step.needed);
            const source = getPlaceLabelByType(step.source);
            const target = getPlaceLabelByType(step.target);
            const subtractValue = getExpectedCounts(b)[step.needed] || 0;
            const currentTopAfterStep = step.needed === step.target ? step.afterTarget : step.beforeNeeded;
            const currentAnswerAfterStep = currentTopAfterStep - subtractValue;
            const highlightIndex = subtractionStepIndex > 0 ? Math.min(subtractionStepIndex - 1, borrowSteps.length - 1) : -1;
            const currentClass = index === highlightIndex ? " current-step" : "";

            return `
              <div class="borrow-step-card${currentClass}">
                <div class="borrow-step-head">${text.step} ${index + 1}: ${place}</div>
                <div class="borrow-step-line">${text.subNeedBorrow(place, step.beforeNeeded || 0, subtractValue)}</div>
                <div class="borrow-step-line">${text.subBorrow(source, target)}</div>
                <div class="borrow-step-line">${text.subChange(source, step.beforeSource, step.afterSource, target, step.beforeTarget, step.afterTarget)}</div>
                ${step.needed === step.target ? `<div class="borrow-step-line">${text.subAfterBorrow(place, currentTopAfterStep, subtractValue, currentAnswerAfterStep)}</div>` : ""}
              </div>
            `;
          }).join("");
        }

        const topHelperDigits = getSubtractionBorrowDigits(a, b, length);
        const topDigits = getWorkingTopDigitsForSubtraction(a, b, length, topHelperDigits);
        const calcHtml = [];

        for (let i = length - 1; i >= 0; i--) {
          const place = getPlaceLabelByType(getTypeForFormulaIndex(i, length));
          calcHtml.push(`<div class="calc-chip">${text.subNormal(place, topDigits[i], bottomDigits[i], answerDigits[i])}</div>`);
        }

        detailsHtml += `
          <div class="explain-title">${text.finalTitle}</div>
          <div class="calc-list">${calcHtml.join("")}</div>
          <div class="teaching-mini-note">${answerVisible ? text.pressFormula : text.pressAnswer}</div>
        `;
      }

      const toggleText = teachingExpanded ? text.hideGuide : text.showGuide;
      const collapsedNote = teachingExpanded ? "" : `<div class="teaching-mini-note">${text.guideCollapsedNote}</div>`;

      teachingPanel.innerHTML = `
        <div class="teaching-progress">
          <span class="teaching-progress-badge">${text.statusLabel}</span>
          <span class="teaching-status">${status}</span>
          <button class="guide-toggle" type="button" data-guide-toggle>${toggleText}</button>
        </div>
        ${collapsedNote}
        ${teachingExpanded ? `<div class="teaching-details">${detailsHtml}</div>` : ""}
      `;

      teachingPanel.classList.remove("hidden");
      teachingPanel.classList.toggle("expanded", teachingExpanded);
    }

    function updateFormulaExplanation(a, b, result, length, topHelperDigits) {
      const text = teachingTextData[currentLang] || teachingTextData.en;
      const topDigitsOriginal = padDigits(a, length).map(Number);
      const bottomDigits = padDigits(b, length).map(Number);
      const answerDigits = padDigits(result, length).map(Number);

      if (currentMode === "addition") {
        let carry = 0;
        const steps = [];

        for (let i = length - 1; i >= 0; i--) {
          const place = getPlaceLabelByType(getTypeForFormulaIndex(i, length));
          const leftPlace = i > 0 ? getPlaceLabelByType(getTypeForFormulaIndex(i - 1, length)) : "";
          const top = topDigitsOriginal[i];
          const bottom = bottomDigits[i];
          const totalHere = top + bottom + carry;
          const writeDigit = totalHere % 10;
          const nextCarry = Math.floor(totalHere / 10);

          const firstLine = carry > 0
            ? text.addWithCarryIn(place, top, bottom, carry, totalHere)
            : text.addNoCarry(place, top, bottom, totalHere);

          const secondLine = nextCarry > 0 && leftPlace
            ? text.addCarry(writeDigit, leftPlace)
            : text.addNoMoreCarry(writeDigit);

          steps.push(`
            <div class="borrow-step-card">
              <div class="borrow-step-head">${text.step} ${steps.length + 1}: ${place}</div>
              <div class="borrow-step-line">${firstLine}</div>
              <div class="borrow-step-line">${secondLine}</div>
            </div>
          `);

          carry = nextCarry;
        }

        const hasCarryNote = topHelperDigits.some(item => String(item || "") !== "");
        formulaExplain.innerHTML = `
          <div class="explain-title">${text.additionTitle}</div>
          <div class="easy-rule">${text.additionRule}</div>
          ${hasCarryNote ? `<div class="easy-rule">${text.formulaCarryNote}</div>` : ""}
          ${steps.join("")}
        `;
        formulaExplain.classList.remove("hidden");
        return;
      }

      if (currentMode !== "subtraction") {
        formulaExplain.classList.add("hidden");
        formulaExplain.innerHTML = "";
        return;
      }

      const topDigits = getWorkingTopDigitsForSubtraction(a, b, length, topHelperDigits);
      const borrowSteps = getSubtractionBorrowTeachingSteps(a, b);

      const borrowHtml = borrowSteps.length
        ? borrowSteps.map((step, index) => {
            const place = getPlaceLabelByType(step.needed);
            const source = getPlaceLabelByType(step.source);
            const target = getPlaceLabelByType(step.target);
            const subtractValue = getExpectedCounts(b)[step.needed] || 0;
            const currentTopAfterStep = step.needed === step.target ? step.afterTarget : step.beforeNeeded;
            const currentAnswerAfterStep = currentTopAfterStep - subtractValue;

            return `
              <div class="borrow-step-card">
                <div class="borrow-step-head">${text.step} ${index + 1}: ${place}</div>
                <div class="borrow-step-line">${text.subNeedBorrow(place, step.beforeNeeded || 0, subtractValue)}</div>
                <div class="borrow-step-line">${text.subBorrow(source, target)}</div>
                <div class="borrow-step-line">${text.subChange(source, step.beforeSource, step.afterSource, target, step.beforeTarget, step.afterTarget)}</div>
                ${step.needed === step.target ? `<div class="borrow-step-line">${text.subAfterBorrow(place, currentTopAfterStep, subtractValue, currentAnswerAfterStep)}</div>` : ""}
              </div>
            `;
          }).join("")
        : `<div class="easy-rule">${text.noBorrow}</div>`;

      const calcHtml = [];
      for (let i = length - 1; i >= 0; i--) {
        const place = getPlaceLabelByType(getTypeForFormulaIndex(i, length));
        calcHtml.push(`<div class="calc-chip">${text.subNormal(place, topDigits[i], bottomDigits[i], answerDigits[i])}</div>`);
      }

      const hasBorrowNote = topHelperDigits.some(item => String(item || "") !== "");
      formulaExplain.innerHTML = `
        <div class="explain-title">${text.subtractionTitle}</div>
        <div class="easy-rule">${text.subtractionRule}</div>
        ${hasBorrowNote ? `<div class="easy-rule">${text.formulaBorrowNote}</div>` : ""}
        ${borrowHtml}
        <div class="explain-title">${text.finalTitle}</div>
        <div class="calc-list">${calcHtml.join("")}</div>
      `;
      formulaExplain.classList.remove("hidden");
    }

    function getSubtractionBorrowDigits(a, b, length) {
      if (currentMode !== "subtraction") return Array(length).fill("");
      if (a < b) return Array(length).fill("");

      const top = padDigits(a, length).map(Number);
      const bottom = padDigits(b, length).map(Number);
      const work = [...top];
      let changed = false;

      for (let i = length - 1; i >= 0; i--) {
        if (work[i] >= bottom[i]) continue;

        let source = i - 1;
        while (source >= 0 && work[source] <= 0) source--;
        if (source < 0) return Array(length).fill("");

        work[source] -= 1;
        for (let k = source + 1; k < i; k++) {
          work[k] += 9;
        }
        work[i] += 10;
        changed = true;
      }

      if (!changed) return Array(length).fill("");
      return work.map(value => String(value));
    }

    function getPlaceValueLabels(length, lang) {
      const labels = {
        en: ["one", "ten", "hundred", "thousand"],
        zh: ["个", "十", "百", "千"],
        bm: ["sa", "puluh", "ratus", "ribu"]
      };
      const arr = labels[lang] || labels.en;
      const picked = [];
      for (let i = length - 1; i >= 0; i--) {
        picked.push(arr[i] || "");
      }
      return picked;
    }

    function renderFormulaDigits(target, digits, showZeros) {
      target.innerHTML = digits.map((d, index) => {
        const text = (d === "0" || d === 0) && !showZeros ? "" : String(d);
        return `<div>${text}</div>`;
      }).join("");
    }

    function openFormulaModal() {
      if (!isOperationMode()) return;
      if (formulaBtn.disabled) return;
      if (!additionBuilt && !additionPracticeBuilt && !additionFreeBuilt) return;

      updateFormulaView();
      formulaModal.classList.remove("hidden");
      formulaModal.setAttribute("aria-hidden", "false");
    }

    function closeFormulaModal() {
      formulaModal.classList.add("hidden");
      formulaModal.setAttribute("aria-hidden", "true");
    }

    function setMode(mode, options = {}) {
      const { preserveBlocks = false } = options;
      const modeChanged = currentMode !== mode;
      currentMode = mode;
      document.body.dataset.mode = mode;
      if (modeChanged) teachingExpanded = false;
      if (modeChanged) {
        additionStepIndex = 0;
        clearActivePlace();
        hideExchangeCoach();
      }

      if (modeChanged) {
        clearNumberInputs();
      }

      if (mode === "free") {
        clearTotalAnswerBlocks();

        if (modeChanged && !preserveBlocks) {
          placedBlocks.splice(0).forEach(block => block.remove());
          total = 0;
        }

        additionBuilt = false;
        additionPracticeBuilt = false;
        additionFreeBuilt = false;
        practiceAddBtn.classList.remove("selected");
        formulaBtn.classList.add("hidden");
        questionLine.classList.add("hidden");
        placedBlocks.forEach(block => {
          delete block.dataset.group;
          delete block.dataset.placeCategory;
        });
      } else if (isOperationMode()) {
        if (modeChanged && !preserveBlocks) {
          clearBlocks();
          additionNumbers = { a: 0, b: 0 };
        }
        additionBuilt = false;
        additionPracticeBuilt = false;
        additionFreeBuilt = true;
        practiceAddBtn.classList.remove("selected");
        formulaBtn.classList.remove("hidden");
        updateAdditionLabels();
      }

      modeSelect.value = mode;
      freeInputRow.classList.toggle("hidden", mode !== "free");
      additionInputRow.classList.toggle("hidden", !isOperationMode());
      operationSymbol.textContent = getOperationSymbol();

      if (!preserveBlocks) hideAnswer();
      else {
        closeFormulaModal();
        hideAnswer();
      }

      updateQuestionLine();
      updateAdditionButtonStates();
      updateWorkspaceLayout();
      updateDisplay();
    }

    function clearNumberInputs() {
      stopFreeChallenge({ keepBlocks: true });
      freeNumberInput.value = "";
      addNumberAInput.value = "";
      addNumberBInput.value = "";
      clearInputError();
      updateQuestionLine();
      updateAdditionButtonStates();
    }

    function clearOperationVisualState() {
      stopAllAudio();
      closeFormulaModal();
      clearBlocks();
      hideAnswer();
      additionBuilt = false;
      additionPracticeBuilt = false;
      additionFreeBuilt = true;
      subtractionRegrouped = false;
      subtractionStepCounts = null;
      subtractionStepIndex = 0;
      lastBorrowStepDetail = null;
      teachingExpanded = false;
      additionStepIndex = 0;
      clearActivePlace();
      hideExchangeCoach();
      practiceAddBtn.classList.remove("selected");
      additionNumbers = {
        a: getInputNumber(addNumberAInput),
        b: getInputNumber(addNumberBInput)
      };
      clearInputError();
      updateAdditionLabels();
      updateFormulaView();
      updateAdditionButtonStates();
      updateDisplay();
      updateWorkspaceLayout();
    }

    function clearSpecificInput(which) {
      if (which === "free") {
        stopFreeChallenge({ keepBlocks: true });
        freeNumberInput.value = "";
        if (currentMode === "free") {
          stopAllAudio();
          closeFormulaModal();
          clearBlocks();
          hideAnswer();
          clearActivePlace();
          hideExchangeCoach();
          clearInputError();
          additionBuilt = false;
          additionPracticeBuilt = false;
          additionFreeBuilt = false;
          additionNumbers = { a: 0, b: 0 };
          updateDisplay();
          updateWorkspaceLayout();
        }
        return;
      }

      if (which === "ab") {
        addNumberAInput.value = "";
        addNumberBInput.value = "";
      }

      if (isOperationMode()) {
        clearOperationVisualState();
      }
    }

    function showInputError(key) {
      currentErrorKey = key;
      inputError.textContent = errorTextData[currentLang][key];
      inputError.classList.toggle("success", key === "correct");
      inputError.classList.remove("hidden");
    }

    function showInputMessage(message, success = false) {
      currentErrorKey = "";
      inputError.textContent = message;
      inputError.classList.toggle("success", success);
      inputError.classList.remove("hidden");
    }

    function clearInputError() {
      currentErrorKey = "";
      inputError.textContent = "";
      inputError.classList.remove("success");
      inputError.classList.add("hidden");
    }

    function updateErrorMessage() {
      if (currentErrorKey) inputError.textContent = errorTextData[currentLang][currentErrorKey];
    }

    function getInputNumber(input) {
      const value = Number(input.value);
      if (!Number.isFinite(value)) return 0;
      return Math.floor(value);
    }

    function getCurrentVisualMax() {
      return isOperationMode() ? MAX_ADDITION_TOTAL : MAX_FREE_TOTAL;
    }

    function validateInputNumber(input) {
      const rawValue = Number(input.value);
      if (!Number.isInteger(rawValue)) {
        showInputError("whole");
        return null;
      }
      const value = getInputNumber(input);
      if (value < 0 || value > MAX_INPUT_NUMBER) {
        showInputError("range");
        return null;
      }
      return value;
    }

    function validateAdditionTotal(numberA, numberB) {
      if (numberA + numberB > MAX_ADDITION_TOTAL) {
        showInputError("total");
        return false;
      }
      return true;
    }

    function clearBlocks() {
      placedBlocks.splice(0).forEach(block => block.remove());
      total = 0;
    }

    function getBlockPiecesForNumber(number) {
      const pieces = [];
      let remaining = Math.max(0, Math.floor(number));
      const thousands = Math.floor(remaining / 1000); remaining %= 1000;
      const hundreds = Math.floor(remaining / 100); remaining %= 100;
      const tens = Math.floor(remaining / 10);
      const ones = remaining % 10;
      for (let i = 0; i < thousands; i++) pieces.push({ type: "thousand", value: 1000 });
      for (let i = 0; i < hundreds; i++) pieces.push({ type: "hundred", value: 100 });
      for (let i = 0; i < tens; i++) pieces.push({ type: "ten", value: 10 });
      for (let i = 0; i < ones; i++) pieces.push({ type: "one", value: 1 });
      return pieces;
    }

    function createBlockElement(type, value, group = "") {
      const block = document.createElement("img");
      block.src = `assets/${type}.png`;
      block.onerror = () => block.src = `assets/${type}.svg`;
      block.className = `block ${type}`;
      block.dataset.type = type;
      block.dataset.value = value;
      if (group) block.dataset.group = group;
      setBlockOriginalSize(block);
      workspace.appendChild(block);
      block.addEventListener("pointerdown", startMoveExisting);
      placedBlocks.push(block);
      return block;
    }

    function clearTotalAnswerBlocks() {
      for (let i = placedBlocks.length - 1; i >= 0; i--) {
        const block = placedBlocks[i];
        if (block.dataset.group !== "T") continue;
        block.remove();
        placedBlocks.splice(i, 1);
      }
    }

    function createTotalAnswerBlocks() {
      clearTotalAnswerBlocks();

      if (!(isOperationMode() && (additionBuilt || additionFreeBuilt) && answerVisible)) return;

      const result = getOperationResult();
      getBlockPiecesForNumber(result).forEach(piece => {
        const block = createBlockElement(piece.type, piece.value, "T");
        block.dataset.answerTotal = "true";
        block.style.pointerEvents = "none";
        block.style.cursor = "default";
      });
    }

    function updateAdditionTotalView() {
      const showTotal = isOperationMode() && (additionBuilt || additionFreeBuilt) && answerVisible;
      totalAnswerGroup.classList.toggle("hidden", !showTotal);
      additionLayer.classList.toggle("show-total", showTotal);
      workspace.classList.toggle("show-addition-total", showTotal);

      if (showTotal) createTotalAnswerBlocks();
      else clearTotalAnswerBlocks();

      updateAdditionButtonStates();
    }

    function buildBlocksFromNumbers(numbers, groups = []) {
      stopAllAudio();
      clearBlocks();
      const created = [];
      numbers.forEach((number, index) => {
        const safeNumber = Math.max(0, Math.floor(number));
        getBlockPiecesForNumber(safeNumber).forEach(piece => {
          created.push(createBlockElement(piece.type, piece.value, groups[index] || ""));
          total += piece.value;
        });
      });
      hideAnswer();
      updateQuestionLine();
      updateAdditionButtonStates();
      updateDisplay();
      updateWorkspaceLayout();
      animateBlockSequence(created);
    }

    function buildBlocksFromFreeInput() {
      const number = validateInputNumber(freeNumberInput);
      if (number === null) return;
      stopFreeChallenge({ keepBlocks: true });
      clearInputError();
      additionBuilt = false;
      additionPracticeBuilt = false;
      additionFreeBuilt = false;
      subtractionRegrouped = false;
      subtractionStepCounts = null;
      subtractionStepIndex = 0;
      lastBorrowStepDetail = null;
      teachingExpanded = false;
      additionStepIndex = 0;
      clearActivePlace();
      hideExchangeCoach();
      practiceAddBtn.classList.remove("selected");
      additionNumbers = { a: 0, b: 0 };
      buildBlocksFromNumbers([number], [""]);
    }

    function buildBlocksFromAdditionInput() {
      const numberA = validateInputNumber(addNumberAInput);
      if (numberA === null) return;
      const numberB = validateInputNumber(addNumberBInput);
      if (numberB === null) return;
      if (!validateOperationNumbers(numberA, numberB)) return;
      clearInputError();
      practiceAddBtn.classList.remove("selected");
      additionPracticeBuilt = false;
      additionFreeBuilt = false;
      subtractionRegrouped = false;
      subtractionStepCounts = null;
      subtractionStepIndex = 0;
      lastBorrowStepDetail = null;
      teachingExpanded = false;
      additionStepIndex = 0;
      clearActivePlace();
      hideExchangeCoach();
      additionBuilt = true;
      additionNumbers = { a: numberA, b: numberB };
      updateAdditionLabels();
      updateFormulaView();
      updateAdditionButtonStates();
      buildBlocksFromNumbers([numberA, numberB], ["A", "B"]);
      if (currentMode === "addition") {
        const text = experienceTextData[currentLang] || experienceTextData.en;
        pulsePlace("one", ["A", "B"]);
        showExchangeCoach(text.startAddition, { equation: "1 → 10 → 100 → 1000", step: 1, sticky: true });
      }
    }

    function buildPracticeFromAdditionInput() {
      const numberA = validateInputNumber(addNumberAInput);
      if (numberA === null) return;
      const numberB = validateInputNumber(addNumberBInput);
      if (numberB === null) return;
      if (!validateOperationNumbers(numberA, numberB)) return;
      clearInputError();
      practiceAddBtn.classList.add("selected");
      additionBuilt = false;
      additionFreeBuilt = false;
      subtractionRegrouped = false;
      subtractionStepCounts = null;
      subtractionStepIndex = 0;
      lastBorrowStepDetail = null;
      teachingExpanded = false;
      additionStepIndex = 0;
      clearActivePlace();
      hideExchangeCoach();
      additionPracticeBuilt = true;
      additionNumbers = { a: numberA, b: numberB };
      closeFormulaModal();
      clearBlocks();
      updateAdditionLabels();
      updateFormulaView();
      updateAdditionButtonStates();
      hideAnswer();
      updateDisplay();
      updateWorkspaceLayout();
    }

    sources.forEach(source => {
      source.addEventListener("pointerdown", startFromSource);
      source.addEventListener("keydown", event => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        addSourceByTap(source.dataset.type, Number(source.dataset.value));
      });
    });

    function startFromSource(e) {
      e.preventDefault();
      if (freeExchangeRunning) return;
      const source = e.currentTarget;
      const type = source.dataset.type;
      const value = Number(source.dataset.value);
      const img = source.querySelector("img");

      const ghost = document.createElement("img");
      ghost.src = img.currentSrc || img.src;
      ghost.className = "ghost";
      setGhostSize(ghost, type);
      document.body.appendChild(ghost);

      source.classList.add("tap-active");
      currentDrag = { mode: "new", pointerId: e.pointerId, type, value, ghost, source, startX: e.clientX, startY: e.clientY, moved: false };
      moveGhost(e.clientX, e.clientY);

      source.setPointerCapture(e.pointerId);
      source.addEventListener("pointermove", onSourcePointerMove);
      source.addEventListener("pointerup", onSourcePointerUp);
      source.addEventListener("pointercancel", onSourcePointerUp);
    }

    function setGhostSize(ghost, type) {
      const [width, height] = getOriginalBlockSize(type);
      ghost.style.width = width + "px";
      ghost.style.height = height + "px";
    }

    function onSourcePointerMove(e) {
      if (!currentDrag) return;
      if (Math.hypot(e.clientX - currentDrag.startX, e.clientY - currentDrag.startY) > 8) currentDrag.moved = true;
      moveGhost(e.clientX, e.clientY);
      highlightDropTarget(e.clientX, e.clientY, currentDrag.type);
    }

    function onSourcePointerUp(e) {
      if (!currentDrag) return;
      const source = e.currentTarget;
      source.removeEventListener("pointermove", onSourcePointerMove);
      source.removeEventListener("pointerup", onSourcePointerUp);
      source.removeEventListener("pointercancel", onSourcePointerUp);
      source.classList.remove("tap-active");
      document.querySelectorAll(".drop-target-active, .practice-error").forEach(element => element.classList.remove("drop-target-active", "practice-error"));

      const rect = workspace.getBoundingClientRect();
      const isInside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;

      if (isInside) {
        clearInputError();

        if (isOperationMode() && additionBuilt) {
          switchOperationBuiltToFreeDrag();
          const target = findValidAdditionTargetAt(e.clientX, e.clientY, currentDrag.type);
          if (target) addPracticeBlock(currentDrag.type, currentDrag.value, target.group, target.category);
        } else if (isOperationMode() && (additionPracticeBuilt || additionFreeBuilt)) {
          if (additionFreeBuilt && hasOperationQuestionInputs()) {
            clearOperationQuestionInputs();
            clearInputError();
            syncAdditionNumbersFromBlocks();
            updateAdditionLabels();
            updateAdditionButtonStates();
          }
          const target = findValidAdditionTargetAt(e.clientX, e.clientY, currentDrag.type);
          if (target) addPracticeBlock(currentDrag.type, currentDrag.value, target.group, target.category);
        } else {
          const target = findFreeCategoryAt(e.clientX, e.clientY);
          if (target?.category === currentDrag.type) {
            addBlock(currentDrag.type, currentDrag.value, e.clientX - rect.left, e.clientY - rect.top);
          } else {
            rejectFreeDrop(currentDrag.type, target?.category || "");
          }
        }
      } else if (!currentDrag.moved) {
        addSourceByTap(currentDrag.type, currentDrag.value);
      }

      currentDrag.ghost.remove();
      currentDrag = null;
    }

    function addSourceByTap(type, value) {
      if (currentMode === "free") {
        addBlock(type, value, workspace.clientWidth / 2, workspace.clientHeight / 2);
        return;
      }
      if (additionBuilt) switchOperationBuiltToFreeDrag();
      const target = getTapTargetForBlock(type);
      if (target) addPracticeBlock(type, value, target.group, target.category);
    }

    function getTapTargetForBlock(type) {
      if (!isOperationMode()) return null;
      if (additionPracticeBuilt) {
        const expected = { A: getExpectedCounts(additionNumbers.a), B: getExpectedCounts(additionNumbers.b) };
        for (const group of ["A", "B"]) {
          const actual = placedBlocks.filter(block => block.dataset.group === group && block.dataset.placeCategory === type && block.dataset.type === type).length;
          if (actual < (expected[group][type] || 0)) return { group, category: type };
        }
      }
      const countA = placedBlocks.filter(block => block.dataset.group === "A" && block.dataset.type === type).length;
      const countB = placedBlocks.filter(block => block.dataset.group === "B" && block.dataset.type === type).length;
      return { group: countA <= countB ? "A" : "B", category: type };
    }

    function switchAdditionToFreeMode() {
      if (isOperationMode()) {
        switchOperationBuiltToFreeDrag();
        return;
      }

      setMode("free", { preserveBlocks: true });
      additionBuilt = false;
      additionPracticeBuilt = false;
      additionFreeBuilt = false;
      subtractionRegrouped = false;
      subtractionStepCounts = null;
      additionNumbers = { a: 0, b: 0 };
      closeFormulaModal();
    }

    function moveGhost(x, y) {
      if (!currentDrag || !currentDrag.ghost) return;
      currentDrag.ghost.style.left = x + "px";
      currentDrag.ghost.style.top = y + "px";
    }

    function addBlock(type, value, x, y) {
      if (total + value > getCurrentVisualMax()) {
        showInputError(isOperationMode() ? "total" : "freeTotal");
        return;
      }

      if (freeChallengeActive) freeChallengeSolved = false;
      const block = createBlockElement(type, value);
      total += value;
      hideAnswer();
      updateDisplay();
      updateWorkspaceLayout();
      requestAnimationFrame(() => requestAnimationFrame(() => {
        arrangeBlocksByCategory();
        setTimeout(() => settleBlock(block), 70);
      }));
    }

    function addPracticeBlock(type, value, group, placeCategory) {
      if (total + value > getCurrentVisualMax()) {
        showInputError(isOperationMode() ? "total" : "freeTotal");
        return null;
      }

      const block = createBlockElement(type, value, group);
      block.dataset.placeCategory = placeCategory;
      total += value;

      if (additionFreeBuilt) {
        subtractionRegrouped = false;
        subtractionStepCounts = null;
        subtractionStepIndex = 0;
        lastBorrowStepDetail = null;
      teachingExpanded = false;
        syncAdditionNumbersFromBlocks();
        updateFormulaView();
      }

      hideAnswer();
      updateDisplay();
      updateWorkspaceLayout();
      requestAnimationFrame(() => {
        settleBlock(block);
        pulsePlace(placeCategory, [group]);
      });
      return block;
    }

    function removePlacedBlock(block) {
      const index = placedBlocks.indexOf(block);
      if (index === -1 || block.dataset.group === "T") return;
      block.classList.add("block-exit");
      playBlockSound(.72);
      setTimeout(() => block.remove(), 210);
      placedBlocks.splice(index, 1);
      total = Math.max(0, total - Number(block.dataset.value || 0));
      if (freeChallengeActive) freeChallengeSolved = false;
      if (additionFreeBuilt) syncAdditionNumbersFromBlocks();
      hideAnswer();
      updateFormulaView();
      updateDisplay();
      updateWorkspaceLayout();
    }

    function findAdditionTargetAt(clientX, clientY) {
      for (const box of additionBoxes) {
        const rect = box.getBoundingClientRect();
        const inside = clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
        if (!inside) continue;
        return { group: box.dataset.group, category: box.dataset.category };
      }
      return null;
    }

    function findValidAdditionTargetAt(clientX, clientY, type) {
      const target = findAdditionTargetAt(clientX, clientY);
      if (!target) return null;
      if (target.category !== type) return null;
      return target;
    }

    function startMoveExisting(e) {
      e.preventDefault();
      if (freeExchangeRunning) return;
      if (e.currentTarget.dataset.group === "T") return;
      if (isOperationMode() && additionBuilt) switchOperationBuiltToFreeDrag();
      else if (isOperationMode() && additionFreeBuilt && hasOperationQuestionInputs()) {
        clearOperationQuestionInputs();
        clearInputError();
        syncAdditionNumbersFromBlocks();
        updateAdditionLabels();
        updateAdditionButtonStates();
      }
      if (answerVisible) hideAnswer();
      updateDisplay();

      const block = e.currentTarget;
      const rect = workspace.getBoundingClientRect();
      const blockRect = block.getBoundingClientRect();
      block.classList.add("dragging");
      currentDrag = {
        mode: "move",
        block,
        offsetX: e.clientX - blockRect.left,
        offsetY: e.clientY - blockRect.top,
        workspaceRect: rect,
        lastLeft: parseFloat(block.style.left) || 0,
        lastTop: parseFloat(block.style.top) || 0,
        startX: e.clientX,
        startY: e.clientY,
        moved: false
      };

      block.setPointerCapture(e.pointerId);
      block.addEventListener("pointermove", moveExisting);
      block.addEventListener("pointerup", stopMoveExisting);
      block.addEventListener("pointercancel", stopMoveExisting);
    }

    function moveExisting(e) {
      if (!currentDrag || currentDrag.mode !== "move") return;
      const { block, offsetX, offsetY, workspaceRect } = currentDrag;
      if (Math.hypot(e.clientX - currentDrag.startX, e.clientY - currentDrag.startY) > 6) currentDrag.moved = true;
      highlightDropTarget(e.clientX, e.clientY, block.dataset.type);
      const maxX = workspace.clientWidth - block.offsetWidth;
      const maxY = workspace.clientHeight - block.offsetHeight;
      const nextLeft = clamp(e.clientX - workspaceRect.left - offsetX, 0, maxX);
      const nextTop = clamp(e.clientY - workspaceRect.top - offsetY, 0, maxY);
      if (!hasOverlap(block, nextLeft, nextTop)) {
        block.style.left = nextLeft + "px";
        block.style.top = nextTop + "px";
        currentDrag.lastLeft = nextLeft;
        currentDrag.lastTop = nextTop;
      } else {
        block.style.left = currentDrag.lastLeft + "px";
        block.style.top = currentDrag.lastTop + "px";
      }
    }

    function stopMoveExisting(e) {
      const block = e.currentTarget;
      block.removeEventListener("pointermove", moveExisting);
      block.removeEventListener("pointerup", stopMoveExisting);
      block.removeEventListener("pointercancel", stopMoveExisting);
      block.classList.remove("dragging");
      document.querySelectorAll(".drop-target-active, .practice-error").forEach(element => element.classList.remove("drop-target-active", "practice-error"));

      if (currentDrag && !currentDrag.moved) {
        removePlacedBlock(block);
        currentDrag = null;
        return;
      }

      if (currentMode === "free") {
        const target = findFreeCategoryAt(e.clientX, e.clientY);
        if (target?.category === block.dataset.type) {
          clearInputError();
          pulsePlace(block.dataset.type);
        } else {
          rejectFreeDrop(block.dataset.type, target?.category || "");
        }
        updateWorkspaceLayout();
        setTimeout(() => settleBlock(block), 80);
        currentDrag = null;
        return;
      }

      if (isOperationMode() && (additionPracticeBuilt || additionFreeBuilt)) {
        const target = findValidAdditionTargetAt(e.clientX, e.clientY, block.dataset.type);
        if (target) {
          block.dataset.group = target.group;
          block.dataset.placeCategory = target.category;
        }

        if (additionFreeBuilt) {
          subtractionRegrouped = false;
          subtractionStepCounts = null;
          subtractionStepIndex = 0;
          lastBorrowStepDetail = null;
      teachingExpanded = false;
          syncAdditionNumbersFromBlocks();
          updateFormulaView();
        }

        updateWorkspaceLayout();
      }

      settleBlock(block);

      currentDrag = null;
    }

    async function reset() {
      stopAllAudio();
      closeFormulaModal();
      const blocksToRemove = [...placedBlocks];
      animateBlockSequence(blocksToRemove, true);
      if (blocksToRemove.length) await wait(Math.min(700, 300 + blocksToRemove.length * 20));
      additionBuilt = false;
      additionPracticeBuilt = false;
      additionFreeBuilt = false;
      subtractionRegrouped = false;
      subtractionStepCounts = null;
      subtractionStepIndex = 0;
      lastBorrowStepDetail = null;
      teachingExpanded = false;
      additionStepIndex = 0;
      clearActivePlace();
      hideExchangeCoach();
      additionNumbers = { a: 0, b: 0 };
      clearNumberInputs();
      hideAnswer();
      placedBlocks.splice(0).forEach(block => block.remove());
      total = 0;
      updateDisplay();
      updateWorkspaceLayout();
    }

    function updateDisplay() {
      const displayValue = answerVisible && isOperationMode() && (additionBuilt || additionFreeBuilt) ? getOperationResult() : total;
      display.textContent = displayValue.toString();
      wordDisplay.textContent = languageData[currentLang].words(displayValue);
      display.classList.toggle("hidden", !answerVisible);
      wordDisplay.classList.toggle("hidden", !answerVisible);
      document.body.classList.toggle("answer-shown", answerVisible);
      speakBtn.disabled = !answerVisible;
      const usingAdditionArea = isOperationMode() && (additionBuilt || additionPracticeBuilt || additionFreeBuilt);
      hint.style.display = (total === 0 && !usingAdditionArea) ? "grid" : "none";
      updateTeachingPanel();
      updateRegroupButtonLabel();
    }

    function showAnswer() {
      answerVisible = true;
      updateAdditionButtonStates();
      updateDisplay();
      updateWorkspaceLayout();

      if (isOperationMode()) {
        requestAnimationFrame(() => requestAnimationFrame(() => {
          updateWorkspaceLayout();
          arrangeBlocksForAddition();
          setTimeout(arrangeBlocksForAddition, 120);
          setTimeout(() => animateBlockSequence(placedBlocks.filter(block => block.dataset.group === "T")), 180);
        }));
      } else {
        animatePlaceValueTour();
      }
    }

    function animatePlaceValueTour() {
      const places = ["thousand", "hundred", "ten", "one"]
        .filter(place => placedBlocks.some(block => block.dataset.type === place));
      places.forEach((place, index) => setTimeout(() => {
        pulsePlace(place);
        playBlockSound(1 - index * .08);
      }, 120 + index * 260));
      if (places.length) setTimeout(clearActivePlace, 450 + places.length * 260);
    }

    function getNextFreeExchangeStage() {
      const exchanges = [
        { from: "one", to: "ten", toValue: 10 },
        { from: "ten", to: "hundred", toValue: 100 },
        { from: "hundred", to: "thousand", toValue: 1000 }
      ];
      for (const exchange of exchanges) {
        const blocks = placedBlocks.filter(block => !block.dataset.group && block.dataset.type === exchange.from);
        const resultCount = Math.floor(blocks.length / 10);
        if (resultCount > 0) {
          return { ...exchange, resultCount, sourceBlocks: blocks.slice(0, resultCount * 10) };
        }
      }
      return null;
    }

    function setFreeExchangeBusy(busy) {
      freeExchangeRunning = busy;
      workspace.classList.toggle("is-exchanging", busy);
      answerBtn.disabled = busy;
      resetBtn.disabled = busy;
      buildFreeBtn.disabled = busy;
      freeChallengeBtn.disabled = busy;
      checkFreeChallengeBtn.disabled = busy;
      clearFreeInputBtn.disabled = busy;
      freeNumberInput.disabled = busy;
      modeSelect.disabled = busy;
      if (!busy) updateAdditionButtonStates();
    }

    async function animateFreeExchangeStage(stage, step) {
      const text = experienceTextData[currentLang] || experienceTextData.en;
      const labels = categoryTextData[currentLang] || categoryTextData.en;
      const sourceBox = document.querySelector(`.category-box[data-category="${stage.from}"]`);
      const workspaceRect = workspace.getBoundingClientRect();
      const sourceRect = sourceBox.getBoundingClientRect();
      const targetX = sourceRect.left - workspaceRect.left + sourceRect.width / 2;
      const targetY = sourceRect.top - workspaceRect.top + sourceRect.height / 2;

      clearActivePlace();
      sourceBox.classList.add("active-place");
      showExchangeCoach(
        text.freeExchange(stage.sourceBlocks.length, labels[stage.from], stage.resultCount, labels[stage.to]),
        { from: stage.from, to: stage.to, step, sticky: true }
      );
      playExchangeSound();

      stage.sourceBlocks.forEach((block, index) => {
        const left = parseFloat(block.style.left) || 0;
        const top = parseFloat(block.style.top) || 0;
        block.style.setProperty("--bundle-x", `${targetX - left - block.offsetWidth / 2}px`);
        block.style.setProperty("--bundle-y", `${targetY - top - block.offsetHeight / 2}px`);
        block.style.setProperty("--block-delay", `${Math.min(index * 12, 170)}ms`);
        block.classList.add("block-bundle-out");
      });

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      await wait(reducedMotion ? 80 : 860);

      stage.sourceBlocks.forEach(block => {
        const index = placedBlocks.indexOf(block);
        if (index !== -1) placedBlocks.splice(index, 1);
        block.remove();
      });

      const created = [];
      for (let i = 0; i < stage.resultCount; i++) {
        const block = createBlockElement(stage.to, stage.toValue);
        block.style.visibility = "hidden";
        created.push(block);
      }
      arrangeBlocksByCategory();
      await wait(reducedMotion ? 30 : 110);
      created.forEach(block => block.style.removeProperty("visibility"));
      animateBlockSequence(created);
      pulsePlace(stage.to);
      await wait(reducedMotion ? 70 : 760);
    }

    async function normalizeFreeBlocksWithAnimation() {
      if (currentMode !== "free" || freeExchangeRunning) return false;
      let stage = getNextFreeExchangeStage();
      if (!stage) return false;

      setFreeExchangeBusy(true);
      let step = 1;
      try {
        while (stage && step <= 6) {
          await animateFreeExchangeStage(stage, step);
          stage = getNextFreeExchangeStage();
          step += 1;
        }
        return true;
      } finally {
        setFreeExchangeBusy(false);
        clearActivePlace();
        updateDisplay();
        updateWorkspaceLayout();
      }
    }

    function hideAnswer() {
      answerVisible = false;
      document.body.classList.remove("answer-shown");
      display.classList.add("hidden");
      wordDisplay.classList.add("hidden");
      speakBtn.disabled = true;
      updateAdditionButtonStates();
      updateWorkspaceLayout();
      updateTeachingPanel();
    }

    function updateWorkspaceLayout() {
      closeFormulaIfNeeded();

      const usingAdditionArea = isOperationMode() && (additionBuilt || additionPracticeBuilt || additionFreeBuilt);
      workspace.classList.toggle("show-addition-area", usingAdditionArea);
      if (!usingAdditionArea) workspace.classList.remove("show-addition-total");

      updateAdditionTotalView();

      if (usingAdditionArea) {
        if (additionFreeBuilt) syncAdditionNumbersFromBlocks();
        categoryLayer.classList.add("hidden");
        categoryLayer.setAttribute("aria-hidden", "true");
        additionLayer.classList.remove("hidden");
        arrangeBlocksForAddition();
      } else if (currentMode === "free") {
        additionLayer.classList.add("hidden");
        categoryLayer.classList.remove("hidden");
        categoryLayer.setAttribute("aria-hidden", "false");
        arrangeBlocksByCategory();
      } else {
        categoryLayer.classList.add("hidden");
        categoryLayer.setAttribute("aria-hidden", "true");
        additionLayer.classList.add("hidden");
        arrangeBlocksInWorkspace();
      }
    }

    function closeFormulaIfNeeded() {
      if (!(isOperationMode() && (additionBuilt || additionPracticeBuilt || additionFreeBuilt))) closeFormulaModal();
    }

    function getBlockRectAt(block, left, top) {
      return { left, top, right: left + block.offsetWidth, bottom: top + block.offsetHeight };
    }

    function getCurrentBlockRect(block) {
      const left = parseFloat(block.style.left) || 0;
      const top = parseFloat(block.style.top) || 0;
      return getBlockRectAt(block, left, top);
    }

    function rectanglesOverlap(a, b, gap = 6) {
      return !(a.right + gap <= b.left || a.left >= b.right + gap || a.bottom + gap <= b.top || a.top >= b.bottom + gap);
    }

    function hasOverlap(block, left, top) {
      const rect = getBlockRectAt(block, left, top);
      return placedBlocks.some(other => other !== block && other.dataset.group !== "T" && rectanglesOverlap(rect, getCurrentBlockRect(other)));
    }

    function findFreePosition(block, wantedLeft, wantedTop) {
      const maxX = Math.max(0, workspace.clientWidth - block.offsetWidth);
      const maxY = Math.max(0, workspace.clientHeight - block.offsetHeight);
      const startLeft = clamp(wantedLeft, 0, maxX);
      const startTop = clamp(wantedTop, 0, maxY);
      if (!hasOverlap(block, startLeft, startTop)) return { left: startLeft, top: startTop };

      const step = 16;
      let best = null;
      let bestDistance = Infinity;
      for (let top = 0; top <= maxY; top += step) {
        for (let left = 0; left <= maxX; left += step) {
          if (hasOverlap(block, left, top)) continue;
          const distance = Math.hypot(left - startLeft, top - startTop);
          if (distance < bestDistance) {
            bestDistance = distance;
            best = { left, top };
          }
        }
      }
      return best || { left: startLeft, top: startTop };
    }

    function isMobileView() {
      return window.matchMedia("(max-width: 700px)").matches;
    }

    function getOriginalBlockSize(type) {
      const sizeSet = blockOriginalSize[type];
      return isMobileView() ? sizeSet.mobile : sizeSet.pc;
    }

    function setBlockSize(block, width, height) {
      block.style.width = width + "px";
      block.style.height = height + "px";
    }

    function setBlockOriginalSize(block) {
      const [width, height] = getOriginalBlockSize(block.dataset.type);
      setBlockSize(block, width, height);
    }

    function fitBlocksInArea(blocks, areaWidth, areaHeight) {
      if (!blocks.length) return null;
      const gap = 10;
      let best = null;
      for (let cols = 1; cols <= blocks.length; cols++) {
        const rows = Math.ceil(blocks.length / cols);
        const maxCellWidth = (areaWidth - gap * (cols - 1)) / cols;
        const maxCellHeight = (areaHeight - gap * (rows - 1)) / rows;
        if (maxCellWidth <= 0 || maxCellHeight <= 0) continue;
        let scale = 1;
        blocks.forEach(block => {
          const [ow, oh] = getOriginalBlockSize(block.dataset.type);
          scale = Math.min(scale, maxCellWidth / ow, maxCellHeight / oh);
        });
        if (scale <= 0) continue;
        const totalArea = blocks.reduce((sum, block) => {
          const [ow, oh] = getOriginalBlockSize(block.dataset.type);
          return sum + Math.floor(ow * scale) * Math.floor(oh * scale);
        }, 0);
        if (!best || totalArea > best.totalArea) best = { cols, rows, scale, gap, totalArea };
      }
      return best || { cols: 1, rows: blocks.length, scale: 0.4, gap };
    }

    function arrangeBlocksInWorkspace() {
      requestAnimationFrame(() => {
        if (isOperationMode() && additionBuilt) return;
        if (answerVisible && currentMode === "free") return;
        const blocks = [...placedBlocks];
        if (!blocks.length) return;
        const padding = 28;
        const areaLeft = padding;
        const areaTop = padding;
        const areaWidth = Math.max(40, workspace.clientWidth - padding * 2);
        const areaHeight = Math.max(40, workspace.clientHeight - padding * 2 - 38);
        const fit = fitBlocksInArea(blocks, areaWidth, areaHeight);
        if (!fit) return;
        const cellWidth = (areaWidth - fit.gap * (fit.cols - 1)) / fit.cols;
        const cellHeight = (areaHeight - fit.gap * (fit.rows - 1)) / fit.rows;
        blocks.forEach((block, index) => {
          const [ow, oh] = getOriginalBlockSize(block.dataset.type);
          const bw = Math.max(16, Math.floor(ow * fit.scale));
          const bh = Math.max(16, Math.floor(oh * fit.scale));
          setBlockSize(block, bw, bh);
          const col = index % fit.cols;
          const row = Math.floor(index / fit.cols);
          const left = areaLeft + col * (cellWidth + fit.gap) + Math.max(0, (cellWidth - bw) / 2);
          const top = areaTop + row * (cellHeight + fit.gap) + Math.max(0, (cellHeight - bh) / 2);
          block.style.left = clamp(left, 0, workspace.clientWidth - bw) + "px";
          block.style.top = clamp(top, 0, workspace.clientHeight - bh) + "px";
        });
      });
    }

    function fitBlocksInBox(blocks, boxWidth, boxHeight) {
      if (!blocks.length) return null;

      const type = blocks[0].dataset.type;
      const [originalWidth, originalHeight] = getOriginalBlockSize(type);

      // Allow much smaller blocks when the number is large.
      // This prevents 50+ thousand blocks from overflowing outside the category box.
      const isMobile = window.matchMedia("(max-width: 700px)").matches;
      const gap = isMobile
        ? (blocks.length > 120 ? 1 : blocks.length > 60 ? 2 : blocks.length > 30 ? 2 : blocks.length > 16 ? 3 : 4)
        : (blocks.length > 120 ? 2 : blocks.length > 60 ? 2 : blocks.length > 30 ? 3 : blocks.length > 16 ? 4 : 8);
      const minBlockSize = isMobile ? (blocks.length > 120 ? 3 : blocks.length > 60 ? 4 : 5) : (blocks.length > 120 ? 4 : 6);

      let best = null;

      for (let cols = 1; cols <= blocks.length; cols++) {
        const rows = Math.ceil(blocks.length / cols);

        const availableWidth = boxWidth - gap * (cols - 1);
        const availableHeight = boxHeight - gap * (rows - 1);
        if (availableWidth <= 0 || availableHeight <= 0) continue;

        const widthScale = availableWidth / (originalWidth * cols);
        const heightScale = availableHeight / (originalHeight * rows);
        const scale = Math.min(1, widthScale, heightScale);

        if (scale <= 0) continue;

        const blockWidth = Math.max(minBlockSize, Math.floor(originalWidth * scale));
        const blockHeight = Math.max(minBlockSize, Math.floor(originalHeight * scale));

        // Confirm this option really fits after minimum size is applied.
        if (blockWidth * cols + gap * (cols - 1) > boxWidth) continue;
        if (blockHeight * rows + gap * (rows - 1) > boxHeight) continue;

        const totalArea = blockWidth * blockHeight;

        if (!best || totalArea > best.totalArea) {
          best = { cols, rows, blockWidth, blockHeight, totalArea, gap };
        }
      }

      if (best) return best;

      // Last fallback: make the blocks very small but still visible.
      const cols = Math.ceil(Math.sqrt(blocks.length));
      const rows = Math.ceil(blocks.length / cols);
      const gapSmall = 2;
      return {
        cols,
        rows,
        blockWidth: Math.max(minBlockSize, Math.floor((boxWidth - gapSmall * (cols - 1)) / cols)),
        blockHeight: Math.max(minBlockSize, Math.floor((boxHeight - gapSmall * (rows - 1)) / rows)),
        totalArea: 1,
        gap: gapSmall
      };
    }

    function arrangeBlocksByCategory() {
      requestAnimationFrame(() => {
        if (currentMode !== "free") return;
        updateCategoryLabels();
        const workspaceRect = workspace.getBoundingClientRect();
        categoryBoxes.forEach(box => {
          const type = box.dataset.category;
          const blocks = placedBlocks.filter(block => block.dataset.type === type);
          const boxRect = box.getBoundingClientRect();
          const padding = 10;
          const titleSpace = 34;
          const areaLeft = boxRect.left - workspaceRect.left + padding;
          const areaTop = boxRect.top - workspaceRect.top + titleSpace;
          const areaWidth = Math.max(20, boxRect.width - padding * 2);
          const areaHeight = Math.max(20, boxRect.height - titleSpace - padding);
          const fit = fitBlocksInBox(blocks, areaWidth, areaHeight);
          if (!fit) return;
          blocks.forEach((block, index) => {
            setBlockSize(block, fit.blockWidth, fit.blockHeight);
            const col = index % fit.cols;
            const row = Math.floor(index / fit.cols);
            const left = areaLeft + col * (fit.blockWidth + fit.gap);
            const top = areaTop + row * (fit.blockHeight + fit.gap);
            block.style.left = clamp(left, 0, workspace.clientWidth - fit.blockWidth) + "px";
            block.style.top = clamp(top, 0, workspace.clientHeight - fit.blockHeight) + "px";
          });
        });
      });
    }

    function arrangeBlocksForAddition() {
      requestAnimationFrame(() => {
        if (!(isOperationMode() && (additionBuilt || additionPracticeBuilt || additionFreeBuilt))) return;

        updateAdditionLabels();
        updateCategoryLabels();

        const workspaceRect = workspace.getBoundingClientRect();

        additionBoxes.forEach(box => {
          const group = box.dataset.group;
          const type = box.dataset.category;
          const blocks = placedBlocks.filter(block => {
            if (block.dataset.group !== group) return false;
            const displayCategory = additionPracticeBuilt ? (block.dataset.placeCategory || block.dataset.type) : block.dataset.type;
            return displayCategory === type;
          });
          const boxRect = box.getBoundingClientRect();

          const isMobile = window.matchMedia("(max-width: 700px)").matches;
          const padding = isMobile ? 5 : 8;
          const titleSpace = isMobile ? 22 : 30;

          const areaLeft = boxRect.left - workspaceRect.left + padding;
          const areaTop = boxRect.top - workspaceRect.top + titleSpace;
          const areaWidth = Math.max(20, boxRect.width - padding * 2);
          const areaHeight = Math.max(20, boxRect.height - titleSpace - padding);

          const fit = fitBlocksInBox(blocks, areaWidth, areaHeight);
          if (!fit) return;

          blocks.forEach((block, index) => {
            setBlockSize(block, fit.blockWidth, fit.blockHeight);

            const col = index % fit.cols;
            const row = Math.floor(index / fit.cols);

            const left = areaLeft + col * (fit.blockWidth + fit.gap);
            const top = areaTop + row * (fit.blockHeight + fit.gap);

            block.style.left = clamp(left, 0, workspace.clientWidth - fit.blockWidth) + "px";
            block.style.top = clamp(top, 0, workspace.clientHeight - fit.blockHeight) + "px";
          });
        });
      });
    }

    function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }

    function numberToEnglish(n) {
      if (n === 0) return "zero";
      const ones = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
      const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
      function under100(num) {
        if (num < 20) return ones[num];
        const t = Math.floor(num / 10), o = num % 10;
        return tens[t] + (o ? " " + ones[o] : "");
      }
      function under1000(num) {
        if (num < 100) return under100(num);
        const h = Math.floor(num / 100), rest = num % 100;
        return ones[h] + " hundred" + (rest ? " " + under100(rest) : "");
      }
      if (n >= 1000) {
        const high = Math.floor(n / 1000), rest = n % 1000;
        return numberToEnglish(high) + " thousand" + (rest ? " " + under1000(rest) : "");
      }
      return under1000(n);
    }

    function numberToMalay(n) {
      if (n === 0) return "sifar";
      const ones = ["sifar", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "lapan", "sembilan"];
      function under100(num) {
        if (num < 10) return ones[num];
        if (num === 10) return "sepuluh";
        if (num === 11) return "sebelas";
        if (num < 20) return ones[num - 10] + " belas";
        const puluh = Math.floor(num / 10), sa = num % 10;
        return ones[puluh] + " puluh" + (sa ? " " + ones[sa] : "");
      }
      function under1000(num) {
        if (num < 100) return under100(num);
        const ratus = Math.floor(num / 100), baki = num % 100;
        let text = ones[ratus] + " ratus";
        if (baki > 0) text += " " + under100(baki);
        return text;
      }
      function underMillion(num) {
        if (num < 1000) return under1000(num);
        const ribu = Math.floor(num / 1000), baki = num % 1000;
        let text = under1000(ribu) + " ribu";
        if (baki > 0) text += " " + under1000(baki);
        return text;
      }
      return underMillion(n);
    }

    function numberToChinese(n) {
      if (n === 0) return "零";
      const digit = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
      function sectionToChinese(num) {
        const values = [1000, 100, 10, 1];
        const units = ["千", "百", "十", ""];
        let text = "", zeroPending = false;
        for (let i = 0; i < values.length; i++) {
          const value = values[i];
          const d = Math.floor(num / value) % 10;
          const hasLower = num % value !== 0;
          if (d === 0) {
            if (text !== "" && hasLower) zeroPending = true;
            continue;
          }
          if (zeroPending) { text += "零"; zeroPending = false; }
          if (value === 10 && d === 1 && text === "") text += "十";
          else text += digit[d] + units[i];
        }
        return text;
      }
      if (n < 10000) return sectionToChinese(n);
      const wan = Math.floor(n / 10000);
      const rest = n % 10000;
      let text = sectionToChinese(wan) + "万";
      if (rest > 0) {
        if (rest < 1000) text += "零";
        text += sectionToChinese(rest);
      }
      return text;
    }

    function getExpectedCounts(number) {
      let remaining = Math.max(0, Math.floor(number));
      const counts = {
        thousand: Math.floor(remaining / 1000),
        hundred: 0,
        ten: 0,
        one: 0
      };

      remaining %= 1000;
      counts.hundred = Math.floor(remaining / 100);
      remaining %= 100;
      counts.ten = Math.floor(remaining / 10);
      counts.one = remaining % 10;

      return counts;
    }

    function isPracticeAnswerCorrect() {
      return getPracticeFeedback().correct;
    }

    function getPracticeFeedback() {
      const expectedByGroup = {
        A: getExpectedCounts(additionNumbers.a),
        B: getExpectedCounts(additionNumbers.b)
      };

      const actualByGroup = {
        A: { thousand: 0, hundred: 0, ten: 0, one: 0 },
        B: { thousand: 0, hundred: 0, ten: 0, one: 0 }
      };

      let misplacedBlock = null;

      placedBlocks.forEach(block => {
        const group = block.dataset.group;
        const placeCategory = block.dataset.placeCategory;
        const type = block.dataset.type;

        if (!actualByGroup[group] || !(placeCategory in actualByGroup[group])) {
          misplacedBlock = block;
          return;
        }

        if (type !== placeCategory) {
          misplacedBlock = block;
        }

        actualByGroup[group][placeCategory]++;
      });

      if (misplacedBlock) {
        return { correct: false, reason: "wrongPlace", group: misplacedBlock.dataset.group || "A", category: misplacedBlock.dataset.type || "one" };
      }

      for (const group of ["A", "B"]) {
        for (const category of ["one", "ten", "hundred", "thousand"]) {
          const difference = actualByGroup[group][category] - expectedByGroup[group][category];
          if (difference !== 0) return { correct: false, reason: difference < 0 ? "needMore" : "tooMany", group, category, count: Math.abs(difference) };
        }
      }
      return { correct: true };
    }

    function clearPracticeBlocksOnly() {
      placedBlocks.splice(0).forEach(block => block.remove());
      total = 0;
      answerVisible = false;
      additionStepIndex = 0;
      clearActivePlace();
      hideExchangeCoach();
      updateDisplay();
      updateWorkspaceLayout();
    }

    function clearPracticeBlocksButton() {
      if (!(isOperationMode() && hasStudentBlocksInWorkspace())) return;
      clearInputError();
      clearPracticeBlocksOnly();

      if (additionPracticeBuilt) {
        practiceAddBtn.classList.add("selected");
        additionBuilt = false;
        additionFreeBuilt = false;
        additionPracticeBuilt = true;
      } else {
        practiceAddBtn.classList.remove("selected");
        additionBuilt = false;
        additionPracticeBuilt = false;
        additionFreeBuilt = true;
        additionNumbers = { a: 0, b: 0 };
      }

      updateAdditionLabels();
      updateFormulaView();
      updateAdditionButtonStates();
      updateWorkspaceLayout();
    }

    function checkPracticeAnswer() {
      if (!(isOperationMode() && additionPracticeBuilt)) return;

      document.querySelectorAll(".practice-error").forEach(element => element.classList.remove("practice-error"));
      const feedback = getPracticeFeedback();

      if (feedback.correct) {
        const text = experienceTextData[currentLang] || experienceTextData.en;
        showInputMessage(text.correct, true);
        workspace.classList.remove("feedback-wrong");
        workspace.classList.add("feedback-correct");
        setTimeout(() => workspace.classList.remove("feedback-correct"), 700);
        playFeedbackSound(true);
        showExchangeCoach(text.correct, { equation: "✓", step: 1 });

        // In subtraction practice, once the student's blocks are correct,
        // unlock Step / Langkah so the same correct blocks can continue into borrowing.
        if (currentMode === "subtraction") {
          practiceAddBtn.classList.remove("selected");
          additionPracticeBuilt = false;
          additionFreeBuilt = false;
          additionBuilt = true;
          subtractionRegrouped = false;
          subtractionStepCounts = null;
          subtractionStepIndex = 0;
          lastBorrowStepDetail = null;
          updateAdditionLabels();
          updateFormulaView();
          updateAdditionButtonStates();
          updateDisplay();
          updateWorkspaceLayout();
        }

        return;
      }

      const text = experienceTextData[currentLang] || experienceTextData.en;
      const groupLabel = feedback.group === "A" ? formulaTextData[currentLang].groupA : formulaTextData[currentLang].groupB;
      const placeLabel = getPlaceLabelByType(feedback.category);
      const message = feedback.reason === "wrongPlace"
        ? text.wrongPlace
        : text[feedback.reason](groupLabel, feedback.count, placeLabel);
      showInputMessage(message, false);
      const wrongBox = document.querySelector(`.add-box[data-group="${feedback.group}"][data-category="${feedback.category}"]`);
      wrongBox?.classList.add("practice-error");
      workspace.classList.remove("feedback-correct");
      workspace.classList.add("feedback-wrong");
      setTimeout(() => workspace.classList.remove("feedback-wrong"), 500);
      playFeedbackSound(false);
      showExchangeCoach(message, { equation: "?", step: 1 });
      practiceAddBtn.classList.add("selected");
      additionBuilt = false;
      additionFreeBuilt = false;
      subtractionRegrouped = false;
      subtractionStepCounts = null;
      subtractionStepIndex = 0;
      lastBorrowStepDetail = null;
      additionPracticeBuilt = true;
      updateAdditionLabels();
      updateAdditionButtonStates();
      updateWorkspaceLayout();
    }

    async function handleAnswerClick() {
      clearInputError();

      if (currentMode === "free") {
        const exchanged = await normalizeFreeBlocksWithAnimation();
        showAnswer();
        if (exchanged) {
          const text = experienceTextData[currentLang] || experienceTextData.en;
          showExchangeCoach(text.freeExchangeDone, { equation: `= ${total}`, step: 1 });
        }
        return;
      }

      if (isOperationMode() && additionFreeBuilt) {
        syncAdditionNumbersFromBlocks();
        if (!canShowSubtractionAnswerNow()) return;
        updateFormulaView();
        showAnswer();
        updateAdditionButtonStates();
        return;
      }

      if (isOperationMode() && additionPracticeBuilt) {
        practiceAddBtn.classList.remove("selected");
        additionPracticeBuilt = false;
        additionFreeBuilt = false;
        subtractionRegrouped = false;
        subtractionStepCounts = null;
        additionBuilt = true;
        buildBlocksFromNumbers([additionNumbers.a, additionNumbers.b], ["A", "B"]);
        updateAdditionButtonStates();

        if (!canShowSubtractionAnswerNow()) return;

        showAnswer();
        return;
      }

      if (isOperationMode() && additionBuilt) {
        if (!canShowSubtractionAnswerNow()) return;
        showAnswer();
        return;
      }

      showAnswer();
    }

    resetBtn.addEventListener("click", reset);
    resetBtn.addEventListener("pointerdown", e => e.stopPropagation());
    answerBtn.addEventListener("click", handleAnswerClick);
    answerBtn.addEventListener("pointerdown", e => e.stopPropagation());
    formulaBtn.addEventListener("pointerdown", e => e.stopPropagation());

    const bmCommonAudioWords = ["sifar", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "lapan", "sembilan", "sepuluh", "sebelas", "belas", "puluh", "ratus", "ribu"];
    const bmAudioUrlCache = new Map();

    function getBmAudioCandidatePaths(name) {
      return [`assets/audio/bm/${name.trim().toLowerCase()}.MP3`];
    }

    function preloadMalayAudio() {
      if (malayAudioPreloaded) return;
      malayAudioPreloaded = true;
      bmCommonAudioWords.forEach(word => {
        getBmAudioCandidatePaths(word).forEach(src => {
          const audio = new Audio();
          audio.preload = "auto";
          audio.src = src;
          audio.load();
        });
      });
    }

    document.addEventListener("pointerdown", () => { if (currentLang === "bm") preloadMalayAudio(); }, { once: true });
    speakBtn.addEventListener("click", speakCurrentAnswer);

    function getCurrentSpokenValue() {
      if (answerVisible && isOperationMode() && (additionBuilt || additionFreeBuilt)) {
        return getOperationResult();
      }
      return total;
    }

    async function speakCurrentAnswer() {
      if (!answerVisible) return;
      const text = languageData[currentLang].words(getCurrentSpokenValue());
      if (!text) return;
      if (currentLang === "bm") {
        window.speechSynthesis?.cancel();
        await playMalayMp3Sequence(text);
        return;
      }
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = languageData[currentLang].speechLang;
      utterance.voice = getPreferredVoice(currentLang);
      if (currentLang === "zh") { utterance.rate = 0.85; utterance.pitch = 1.05; }
      else { utterance.rate = 0.88; utterance.pitch = 1.05; }
      window.speechSynthesis.speak(utterance);
    }

    function stopAllAudio() {
      bmAudioToken++;
      if (currentAudio) { currentAudio.pause(); currentAudio.currentTime = 0; }
      window.speechSynthesis?.cancel();
    }

    async function playMalayMp3Sequence(text) {
      bmAudioToken++;
      const token = bmAudioToken;
      if (currentAudio) { currentAudio.pause(); currentAudio.currentTime = 0; }
      const chunks = makeMalayAudioChunks(text);
      for (const chunk of chunks) {
        if (token !== bmAudioToken) return;
        await playMalayChunkMp3(chunk, token);
        await wait(0);
      }
    }

    function makeMalayAudioChunks(text) {
      const rawWords = text.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const chunks = [];
      for (const word of rawWords) {
        if (word === "seratus") { chunks.push("satu", "ratus"); continue; }
        if (word === "seribu") { chunks.push("satu", "ribu"); continue; }
        chunks.push(word);
      }
      return chunks;
    }

    async function playMalayChunkMp3(chunk, token) {
      const phraseOk = await playMalayFileMp3(chunk, token, true);
      if (phraseOk) return true;
      if (chunk.includes(" ")) {
        let anyOk = false;
        const parts = chunk.split(/\s+/).filter(Boolean);
        for (const part of parts) {
          if (token !== bmAudioToken) return false;
          const ok = await playMalayFileMp3(part, token, false);
          anyOk = anyOk || ok;
          await wait(0);
        }
        return anyOk;
      }
      return false;
    }

    async function playMalayFileMp3(name, token, allowPhraseVariants) {
      const clean = name.trim().toLowerCase().replace(/\s+/g, " ");
      if (clean.includes(" ") || !bmCommonAudioWords.includes(clean)) return false;
      const src = bmAudioUrlCache.get(clean) || `assets/audio/bm/${clean}.MP3`;
      const ok = await playOneMp3(src, token);
      if (ok) bmAudioUrlCache.set(clean, src);
      else console.warn("Missing BM audio file:", clean);
      return ok;
    }

    function playOneMp3(src, token) {
      return new Promise(resolve => {
        if (token !== bmAudioToken) return resolve(false);
        const audio = new Audio(src);
        currentAudio = audio;
        audio.playbackRate = 1.18;
        audio.onended = () => resolve(true);
        audio.onerror = () => resolve(false);
        audio.play().catch(() => resolve(false));
      });
    }

    function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

    function getPreferredVoice(lang) {
      const voices = window.speechSynthesis.getVoices();
      const femaleKeywords = ["female", "woman", "girl", "zira", "aria", "jenny", "samantha", "victoria", "susan", "karen", "moira", "tessa"];
      const soundsFemale = voice => femaleKeywords.some(keyword => voice.name.toLowerCase().includes(keyword));
      const byLang = code => voices.filter(v => v.lang.toLowerCase() === code.toLowerCase());
      const byLangPrefix = prefix => voices.filter(v => v.lang.toLowerCase().startsWith(prefix.toLowerCase()));
      const chooseFemale = list => list.find(soundsFemale) || list[0] || null;
      if (lang === "en") return chooseFemale(byLang("en-US").concat(byLang("en-GB")).concat(byLangPrefix("en")));
      if (lang === "zh") {
        const list = byLang("zh-CN").concat(byLang("zh-TW")).concat(byLang("zh-HK")).concat(byLangPrefix("zh"));
        return list[0] || null;
      }
      return null;
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = () => { window.speechSynthesis.getVoices(); };
    }

    let resizeReflowTimer = null;
    window.setLabBlockZoom = factor => {
      for (const [type, sizes] of Object.entries(baseBlockOriginalSize)) {
        blockOriginalSize[type].pc = sizes.pc.map(value => Math.round(value * factor));
        blockOriginalSize[type].mobile = sizes.mobile.map(value => Math.round(value * factor));
      }
      placedBlocks.forEach(setBlockOriginalSize);
      updateWorkspaceLayout();
    };
    window.addEventListener("resize", () => {
      clearTimeout(resizeReflowTimer);
      resizeReflowTimer = setTimeout(updateWorkspaceLayout, 80);
    });

    updateInputLabels();
    setMode("free");
    updateCategoryLabels();
    updateAdditionLabels();
    updateFormulaView();
    setLanguage("en");
