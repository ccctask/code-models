// 示例2：多事件类型 - 观察者只订阅感兴趣的事件
// 学习目标：理解按事件类型分发通知
//
// 场景：游戏世界中，动物会发出不同事件（饥饿、危险、发现食物），
//       不同角色只关心自己感兴趣的事件

// 被观察者：事件中心（支持多种事件类型）
class EventCenter {
    constructor() {
        this.listeners = new Map(); // 使用Map存储 { eventType: [observer1, observer2, ...] }
    }

    // 订阅某种事件
    on(eventType, observer) {
        if (!this.listeners.has(eventType)) {
            this.listeners.set(eventType, []);
        }
        this.listeners.get(eventType).push(observer);
        console.log(`✅ ${observer.name} 订阅了 [${eventType}] 事件`);
    }

    // 发布某种事件（只通知订阅了该事件的观察者）
    emit(eventType, data) {
        console.log(`\n📡 事件触发: [${eventType}]`);
        if (!this.listeners.has(eventType)) {
            console.log('  （没有人订阅此事件）');
            return;
        }
        const observers = this.listeners.get(eventType);
        observers.forEach(observer => {
            observer.update(eventType, data);
        });
    }

    // 获取某个事件的订阅者数量
    getListenerCount(eventType) {
        return this.listeners.has(eventType) 
            ? this.listeners.get(eventType).length 
            : 0;
    }

    // 获取所有事件类型
    getAllEventTypes() {
        return Array.from(this.listeners.keys());
    }

    // 清空所有订阅
    clearAll() {
        this.listeners.clear();
        console.log('🧹 已清空所有事件订阅');
    }
}

// 被观察者：游戏世界中的动物
class GameAnimal {
    constructor(name, eventCenter) {
        this.name = name;
        this.eventCenter = eventCenter;
    }

    // 动物发现食物 → 触发事件
    findFood(food) {
        console.log(`\n🐾 ${this.name} 发现了 ${food}！`);
        this.eventCenter.emit('food_found', {
            animal: this.name,
            food: food
        });
    }

    // 动物遇到危险 → 触发事件
    senseDanger(danger) {
        console.log(`\n🐾 ${this.name} 感知到危险：${danger}！`);
        this.eventCenter.emit('danger', {
            animal: this.name,
            danger: danger
        });
    }

    // 动物饥饿 → 触发事件
    getHungry() {
        console.log(`\n🐾 ${this.name} 饿了！`);
        this.eventCenter.emit('hungry', {
            animal: this.name
        });
    }
}

// 观察者们
class Hunter {
    constructor(name) {
        this.name = name;
    }

    update(eventType, data) {
        if (eventType === 'food_found') {
            console.log(`  🏹 猎人${this.name}：${data.animal}发现了${data.food}，我去看看！`);
        } else if (eventType === 'danger') {
            console.log(`  🏹 猎人${this.name}：${data.danger}出现了，准备战斗！`);
        }
    }
}

class Veterinarian {
    constructor(name) {
        this.name = name;
    }

    update(eventType, data) {
        if (eventType === 'hungry') {
            console.log(`  👨‍⚕️ 兽医${this.name}：${data.animal}饿了，我去喂食！`);
        } else if (eventType === 'danger') {
            console.log(`  👨‍⚕️ 兽医${this.name}：有危险！我去保护动物！`);
        }
    }
}

class Researcher {
    constructor(name) {
        this.name = name;
    }

    update(eventType, data) {
        console.log(`  🔬 研究员${this.name}：记录事件 [${eventType}]，数据: ${JSON.stringify(data)}`);
    }
}

// --- 运行演示 ---
function demo() {
    console.log('=== 示例2：多事件类型观察者 ===');
    console.log('场景：游戏世界中的动物事件系统\n');

    // 创建事件中心
    const eventCenter = new EventCenter();

    // 创建观察者
    const hunter = new Hunter('老王');
    const vet = new Veterinarian('小李');
    const researcher = new Researcher('张博士');

    // 不同角色订阅不同事件
    eventCenter.on('food_found', hunter);      // 猎人关心食物
    eventCenter.on('danger', hunter);           // 猎人关心危险
    eventCenter.on('hungry', vet);              // 兽医关心饥饿
    eventCenter.on('danger', vet);              // 兽医关心危险
    eventCenter.on('food_found', researcher);   // 研究员关心一切
    eventCenter.on('danger', researcher);
    eventCenter.on('hungry', researcher);

    // 创建动物
    const rabbit = new GameAnimal('小兔子', eventCenter);
    const bear = new GameAnimal('大熊', eventCenter);

    // 触发各种事件
    rabbit.findFood('胡萝卜');
    bear.senseDanger('暴风雨');
    rabbit.getHungry();

    // 演示Map的便利方法
    console.log('\n--- Map特性演示 ---');
    console.log(`📊 当前事件类型: ${eventCenter.getAllEventTypes().join(', ')}`);
    console.log(`👥 food_found 订阅者: ${eventCenter.getListenerCount('food_found')} 人`);
    console.log(`👥 danger 订阅者: ${eventCenter.getListenerCount('danger')} 人`);
    console.log(`👥 hungry 订阅者: ${eventCenter.getListenerCount('hungry')} 人`);
    
    // 测试不存在的事件
    console.log(`👥 不存在的事件: ${eventCenter.getListenerCount('nonexistent')} 人`);

    console.log('\n=== 多事件类型总结 ===');
    console.log('1. 观察者可以选择只订阅感兴趣的事件类型');
    console.log('2. 事件触发时，只通知订阅了该事件的观察者');
    console.log('3. 同一个观察者可以订阅多种事件');
    console.log('4. 使用Map替代Object，性能更好，API更丰富');
    console.log('5. Map提供了has()、get()、set()、size()等便利方法');
    console.log('\nMap的优势：');
    console.log('- 更好的性能（纯O(1)操作）');
    console.log('- 支持任意类型的键');
    console.log('- 避免原型链污染');
    console.log('- 内置便利方法');
}

demo();
