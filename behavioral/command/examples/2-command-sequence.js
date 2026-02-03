// 示例2：命令序列 - 引入调用者角色
// 学习目标：理解如何批量执行多个命令

// 命令接口
class Command {
    execute() {
        throw new Error('子类必须实现execute方法');
    }
}

// 接收者：动物
class Animal {
    constructor(name) {
        this.name = name;
    }
    
    jump() {
        console.log(`${this.name} 正在跳跃！`);
    }
    
    eat() {
        console.log(`${this.name} 正在吃东西！`);
    }
    
    sleep() {
        console.log(`${this.name} 正在睡觉！`);
    }
}

// 具体命令
class JumpCommand extends Command {
    constructor(animal) {
        super();
        this.animal = animal;
    }
    
    execute() {
        this.animal.jump();
    }
}

class EatCommand extends Command {
    constructor(animal) {
        super();
        this.animal = animal;
    }
    
    execute() {
        this.animal.eat();
    }
}

class SleepCommand extends Command {
    constructor(animal) {
        super();
        this.animal = animal;
    }
    
    execute() {
        this.animal.sleep();
    }
}

// 调用者：游戏控制器
class GameInvoker {
    constructor() {
        this.commands = [];
    }
    
    // 添加命令到队列
    setCommand(command) {
        this.commands.push(command);
    }
    
    // 执行所有命令
    executeCommands() {
        console.log('=== 开始执行命令序列 ===');
        this.commands.forEach((command, index) => {
            console.log(`执行第 ${index + 1} 个命令:`);
            command.execute();
        });
        console.log('=== 命令序列执行完成 ===\n');
    }
    
    // 清空命令队列
    clearCommands() {
        this.commands = [];
    }
}

// 演示命令序列
function demonstrateCommandSequence() {
    console.log('=== 示例2：命令序列 ===');
    console.log('学习目标：理解如何批量执行多个命令\n');
    
    // 创建接收者
    const rabbit = new Animal('小兔子');
    
    // 创建调用者
    const gameController = new GameInvoker();
    
    // 设置命令序列 - 小兔子的日常活动
    console.log('设置小兔子的日常活动序列：');
    gameController.setCommand(new JumpCommand(rabbit));  // 早上锻炼
    gameController.setCommand(new EatCommand(rabbit));   // 吃早餐
    gameController.setCommand(new JumpCommand(rabbit));  // 上午玩耍
    gameController.setCommand(new EatCommand(rabbit));   // 吃午餐
    gameController.setCommand(new SleepCommand(rabbit)); // 午休
    
    // 执行命令序列
    gameController.executeCommands();
    
    // 演示另一个动物的命令序列
    console.log('设置大熊的活动序列：');
    const bear = new Animal('大熊');
    gameController.clearCommands();
    gameController.setCommand(new EatCommand(bear));    // 大熊先吃饭
    gameController.setCommand(new SleepCommand(bear));  // 然后睡觉
    
    gameController.executeCommands();
    
    console.log('=== 命令序列总结 ===');
    console.log('1. GameInvoker：调用者，负责管理命令队列');
    console.log('2. 可以批量设置命令，然后统一执行');
    console.log('3. 支持命令队列的管理（添加、清空）');
    console.log('4. 实现了请求的排队和延迟执行');
    console.log('\n应用场景：');
    console.log('- 游戏角色的行为队列');
    console.log('- 批量操作处理');
    console.log('- 任务调度系统');
}

// 运行演示
demonstrateCommandSequence();
