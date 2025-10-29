// DOM이 로드된 후 스크립트 실행
document.addEventListener('DOMContentLoaded', () => {

    // 1. HTML 요소 가져오기
    const moneyDisplay = document.getElementById('money-display');
    const sanityDisplay = document.getElementById('sanity-display');
    const gameMessage = document.getElementById('game-message');

    const mineButton = document.getElementById('mine-button');
    const casinoButton = document.getElementById('casino-button');
    const restButton = document.getElementById('rest-button');

    const gameOverScreen = document.getElementById('game-over');
    const gameOverMessage = document.getElementById('game-over-message');
    const restartButton = document.getElementById('restart-button');

    // 2. 게임 상태 변수 (플레이어 데이터)
    let player = {
        money: 100,
        sanity: 100
    };

    // 3. 핵심 게임 함수

    // UI 업데이트 함수
    function updateUI() {
        moneyDisplay.textContent = player.money;
        sanityDisplay.textContent = player.sanity;
    }

    // 게임 메시지 출력 함수
    function showMessage(msg) {
        gameMessage.textContent = msg;
    }

    // 게임 오버 처리
    function triggerGameOver(reason) {
        // [cite: 38] 파산 또는 [cite: 42] 폐인 상태
        gameOverMessage.textContent = reason;
        gameOverScreen.style.display = 'block';
        // 버튼 비활성화
        mineButton.disabled = true;
        casinoButton.disabled = true;
        restButton.disabled = true;
    }

    // 게임 상태 확인 (매 행동 후 호출)
    function checkGameState() {
        if (player.money < 0) {
            triggerGameOver("자산이 바닥나 '파산'했습니다."); // [cite: 38]
        }
        if (player.sanity <= 0) {
            player.sanity = 0; // 0 이하로 내려가지 않게
            triggerGameOver("정신력이 0%가 되어 '폐인'이 되었습니다."); // [cite: 42]
        }
        updateUI();
        saveGame(); // 모든 변경 사항 저장
    }

    // 데이터 저장 (localStorage 사용)
    function saveGame() {
        localStorage.setItem('kaelusPlayer', JSON.stringify(player));
    }

    // 데이터 불러오기
    function loadGame() {
        const savedData = localStorage.getItem('kaelusPlayer');
        if (savedData) {
            player = JSON.parse(savedData);
        }
        // 게임 오버 상태였으면 리셋
        if (player.money < 0 || player.sanity <= 0) {
            resetGame();
        }
        updateUI();
    }

    // 게임 리셋 (재시작)
    function resetGame() {
        player = { money: 100, sanity: 100 };
        gameOverScreen.style.display = 'none';
        mineButton.disabled = false;
        casinoButton.disabled = false;
        restButton.disabled = false;
        showMessage("새로운 삶을 시작합니다. 이번엔 생존하십시오.");
        updateUI();
        saveGame();
    }

    // 4. 행동(버튼) 함수

    // [채굴] - 돈 벌기 (노동) [cite: 64]
    mineButton.addEventListener('click', () => {
        const earnings = 20 + Math.floor(Math.random() * 10); // 20~29$ 획득
        const sanityCost = 5 + Math.floor(Math.random() * 5); // 5~9% 소모 [cite: 40]
        
        player.money += earnings;
        player.sanity -= sanityCost;
        
        showMessage(`[채굴] ${earnings}$를 벌었지만, 정신력이 ${sanityCost}% 감소했습니다.`);
        checkGameState();
    });

    // [슬롯머신] - 도박 [cite: 67, 69]
    casinoButton.addEventListener('click', () => {
        const bet = 10;
        if (player.money < bet) {
            showMessage("돈이 부족하여 도박을 할 수 없습니다.");
            return;
        }

        player.money -= bet;
        
        const roll = Math.random(); // 0.0 ~ 1.0

        if (roll > 0.6) { // 40% 확률로 승리
            const winnings = bet * 3; // 3배 획득
            player.money += winnings;
            player.sanity += 10; // 도박 성공 시 정신력 회복 [cite: 41]
            if(player.sanity > 100) player.sanity = 100; // 최대 100
            showMessage(`[도박 성공] 잭팟! ${winnings}$를 땄습니다! (정신력 +10)`);
        } else { // 60% 확률로 실패
            player.sanity -= 15; // 도박 실패 시 정신력 감소 [cite: 40]
            showMessage(`[도박 실패] 10$를 잃었습니다... (정신력 -15)`);
        }
        checkGameState();
    });

    // [휴식] - 정신력 회복 [cite: 41]
    restButton.addEventListener('click', () => {
        const recovery = 20 + Math.floor(Math.random() * 10); // 20~29% 회복
        const cost = 15; // 휴식 비용 [cite: 37]
        
        if (player.money < cost) {
            showMessage("휴식할 돈이 부족합니다.");
            return;
        }

        player.money -= cost;
        player.sanity += recovery;
        if (player.sanity > 100) player.sanity = 100; // 최대 100

        showMessage(`[휴식] ${cost}$를 지불하고 정신력이 ${recovery}% 회복되었습니다.`);
        checkGameState();
    });

    // [재시작] 버튼
    restartButton.addEventListener('click', resetGame);


    // 5. 자동화 시스템 (생존비 지출) [cite: 37]
    setInterval(() => {
        if (player.money >= 0 && player.sanity > 0) { // 게임 오버가 아닐 때만
            const livingCost = 5;
            player.money -= livingCost;
            showMessage(`[생활비] 정기 지출로 ${livingCost}$가 차감되었습니다.`);
            checkGameState();
        }
    }, 20000); // 20초마다 실행 (테스트용)

    // 6. 게임 시작
    loadGame(); // 페이지 로드 시 게임 불러오기
});