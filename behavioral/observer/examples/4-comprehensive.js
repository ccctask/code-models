// 示例4：综合应用 - 游戏生态系统
// 学习目标：综合运用观察者模式构建完整的游戏事件系统
//
// 场景：一个小型游戏生态系统
//   - 天气变化 → 影响所有动物行为
//   - 动物行为 → 触发其他动物反应
//   - 玩家操作 → 引发连锁事件

// 通用事件系统（可复用的被观察者基类）
class EventEmitter {
    constructor() {
        this.listeners = {};
    }

    on(event, callback, context) {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        const subscription = { callback, context, id: Symbol() };
        this.listeners[event].push(subscription);

        // 返回取消订阅函数
        return () => {
            this.listeners[event] = this.listeners[event].filter(
                s => s.id !== subscription.id
            );
        };
    }

    emit(event, data) {
        const subs = this.listeners[event] || [];
        subs.forEach(sub => {
            sub.callback.call(sub.context, data);
        });
    }

    listenerCount(event) {
        return (this.listeners[event] || []).length;
    }
}

// 游戏世界：全局事件总线
class GameWorld extends EventEmitter {
    constructor() {
        super();
        this.time = '白天';
        this.weather = '晴天';
        this.log = [];
    }

    // 时间流逝
    advanceTime(newTime) {
        const oldTime = this.time;
        this.time = newTime;
        this.addLog(`时间变化: ${oldTime} → ${newTime}`);
        this.emit('time_change', { oldTime, newTime });
    }

    // 天气变化
    changeWeather(newWeather) {
        const oldWeather = this.weather;
        this.weather = newWeather;
        this.addLog(`天气变化: ${oldWeather} → ${newWeather}`);
        this.emit('weather_change', { oldWeather, newWeather });
    }

    addLog(message) {
        const entry = `[${this.time}|${this.weather}] ${message}`;
        this.log.push(entry);
        console.log(`  📝 ${entry}`);
    }

    showLog() {
        console.log('\n📜 游戏世界日志:');
        this.log.forEach((entry, i) => console.log(`  ${i + 1}. ${entry}`));
    }
}

// 动物基类：既是观察者（监听世界事件），也是被观察者（发出自己的事件）
class Animal extends EventEmitter {
    constructor(name, type, world) {
        super();
        this.name = name;
        this.type = type;
        this.world = world;
        this.state = '空闲';
        this.energy = 100;
        this.unsubscribers = [];

        // 订阅世界事件
        this.unsubscribers.push(
            world.on('weather_change', this.onWeatherChange, this)
        );
        this.unsubscribers.push(
            world.on('time_change', this.onTimeChange, this)
        );
    }

    onWeatherChange(data) {
        // 子类覆盖
    }

    onTimeChange(data) {
        // 子类覆盖
    }

    setState(newState) {
        const oldState = this.state;
        this.state = newState;
        this.world.addLog(`${this.name}(${this.type}): ${oldState} → ${newState}`);
        this.emit('state_change', {
            animal: this.name,
            oldState,
            newState
        });
    }

    // 销毁时取消所有订阅
    destroy() {
        this.unsubscribers.forEach(unsub => unsub());
        console.log(`  💀 ${this.name} 离开了游戏世界`);
    }
}

// 具体动物：兔子 - 胆小，下雨就躲，天黑就睡
class Rabbit extends Animal {
    constructor(name, world) {
        super(name, '兔子', world);
    }

    onWeatherChange({ newWeather }) {
        if (newWeather === '下雨') {
            this.setState('躲雨中');
            this.emit('hiding', { animal: this.name, reason: '下雨' });
        } else if (newWeather === '晴天') {
            this.setState('出来玩耍');
        }
    }

    onTimeChange({ newTime }) {
        if (newTime === '夜晚') {
            this.setState('睡觉');
        } else if (newTime === '白天') {
            this.setState('觅食');
        }
    }
}

// 具体动物：熊 - 下雨不怕，晚上捕食
class Bear extends Animal {
    constructor(name, world) {
        super(name, '熊', world);
    }

    onWeatherChange({ newWeather }) {
        if (newWeather === '下雨') {
            this.setState('雨中捕鱼');
            this.emit('hunting', { animal: this.name, target: '鱼' });
        } else if (newWeather === '晴天') {
            this.setState('晒太阳');
        }
    }

    onTimeChange({ newTime }) {
        if (newTime === '夜晚') {
            this.setState('巡逻领地');
            this.emit('patrolling', { animal: this.name });
        } else if (newTime === '白天') {
            this.setState('休息');
        }
    }
}

// 具体动物：猫头鹰 - 夜行动物，白天睡觉
class Owl extends Animal {
    constructor(name, world) {
        super(name, '猫头鹰', world);
    }

    onWeatherChange({ newWeather }) {
        if (newWeather === '下雨') {
            this.setState('树洞中等待');
        }
    }

    onTimeChange({ newTime }) {
        if (newTime === '夜晚') {
            this.setState('外出狩猎');
            this.emit('hunting', { animal: this.name, target: '老鼠' });
        } else if (newTime === '白天') {
            this.setState('睡觉');
        }
    }
}

// 观察者：游戏玩家（监听动物行为）
class PlayerObserver {
    constructor(name) {
        this.name = name;
        this.discoveries = [];
    }

    watchAnimal(animal) {
        animal.on('state_change', (data) => {
            console.log(`  👀 玩家${this.name} 观察到: ${data.animal} ${data.newState}`);
        });
        animal.on('hunting', (data) => {
            const discovery = `${data.animal} 正在捕猎 ${data.target}`;
            this.discoveries.push(discovery);
            console.log(`  🔍 玩家${this.name} 发现: ${discovery}`);
        });
        animal.on('hiding', (data) => {
            console.log(`  🔍 玩家${this.name} 发现: ${data.animal} 因为${data.reason}而躲起来了`);
        });
    }

    showDiscoveries() {
        console.log(`\n🏆 玩家${this.name}的发现 (共${this.discoveries.length}项):`);
        this.discoveries.forEach((d, i) => console.log(`  ${i + 1}. ${d}`));
    }
}

// --- 运行演示 ---
function demo() {
    console.log('🎮 === 示例4：综合应用 - 游戏生态系统 ===');
    console.log('场景：天气和时间变化 → 动物行为 → 玩家观察\n');

    // 创建游戏世界
    const world = new GameWorld();

    // 创建动物
    const rabbit = new Rabbit('小兔子', world);
    const bear = new Bear('大熊', world);
    const owl = new Owl('猫头鹰', world);

    // 创建玩家，观察动物
    const player = new PlayerObserver('小明');
    player.watchAnimal(rabbit);
    player.watchAnimal(bear);
    player.watchAnimal(owl);

    // 模拟游戏世界运转
    console.log('\n--- 第1回合：天气变为下雨 ---');
    world.changeWeather('下雨');

    console.log('\n--- 第2回合：时间变为夜晚 ---');
    world.advanceTime('夜晚');

    console.log('\n--- 第3回合：天气放晴 ---');
    world.changeWeather('晴天');

    console.log('\n--- 第4回合：时间变为白天 ---');
    world.advanceTime('白天');

    // 演示销毁（取消所有订阅）
    console.log('\n--- 猫头鹰离开世界 ---');
    owl.destroy();

    console.log('\n--- 第5回合：天气再次下雨（猫头鹰不再响应）---');
    world.changeWeather('下雨');

    // 查看结果
    player.showDiscoveries();
    world.showLog();

    console.log('\n🎉 === 综合应用总结 ===');
    console.log('本示例展示了观察者模式的完整生态：');
    console.log('');
    console.log('1. 多层观察关系：');
    console.log('   世界事件 → 动物行为 → 玩家观察');
    console.log('');
    console.log('2. 一个对象同时是观察者和被观察者：');
    console.log('   Animal 监听 World 的事件，同时发出自己的事件');
    console.log('');
    console.log('3. 生命周期管理：');
    console.log('   destroy() 时取消所有订阅，避免内存泄漏');
    console.log('');
    console.log('4. 松耦合设计：');
    console.log('   世界不知道有哪些动物，动物不知道有谁在观察');
    console.log('   新增动物种类或观察者，完全不影响现有代码');
}

demo();
