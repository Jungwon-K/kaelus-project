// gameLogic.js

// 1. 플레이어 상태 (순수 데이터)
let player = {
    money: 100,
    sanity: 100
};

// 2. 게임 상태 불러오기/저장하기 (로직)
function loadGame() {
    const savedData = localStorage.getItem('kaelusPlayer');
    if (savedData) {
        player = JSON.parse(savedData);
    }
    if (player.money < 0 || player.sanity <= 0) {
        resetGame();
    }
    return player; // 현재 플레이어 상태 반환
}

function saveGame() {
    localStorage.setItem('kaelusPlayer', JSON.stringify(player));
}

function resetGame() {
    player = { money: 100, sanity: 100 };
    saveGame();
}

// 3. 행동 함수 (순수 로직)
// 이제 이 함수들은 Phaser (main.js)에 의해 호출될 것입니다.
// 결과를 메시지(string)로 반환합니다.

function actionMine() {
    const earnings = 20 + Math.floor(Math.random() * 10);
    const sanityCost = 5 + Math.floor(Math.random() * 5);
    
    player.money += earnings;
    player.sanity -= sanityCost;
    
    saveGame();
    checkGameState();
    return `[채굴] ${earnings}$를 벌었지만, 정신력이 ${sanityCost}% 감소했습니다.`;
}

function actionCasino() {
    const bet = 10;
    if (player.money < bet) {
        return "돈이 부족하여 도박을 할 수 없습니다.";
    }

    player.money -= bet;
    const roll = Math.random();

    if (roll > 0.6) { // 40% 승리
        const winnings = bet * 3;
        player.money += winnings;
        player.sanity = Math.min(100, player.sanity + 10); // 100 안넘게
        saveGame();
        checkGameState();
        return `[도박 성공] 잭팟! ${winnings}$를 땄습니다!`;
    } else { // 60% 실패
        player.sanity -= 15;
        saveGame();
        checkGameState();
        return `[도박 실패] 10$를 잃었습니다... (정신력 -15)`;
    }
}

function actionRest() {
    const cost = 15;
    if (player.money < cost) {
        return "휴식할 돈이 부족합니다.";
    }

    const recovery = 20 + Math.floor(Math.random() * 10);
    player.money -= cost;
    player.sanity = Math.min(100, player.sanity + recovery); // 100 안넘게

    saveGame();
    checkGameState();
    return `[휴식] ${cost}$를 지불하고 정신력이 회복되었습니다.`;
}

// 4. 게임 오버 확인 (상태 반환)
function checkGameState() {
    if (player.money < 0) {
        return "파산";
    }
    if (player.sanity <= 0) {
        player.sanity = 0;
        return "폐인";
    }
    return "생존"; // 문제 없음
}

// 생활비 (Phaser의 게임 루프에서 호출될 예정)
function applyLivingCost() {
    const livingCost = 5;
    player.money -= livingCost;
    saveGame();
    checkGameState();
    return `[생활비] ${livingCost}$가 차감되었습니다.`;
}