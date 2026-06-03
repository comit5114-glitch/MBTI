const questions = [
    {
        id: 1, type: 'E',
        q: "유난히 지치고 힘들었던 일주일이 끝난 금요일 저녁, 나의 선택은?",
        a: "\"오늘 불금인데 달려야지!\" 친구들에게 바로 연락해 약속을 잡는다.",
        b: "\"이번 주도 수고했다...\" 조용히 집으로 가서 넷플릭스를 켜고 혼자만의 시간을 보낸다."
    },
    {
        id: 2, type: 'E',
        q: "오랜만에 참석한 대규모 모임(또는 파티)에서 나의 모습은?",
        a: "처음 본 사람들과도 자연스럽게 대화를 나누며 새로운 인맥을 쌓는다.",
        b: "원래 잘 아는 익숙한 친구들 몇 명과만 주로 대화를 나누다 온다."
    },
    {
        id: 3, type: 'E',
        q: "주말에 집에 혼자 가만히 있을 때 내가 느끼는 감정은?",
        a: "몸이 근질근질하고 에너지가 방전되는 것 같아 밖으로 나가고 싶다.",
        b: "에너지가 차오르는 기분이며, 이 고요함과 평화가 너무 좋다."
    },
    {
        id: 4, type: 'E',
        q: "오랜만에 정말 마음에 드는 핫플레이스 카페를 발견했을 때 나는?",
        a: "\"여기 대박이다!\" 당장 단톡방에 사진을 올리며 친구들에게 같이 오자고 한다.",
        b: "'나중에 혼자 조용히 책 읽으러 와야지.' 비밀 아지트로 마음속에 저장한다."
    },
    {
        id: 5, type: 'S',
        q: "길을 걷다가 새로 오픈한 카페의 예쁜 간판을 보았을 때 드는 생각은?",
        a: "\"인테리어 예쁘네, 아메리카노 얼마지? 다음에 와봐야겠다.\"",
        b: "\"여기 원래 뭐가 있었더라? 사장님은 왜 이런 콘셉트로 잡으셨을까? 대박 날까?\""
    },
    {
        id: 6, type: 'S',
        q: "낯선 휴양지로 여행을 떠나는 비행기 안, 창밖을 보며 내가 하는 생각은?",
        a: "\"도착하면 몇 시지? 날씨가 좋아야 할 텐데.\" 구체적인 일정을 확인한다.",
        b: "\"만약 이 비행기가 무인도에 불시착한다면 난 어떻게 생존해야 하지?\" 영화 같은 상상을 한다."
    },
    {
        id: 7, type: 'S',
        q: "친구가 나에게 \"너 일론 머스크가 화성에 도시 지으면 이사 갈 거야?\"라고 묻는다면?",
        a: "\"화성 가는데 얼마 드는데? 산소는 어떻게 해결한대? 현실적으로 불가능해.\"",
        b: "\"대박, 가면 첫 번째 직업은 뭐가 좋을까? 지구에 있는 사람 유튜버로 실시간 방송해야지!\""
    },
    {
        id: 8, type: 'S',
        q: "노래를 들을 때 내가 가장 먼저 집중하고 감상하는 부분은?",
        a: "귀에 꽂히는 멜로디, 리듬, 그리고 가수의 목소리 그 자체.",
        b: "노래 가사가 담고 있는 의미, 분위기, 혹은 머릿속에 그려지는 스토리."
    },
    {
        id: 9, type: 'T',
        q: "친구가 \"나 너무 우울해서 기분 전환 겸 옷 한 벌 샀어\"라고 말할 때 나의 첫마디는?",
        a: "\"오, 무슨 옷 샀어? 예뻐? 얼마 주고 샀는데?\"",
        b: "\"헐, 무슨 일 있었어? 왜 우울했어? 옷 보니까 기분은 좀 풀려?\""
    },
    {
        id: 10, type: 'T',
        q: "열심히 준비한 프로젝트나 과제에 대해 주변 사람이 아쉬운 피드백을 주었을 때 내가 먼저 드는 생각은?",
        a: "'맞는 말이네. 이 부분은 지적받은 대로 빨리 수정해서 보완해야겠다.'",
        b: "'말을 꼭 저렇게 차갑게 해야 하나? 열심히 정성 들여 만든 건데 좀 서운하다.'"
    },
    {
        id: 11, type: 'T',
        q: "친한 친구가 연인과 헤어졌다며 펑펑 울면서 나에게 전화를 걸어왔을 때 나의 행동은?",
        a: "울음이 잦아들기를 기다렸다가 \"왜 헤어진 건데? 원인이 뭐야?\"라며 상황을 파악하려 한다.",
        b: "상황은 나중 문제고, 일단 같이 화를 내거나 슬퍼하며 친구의 마음에 깊이 공감해 준다."
    },
    {
        id: 12, type: 'T',
        q: "친구가 \"나 이번에 산 주식 완전 떡락했어 어떡해...\"라고 고민을 털어놓는다면?",
        a: "\"손절할지 물탈지 정해야지. 어떤 종목인데? 왜 떨어졌대?\" 해결책을 고민한다.",
        b: "\"아이고 어떡하냐 마음고생 심하겠네... 힘내라 진짜...\" 토닥이며 위로해 준다."
    },
    {
        id: 13, type: 'J',
        q: "주말에 친구들과 만나기로 했을 때, 약속을 대하는 나의 태도는?",
        a: "몇 시에 어디서 만나서 뭘 먹고 어디 카페를 갈지 미리 다 찾아두어야 마음이 편하다.",
        b: "만나서 결정하는 게 제맛! 일단 약속 장소 근처에 가서 눈에 보이는 곳이나 당기는 곳으로 간다."
    },
    {
        id: 14, type: 'J',
        q: "큰맘 먹고 방 청소나 집안 구조를 바꾸기로 결심했을 때 나의 진행 방식은?",
        a: "버릴 물건, 정리할 순서를 머릿속이나 메모장에 순서대로 적어두고 타임라인에 맞춰 움직인다.",
        b: "일단 눈에 보이는 서랍 하나를 열었다가, 갑자기 옛날 앨범 추억 여행에 빠지는 등 의식의 흐름대로 청소한다."
    },
    {
        id: 15, type: 'J',
        q: "예상치 못한 돌발 상황(예: 가려던 맛집이 갑자기 임시 휴업)이 발생했을 때 나의 반응은?",
        a: "순간 스트레스를 받지만, 빠르게 스마트폰을 켜서 준비해 둔 '플랜 B' 맛집을 찾는다.",
        b: "\"에이 아쉽네~ 옆집도 맛있어 보이는데 그냥 저기 들어갈까?\" 하며 대수롭지 않게 넘긴다."
    }
];

let score_E = 0;
let score_S = 0;
let score_T = 0;
let score_J = 0;
let final_MBTI = "";
let currentQuestionIndex = 0;
let resultChartInstance = null;

const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const loadingScreen = document.getElementById('loading-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const optionA = document.getElementById('option-a');
const optionB = document.getElementById('option-b');
const qNumber = document.getElementById('q-number');
const qTitle = document.getElementById('q-title');
const progressBar = document.getElementById('progress-bar');
const mbtiResult = document.getElementById('mbti-result');
const mbtiDesc = document.getElementById('mbti-desc');
const mbtiImage = document.getElementById('mbti-image');

function init() {
    score_E = 0;
    score_S = 0;
    score_T = 0;
    score_J = 0;
    final_MBTI = "";
    currentQuestionIndex = 0;
}

function showScreen(screenElement) {
    document.querySelectorAll('.screen').forEach(el => {
        el.classList.remove('active');
        el.style.display = 'none';
    });
    screenElement.style.display = 'flex';
    setTimeout(() => {
        screenElement.classList.add('active');
    }, 50);
}

startBtn.addEventListener('click', () => {
    init();
    showScreen(questionScreen);
    renderQuestion();
});

function renderQuestion() {
    const q = questions[currentQuestionIndex];
    qNumber.textContent = `Q${q.id}.`;
    qTitle.textContent = q.q;
    optionA.textContent = q.a;
    optionB.textContent = q.b;
    
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
}

function handleOptionClick(isOptionA) {
    const q = questions[currentQuestionIndex];
    
    if (isOptionA) {
        if (q.type === 'E') score_E++;
        else if (q.type === 'S') score_S++;
        else if (q.type === 'T') score_T++;
        else if (q.type === 'J') score_J++;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        renderQuestion();
    } else {
        progressBar.style.width = `100%`;
        calculateResult();
    }
}

optionA.addEventListener('click', () => handleOptionClick(true));
optionB.addEventListener('click', () => handleOptionClick(false));

function drawChart() {
    const ctx = document.getElementById('resultChart').getContext('2d');
    
    if (resultChartInstance) {
        resultChartInstance.destroy();
    }

    // calculate percentages for chart
    const pE = (score_E / 4) * 100;
    const pS = (score_S / 4) * 100;
    const pT = (score_T / 4) * 100;
    const pJ = (score_J / 3) * 100;

    resultChartInstance = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['외향성(E)', '현실성(S)', '이성(T)', '계획성(J)'],
            datasets: [{
                label: '성향 수치',
                data: [pE, pS, pT, pJ],
                backgroundColor: 'rgba(255, 182, 185, 0.4)',
                borderColor: '#111111',
                borderWidth: 2,
                pointBackgroundColor: '#FFD93D',
                pointBorderColor: '#111111',
                pointBorderWidth: 2,
                pointRadius: 4
            }]
        },
        options: {
            scales: {
                r: {
                    angleLines: { color: 'rgba(0, 0, 0, 0.1)' },
                    grid: { color: 'rgba(0, 0, 0, 1)' },
                    pointLabels: {
                        font: {
                            family: 'Pretendard',
                            size: 12,
                            weight: 'bold'
                        },
                        color: '#111'
                    },
                    ticks: {
                        display: false,
                        min: 0,
                        max: 100
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function calculateResult() {
    showScreen(loadingScreen);
    
    const EorI = score_E >= 2 ? "E" : "I";
    const SorN = score_S >= 2 ? "S" : "N";
    const TorF = score_T >= 2 ? "T" : "F";
    const JorP = score_J >= 2 ? "J" : "P";
    
    final_MBTI = `${EorI}${SorN}${TorF}${JorP}`;

    const resultData = {
        "NT": {
            desc: "당신은 논리적이고 독창적인 분석가입니다! 🧐💡\n\n지적 호기심이 뛰어나고 복잡한 문제를 해결하는 데 탁월한 능력을 발휘합니다. 언제나 새로운 아이디어를 탐구하며 미래를 설계하는 것을 좋아합니다.",
            trait: "지적 호기심이 넘치고 논리적인 원칙주의자",
            color: "딥 네이비 (Deep Navy) & 실버",
            job: "데이터 분석가, 소프트웨어 개발자, 연구원, 기획자",
            match: "따뜻하고 공감 능력이 뛰어난 외교관 (NF)"
        },
        "NF": {
            desc: "당신은 따뜻하고 이상적인 외교관입니다! ✨💖\n\n타인의 감정에 공감하고 조화를 중시하며, 더 나은 세상을 만들기 위해 노력합니다. 상상력이 풍부하고 진정성 있는 관계를 맺는 것을 중요하게 생각합니다.",
            trait: "공감 능력이 뛰어나고 이상을 꿈꾸는 평화주의자",
            color: "라일락 퍼플 (Lilac Purple) & 피치",
            job: "심리 상담가, 작가, 디자이너, 콘텐츠 크리에이터",
            match: "이성적이고 논리적인 분석가 (NT)"
        },
        "SJ": {
            desc: "당신은 책임감 강하고 든든한 관리자입니다! 📋🛡️\n\n원칙을 중요하게 생각하며 계획적으로 목표를 달성해 나가는 믿음직한 사람입니다. 주변 사람들에게 안정감을 주며 사회의 중요한 기둥 역할을 합니다.",
            trait: "철저한 계획과 책임감으로 무장한 든든한 현실주의자",
            color: "포레스트 그린 (Forest Green) & 차분한 베이지",
            job: "경영 관리자, 회계사, 교육자, 공무원",
            match: "자유롭고 호기심 많은 탐험가 (SP)"
        },
        "SP": {
            desc: "당신은 자유롭고 유연한 탐험가입니다! 🚀🎸\n\n현재의 순간을 즐길 줄 알며 변화에 빠르게 적응하는 매력적인 사람입니다. 호기심이 많아 직접 부딪혀보며 배우는 것을 좋아하고 에너지가 넘칩니다.",
            trait: "틀에 얽매이지 않고 현재를 즐기는 자유로운 영혼",
            color: "선셋 오렌지 (Sunset Orange) & 옐로우",
            job: "아티스트, 프리랜서, 마케터, 여행 가이드",
            match: "듬직하고 철저한 관리자 (SJ)"
        }
    };

    let resultKey = "";
    if (final_MBTI.includes("N") && final_MBTI.includes("T")) resultKey = "NT";
    else if (final_MBTI.includes("N") && final_MBTI.includes("F")) resultKey = "NF";
    else if (final_MBTI.includes("S") && final_MBTI.includes("J")) resultKey = "SJ";
    else if (final_MBTI.includes("S") && final_MBTI.includes("P")) resultKey = "SP";

    const mbtiTrait = document.getElementById('mbti-trait');
    const mbtiColor = document.getElementById('mbti-color');
    const mbtiJob = document.getElementById('mbti-job');
    const mbtiMatch = document.getElementById('mbti-match');

    let imageSrc = "";
    if (final_MBTI.includes("N") && final_MBTI.includes("T")) {
        imageSrc = imageData['mbti_analyst.png'];
    } else if (final_MBTI.includes("N") && final_MBTI.includes("F")) {
        imageSrc = imageData['mbti_diplomat.png'];
    } else if (final_MBTI.includes("S") && final_MBTI.includes("J")) {
        imageSrc = imageData['mbti_sentinel.png'];
    } else if (final_MBTI.includes("S") && final_MBTI.includes("P")) {
        imageSrc = imageData['mbti_explorer.png'];
    }

    setTimeout(() => {
        mbtiResult.textContent = final_MBTI;
        if (resultData[resultKey]) {
            mbtiDesc.innerText = resultData[resultKey].desc;
            mbtiTrait.innerText = resultData[resultKey].trait;
            mbtiColor.innerText = resultData[resultKey].color;
            mbtiJob.innerText = resultData[resultKey].job;
            mbtiMatch.innerText = resultData[resultKey].match;
        } else {
            mbtiDesc.textContent = "당신만의 특별한 성향을 가지고 있습니다.";
        }
        mbtiImage.src = imageSrc;
        mbtiImage.style.display = 'block';
        
        showScreen(resultScreen);
        drawChart();
        playTadaSound();
        triggerFireworks();
    }, 2000);
}

// "짜잔" 효과음 (Web Audio API 활용)
function playTadaSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        function playChord(freqs, startTime, duration) {
            freqs.forEach(freq => {
                const osc = audioCtx.createOscillator();
                const gainNode = audioCtx.createGain();
                osc.type = 'triangle';
                osc.frequency.value = freq;
                osc.connect(gainNode);
                gainNode.connect(audioCtx.destination);
                osc.start(startTime);
                gainNode.gain.setValueAtTime(0.1, startTime);
                gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
                osc.stop(startTime + duration);
            });
        }
        const now = audioCtx.currentTime;
        // 짧은 첫 화음 (솔-시-레)
        playChord([392.00, 493.88, 587.33], now, 0.15); 
        // 길고 높은 두 번째 화음 (도-미-솔-도)
        playChord([523.25, 659.25, 783.99, 1046.50], now + 0.15, 1.5);
    } catch (e) {
        console.log("Audio not supported");
    }
}

// 폭죽 효과 (canvas-confetti 활용)
function triggerFireworks() {
    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

// Sharing & Save Buttons
document.getElementById('restart-btn').addEventListener('click', () => {
    init();
    showScreen(startScreen);
});

document.getElementById('save-image-btn').addEventListener('click', () => {
    const captureArea = document.querySelector('.capture-area');
    const saveBtn = document.getElementById('save-image-btn');
    const originalText = saveBtn.textContent;
    saveBtn.textContent = '저장 중... ⏳';
    
    // html2canvas를 사용하여 capture-area 요소를 캔버스로 변환
    html2canvas(captureArea, {
        scale: 2, // 해상도 2배로 올려서 선명하게 캡처
        backgroundColor: '#FFFFFF', // 카드 배경색
        useCORS: true // 외부 이미지(캐릭터 등)가 있을 경우 CORS 허용
    }).then(canvas => {
        // 캔버스를 이미지 URL로 변환
        const image = canvas.toDataURL('image/png');
        
        // 가상의 a 태그를 만들어 다운로드 트리거
        const link = document.createElement('a');
        link.href = image;
        link.download = `내성향_${final_MBTI}.png`;
        link.click();
        
        saveBtn.textContent = '저장 완료! ✨';
        setTimeout(() => { saveBtn.textContent = originalText; }, 2000);
    }).catch(err => {
        console.error('이미지 저장 실패:', err);
        alert('이미지 저장 중 오류가 발생했습니다.');
        saveBtn.textContent = originalText;
    });
});

// Native Web Share API (카카오톡, 문자, 링크복사 등 기기 기본 공유 화면 호출)
document.getElementById('share-btn').addEventListener('click', async () => {
    const shareData = {
        title: `내 안의 숨겨진 성향은? [${final_MBTI}]`,
        text: document.getElementById('mbti-trait').textContent,
        url: window.location.href,
    };

    try {
        if (navigator.share) {
            // 모바일 및 지원되는 브라우저에서 기기 기본 공유 창 띄우기
            await navigator.share(shareData);
        } else {
            // 미지원 브라우저 (PC 등) 클립보드 복사 폴백
            await navigator.clipboard.writeText(window.location.href);
            alert('링크가 복사되었습니다! 카카오톡이나 메신저에 붙여넣기 해보세요.');
        }
    } catch (err) {
        console.error('공유 실패:', err);
    }
});

// PC Constellation Background Effect
const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animationFrameId;

function initCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = [];
    const numParticles = Math.floor((canvas.width * canvas.height) / 12000);
    for (let i = 0; i < numParticles; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5 + 0.5,
            vx: (Math.random() - 0.5) * 0.15, /* 속도 매우 느리게 수정 */
            vy: (Math.random() - 0.5) * 0.15
        });
    }
}

function drawConstellations() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;
        
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(232, 160, 191, 0.9)'; // 핑크/연보라 글로우
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#E8A0BF';
        ctx.fill();
        ctx.shadowBlur = 0; 
        
        for (let j = index + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            
            if (dist < 140) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = `rgba(232, 160, 191, ${1 - dist/140})`; // 핑크색 연결선
                ctx.lineWidth = 0.8;
                ctx.stroke();
            }
        }
    });
    
    animationFrameId = requestAnimationFrame(drawConstellations);
}

function handleResize() {
    if (window.innerWidth > 480) {
        canvas.style.display = 'block';
        initCanvas();
        if (!animationFrameId) drawConstellations();
    } else {
        canvas.style.display = 'none';
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
    }
}

window.addEventListener('resize', handleResize);
handleResize();
