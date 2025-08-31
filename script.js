// 전역 변수
let questions = [];
let results = [];
let currentQuestion = 0;
let answers = [];
let scores = {
    secure: 0,
    anxious: 0,
    avoidant: 0,
    fearful: 0
};

// DOM 요소
const startScreen = document.getElementById('start-screen');
const testScreen = document.getElementById('test-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-test');
const restartBtn = document.getElementById('restart-test');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const answerButtons = document.querySelectorAll('.answer-btn');

// 초기화
document.addEventListener('DOMContentLoaded', async function() {
    await loadData();
    initializeEventListeners();
});

// 데이터 로드
async function loadData() {
    try {
        const [questionsResponse, resultsResponse] = await Promise.all([
            fetch('data/questions.json'),
            fetch('data/results.json')
        ]);
        
        questions = await questionsResponse.json();
        results = await resultsResponse.json();
    } catch (error) {
        console.error('데이터 로드 중 오류 발생:', error);
        alert('데이터를 불러오는 중 오류가 발생했습니다. 페이지를 새로고침해 주세요.');
    }
}

// 이벤트 리스너 초기화
function initializeEventListeners() {
    startBtn.addEventListener('click', startTest);
    restartBtn.addEventListener('click', restartTest);
    
    answerButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            selectAnswer(parseInt(this.dataset.value));
        });
    });
}

// 테스트 시작
function startTest() {
    currentQuestion = 0;
    answers = [];
    scores = { secure: 0, anxious: 0, avoidant: 0, fearful: 0 };
    
    startScreen.classList.add('d-none');
    testScreen.classList.remove('d-none');
    
    showQuestion();
}

// 질문 표시
function showQuestion() {
    if (currentQuestion >= questions.length) {
        calculateResults();
        showResults();
        return;
    }
    
    const question = questions[currentQuestion];
    
    // 진행률 업데이트
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
    progressText.textContent = `${currentQuestion + 1} / ${questions.length}`;
    
    // 질문 표시
    questionNumber.textContent = `질문 ${currentQuestion + 1}`;
    questionText.textContent = question.text;
    
    // 버튼 초기화
    answerButtons.forEach(btn => {
        btn.classList.remove('selected');
        btn.classList.remove('btn-success', 'btn-warning', 'btn-danger');
        btn.classList.add('btn-outline-success', 'btn-outline-warning', 'btn-outline-danger');
    });
}

// 답변 선택
function selectAnswer(value) {
    // 버튼 시각적 업데이트
    answerButtons.forEach(btn => {
        btn.classList.remove('selected');
        if (parseInt(btn.dataset.value) === value) {
            btn.classList.add('selected');
        }
    });
    
    // 답변 저장
    answers[currentQuestion] = value;
    
    // 잠시 후 다음 질문으로
    setTimeout(() => {
        currentQuestion++;
        showQuestion();
    }, 500);
}

// 결과 계산
function calculateResults() {
    questions.forEach((question, index) => {
        const answer = answers[index];
        const type = question.type;
        
        if (type === 'secure') {
            scores.secure += answer;
        } else if (type === 'anxious') {
            scores.anxious += answer;
        } else if (type === 'avoidant') {
            scores.avoidant += answer;
        } else if (type === 'fearful') {
            scores.fearful += answer;
        }
    });
}

// 결과 표시
function showResults() {
    testScreen.classList.add('d-none');
    resultScreen.classList.remove('d-none');
    
    // 가장 높은 점수의 애착유형 찾기
    const primaryType = Object.keys(scores).reduce((a, b) => 
        scores[a] > scores[b] ? a : b
    );
    
    const typeData = results[primaryType];
    
    // 메인 결과 표시
    document.getElementById('attachment-type').textContent = typeData.name;
    document.getElementById('attachment-description').textContent = typeData.description;
    
    // 점수 분석 표시
    displayScoreBreakdown();
    
    // 상세 정보 표시
    displayCharacteristics(typeData);
    displayRelationshipBehavior(typeData);
    displayStrengths(typeData);
    displayWeaknesses(typeData);
    displayCompatibility(typeData);
    displayImprovementTips(typeData);
    
    // 애니메이션 효과
    resultScreen.classList.add('fade-in');
}

// 점수 분석 표시
function displayScoreBreakdown() {
    const container = document.getElementById('score-breakdown');
    container.innerHTML = '';
    
    const typeNames = {
        secure: '안정형',
        anxious: '불안-집착형',
        avoidant: '회피-거부형',
        fearful: '회피-공포형'
    };
    
    Object.entries(scores).forEach(([type, score]) => {
        const maxScore = type === 'fearful' ? 9 : (type === 'avoidant' ? 15 : 18);
        const percentage = Math.round((score / maxScore) * 100);
        
        const col = document.createElement('div');
        col.className = 'col-md-3 col-6';
        
        const isPrimary = Object.keys(scores).reduce((a, b) => 
            scores[a] > scores[b] ? a : b
        ) === type;
        
        col.innerHTML = `
            <div class="score-item ${isPrimary ? 'primary' : 'secondary'}">
                <h6 class="mb-1">${typeNames[type]}</h6>
                <div class="fs-4 fw-bold">${score}점</div>
                <small>${percentage}%</small>
            </div>
        `;
        
        container.appendChild(col);
    });
}

// 특징 표시
function displayCharacteristics(typeData) {
    const container = document.getElementById('characteristics-list');
    container.innerHTML = '';
    
    typeData.characteristics.forEach(characteristic => {
        const li = document.createElement('li');
        li.textContent = characteristic;
        container.appendChild(li);
    });
}

// 관계에서의 모습 표시
function displayRelationshipBehavior(typeData) {
    const container = document.getElementById('relationship-behavior-list');
    container.innerHTML = '';
    
    typeData.relationshipBehavior.forEach(behavior => {
        const li = document.createElement('li');
        li.textContent = behavior;
        container.appendChild(li);
    });
}

// 장점 표시
function displayStrengths(typeData) {
    const container = document.getElementById('strengths-list');
    container.innerHTML = '';
    
    typeData.strengths.forEach(strength => {
        const li = document.createElement('li');
        li.textContent = strength;
        container.appendChild(li);
    });
}

// 단점 표시
function displayWeaknesses(typeData) {
    const container = document.getElementById('weaknesses-list');
    container.innerHTML = '';
    
    typeData.weaknesses.forEach(weakness => {
        const li = document.createElement('li');
        li.textContent = weakness;
        container.appendChild(li);
    });
}

// 호환성 표시
function displayCompatibility(typeData) {
    const container = document.getElementById('compatibility-list');
    container.innerHTML = '';
    
    typeData.compatibility.forEach(comp => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4';
        
        col.innerHTML = `
            <div class="compatibility-card bg-primary text-white">
                <h6 class="mb-2">
                    <i class="fas fa-heart me-2"></i>
                    ${comp.type}
                </h6>
                <p class="mb-0 small">${comp.description}</p>
            </div>
        `;
        
        container.appendChild(col);
    });
}

// 개선 방법 표시
function displayImprovementTips(typeData) {
    const container = document.getElementById('improvement-tips');
    container.innerHTML = '';
    
    typeData.improvementTips.forEach((tip, index) => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4';
        
        col.innerHTML = `
            <div class="tip-card">
                <div class="d-flex align-items-center mb-3">
                    <div class="bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center me-3" 
                         style="width: 40px; height: 40px; font-weight: bold;">
                        ${index + 1}
                    </div>
                    <h6 class="mb-0">${tip.title}</h6>
                </div>
                <p class="mb-0 small text-muted">${tip.description}</p>
            </div>
        `;
        
        container.appendChild(col);
    });
}

// 테스트 재시작
function restartTest() {
    resultScreen.classList.add('d-none');
    startScreen.classList.remove('d-none');
    resultScreen.classList.remove('fade-in');
}

// 스크롤 애니메이션
window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.scroll-fade');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
});
