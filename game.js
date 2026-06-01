const gameData = {
    currentStation: 0,
    answers: {
        age: null,
        station2: null,
        station2Detail: null,
        taste1: null,
        taste2: null,
        soundScore: 0,
        place: null,
        season: null,
        hero: null
    },
    musicPlaying: false,
    history: []
};

const bgMusic = document.getElementById('bgMusic');
const musicIcon = document.getElementById('musicIcon');

const imageStyles = {
    opening: 'background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);',
    station1: 'background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);',
    station2: 'background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);',
    station2Detail: 'background: linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%);',
    lake: 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);',
    food: 'background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);',
    sound: 'background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);',
    memory: 'background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);',
    hero: 'background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);',
    final: 'background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);'
};

const imageIcons = {
    opening: '🚀',
    station1: '🎂',
    station2: '🎮',
    station2Detail: '⚽',
    lake: '🌊',
    food: '🍜',
    sound: '🔊',
    memory: '📍',
    hero: '🦸',
    final: '✨'
};

function getImageBox(styleKey) {
    return `
        <div class="image-box" style="${imageStyles[styleKey]}">
            <span class="image-icon">${imageIcons[styleKey]}</span>
        </div>
    `;
}

function toggleMusic() {
    if (gameData.musicPlaying) {
        bgMusic.pause();
        musicIcon.textContent = '🔇';
    } else {
        bgMusic.play().catch(e => console.log('音乐播放需要用户交互'));
        musicIcon.textContent = '🔊';
    }
    gameData.musicPlaying = !gameData.musicPlaying;
}

function renderScreen(content, showBackBtn = false) {
    let backBtnHtml = '';
    if (showBackBtn && gameData.history.length > 0) {
        backBtnHtml = `<div class="back-btn-container"><button class="back-btn" onclick="goBack()">← 返回上一页</button></div>`;
    }
    document.getElementById('screenContent').innerHTML = backBtnHtml + content;
}

function pushHistory(func) {
    gameData.history.push(func);
}

function goBack() {
    if (gameData.history.length > 0) {
        const prevFunc = gameData.history.pop();
        prevFunc();
    }
}

function showOpening() {
    gameData.history = [];
    gameData.currentStation = 0;
    renderScreen(`
        ${getImageBox('opening')}
        <div class="system-message">
            <p>📟 滴——系统启动中……</p>
            <p>检测到玩家身份：长星小朋友</p>
            <p>出生年份：1990</p>
            <p>籍贯：山东·济宁·微山·鲁桥</p>
            <p>⚠️ 六一儿童节限时穿越回童年系统已开启！</p>
            <p>⚠️ 本系统仅限1990年出生的微山湖边原住民使用，请如实作答，否则时光机将偏离航线。</p>
            <p>⚠️ 鲁桥特别提示：你小子从小在湖边长大，别装城里人啊！</p>
        </div>
        <button class="next-btn" onclick="showStation1()">准备好了吗？我们出发！🚀</button>
    `);
}

function showStation1() {
    gameData.currentStation = 1;
    pushHistory(showOpening);
    renderScreen(`
        ${getImageBox('station1')}
        <div class="station-header">🕹️ 第1站：时光坐标</div>
        <div class="question">长星小朋友，六一儿童节限时穿越回童年系统开启——你最想回到几岁啊？</div>
        <input type="number" class="input-field" id="ageInput" placeholder="请输入年龄（6-13岁）" min="6" max="13">
        <button class="next-btn" onclick="submitAge()">确定</button>
    `, true);
}

function submitAge() {
    const age = parseInt(document.getElementById('ageInput').value);
    if (age >= 6 && age <= 13) {
        gameData.answers.age = age;
        let response = '';
        if (age >= 6 && age <= 7) {
            response = '📟 时光机锁定1996-1997年！那年的鲁桥，微山湖边芦苇比你还高，夏天光着屁股往湖里扎，你妈在岸边举着柳条子追了半条街……';
        } else if (age >= 8 && age <= 9) {
            response = '📟 时光机锁定1998-1999年！那年的鲁桥，铁道游击队重播了八百遍，你和小伙伴拿着棍子假装是刘洪大队长，在铁道边疯跑……';
        } else if (age >= 10 && age <= 11) {
            response = '📟 时光机锁定2000-2001年！千禧年刚过，你已经开始骑二八大杠上学了（够不着座就站着蹬！）。放学第一件事不是回家，是去湖边摸鱼……';
        } else {
            response = '📟 时光机锁定2002-2003年！那年你觉得自己已经是个大人了，开始骑自行车走读，书包里塞着玻璃球和弹弓。非典的时候天天量体温，你反而觉得不用上学挺爽……';
        }
        
        pushHistory(() => showStation1());
        renderScreen(`
            <div class="system-message">${response}</div>
            <div class="question">✅ 时光机降落成功！欢迎回到${getYearRange(age)}年的鲁桥——</div>
            <button class="next-btn" onclick="showStation2()">下一站 →</button>
        `, true);
    } else {
        alert('请输入6-13岁之间的年龄！');
    }
}

function getYearRange(age) {
    if (age >= 6 && age <= 7) return '1996-1997';
    if (age >= 8 && age <= 9) return '1998-1999';
    if (age >= 10 && age <= 11) return '2000-2001';
    return '2002-2003';
}

function showStation2() {
    gameData.currentStation = 2;
    pushHistory(() => {
        gameData.history.pop();
        submitAge();
    });
    renderScreen(`
        ${getImageBox('station2')}
        <div class="station-header">🕹️ 第2站：课间江湖</div>
        <div class="question">叮铃铃——下课了！教室炸了锅，你冲出去加入哪一局？</div>
        <button class="option-btn" onclick="selectStation2('A')">A. 弹玻璃球 🟢（跪在地上把裤腿磨破那种）</button>
        <button class="option-btn" onclick="selectStation2('B')">B. 拍画片/拍洋火皮 🃏（手拍肿了也要赢）</button>
        <button class="option-btn" onclick="selectStation2('C')">C. 斗鸡/撞拐 🐓（一条腿蹦着撞人，膝盖全是青的）</button>
        <button class="option-btn" onclick="selectStation2('D')">D. 滚铁环/抽陀螺 🎯（技术流选手）</button>
        <button class="option-btn" onclick="selectStation2('E')">E. 放学去湖边摸鱼/捉知了 🐟（这才是正经事！）</button>
    `, true);
}

function selectStation2(choice) {
    gameData.answers.station2 = choice;
    pushHistory(() => showStation2());
    
    if (choice === 'A') {
        renderScreen(`
            ${getImageBox('station2Detail')}
            <div class="question">🟢 玻璃球界也有段位——你当年用的是哪种球？</div>
            <button class="option-btn" onclick="selectStation2Detail('透明大花球')">1️⃣ 透明大花球（里面带彩纹的，最拉风！）</button>
            <button class="option-btn" onclick="selectStation2Detail('纯色小弹珠')">2️⃣ 纯色小弹珠（一毛钱俩那种）</button>
            <button class="option-btn" onclick="selectStation2Detail('铁球/钢珠')">3️⃣ 铁球/钢珠（从哪搞来的？这个打人贼疼）</button>
            <button class="option-btn" onclick="selectStation2Detail('啤酒瓶底磨的')">4️⃣ 啤酒瓶底磨的（鲁桥特色工艺！自己动手做的）</button>
        `, true);
    } else if (choice === 'B') {
        renderScreen(`
            ${getImageBox('station2Detail')}
            <div class="question">🃏 画片江湖水深——你当年拍的是什么？</div>
            <button class="option-btn" onclick="selectStation2Detail('西游记/三国/水浒人物卡')">1️⃣ 西游记/三国/水浒人物卡（集齐一套能封神）</button>
            <button class="option-btn" onclick="selectStation2Detail('变形金刚/奥特曼')">2️⃣ 变形金刚/奥特曼（男生必修课）</button>
            <button class="option-btn" onclick="selectStation2Detail('铁道游击队主题')">3️⃣ 铁道游击队主题（咱家门口的故事！必须有！）</button>
            <button class="option-btn" onclick="selectStation2Detail('洋火皮/烟盒')">4️⃣ 洋火皮/烟盒（折成三角形拍，高级玩家专属）</button>
        `, true);
    } else if (choice === 'C') {
        renderScreen(`
            ${getImageBox('station2Detail')}
            <div class="question">🐓 斗鸡界分几个流派——你是哪种打法？</div>
            <button class="option-btn" onclick="selectStation2Detail('硬碰硬型')">1️⃣ 硬碰硬型（直接撞上去，比谁力气大）</button>
            <button class="option-btn" onclick="selectStation2Detail('灵活闪避型')">2️⃣ 灵活闪避型（跳来跳去找破绽）</button>
            <button class="option-btn" onclick="selectStation2Detail('突然偷袭型')">3️⃣ 突然偷袭型（趁人不注意从侧面来一下）</button>
            <button class="option-btn" onclick="selectStation2Detail('组队团战型')">4️⃣ 组队团战型（几个哥们儿一起围殴一个人😂）</button>
        `, true);
    } else if (choice === 'D') {
        renderScreen(`
            ${getImageBox('station2Detail')}
            <div class="question">🎯 技术流！你玩哪个？</div>
            <button class="option-btn" onclick="selectStation2Detail('滚铁环')">1️⃣ 滚铁环（铁丝弯个钩子，推着铁环满村跑）</button>
            <button class="option-btn" onclick="selectStation2Detail('抽陀螺')">2️⃣ 抽陀螺（鞭子抽得啪啪响，陀螺转得嗡嗡的）</button>
            <button class="option-btn" onclick="selectStation2Detail('两个都会！')">3️⃣ 两个都会！（全能型选手）</button>
        `, true);
    } else if (choice === 'E') {
        renderScreen(`
            ${getImageBox('lake')}
            <div class="question">🐟 这才是鲁桥男生的必修课！你当年最擅长哪样？</div>
            <button class="option-btn" onclick="selectStation2Detail('摸鱼')">1️⃣ 摸鱼（徒手抓！手伸进石头缝里盲摸）</button>
            <button class="option-btn" onclick="selectStation2Detail('捉螃蟹/逮龙虾')">2️⃣ 捉螃蟹/逮龙虾（芦苇根底下翻，夹手了也不撒手）</button>
            <button class="option-btn" onclick="selectStation2Detail('钓鱼')">3️⃣ 钓鱼（竹竿+尼龙线+蚯蚓，纯手工装备）</button>
            <button class="option-btn" onclick="selectStation2Detail('摘莲蓬/挖藕')">4️⃣ 摘莲蓬/挖藕（夏天摘莲蓬直接啃，秋天跟着大人下湖挖藕）</button>
            <button class="option-btn" onclick="selectStation2Detail('捉知了/逮蜻蜓')">5️⃣ 捉知了/逮蜻蜓（长竹竿粘面筋粘知了，湖边蜻蜓满天飞）</button>
        `, true);
    }
}

function selectStation2Detail(detail) {
    gameData.answers.station2Detail = detail;
    let response = '';
    const choice = gameData.answers.station2;
    
    if (choice === 'A') {
        response = '📟 验证通过！鲁桥弹球界的老炮儿👍 追问一句：你有没有把最厉害的那个花球输给别人，心疼了一整个星期？还是你是那个赢别人球的高手？😏';
    } else if (choice === 'B') {
        response = '📟 手掌通红认证通过！✅ 你有没有为了拍画片把新衣服弄脏回家挨揍？😂 另外你拍画片有没有偷偷在手心里抹口水增加吸力？（别装，都这么干过！）';
    } else if (choice === 'C') {
        response = '📟 战损认证通过！鲁桥斗鸡场常客👍 你当年最怕碰到谁？是不是班上那个大你一头的家伙，他一抬腿你就知道该跑了？😂';
    } else if (choice === 'D') {
        response = '📟 技术流认证通过！✅ 鲁桥的巷子你滚铁环肯定没少跑，石板路和土路哪种更好滚？还有，你的陀螺有没有在冰面上抽过？冬天湖边结冰的时候，那才是陀螺的主场！🌀';
    } else if (choice === 'E') {
        response = '📟 湖边野生玩家认证通过！✅ 微山湖长大的孩子，哪个没在湖里泡过大半个夏天？你妈喊你回家吃饭的嗓子，能从湖东岸传到湖西岸吧？😂 追问：你摸到的最大一条鱼有多大？有没有吹过牛说"有这么大！"手越比越开？🐟';
    }
    
    pushHistory(() => selectStation2(choice));
    renderScreen(`
        <div class="system-message">${response}</div>
        <button class="next-btn" onclick="showStation3()">下一站 →</button>
    `, true);
}

function showStation3() {
    gameData.currentStation = 3;
    pushHistory(() => {
        const choice = gameData.answers.station2;
        selectStation2Detail(gameData.answers.station2Detail);
    });
    renderScreen(`
        ${getImageBox('food')}
        <div class="station-header">🕹️ 第3站：味道盲盒</div>
        <div class="question">时光机检测到味觉记忆库！正在解锁——问题1：放学回家/湖边最馋哪口？</div>
        <button class="option-btn" onclick="selectTaste1('微山湖四鼻鲤鱼')">🅰️ 微山湖四鼻鲤鱼（过年桌上必须有！红烧一大条）</button>
        <button class="option-btn" onclick="selectTaste1('甏肉干饭')">🅱️ 甏肉干饭（济宁人的碳水信仰！肉烂饭香一绝）</button>
        <button class="option-btn" onclick="selectTaste1('湖鲜现捞现做')">🅲️ 湖鲜现捞现做（鲫鱼汤/炸小虾/蒸螃蟹）</button>
        <button class="option-btn" onclick="selectTaste1('煎饼卷大葱')">🅳️ 煎饼卷大葱（山东人命根子！卷啥都行）</button>
        <button class="option-btn" onclick="selectTaste1('辣条/牛板筋/干脆面')">🅴️ 辣条/牛板筋/干脆面（五毛钱的快乐）</button>
    `, true);
}

function selectTaste1(choice) {
    gameData.answers.taste1 = choice;
    pushHistory(() => showStation3());
    renderScreen(`
        <div class="system-message">📟 味觉锚点锁定！</div>
        <div class="question">问题2：你家冬天/过节最暖的记忆是？</div>
        <button class="option-btn" onclick="selectTaste2('湖边人家炖鱼锅')">🅰️ 湖边人家炖鱼锅（灶台上一大锅鱼咕嘟咕嘟冒泡）</button>
        <button class="option-btn" onclick="selectTaste2('糁汤/羊肉汤')">🅱️ 糁汤/羊肉汤（大冬天的来一碗，从头暖到脚）</button>
        <button class="option-btn" onclick="selectTaste2('蒸馒头/炸丸子')">🅲️ 蒸馒头/炸丸子（过年炸一大盆丸子）</button>
        <button class="option-btn" onclick="selectTaste2('咸鸭蛋配粥')">🅳️ 咸鸭蛋配粥（微山湖的咸鸭蛋！蛋黄冒油的那种）</button>
        <button class="option-btn" onclick="selectTaste2('烤红薯/烤玉米')">🅴️ 烤红薯/烤玉米（灶膛里或者路边大爷推车卖的）</button>
    `, true);
}

function selectTaste2(choice) {
    gameData.answers.taste2 = choice;
    pushHistory(() => selectTaste1(gameData.answers.taste1));
    renderScreen(`
        <div class="system-message">
            <p>📟 让我猜——</p>
            <p>你们家吃鱼是不是特别随便？别人家一周吃一次算好的，你家天天有鱼，都不稀罕了😂 微山湖边的孩子，谁家冰箱里没冻过几条鱼？</p>
            <p>另外煎饼党请举手——你们家是摊的煎饼还是买的？你能不能一口咬下一大截不就菜？这个技能外地人学不会😂</p>
            <p>微山湖咸鸭蛋党追加——你是用筷子挖着吃还是直接掰开啃？蛋黄冒油那一刻是不是世界上最治愈的画面？🤤</p>
        </div>
        <div class="question">✅ 味觉记忆校准完毕！下一站——</div>
        <button class="next-btn" onclick="showStation4()">下一站 →</button>
    `, true);
}

let soundQuestion = 1;

function showStation4() {
    gameData.currentStation = 4;
    soundQuestion = 1;
    gameData.answers.soundScore = 0;
    pushHistory(() => selectTaste2(gameData.answers.taste2));
    showSoundQuestion();
}

let audioContext = null;

function getAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContext;
}

function playTrainSound() {
    const ctx = getAudioContext();
    
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(150, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 1.5);
    
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 2);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 2);
}

function playTofuSound() {
    const ctx = getAudioContext();
    
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.type = 'sawtooth';
    
    oscillator.frequency.setValueAtTime(200, ctx.currentTime);
    oscillator.frequency.setValueAtTime(180, ctx.currentTime + 0.3);
    oscillator.frequency.setValueAtTime(220, ctx.currentTime + 0.6);
    oscillator.frequency.setValueAtTime(160, ctx.currentTime + 0.9);
    oscillator.frequency.setValueAtTime(180, ctx.currentTime + 1.2);
    
    gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.5);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 1.5);
}

function playWindmillSound() {
    const ctx = getAudioContext();
    
    const notes = [261.63, 293.66, 329.63, 349.23, 392.00, 349.23, 329.63, 293.66];
    const durations = [0.3, 0.3, 0.3, 0.4, 0.5, 0.3, 0.3, 0.5];
    
    let time = ctx.currentTime;
    
    notes.forEach((freq, index) => {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(freq, time);
        
        gainNode.gain.setValueAtTime(0, time);
        gainNode.gain.linearRampToValueAtTime(0.15, time + 0.05);
        gainNode.gain.linearRampToValueAtTime(0, time + durations[index]);
        
        oscillator.start(time);
        oscillator.stop(time + durations[index]);
        
        time += durations[index];
    });
}

function playPipaSound() {
    const ctx = getAudioContext();
    
    const notes = [440, 493.88, 523.25, 493.88, 440, 392, 349.23, 392];
    const durations = [0.4, 0.3, 0.5, 0.3, 0.4, 0.4, 0.6, 0.5];
    
    let time = ctx.currentTime;
    
    notes.forEach((freq, index) => {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        oscillator.type = 'triangle';
        oscillator.frequency.setValueAtTime(freq, time);
        
        gainNode.gain.setValueAtTime(0, time);
        gainNode.gain.linearRampToValueAtTime(0.12, time + 0.05);
        gainNode.gain.linearRampToValueAtTime(0, time + durations[index]);
        
        oscillator.start(time);
        oscillator.stop(time + durations[index]);
        
        time += durations[index];
    });
}

function playFrogSound() {
    const ctx = getAudioContext();
    
    for (let i = 0; i < 5; i++) {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        oscillator.type = 'square';
        const baseFreq = 800 + Math.random() * 200;
        oscillator.frequency.setValueAtTime(baseFreq, ctx.currentTime + i * 0.3);
        oscillator.frequency.exponentialRampToValueAtTime(baseFreq * 0.8, ctx.currentTime + i * 0.3 + 0.15);
        
        gainNode.gain.setValueAtTime(0, ctx.currentTime + i * 0.3);
        gainNode.gain.linearRampToValueAtTime(0.1, ctx.currentTime + i * 0.3 + 0.02);
        gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + i * 0.3 + 0.2);
        
        oscillator.start(ctx.currentTime + i * 0.3);
        oscillator.stop(ctx.currentTime + i * 0.3 + 0.2);
    }
}

function playSound(soundType) {
    const ctx = getAudioContext();
    if (ctx.state === 'suspended') {
        ctx.resume();
    }
    
    switch(soundType) {
        case 'train':
            playTrainSound();
            break;
        case 'tofu':
            playTofuSound();
            break;
        case 'windmill':
            playWindmillSound();
            break;
        case 'pipa':
            playPipaSound();
            break;
        case 'frog':
            playFrogSound();
            break;
    }
}

function showSoundHint(soundType) {
    const hints = {
        train: '💡 提示：这是火车鸣笛声！远处传来，"呜——"一声，长长的汽笛声穿过鲁桥的铁道边……',
        tofu: '💡 提示：这是卖豆腐的吆喝声！拖着长长的尾音："卖——豆——腐——"，沿街叫卖的声音穿过胡同……',
        windmill: '💡 提示：这是《大风车》节目的主题曲！"大风车吱呀吱悠悠地转~"，小时候守在电视机前的回忆……',
        pipa: '💡 提示：这是《弹起我心爱的土琵琶》！铁道游击队的主题曲，咱济宁人都会哼的歌！',
        frog: '💡 提示：这是夏天青蛙的叫声！傍晚时分，微山湖边一片蛙鸣，此起彼伏……'
    };
    alert(hints[soundType]);
}

function showSoundQuestion() {
    const questions = [
        { 
            q: '第1声：🚂 "呜——"（远处传来……）这是什么？', 
            a: '火车', 
            sound: 'train',
            options: ['🚌 汽车', '🚂 火车', '✈️ 飞机', '🚲 自行车']
        },
        { 
            q: '第2声：📢 "卖——豆腐——"（拖得老长……）谁来了？', 
            a: '卖豆腐的', 
            sound: 'tofu',
            options: ['🍜 卖面条的', '🍞 卖馒头的', '🧈 卖豆腐的', '🍚 卖米饭的']
        },
        { 
            q: '第3声：📻 "大风车吱呀吱悠悠地转~" 这意味着什么？', 
            a: '大风车节目开始了', 
            sound: 'windmill',
            options: ['🎬 新闻联播开始了', '🎵 大风车节目开始了', '📺 动画片结束了', '⏰ 该睡觉了']
        },
        { 
            q: '第4声：🎵 "西边的太阳快要落山了~微山湖上静悄悄~" 这是什么！！', 
            a: '弹起我心爱的土琵琶', 
            sound: 'pipa',
            options: ['🎶 弹起我心爱的土琵琶', '🎵 义勇军进行曲', '🎤 让我们荡起双桨', '🎹 我爱北京天安门']
        },
        { 
            q: '第5声：🐸 "呱——呱——呱——"（夏天傍晚……）这是什么？', 
            a: '青蛙', 
            sound: 'frog',
            options: ['🐦 小鸟', '🐸 青蛙', '🐱 猫咪', '🐶 小狗']
        }
    ];
    
    const current = questions[soundQuestion - 1];
    
    let optionsHtml = '';
    current.options.forEach((option, index) => {
        optionsHtml += `<button class="option-btn" onclick="selectSoundAnswer(${index})">${option}</button>`;
    });
    
    renderScreen(`
        ${getImageBox('sound')}
        <div class="station-header">🕹️ 第4站：声音密码</div>
        <div class="question">时光机捕获到${questions.length}段来自90年代鲁桥的声音信号，请辨认——</div>
        <div class="sound-container">
            <button class="sound-btn" onclick="playSound('${current.sound}')">🔊 播放声音</button>
            <div class="question">${current.q}</div>
        </div>
        ${optionsHtml}
    `, true);
}

function selectSoundAnswer(optionIndex) {
    const questions = [
        { a: '火车', options: ['🚌 汽车', '🚂 火车', '✈️ 飞机', '🚲 自行车'], correctIndex: 1 },
        { a: '卖豆腐的', options: ['🍜 卖面条的', '🍞 卖馒头的', '🧈 卖豆腐的', '🍚 卖米饭的'], correctIndex: 2 },
        { a: '大风车节目开始了', options: ['🎬 新闻联播开始了', '🎵 大风车节目开始了', '📺 动画片结束了', '⏰ 该睡觉了'], correctIndex: 1 },
        { a: '弹起我心爱的土琵琶', options: ['🎶 弹起我心爱的土琵琶', '🎵 义勇军进行曲', '🎤 让我们荡起双桨', '🎹 我爱北京天安门'], correctIndex: 0 },
        { a: '青蛙', options: ['🐦 小鸟', '🐸 青蛙', '🐱 猫咪', '🐶 小狗'], correctIndex: 1 }
    ];
    
    const current = questions[soundQuestion - 1];
    if (optionIndex === current.correctIndex) {
        gameData.answers.soundScore++;
    }
    
    soundQuestion++;
    
    if (soundQuestion <= 5) {
        showSoundQuestion();
    } else {
        pushHistory(() => showStation4());
        renderScreen(`
            <div class="system-message">
                <p>📟 声音密码验证完毕！答对${gameData.answers.soundScore}/5 ✅</p>
                <p>全对的话——你到现在是不是一听到"弹起我心爱的土琵琶"就想哼？😂</p>
            </div>
            <button class="next-btn" onclick="showStation5()">下一站 →</button>
        `, true);
    }
}

function showStation5() {
    gameData.currentStation = 5;
    pushHistory(() => {
        soundQuestion = 5;
        checkSoundAnswer();
    });
    renderScreen(`
        ${getImageBox('memory')}
        <div class="station-header">🕹️ 第5站：记忆地图</div>
        <div class="question">时光机扫描到你的地理记忆库——问题1：小时候最常去/最想去的地方是？</div>
        <button class="option-btn" onclick="selectPlace('微山湖边/码头')">🅰️ 微山湖边/码头（你的后花园！）</button>
        <button class="option-btn" onclick="selectPlace('铁道边/火车站')">🅱️ 铁道边/火车站（看火车过！数车厢是必修课）</button>
        <button class="option-btn" onclick="selectPlace('鲁桥镇上/集市')">🅲️ 鲁桥镇上/集市（赶集！人挤人）</button>
        <button class="option-btn" onclick="selectPlace('学校操场/村里空地')">🅳️ 学校操场/村里空地（踢球/弹球/打仗的战场）</button>
        <button class="option-btn" onclick="selectPlace('芦苇荡/荷塘')">🅴️ 芦苇荡/荷塘（钻进芦苇荡就像进了迷宫）</button>
    `, true);
}

function selectPlace(choice) {
    gameData.answers.place = choice;
    pushHistory(() => showStation5());
    renderScreen(`
        <div class="system-message">✅ 地标已锁定！</div>
        <div class="question">问题2：微山湖的四季，你最想念哪个场景？</div>
        <button class="option-btn" onclick="selectSeason('春天')">🅰️ 春天——湖边柳树抽芽，芦苇冒尖，大雁北归</button>
        <button class="option-btn" onclick="selectSeason('夏天')">🅱️ 夏天——湖里泡着不回来！荷花开满湖面</button>
        <button class="option-btn" onclick="selectSeason('秋天')">🅲️ 秋天——莲藕丰收！跟着大人下湖挖藕</button>
        <button class="option-btn" onclick="selectSeason('冬天')">🅳️ 冬天——湖面结冰！在冰上打滑出溜</button>
    `, true);
}

function selectSeason(choice) {
    gameData.answers.season = choice;
    pushHistory(() => selectPlace(gameData.answers.place));
    renderScreen(`
        <div class="system-message">
            <p>📟 最后验证一下你的鲁桥血统——</p>
            <p>"夜来"是什么意思？"杠赛来"呢？"揍嘛"呢？😂</p>
            <p>答对的都是湖边长大的自己人！要是能用鲁桥话说一句"杠赛来"，时光机给你加满星！⭐</p>
            <p>额外加分题：你小时候有没有坐过微山湖上的小船/渡船？摇摇晃晃的感觉还记得不？⛴️</p>
        </div>
        <button class="next-btn" onclick="showStation6()">下一站 →</button>
    `, true);
}

function showStation6() {
    gameData.currentStation = 6;
    pushHistory(() => selectSeason(gameData.answers.season));
    renderScreen(`
        ${getImageBox('hero')}
        <div class="station-header">🕹️ 第6站：英雄帖（最后一站！）</div>
        <div class="question">时光机即将返程，最后一个坐标需要校准——当年你心里最厉害的人是谁？</div>
        <button class="option-btn" onclick="selectHero('爸爸')">1️⃣ 爸爸（什么都会修，骑着二八大杠驮着你）</button>
        <button class="option-btn" onclick="selectHero('刘洪/铁道游击队')">2️⃣ 刘洪/铁道游击队（就在咱家门口打鬼子！）</button>
        <button class="option-btn" onclick="selectHero('孙悟空')">3️⃣ 孙悟空（西游记看了一百遍）</button>
        <button class="option-btn" onclick="selectHero('爷爷')">4️⃣ 爷爷（他什么都知道）</button>
        <button class="option-btn" onclick="showCustomHero()">5️⃣ 其他_______（请填写）</button>
    `, true);
}

function showCustomHero() {
    pushHistory(() => showStation6());
    renderScreen(`
        <div class="question">请填写你心中的童年英雄：</div>
        <input type="text" class="input-field" id="customHero" placeholder="请输入">
        <button class="next-btn" onclick="submitCustomHero()">确定</button>
    `, true);
}

function submitCustomHero() {
    const hero = document.getElementById('customHero').value;
    if (hero.trim()) {
        gameData.answers.hero = hero;
        showFinal();
    } else {
        alert('请填写英雄名称！');
    }
}

function selectHero(hero) {
    gameData.answers.hero = hero;
    showFinal();
}

function showFinal() {
    let heroMessage = '';
    const hero = gameData.answers.hero;
    if (hero === '爸爸') {
        heroMessage = '比如你那股子硬扛的劲儿。你爸骑着二八大杠带你赶集、教你骑车、修家里所有东西的样子，给你打了个样——男人就是该顶事。';
    } else if (hero === '刘洪/铁道游击队') {
        heroMessage = '比如你骨子里那股子野劲儿和正义感。在铁道边长大的孩子，"打鬼子"的故事从小说到大，你心里一直住着一个不怕事的人。';
    } else if (hero === '孙悟空') {
        heroMessage = '比如你不服管、爱自由的那一面。微山湖就是你的花果山，你在湖边撒野的日子，跟大圣在山里称王一模一样。';
    } else if (hero === '爷爷') {
        heroMessage = '比如你心里那个最稳的靠山。他教你的那些——看天识天气、看水识鱼群、在芦苇荡里不迷路——是书本上学不到的真本事。';
    } else {
        heroMessage = '那个人一定在你心里留下了很深的印记，到现在还在影响你。';
    }
    
    const station2Names = {
        'A': '弹玻璃球达人',
        'B': '拍画片高手',
        'C': '斗鸡场上的勇士',
        'D': '技术流玩家',
        'E': '湖边野生玩家'
    };
    
    pushHistory(() => showStation6());
    renderScreen(`
        ${getImageBox('final')}
        <div class="system-message">
            <p>📟 叮——所有坐标已校准完毕！</p>
            <p>正在生成你的 童年穿越档案 ……</p>
        </div>
        <div class="archive-box">
            <div class="archive-title">📂 时空管理局 · 机密档案</div>
            <div class="archive-item"><span class="archive-label">姓名：</span><span class="archive-value">长星小朋友</span></div>
            <div class="archive-item"><span class="archive-label">穿越目标：</span><span class="archive-value">${gameData.answers.age}岁</span></div>
            <div class="archive-item"><span class="archive-label">降落地点：</span><span class="archive-value">${getYearRange(gameData.answers.age)}年 · 山东济宁微山鲁桥</span></div>
            <div class="archive-item"><span class="archive-label">课间身份：</span><span class="archive-value">${station2Names[gameData.answers.station2]}</span></div>
            <div class="archive-item"><span class="archive-label">童年神物：</span><span class="archive-value">${gameData.answers.station2Detail}</span></div>
            <div class="archive-item"><span class="archive-label">味觉锚点：</span><span class="archive-value">${gameData.answers.taste1} + ${gameData.answers.taste2}</span></div>
            <div class="archive-item"><span class="archive-label">声音密码：</span><span class="archive-value">答对${gameData.answers.soundScore}/5</span></div>
            <div class="archive-item"><span class="archive-label">鲁桥地标：</span><span class="archive-value">${gameData.answers.place}</span></div>
            <div class="archive-item"><span class="archive-label">四季画面：</span><span class="archive-value">${gameData.answers.season}</span></div>
            <div class="archive-item"><span class="archive-label">童年英雄：</span><span class="archive-value">${gameData.answers.hero}</span></div>
            <div class="star-rating">⭐⭐⭐⭐⭐</div>
            <div style="text-align:center; font-weight:bold;">纯正90年代微山湖边小汉子</div>
        </div>
        <div class="system-message">
            <p>📟 英雄已确认！你身上至今还藏着TA的影子——${heroMessage}</p>
        </div>
        <div class="final-message">
            <p>时光机只能回到记忆里。</p>
            <p>但那些年弹过的玻璃球、摸过的鱼、湖里泡过的夏天、铁道边数过的车厢……它们没有消失，它们变成了你现在的样子。</p>
            <p>微山湖的荷年年都开，芦苇年年都长，"弹起我心爱的土琵琶"那歌还在唱，只是湖边那个光着脚追蜻蜓、芦苇荡里钻来钻去的小子，已经长成了很远很远地方的大人。</p>
            <p><strong>六一快乐，小大哥。</strong></p>
            <p>你永远有资格过儿童节。 🎈</p>
        </div>
        <button class="next-btn" onclick="restartGame()">再玩一次</button>
    `, true);
}

function restartGame() {
    gameData.currentStation = 0;
    gameData.history = [];
    gameData.answers = {
        age: null,
        station2: null,
        station2Detail: null,
        taste1: null,
        taste2: null,
        soundScore: 0,
        place: null,
        season: null,
        hero: null
    };
    showOpening();
}

window.onload = function() {
    showOpening();
};
