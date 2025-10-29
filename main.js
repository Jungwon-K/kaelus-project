// main.js

// 1. Phaser 게임 설정
const config = {
    type: Phaser.AUTO, // 렌더링 방식 (AUTO = WebGL 우선, 안되면 Canvas)
    width: 800,        // 게임 화면 가로 크기
    height: 600,       // 게임 화면 세로 크기
    parent: 'game-canvas', // 게임이 그려질 HTML div의 id
    pixelArt: true,    // 픽셀 아트가 깨지지 않게 (중요)
    scene: {
        preload: preload, // 2. 에셋 불러오기
        create: create,   // 3. 게임 씬(장면) 생성
        update: update    // 4. 매 프레임마다 실행 (게임 루프)
    }
};

// 5. Phaser 게임 인스턴스 생성
const game = new Phaser.Game(config);

// -- Phaser 씬(Scene) 함수들 --

function preload() {
    // 이 함수는 '에셋'을 불러올 때 사용합니다.
    // (다음 단계: 여기에 맵과 캐릭터 이미지를 로드합니다)
    // 예: this.load.image('player', 'assets/sprites/player.png');
}

function create() {
    // 이 함수는 '게임 세계'를 만들 때 사용합니다.
    // (다음 단계: 여기에 맵을 그리고 캐릭터를 배치합니다)
    
    // MVP 0단계 테스트: 화면에 텍스트 띄우기
    this.add.text(400, 300, 'Kaelus Project - Pixel MVP', { 
        fontSize: '32px', 
        fill: '#E94560' 
    }).setOrigin(0.5); // 텍스트 정중앙 정렬

    // gameLogic.js의 함수를 사용해봅시다.
    let currentPlayer = loadGame();
    console.log("게임 로드 완료:", currentPlayer);
    
    // 예시: 10초마다 생활비 차감 (Phaser의 타이머 사용)
    this.time.addEvent({
        delay: 10000, // 10초마다
        callback: () => {
            let msg = applyLivingCost();
            console.log(msg); // 콘솔에 생활비 로그 출력
        },
        loop: true
    });
}

function update() {
    // 이 함수는 '매 프레임' 실행됩니다.
    // (다음 단계: 여기에 캐릭터의 키보드 입력을 처리합니다)
}