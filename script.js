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
const mainResultView = document.getElementById('main-result-view');
const detailedResultView = document.getElementById('detailed-result-view');
const startBtn = document.getElementById('start-test');
const restartBtn = document.getElementById('restart-test');
const showDetailsBtn = document.getElementById('show-details');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const questionText = document.getElementById('question-text');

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
    
    if (showDetailsBtn) {
        showDetailsBtn.addEventListener('click', showDetailedResult);
    }
    
    // 답변 버튼 이벤트 리스너 (동적으로 추가)
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('answer-button') || e.target.closest('.answer-button')) {
            const button = e.target.classList.contains('answer-button') ? e.target : e.target.closest('.answer-button');
            const value = parseInt(button.dataset.value);
            if (value) {
                selectAnswer(value);
            }
        }
    });
}

// 테스트 시작
function startTest() {
    currentQuestion = 0;
    answers = [];
    scores = { secure: 0, anxious: 0, avoidant: 0, fearful: 0 };
    
    startScreen.classList.add('hidden');
    testScreen.classList.remove('hidden');
    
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
    progressText.textContent = `${currentQuestion + 1}/${questions.length}`;
    
    // 질문 표시
    questionText.textContent = question.text;
    
    // 답변 버튼 초기화
    const answerButtons = document.querySelectorAll('.answer-button');
    answerButtons.forEach(btn => {
        btn.classList.remove('selected');
    });
}

// 답변 선택
function selectAnswer(value) {
    // 버튼 시각적 업데이트
    const answerButtons = document.querySelectorAll('.answer-button');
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
        
        // 3지선다 점수 가중치 적용
        let score = answer;
        if (answer === 3) score = 5; // "그렇다" -> 5점
        if (answer === 2) score = 3; // "보통이다" -> 3점
        if (answer === 1) score = 1; // "아니다" -> 1점
        
        if (type === 'secure') {
            scores.secure += score;
        } else if (type === 'anxious') {
            scores.anxious += score;
        } else if (type === 'avoidant') {
            scores.avoidant += score;
        } else if (type === 'fearful') {
            scores.fearful += score;
        }
    });
}

// 결과 표시
function showResults() {
    testScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    // 가장 높은 점수의 애착유형 찾기
    const primaryType = Object.keys(scores).reduce((a, b) => 
        scores[a] > scores[b] ? a : b
    );
    
    const typeData = results[primaryType];
    
    // 메인 결과 표시
    displayMainResult(primaryType, typeData);
    
    // 상세 결과 준비
    prepareDetailedResult(primaryType, typeData);
    
    // 애니메이션 효과
    resultScreen.classList.add('fade-in');
}

// 메인 결과 표시
function displayMainResult(primaryType, typeData) {
    // 애착유형 표시
    const typeElement = document.getElementById('attachment-type');
    const badgeElement = document.getElementById('attachment-type-badge');
    const descElement = document.getElementById('attachment-description');
    const iconElement = document.getElementById('result-icon');
    
    if (typeElement) typeElement.textContent = typeData.name;
    if (badgeElement) badgeElement.textContent = getTypeBadgeText(primaryType);
    if (descElement) descElement.textContent = typeData.description;
    
    // 아이콘과 배경 색상 설정
    if (iconElement) {
        iconElement.className = `w-24 h-24 mb-6 rounded-full flex items-center justify-center shadow-lg result-icon-${primaryType}`;
    }
    
    // 배경 색상 설정
    const resultContainer = document.querySelector('.bg-amber-50');
    if (resultContainer) {
        resultContainer.className = resultContainer.className.replace('bg-amber-50', `result-bg-${primaryType}`);
    }
    
    // 배지 색상 설정
    if (badgeElement) {
        badgeElement.className = `text-sm font-medium mb-2 font-gowun px-4 py-2 rounded-full badge-${primaryType}`;
    }
}

// 상세 결과 준비
function prepareDetailedResult(primaryType, typeData) {
    // 상세 결과 헤더
    const detailedBadge = document.getElementById('detailed-type-badge');
    const detailedName = document.getElementById('detailed-type-name');
    const detailedDesc = document.getElementById('detailed-type-desc');
    
    if (detailedBadge) {
        detailedBadge.textContent = getTypeBadgeText(primaryType);
        detailedBadge.className = `inline-block text-sm font-bold px-4 py-2 rounded-full mb-4 badge-${primaryType}`;
    }
    if (detailedName) detailedName.textContent = typeData.name;
    if (detailedDesc) detailedDesc.textContent = typeData.description;
    
    // 특징
    displayCharacteristics(typeData);
    
    // 관계에서의 모습
    displayRelationshipBehavior(typeData);
    
    // 장점
    displayStrengths(typeData);
    
    // 단점
    displayWeaknesses(typeData);
    
    // 호환성
    displayCompatibility(typeData);
    
    // 개선 방법
    displayImprovementTips(typeData);
}

// 애착유형 배지 텍스트 반환
function getTypeBadgeText(type) {
    const badges = {
        secure: '안정형',
        anxious: '불안-집착형',
        avoidant: '회피-거부형',
        fearful: '회피-공포형'
    };
    return badges[type] || '알 수 없음';
}

// 특징 표시
function displayCharacteristics(typeData) {
    const container = document.getElementById('characteristics-content');
    if (container && typeData.characteristics) {
        container.innerHTML = typeData.characteristics.join(' ');
    }
}

// 관계에서의 모습 표시
function displayRelationshipBehavior(typeData) {
    const container = document.getElementById('relationship-behavior-list');
    if (container && typeData.relationshipBehavior) {
        container.innerHTML = '';
        typeData.relationshipBehavior.forEach(behavior => {
            const li = document.createElement('li');
            li.className = 'leading-relaxed';
            li.textContent = behavior;
            container.appendChild(li);
        });
    }
}

// 장점 표시
function displayStrengths(typeData) {
    const container = document.getElementById('strengths-list');
    if (container && typeData.strengths) {
        container.innerHTML = '';
        typeData.strengths.forEach(strength => {
            const li = document.createElement('li');
            li.className = 'leading-relaxed';
            li.textContent = strength;
            container.appendChild(li);
        });
    }
}

// 단점 표시
function displayWeaknesses(typeData) {
    const container = document.getElementById('weaknesses-list');
    if (container && typeData.weaknesses) {
        container.innerHTML = '';
        typeData.weaknesses.forEach(weakness => {
            const li = document.createElement('li');
            li.className = 'leading-relaxed';
            li.textContent = weakness;
            container.appendChild(li);
        });
    }
}

// 호환성 표시
function displayCompatibility(typeData) {
    const container = document.getElementById('compatibility-list');
    if (container && typeData.compatibility) {
        container.innerHTML = '';
        typeData.compatibility.forEach(comp => {
            const div = document.createElement('div');
            div.className = 'compatibility-card';
            div.innerHTML = `
                <h6 class="font-semibold mb-2">${comp.type}</h6>
                <p class="text-sm">${comp.description}</p>
            `;
            container.appendChild(div);
        });
    }
}

// 개선 방법 표시
function displayImprovementTips(typeData) {
    const container = document.getElementById('improvement-tips');
    if (container && typeData.improvementTips) {
        container.innerHTML = '';
        typeData.improvementTips.forEach((tip, index) => {
            const div = document.createElement('div');
            div.className = 'tip-card';
            div.innerHTML = `
                <div class="flex items-center mb-3">
                    <div class="bg-yellow-400 text-yellow-900 rounded-full w-8 h-8 flex items-center justify-center mr-3 font-bold text-sm">
                        ${index + 1}
                    </div>
                    <h6 class="font-semibold">${tip.title}</h6>
                </div>
                <p class="text-sm text-gray-600">${tip.description}</p>
            `;
            container.appendChild(div);
        });
    }
}

// 상세 결과 보기
function showDetailedResult() {
    if (mainResultView && detailedResultView) {
        mainResultView.classList.add('hidden');
        detailedResultView.classList.remove('hidden');
    }
}

// 메인 결과로 돌아가기
function showMainResult() {
    if (mainResultView && detailedResultView) {
        detailedResultView.classList.add('hidden');
        mainResultView.classList.remove('hidden');
    }
}

// 시작 화면으로 돌아가기
function goToStart() {
    startScreen.classList.remove('hidden');
    testScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    if (mainResultView) mainResultView.classList.remove('hidden');
    if (detailedResultView) detailedResultView.classList.add('hidden');
}

// 뒤로가기
function goBack() {
    if (detailedResultView && !detailedResultView.classList.contains('hidden')) {
        showMainResult();
    } else if (!resultScreen.classList.contains('hidden')) {
        goToStart();
    } else if (!testScreen.classList.contains('hidden')) {
        goToStart();
    }
}

// 테스트 재시작
function restartTest() {
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    resultScreen.classList.remove('fade-in');
    if (mainResultView) mainResultView.classList.remove('hidden');
    if (detailedResultView) detailedResultView.classList.add('hidden');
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