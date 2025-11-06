// main.js (오류 수정본)

// 1. Phaser 게임 설정
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-canvas',
    pixelArt: true,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false 
        }
    },
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

const game = new Phaser.Game(config);

// -- 전역 변수 --
let playerSprite;
let cursors;
let TILE_SIZE = 16; 

function preload() {
    // 1. 타일셋 로드 안 함

    // 2. 캐릭터 스프라이트 시트 로드 (주석 처리)
    // this.load.spritesheet('player', 'assets/sprites/player.png', {
    //     frameWidth: 32, 
    //     frameHeight: 48 
    // });
}

function create() {
    
    // 1. 코드로 맵 정의 (동일)
    const mapData = [
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        [1, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 1], // 2=광산, 3=카지노
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        [1, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 1], // 4=집
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ];
    
    // 2. 물리 그룹 생성 (동일)
    const walls = this.physics.add.staticGroup();

    // 3. 맵 데이터(배열)를 순회하며 사각형으로 맵 '그리기' (동일)
    const mapWidth = mapData[0].length;
    const mapHeight = mapData.length;
    
    for (let y = 0; y < mapHeight; y++) {
        for (let x = 0; x < mapWidth; x++) {
            const tileIndex = mapData[y][x];
            const worldX = x * TILE_SIZE + TILE_SIZE / 2;
            const worldY = y * TILE_SIZE + TILE_SIZE / 2;

            let tile;
            if (tileIndex === 1) { // '벽'
                tile = this.add.rectangle(worldX, worldY, TILE_SIZE, TILE_SIZE, 0x999999);
                walls.add(tile);
            } else if (tileIndex === 2) { // '광산'
                tile = this.add.rectangle(worldX, worldY, TILE_SIZE, TILE_SIZE, 0xff0000); // 빨간색
            } else if (tileIndex === 3) { // '카지노'
                tile = this.add.rectangle(worldX, worldY, TILE_SIZE, TILE_SIZE, 0x00ff00); // 녹색
            } else if (tileIndex === 4) { // '집'
                tile = this.add.rectangle(worldX, worldY, TILE_SIZE, TILE_SIZE, 0x0000ff); // 파란색
            } else { // '바닥'
                tile = this.add.rectangle(worldX, worldY, TILE_SIZE, TILE_SIZE, 0x333333); // 어두운 회색
            }
        }
    }

    // 4. 캐릭터 생성 (임시 흰색 사각형으로 대체)
    // 
    //   <-- 여기가 수정되었습니다! -->
    //
    //   'this.physics.add.rectangle' (X) 
    //   'this.add.rectangle' (O)
    //
    playerSprite = this.add.rectangle(TILE_SIZE * 5, TILE_SIZE * 5, TILE_SIZE - 6, TILE_SIZE - 6, 0xffffff);
    this.physics.add.existing(playerSprite); // 생성한 사각형을 물리 엔진에 추가
    playerSprite.body.collideWorldBounds = true;

    // 5. 충돌 설정 (동일)
    this.physics.add.collider(playerSprite, walls);

    // 6. 카메라 설정 (동일)
    this.cameras.main.startFollow(playerSprite, true);
    this.cameras.main.setZoom(3);
    
    // 7. 키보드 입력 (동일)
    cursors = this.input.keyboard.createCursorKeys();

    // 8. gameLogic 연동 (동일)
    let currentPlayer = loadGame();
    console.log("게임 로드 완료:", currentPlayer);
    
    this.time.addEvent({
        delay: 10000, 
        callback: () => { console.log(applyLivingCost()); },
        loop: true
    });
}

function update() {
    // 키보드 입력에 따른 캐릭터 이동 (동일)
    playerSprite.body.setVelocity(0); // .body 추가 (물리 객체이므로)

    if (cursors.left.isDown) {
        playerSprite.body.setVelocityX(-100);
    } else if (cursors.right.isDown) {
        playerSprite.body.setVelocityX(100);
    }

    if (cursors.up.isDown) {
        playerSprite.body.setVelocityY(-100);
    } else if (cursors.down.isDown) {
        playerSprite.body.setVelocityY(100);
    }
}