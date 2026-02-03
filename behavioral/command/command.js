// JavaScript版本的命令模式示例：游戏动物行为控制

// 命令接口（在JS中通过约定实现）
class Command {
    execute() {
        throw new Error('子类必须实现execute方法');
    }
    
    undo() {
        throw new Error('子类必须实现undo方法');
    }
}

// 动物接收者
class Animal {
    constructor(name) {
        this.name = name;
        this.action = '';
    }
    
    jump() {
        this.action = '跳跃';
        console.log(`${this.name} 正在跳跃！`);
    }
    
    eat() {
        this.action = '进食';
        console.log(`${this.name} 正在吃东西！`);
    }
    
    sleep() {
        this.action = '睡觉';
        console.log(`${this.name} 正在睡觉！`);
    }
    
    getCurrentAction() {
        return this.action;
    }
}

// 跳跃命令
class JumpCommand extends Command {
    constructor(animal) {
        super();
        this.animal = animal;
    }
    
    execute() {
        this.animal.jump();
    }
    
    undo() {
        console.log(`撤销 ${this.animal.name} 的跳跃动作`);
    }
}

// 进食命令
class EatCommand extends Command {
    constructor(animal) {
        super();
        this.animal = animal;
    }
    
    execute() {
        this.animal.eat();
    }
    
    undo() {
        console.log(`撤销 ${this.animal.name} 的进食动作`);
    }
}

// 睡觉命令
class SleepCommand extends Command {
    constructor(animal) {
        super();
        this.animal = animal;
    }
    
    execute() {
        this.animal.sleep();
    }
    
    undo() {
        console.log(`撤销 ${this.animal.name} 的睡觉动作`);
    }
}

// 游戏调用者（遥控器）
class GameInvoker {
    constructor() {
        this.commands = [];
    }
    
    setCommand(command) {
        this.commands.push(command);
    }
    
    executeCommands() {
        console.log('=== 执行命令序列 ===');
        this.commands.forEach((command, index) => {
            console.log(`执行第 ${index + 1} 个命令:`);
            command.execute();
        });
    }
    
    undoLastCommand() {
        if (this.commands.length > 0) {
            const lastCommand = this.commands.pop();
            console.log('撤销最后一个命令:');
            lastCommand.undo();
        } else {
            console.log('没有可撤销的命令');
        }
    }
}

// 宏命令（组合命令）
class MacroCommand extends Command {
    constructor() {
        super();
        this.commands = [];
    }
    
    addCommand(command) {
        this.commands.push(command);
    }
    
    execute() {
        console.log('=== 执行宏命令 ===');
        this.commands.forEach(command => command.execute());
    }
    
    undo() {
        console.log('=== 撤销宏命令 ===');
        // 逆序撤销
        for (let i = this.commands.length - 1; i >= 0; i--) {
            this.commands[i].undo();
        }
    }
}

// 演示函数
function demonstrateCommandPattern() {
    console.log('=== 命令模式示例：游戏动物行为控制 ===\n');
    
    // 创建动物角色
    const rabbit = new Animal('小兔子');
    const bear = new Animal('大熊');
    const cat = new Animal('小猫');
    
    // 创建游戏调用者（遥控器）
    const gameController = new GameInvoker();
    
    console.log('--- 场景1：单个命令执行 ---');
    
    // 创建具体命令
    const jumpCommand = new JumpCommand(rabbit);
    const eatCommand = new EatCommand(bear);
    const sleepCommand = new SleepCommand(cat);
    
    // 执行单个命令
    console.log('控制小兔子跳跃：');
    jumpCommand.execute();
    
    console.log('\n控制大熊进食：');
    eatCommand.execute();
    
    console.log('\n控制小猫睡觉：');
    sleepCommand.execute();
    
    console.log('\n--- 场景2：命令序列执行 ---');
    
    // 设置命令序列
    gameController.setCommand(new JumpCommand(rabbit));
    gameController.setCommand(new EatCommand(rabbit));
    gameController.setCommand(new SleepCommand(rabbit));
    
    // 执行命令序列
    gameController.executeCommands();
    
    console.log('\n--- 场景3：撤销命令 ---');
    
    // 撤销最后一个命令
    gameController.undoLastCommand();
    
    // 再撤销一个
    gameController.undoLastCommand();
    
    console.log('\n--- 场景4：宏命令（组合命令） ---');
    
    // 创建宏命令：一套完整的动物日常行为
    const morningRoutine = new MacroCommand();
    morningRoutine.addCommand(new JumpCommand(rabbit));  // 早上跳跃锻炼
    morningRoutine.addCommand(new EatCommand(rabbit));   // 然后吃早餐
    morningRoutine.addCommand(new SleepCommand(cat));    // 小猫继续睡觉
    
    // 执行宏命令
    morningRoutine.execute();
    
    console.log();
    
    // 撤销宏命令
    morningRoutine.undo();
    
    console.log('\n--- 场景5：多个动物的协作命令 ---');
    
    // 创建动物表演的宏命令
    const animalShow = new MacroCommand();
    animalShow.addCommand(new JumpCommand(rabbit));
    animalShow.addCommand(new EatCommand(bear));
    animalShow.addCommand(new JumpCommand(cat));
    animalShow.addCommand(new SleepCommand(bear));
    
    console.log('动物表演开始！');
    setTimeout(() => {
        animalShow.execute();
        
        console.log('\n=== 命令模式总结 ===');
        console.log('1. 命令模式将请求封装为对象，从而可以用不同的请求对客户进行参数化');
        console.log('2. 支持将命令排队、记录命令日志、以及撤销操作');
        console.log('3. 在这个例子中：');
        console.log('   - Animal：接收者，实际执行动作的对象');
        console.log('   - Command：命令基类，定义执行和撤销方法');
        console.log('   - JumpCommand/EatCommand/SleepCommand：具体命令');
        console.log('   - GameInvoker：调用者，负责执行命令');
        console.log('   - MacroCommand：宏命令，可以组合多个命令');
        console.log('\n这种模式在游戏开发中很有用，比如：');
        console.log('- 玩家操作的记录和回放');
        console.log('- 游戏角色的行为队列');
        console.log('- 撤销和重做功能');
        console.log('- 宏命令实现连招技能');
    }, 500);
}

// 运行演示
demonstrateCommandPattern();
