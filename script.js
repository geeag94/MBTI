// MBTI 질문 데이터
const questions = [
    // E/I (외향/내향) - 5개
    {
        category: "E/I",
        question: "주말에 약속이 없을 때, 당신은?",
        optionA: { text: "새로운 사람들을 만나러 나가고 싶어요!", type: "E" },
        optionB: { text: "집에서 편하게 쉬는 게 좋아요", type: "I" }
    },
    {
        category: "E/I",
        question: "모르는 사람이 많은 파티에 갔을 때, 당신은?",
        optionA: { text: "먼저 말을 걸며 대화를 시작해요", type: "E" },
        optionB: { text: "익숙한 사람이 나타날 때까지 기다려요", type: "I" }
    },
    {
        category: "E/I",
        question: "팀 프로젝트를 진행할 때, 당신은?",
        optionA: { text: "여러 사람과 함께 활발하게 진행해요", type: "E" },
        optionB: { text: "소수의 인원으로 조용히 진행해요", type: "I" }
    },
    {
        category: "E/I",
        question: "에너지를 얻는 방법은?",
        optionA: { text: "사람들과 함께 있는 시간", type: "E" },
        optionB: { text: "혼자만의 시간을 보내는 것", type: "I" }
    },
    {
        category: "E/I",
        question: "새로운 환경에 갔을 때, 당신은?",
        optionA: { text: "쉽게 적응하고 사람들과 어울려요", type: "E" },
        optionB: { text: "천천히 관찰하며 적응하는 편이에요", type: "I" }
    },

    // S/N (감각/직관) - 5개
    {
        category: "S/N",
        question: "문제를 해결할 때, 당신은?",
        optionA: { text: "현재의 사실과 과거 경험에 기반해요", type: "S" },
        optionB: { text: "가능성과 직관에 의존해요", type: "N" }
    },
    {
        category: "S/N",
        question: "여행을 계획할 때, 당신은?",
        optionA: { text: "구체적인 일정과 장소를 미리 정해요", type: "S" },
        optionB: { text: "대략적인 방향만 정하고 즉흥적으로 해요", type: "N" }
    },
    {
        category: "S/N",
        question: "이야기를 들을 때, 당신은?",
        optionA: { text: "사실과 세부적인 내용에 집중해요", type: "S" },
        optionB: { text: "전체적인 맥락과 의미에 집중해요", type: "N" }
    },
    {
        category: "S/N",
        question: "새로운 아이디어를 접했을 때, 당신은?",
        optionA: { text: "실용성과 현실성을 먼저 봐요", type: "S" },
        optionB: { text: "창의성과 가능성을 먼저 봐요", type: "N" }
    },
    {
        category: "S/N",
        question: "친구의 고민을 들었을 때, 당신은?",
        optionA: { text: "구체적인 해결책을 제시해요", type: "S" },
        optionB: { text: "공감하고 큰 그림을 말해줘요", type: "N" }
    },

    // T/F (사고/감정) - 5개
    {
        category: "T/F",
        question: "의사결정을 할 때, 당신은?",
        optionA: { text: "논리와 객관적 기준을 따져요", type: "T" },
        optionB: { text: "사람들의 감정과 가치를 고려해요", type: "F" }
    },
    {
        category: "T/F",
        question: "친구가 실수했을 때, 당신은?",
        optionA: { text: "문제를 짚어주고 개선점을 말해요", type: "T" },
        optionB: { text: "먼저 위로하고 공감해줘요", type: "F" }
    },
    {
        category: "T/F",
        question: "토론을 할 때, 당신은?",
        optionA: { text: "논리적으로 이기려고 해요", type: "T" },
        optionB: { text: "상대방의 입장을 이해하려고 해요", type: "F" }
    },
    {
        category: "T/F",
        question: "영화를 선택할 때, 당신은?",
        optionA: { text: "평점과 리뷰를 보고 결정해요", type: "T" },
        optionB: { text: "스토리나 감동적인 요소를 봐요", type: "F" }
    },
    {
        category: "T/F",
        question: "갈등 상황에서, 당신은?",
        optionA: { text: "공정성과 원칙이 중요해요", type: "T" },
        optionB: { text: "화합과 사람들의 감정이 중요해요", type: "F" }
    },

    // J/P (판단/인식) - 5개
    {
        category: "J/P",
        question: "일정을 관리할 때, 당신은?",
        optionA: { text: "미리 계획하고 체계적으로 해요", type: "J" },
        optionB: { text: "필요할 때 그때그때 처리해요", type: "P" }
    },
    {
        category: "J/P",
        question: "마감일이 있는 작업을 할 때, 당신은?",
        optionA: { text: "일찍 시작해서 여유 있게 마쳐요", type: "J" },
        optionB: { text: "마감 직전까지 미루다가 한 번에 해요", type: "P" }
    },
    {
        category: "J/P",
        question: "식사를 할 때, 당신은?",
        optionA: { text: "정해진 시간에 규칙적으로 해요", type: "J" },
        optionB: { text: "배고플 때 자유롭게 먹어요", type: "P" }
    },
    {
        category: "J/P",
        question: "새로운 변화가 생겼을 때, 당신은?",
        optionA: { text: "불안하고 계획을 다시 세워요", type: "J" },
        optionB: { text: "새로운 가능성으로 받아들여요", type: "P" }
    },
    {
        category: "J/P",
        question: "방을 정리할 때, 당신은?",
        optionA: { text: "항상 깔끔하게 정리해두는 편이에요", type: "J" },
        optionB: { text: "필요한 것들이 눈에 보이는 편이에요", type: "P" }
    }
];

// MBTI 유형별 데이터
const mbtiData = {
    "ISTJ": {
        title: "현실주의자",
        character: "🎖️",
        traits: ["신뢰할 수 있는", "책임감 있는", "실용적인", "체계적인", "성실한"],
        careers: ["회계사", "법무사", "관리자", "공무원", "은행원", "프로젝트 매니저"],
        famous: {
            foreign: ["워런 버핏", "앤젤라 메르켈", "조지 워싱턴"],
            korean: ["김연아", "박보검"]
        },
        compatibility: {
            good: ["ESFP", "ESTP", "ISFJ", "ISTP", "INTJ", "ENTJ"],
            bad: ["INFP", "ENFP", "INFJ", "ENFJ"]
        }
    },
    "ISFJ": {
        title: "수호자",
        character: "🛡️",
        traits: ["헌신적인", "따뜻한", "세심한", "신뢰할 수 있는", "인내심 있는"],
        careers: ["간호사", "교사", "사회복지사", "상담사", "행정직", "비서"],
        famous: ["케이트 미들턴", "비욘세", "로버트 E. 리", "아이유", "송중기"],
        compatibility: {
            good: ["ESFP", "ESTP", "ISFJ", "ISTJ", "INFP", "INTP"],
            bad: ["ENTP", "ENTJ", "INTJ"]
        }
    },
    "INFJ": {
        title: "옹호자",
        character: "🔮",
        traits: ["통찰력 있는", "이상주의자", "창의적인", "결단력 있는", "열정적인"],
        careers: ["작가", "심리학자", "상담사", "인권운동가", "교육자", "예술가"],
        famous: ["마틴 루터 킹", "네슨 만델라", "테레사 수녀", "BTS RM", "태연"],
        compatibility: {
            good: ["ENFP", "ENTP", "INFJ", "INFP", "ENFJ", "INTJ"],
            bad: ["ESTP", "ESFP", "ISTP", "ISFP"]
        }
    },
    "INTJ": {
        title: "전략가",
        character: "🧠",
        traits: ["논리적인", "독립적인", "결단력 있는", "호기심 많은", "전략적인"],
        careers: ["과학자", "엔지니어", "프로그래머", "투자자", "전략가", "건축가"],
        famous: ["일론 머스크", "아이작 뉴턴", "니체", "BTS 슈가", "클론"],
        compatibility: {
            good: ["ENFP", "ENTP", "INTJ", "INTP", "ENTJ", "INFJ"],
            bad: ["ESFJ", "ISFJ", "ESFP", "ISFP"]
        }
    },
    "ISTP": {
        title: "장인",
        character: "🔧",
        traits: ["실용적인", "분석적인", "적응력 있는", "독립적인", "침착한"],
        careers: ["엔지니어", "파일럿", "소프트웨어 개발자", "수의사", "스포츠 선수", "탐정"],
        famous: ["클린트 이스트우드", "톰 크루즈", "마이클 조던", "BTS 정국", "이민호"],
        compatibility: {
            good: ["ESFJ", "ESTJ", "ISTP", "ISFP", "INTP", "ESTP"],
            bad: ["ENFJ", "INFJ", "ENFP", "INFP"]
        }
    },
    "ISFP": {
        title: "모험가",
        character: "🎨",
        traits: ["예술적인", "친절한", "유연한", "관찰력 있는", "충실한"],
        careers: ["예술가", "음악가", "사진가", "디자이너", "치료사", "수의사"],
        famous: ["마이클 잭슨", "브리트니 스피어스", "프리다 칼로", "BTS 지민", "비"],
        compatibility: {
            good: ["ESFJ", "ESTJ", "ISFP", "ISTP", "INFP", "ESFP"],
            bad: ["ENTJ", "INTJ", "ENTP", "INTP"]
        }
    },
    "INFP": {
        title: "중재자",
        character: "🦋",
        traits: ["이상주의자", "창의적인", "충실한", "열정적인", "이해심 많은"],
        careers: ["작가", "번역가", "심리학자", "도서관사", "사회복지사", "예술가"],
        famous: ["윌리엄 셰익스피어", "톨스토이", "오드리 헵번", "BTS 뷔", "이효리"],
        compatibility: {
            good: ["ENFJ", "ENTJ", "INFP", "INFJ", "ENFP", "INTP"],
            bad: ["ESTJ", "ISTJ", "ESTP", "ISTP"]
        }
    },
    "INTP": {
        title: "논리학자",
        character: "🔬",
        traits: ["논리적인", "창의적인", "호기심 많은", "분석적인", "객관적인"],
        careers: ["과학자", "프로그래머", "철학자", "수학자", "분석가", "발명가"],
        famous: ["아인슈타인", "빌 게이츠", "찰스 다윈", "BTS 진", "이정재"],
        compatibility: {
            good: ["ENTJ", "ENFJ", "INTP", "INTJ", "ENTP", "INFP"],
            bad: ["ESFJ", "ISFJ", "ESFP", "ISFP"]
        }
    },
    "ESTP": {
        title: "기업가",
        character: "⚡",
        traits: ["활동적인", "현실적인", "대담한", "적응력 있는", "에너지 넘치는"],
        careers: ["기업가", "세일즈", "마케터", "스포츠 선수", "소방관", "탐정"],
        famous: ["에르네스트 헤밍웨이", "마돈나", "도날드 트럼프", "이병헌", "지드래곤"],
        compatibility: {
            good: ["ISFJ", "ISTJ", "ESTP", "ESFP", "ISTP", "ESTJ"],
            bad: ["INFP", "ENFP", "INFJ", "ENFJ"]
        }
    },
    "ESFP": {
        title: "연예인",
        character: "🎭",
        traits: ["자발적인", "에너지 넘치는", "친근한", "관찰력 있는", "유쾌한"],
        careers: ["배우", "연예인", "세일즈", "디자이너", "이벤트 플래너", "상담사"],
        famous: ["엘튼 존", "마릴린 먼로", "제이미 폭스", "제니", "유재석"],
        compatibility: {
            good: ["ISFJ", "ISTJ", "ESFP", "ESTP", "ISFP", "ESFJ"],
            bad: ["INTJ", "ENTJ", "INTP", "ENTP"]
        }
    },
    "ENFP": {
        title: "활동가",
        character: "🌟",
        traits: ["열정적인", "창의적인", "사교적인", "독립적인", "긍정적인"],
        careers: ["저널리스트", "배우", "상담사", "작가", "마케터", "기업가"],
        famous: ["로버트 다우니 주니어", "윌 스미스", "로빈 윌리엄스", "손예진", "조이"],
        compatibility: {
            good: ["INFJ", "INTJ", "ENFP", "ENTP", "ENFJ", "INFP"],
            bad: ["ISTJ", "ESTJ", "ISTP", "ESTP"]
        }
    },
    "ENTP": {
        title: "변론가",
        character: "💡",
        traits: ["지적인", "창의적인", "대담한", "호기심 많은", "혁신적인"],
        careers: ["기업가", "변호사", "발명가", "컨설턴트", "마케터", "정치인"],
        famous: ["토마스 에디슨", "레오나르도 다 빈치", "박명수", "유아인", "BTS 제이홉"],
        compatibility: {
            good: ["INFJ", "INTJ", "ENTP", "ENFP", "ENTJ", "INTP"],
            bad: ["ISFJ", "ESFJ", "ISFP", "ESFP"]
        }
    },
    "ESTJ": {
        title: "경영자",
        character: "📊",
        traits: ["결단력 있는", "체계적인", "지도력 있는", "실용적인", "성실한"],
        careers: ["경영자", "관리자", "판사", "금융가", "공무원", "군인"],
        famous: ["존 D. 록펠러", "헨리 포드", "마가렛 대처", "손석희", "이서진"],
        compatibility: {
            good: ["ISFP", "ISTP", "ESTJ", "ESTP", "ESFJ", "ENTJ"],
            bad: ["INFP", "ENFP", "INFJ", "ENFJ"]
        }
    },
    "ESFJ": {
        title: "집정관",
        character: "🤝",
        traits: ["사교적인", "따뜻한", "세심한", "헌신적인", "조화로운"],
        careers: ["간호사", "교사", "인사담당자", "행정직", "사회복지사", "판매원"],
        famous: ["테일러 스위프트", "제니퍼 가너", "빌 클린턴", "한가인", "신동엽"],
        compatibility: {
            good: ["ISFP", "ISTP", "ESFJ", "ESTJ", "ISFJ", "ENFJ"],
            bad: ["INTP", "ENTP", "INTJ", "ENTJ"]
        }
    },
    "ENFJ": {
        title: "선도자",
        character: "🌈",
        traits: ["카리스마 있는", "열정적인", "이해심 많은", "지도력 있는", "긍정적인"],
        careers: ["교사", "상담사", "인사담당자", "정치인", "저널리스트", "예술가"],
        famous: ["오프라 윈프리", "버락 오바마", "넬슨 만델라", "BTS 지민", "공유"],
        compatibility: {
            good: ["INFP", "INTP", "ENFJ", "ENTJ", "ENFP", "INFJ"],
            bad: ["ISTP", "ESTP", "ISTJ", "ESTJ"]
        }
    },
    "ENTJ": {
        title: "통솔자",
        character: "👑",
        traits: ["지도력 있는", "결단력 있는", "효율적인", "전략적인", "자신감 있는"],
        careers: ["CEO", "변호사", "컨설턴트", "기업가", "정치인", "관리자"],
        famous: ["스티브 잡스", "마크 저커버그", "도날드 트럼프", "이병헌", "이민호"],
        compatibility: {
            good: ["INFP", "INTP", "ENTJ", "ENFJ", "ENTP", "INTJ"],
            bad: ["ISFJ", "ESFJ", "ISFP", "ESFP"]
        }
    }
};

// 상태 관리
let currentQuestion = 0;
let answers = []; // 선택한 답변 배열 (null, 'A', 'B')
let scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

// 페이지 전환
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// 검사 시작
function startTest() {
    currentQuestion = 0;
    answers = new Array(20).fill(null);
    scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    showPage('question-page');
    loadQuestion();
}

// 질문 로드
function loadQuestion() {
    const q = questions[currentQuestion];
    
    // 카테고리 표시
    document.getElementById('question-category').textContent = q.category;
    
    // 질문 텍스트
    document.getElementById('question-text').textContent = q.question;
    
    // 선택지
    document.getElementById('option-a-text').textContent = q.optionA.text;
    document.getElementById('option-b-text').textContent = q.optionB.text;
    
    // 진행률
    const progress = ((currentQuestion + 1) / 20) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('current-num').textContent = currentQuestion + 1;
    
    // 이전 선택 표시
    const optionA = document.getElementById('option-a');
    const optionB = document.getElementById('option-b');
    
    optionA.classList.remove('selected');
    optionB.classList.remove('selected');
    
    if (answers[currentQuestion] === 'A') {
        optionA.classList.add('selected');
    } else if (answers[currentQuestion] === 'B') {
        optionB.classList.add('selected');
    }
    
    // 버튼 상태
    document.getElementById('btn-prev').disabled = currentQuestion === 0;
    
    const btnNext = document.getElementById('btn-next');
    if (currentQuestion === 19) {
        btnNext.textContent = '결과 보기 →';
    } else {
        btnNext.textContent = '다음 →';
    }
    btnNext.disabled = answers[currentQuestion] === null;
}

// 답변 선택
function selectAnswer(choice) {
    answers[currentQuestion] = choice;
    
    // 선택 표시 업데이트
    document.getElementById('option-a').classList.remove('selected');
    document.getElementById('option-b').classList.remove('selected');
    
    if (choice === 'A') {
        document.getElementById('option-a').classList.add('selected');
    } else {
        document.getElementById('option-b').classList.add('selected');
    }
    
    // 다음 버튼 활성화
    document.getElementById('btn-next').disabled = false;
    
    // 자동으로 다음 질문으로 (선택사항)
    // setTimeout(nextQuestion, 300);
}

// 다음 질문
function nextQuestion() {
    if (answers[currentQuestion] === null) return;
    
    if (currentQuestion < 19) {
        currentQuestion++;
        loadQuestion();
    } else {
        calculateResult();
    }
}

// 이전 질문
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

// 결과 계산
function calculateResult() {
    // 점수 계산
    scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    
    for (let i = 0; i < 20; i++) {
        const q = questions[i];
        const answer = answers[i];
        
        if (answer === 'A') {
            scores[q.optionA.type]++;
        } else if (answer === 'B') {
            scores[q.optionB.type]++;
        }
    }
    
    // MBTI 유형 결정
    const type = 
        (scores.E >= scores.I ? 'E' : 'I') +
        (scores.S >= scores.N ? 'S' : 'N') +
        (scores.T >= scores.F ? 'T' : 'F') +
        (scores.J >= scores.P ? 'J' : 'P');
    
    // 결과 표시
    showResult(type);
}

// 결과 표시
function showResult(type) {
    const data = mbtiData[type];
    
    // 기본 정보
    document.getElementById('result-character').textContent = data.character;
    document.getElementById('mbti-type').textContent = type;
    document.getElementById('mbti-title').textContent = data.title;
    
    // 캐릭터 이미지 설정
    const characterImg = document.getElementById('result-character-img');
    const characterEmoji = document.getElementById('result-character');
    
    // 이미지 파일 경로 (images/폴더에 MBTI유형.png 형식으로 저장)
    const imagePath = `images/${type}.png`;
    
    // 이미지가 있는지 확인하고 설정
    characterImg.src = imagePath;
    characterImg.onload = function() {
        // 이미지 로드 성공
        characterImg.style.display = 'block';
        characterEmoji.style.display = 'none';
    };
    characterImg.onerror = function() {
        // 이미지가 없으면 이모지 표시
        characterImg.style.display = 'none';
        characterEmoji.style.display = 'block';
    };
    
    // 지표 게이지
    updateIndicator('ei', scores.E, scores.I, 'E', 'I');
    updateIndicator('sn', scores.S, scores.N, 'S', 'N');
    updateIndicator('tf', scores.T, scores.F, 'T', 'F');
    updateIndicator('jp', scores.J, scores.P, 'J', 'P');
    
    // 특성 (3개만)
    const traitsContainer = document.getElementById('traits');
    traitsContainer.innerHTML = data.traits.slice(0, 3).map(trait => 
        `<span class="trait-tag">${trait}</span>`
    ).join('');
    
    // 추천 직업 (3개만)
    const careersContainer = document.getElementById('careers');
    careersContainer.innerHTML = data.careers.slice(0, 3).map(career => 
        `<span class="career-tag">${career}</span>`
    ).join('');
    
    // 유명인 (위: 외국인 3명, 아래: 한국인 2명)
    const famousContainer = document.getElementById('famous');
    const foreignFamous = data.famous.slice(0, 3);
    const koreanFamous = data.famous.slice(3, 5);
    famousContainer.innerHTML = `
        <div class="famous-row foreign">
            ${foreignFamous.map(person => `<span class="famous-tag">${person}</span>`).join('')}
        </div>
        <div class="famous-row korean">
            ${koreanFamous.map(person => `<span class="famous-tag">${person}</span>`).join('')}
        </div>
    `;
    
    // 궁합 정보 표시 (각각 중앙에 배치)
    if (data.compatibility) {
        const compatibilityContainer = document.getElementById('compatibility-list');
        if (compatibilityContainer) {
            const bestMatch = data.compatibility.good[0];
            const worstMatch = data.compatibility.bad[0];
            const bestData = mbtiData[bestMatch];
            const worstData = mbtiData[worstMatch];
            
            compatibilityContainer.innerHTML = `
                <div class="compatibility-row">
                    <span class="heart">💖</span>
                    <span class="compatibility-label-text">잘 맞는 MBTI</span>
                    <span class="compatibility-tag good">${bestMatch}</span>
                    <span class="compatibility-desc">${bestData ? bestData.title : ''}</span>
                </div>
                <div class="compatibility-row">
                    <span class="heart">💔</span>
                    <span class="compatibility-label-text">안 맞는 MBTI</span>
                    <span class="compatibility-tag bad">${worstMatch}</span>
                    <span class="compatibility-desc">${worstData ? worstData.title : ''}</span>
                </div>
            `;
        }
    }
    
    showPage('result-page');
}

// 지표 게이지 업데이트
function updateIndicator(id, score1, score2, label1, label2) {
    const total = score1 + score2;
    const percent1 = total > 0 ? Math.round((score1 / total) * 100) : 50;
    const percent2 = 100 - percent1;
    
    // 게이지 바
    const fill = document.getElementById('fill-' + id);
    fill.style.width = percent1 + '%';
    
    // 마커 위치
    const marker = document.getElementById('marker-' + id);
    marker.style.left = percent1 + '%';
    
    // 값 표시
    document.getElementById('value-' + id).textContent = 
        `${label1} ${percent1}% / ${label2} ${percent2}%`;
}

// 결과 공유
function shareResult() {
    const type = document.getElementById('mbti-type').textContent;
    const title = document.getElementById('mbti-title').textContent;
    
    const text = `나의 MBTI 유형은 ${type} (${title})! 당신도 테스트해보세요~`;
    
    if (navigator.share) {
        navigator.share({
            title: 'MBTI 테스트 결과',
            text: text,
            url: window.location.href
        }).catch(err => console.log('공유 실패:', err));
    } else {
        // 클립보드에 복사
        navigator.clipboard.writeText(text).then(() => {
            alert('결과가 클립보드에 복사되었습니다!');
        }).catch(() => {
            alert(text);
        });
    }
}

// 다시하기
function restartTest() {
    startTest();
}

// 키보드 이벤트 (선택사항)
document.addEventListener('keydown', (e) => {
    if (!document.getElementById('question-page').classList.contains('active')) return;
    
    if (e.key === 'ArrowLeft') {
        previousQuestion();
    } else if (e.key === 'ArrowRight') {
        if (!document.getElementById('btn-next').disabled) {
            nextQuestion();
        }
    } else if (e.key === '1') {
        selectAnswer('A');
    } else if (e.key === '2') {
        selectAnswer('B');
    }
});
