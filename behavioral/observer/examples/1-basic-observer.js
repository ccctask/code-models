// 示例1：基础观察者模式 - 最简单的发布-订阅
// 学习目标：理解观察者模式的基本结构
//
// 场景：天气预报站发布天气数据，多个显示屏订阅并展示

// 被观察者（Subject）：天气站
class WeatherStation {
    constructor() {
        this.observers = []; // 存储所有观察者
        this.temperature = 0;
    }
    // 添加观察者（订阅）
    addObserver(observer) {
        this.observers.push(observer);
        console.log(`✅ ${observer.name} 订阅了天气站`);
    }

    // 通知所有观察者
    notifyObservers() {
        console.log(`\n📡 天气站广播：当前温度 ${this.temperature}°C`);
        this.observers.forEach(observer => {
            observer.update(this.temperature);
        });
    }

    // 温度变化时，自动通知观察者
    setTemperature(temp) {
        console.log(`\n🌡️ 天气站检测到温度变化: ${this.temperature}°C → ${temp}°C`);
        this.temperature = temp;
        this.notifyObservers();
    }
}

// 观察者（Observer）接口：显示屏
class Display {
    constructor(name) {
        this.name = name;
    }

    // 收到通知后的处理
    update(temperature) {
        console.log(`  📺 ${this.name} 收到更新：温度 ${temperature}°C`);
    }
}

// --- 运行演示 ---
function demo() {
    console.log('=== 示例1：基础观察者模式 ===');
    console.log('场景：天气站 → 多个显示屏\n');

    // 创建被观察者
    const station = new WeatherStation();

    // 创建观察者
    const phoneDisplay = new Display('手机屏幕');
    const tvDisplay = new Display('电视屏幕');
    const webDisplay = new Display('网页面板');

    // 订阅
    station.addObserver(phoneDisplay);
    station.addObserver(tvDisplay);
    station.addObserver(webDisplay);

    // 温度变化 → 所有显示屏自动更新
    station.setTemperature(25);
    station.setTemperature(30);
    station.setTemperature(18);

    console.log('\n=== 基础观察者模式总结 ===');
    console.log('1. WeatherStation (被观察者)：维护观察者列表，状态变化时通知所有人');
    console.log('2. Display (观察者)：实现update方法，接收并处理通知');
    console.log('3. 核心思想：一对多的依赖关系，一个对象变化，多个对象自动响应');
}

demo();
