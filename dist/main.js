const prepare = {
    cards: [],
    progress: 0,
    fullTrack: new Audio('./assets/audio/fullTrack.mp3'),
    goodAudio: new Audio('./assets/audio/good.mp3'),
    failAudio: new Audio('./assets/audio/fail.mp3'),
    gameOverAudio: new Audio('./assets/audio/gameover.mp3')
};
// Background Music Settings
prepare.fullTrack.loop = true;
prepare.fullTrack.volume = 0.3; // Set to 30% so game sounds are louder
const numofCards = 16;
const tempNumbers = [];
let cardsHtmlContent = '';
let isLock = false;
const getRandomInt = (min, max) => {
    let result = 0;
    let exists = true;
    min = Math.ceil(min);
    max = Math.floor(max);
    while (exists) {
        result = Math.floor(Math.random() * (max - min + 1)) + min;
        if (!tempNumbers.find(no => no === result.toString())) {
            exists = false;
            tempNumbers.push(result.toString());
        }
    }
    return result;
};
const toggleFlip = (index) => {
    if (isLock)
        return;
    // Start background music on the first click
    if (prepare.fullTrack.paused) {
        prepare.fullTrack.play().catch(e => console.log("Audio waiting for interaction"));
    }
    const card = prepare.cards[index];
    if (card && !card.flip && card.clickable) {
        flip(card, index);
        selectCard(card, index);
    }
};
const flip = (card, index) => {
    if (card) {
        card.flip = card.flip === '' ? 'flip' : '';
        const element = document.getElementById(`card-flip-${index}`);
        if (element) {
            element.className = card.flip;
        }
    }
};
const selectCard = (card, index) => {
    var _a;
    if (!prepare.selectedCard_1) {
        prepare.selectedCard_1 = card;
        prepare.selectedIndex_1 = index;
    }
    else if (!prepare.selectedCard_2) {
        prepare.selectedCard_2 = card;
        prepare.selectedIndex_2 = index;
    }
    if (prepare.selectedCard_1 && prepare.selectedCard_2) {
        if (prepare.selectedCard_1.src === prepare.selectedCard_2.src) {
            // MATCH
            prepare.selectedCard_1.clickable = false;
            prepare.selectedCard_2.clickable = false;
            stopAudio(prepare.goodAudio);
            (_a = prepare.goodAudio) === null || _a === void 0 ? void 0 : _a.play();
            prepare.selectedCard_1 = undefined;
            prepare.selectedCard_2 = undefined;
            changeProgress();
            checkFinish();
        }
        else {
            // FAIL
            isLock = true;
            setTimeout(() => {
                var _a;
                stopAudio(prepare.failAudio);
                (_a = prepare.failAudio) === null || _a === void 0 ? void 0 : _a.play();
                flip(prepare.selectedCard_1, prepare.selectedIndex_1);
                flip(prepare.selectedCard_2, prepare.selectedIndex_2);
                prepare.selectedCard_1 = undefined;
                prepare.selectedCard_2 = undefined;
                isLock = false;
            }, 1000);
        }
    }
};
const changeProgress = () => {
    const flippedCount = prepare.cards.filter(card => !card.clickable).length;
    const progress = Math.round((flippedCount / numofCards) * 100);
    const progressElement = document.getElementById('progress');
    if (progressElement) {
        progressElement.style.width = `${progress}%`;
        // Percentage text removed for a cleaner look
    }
};
const checkFinish = () => {
    if (prepare.cards.filter(card => !card.clickable).length === numofCards) {
        setTimeout(() => {
            var _a;
            // background music keeps playing, only stop the small sounds
            stopAudio(prepare.gameOverAudio);
            (_a = prepare.gameOverAudio) === null || _a === void 0 ? void 0 : _a.play();
        }, 500);
    }
};
const stopAudio = (audio) => {
    if (audio) {
        audio.pause();
        audio.currentTime = 0;
    }
};
// Initialization
for (let index = 0; index < numofCards / 2; index++) {
    const commonProps = {
        src: `./assets/images/${index}.jpg`,
        flip: '',
        clickable: true,
        index
    };
    prepare.cards.push(Object.assign(Object.assign({}, commonProps), { id: getRandomInt(0, 500) }));
    prepare.cards.push(Object.assign(Object.assign({}, commonProps), { id: getRandomInt(0, 500) }));
}
prepare.cards.sort((a, b) => (a.id > b.id ? 1 : -1));
prepare.cards.forEach((item, index) => {
    cardsHtmlContent += `
    <div class="col-md-3 col-sm-4 col-6 mb-4">
        <div onclick="toggleFlip(${index})" class="card-flip-container">
            <div id="card-flip-${index}">
                <div class="front">
                    <div class="card card-custom">
                        <img class="card-image" src="./assets/back.jpg" alt="">
                        <span class="card-number">${index + 1}</span>
                    </div>
                </div>
                <div class="back">
                    <div class="card card-custom">
                        <img src="./assets/images/${item.index}.jpg" class="img-fluid rounded">
                    </div>
                </div>
            </div>
        </div>
    </div>`;
});
window.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('cards');
    if (container) {
        container.innerHTML = cardsHtmlContent;
    }
});
