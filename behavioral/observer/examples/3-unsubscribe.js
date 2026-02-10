// 示例3：取消订阅与生命周期管理
// 学习目标：理解如何动态管理观察者的订阅和取消
//
// 场景：游戏中的公会公告系统，玩家可以加入/退出公会，
//       只有在公会内的玩家才能收到公告

// 被观察者：公会公告板
class GuildBoard {
    constructor(guildName) {
        this.guildName = guildName;
        this.members = new Map(); // 用Map存储，方便按id查找和删除
        this.nextId = 1;
    }

    // 订阅（加入公会）- 返回取消订阅的函数
    subscribe(observer) {
        const id = this.nextId++;
        this.members.set(id, observer);
        console.log(`✅ ${observer.name} 加入了 [${this.guildName}] 公会 (ID:${id})`);

        // 返回取消订阅函数（闭包技巧）
        return () => {
            this.members.delete(id);
            console.log(`❌ ${observer.name} 退出了 [${this.guildName}] 公会`);
        };
    }

    // 发布公告
    announce(message) {
        console.log(`\n📢 [${this.guildName}] 公告：${message}`);
        console.log(`   当前成员数: ${this.members.size}`);
        this.members.forEach(member => {
            member.update(this.guildName, message);
        });
    }

    // 获取当前成员数
    getMemberCount() {
        return this.members.size;
    }
}

// 观察者：玩家
class Player {
    constructor(name) {
        this.name = name;
        this.messages = [];
    }

    update(guildName, message) {
        this.messages.push(message);
        console.log(`  🎮 ${this.name} 收到公告：${message}`);
    }

    showMessages() {
        console.log(`\n📋 ${this.name} 的消息记录 (共${this.messages.length}条):`);
        this.messages.forEach((msg, i) => {
            console.log(`   ${i + 1}. ${msg}`);
        });
    }
}

// --- 运行演示 ---
function demo() {
    console.log('=== 示例3：取消订阅与生命周期 ===');
    console.log('场景：公会公告系统，玩家可加入/退出\n');

    const guild = new GuildBoard('屠龙勇士');

    const alice = new Player('Alice');
    const bob = new Player('Bob');
    const charlie = new Player('Charlie');

    // 三个玩家加入公会
    const unsubAlice = guild.subscribe(alice);
    const unsubBob = guild.subscribe(bob);
    const unsubCharlie = guild.subscribe(charlie);

    // 第一次公告：三个人都收到
    guild.announce('今晚8点打副本，全员集合！');

    // Bob退出公会
    console.log('\n--- Bob 决定退出公会 ---');
    unsubBob();

    // 第二次公告：只有Alice和Charlie收到
    guild.announce('明天中午公会战，准备好装备！');

    // Charlie也退出了
    console.log('\n--- Charlie 也退出了 ---');
    unsubCharlie();

    // 第三次公告：只有Alice收到
    guild.announce('恭喜公会升级到5级！');

    // 查看每个人收到的消息
    alice.showMessages();
    bob.showMessages();
    charlie.showMessages();

    console.log('\n=== 取消订阅总结 ===');
    console.log('1. subscribe()返回一个取消函数，调用即可取消订阅');
    console.log('2. 取消后的观察者不再收到任何通知');
    console.log('3. 用Map存储观察者，支持高效的增删操作');
    console.log('4. 这种模式在React Hooks(useEffect)、RxJS中广泛使用');
    console.log('\n实际应用：');
    console.log('- React useEffect 的 cleanup 函数');
    console.log('- WebSocket 连接的断开');
    console.log('- 事件监听器的移除');
    console.log('- 定时器的清理');
}

demo();
