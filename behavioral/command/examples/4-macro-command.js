// 示例4：宏命令 - 组合多个命令为一个整体
// 学习目标：理解如何将多个命令组合成一个复合命令

// 基础命令接口
class Command {
    execute() {
        throw new Error('子类必须实现execute方法');
    }
    
    undo() {
        throw new Error('子类必须实现undo方法');
    }
}

// 接收者：动物
class Animal {
    constructor(name) {
        this.name = name;
        this.actionHistory = [];
    }
    
    jump() {
        this.actionHistory.push('跳跃');
        console.log(`${this.name} 正在跳跃！`);
    }
    
    eat() {
        this.actionHistory.push('进食');
        console.log(`${this.name} 正在吃东西！`);
    }
    
    sleep() {
        this.actionHistory.push('睡觉');
        console.log(`${this.name} 正在睡觉！`);
    }
    
    undoLastAction() {
        if (this.actionHistory.length > 0) {
            const lastAction = this.actionHistory.pop();
            console.log(`${this.name} 撤销了${lastAction}动作`);
        }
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
    
    undo() {
        console.log(`撤销 ${this.animal.name} 的跳跃动作`);
        this.animal.undoLastAction();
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
    
    undo() {
        console.log(`撤销 ${this.animal.name} 的进食动作`);
        this.animal.undoLastAction();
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
    
    undo() {
        console.log(`撤销 ${this.animal.name} 的睡觉动作`);
        this.animal.undoLastAction();
    }
}

// 宏命令：组合多个命令
class MacroCommand extends Command {
    constructor(name) {
        super();
        this.name = name;
        this.commands = [];
    }
    
    // 添加子命令
    addCommand(command) {
        this.commands.push(command);
    }
    
    // 移除子命令
    removeCommand(index) {
        if (index >= 0 && index < this.commands.length) {
            this.commands.splice(index, 1);
        }
    }
    
    // 执行所有子命令
    execute() {
        console.log(`=== 开始执行宏命令：${this.name} ===`);
        this.commands.forEach((command, index) => {
            console.log(`  执行子命令 ${index + 1}:`);
            command.execute();
        });
        console.log(`=== 宏命令 ${this.name} 执行完成 ===\n`);
    }
    
    // 撤销所有子命令（逆序撤销）
    undo() {
        console.log(`=== 开始撤销宏命令：${this.name} ===`);
        // 逆序撤销
        for (let i = this.commands.length - 1; i >= 0; i--) {
            console.log(`  撤销子命令 ${i + 1}:`);
            this.commands[i].undo();
        }
        console.log(`=== 宏命令 ${this.name} 撤销完成 ===\n`);
    }
    
    // 获取子命令数量
    getCommandCount() {
        return this.commands.length;
    }
}

// 演示宏命令
function demonstrateMacroCommand() {
    console.log('=== 示例4：宏命令 ===');
    console.log('学习目标：理解如何将多个命令组合成一个复合命令\n');
    
    // 创建动物角色
    const rabbit = new Animal('小兔子');
    const bear = new Animal('大熊');
    const cat = new Animal('小猫');
    
    // 演示1：单个动物的日常活动宏命令
    console.log('演示1：小兔子的早晨活动');
    const rabbitMorningRoutine = new MacroCommand('小兔子早晨活动');
    rabbitMorningRoutine.addCommand(new JumpCommand(rabbit));  // 晨练
    rabbitMorningRoutine.addCommand(new EatCommand(rabbit));   // 早餐
    rabbitMorningRoutine.addCommand(new JumpCommand(rabbit));  // 玩耍
    
    console.log(`宏命令包含 ${rabbitMorningRoutine.getCommandCount()} 个子命令`);
    rabbitMorningRoutine.execute();
    
    // 撤销宏命令
    rabbitMorningRoutine.undo();
    
    // 演示2：多个动物的协作表演宏命令
    console.log('演示2：动物表演秀');
    const animalShow = new MacroCommand('动物表演秀');
    animalShow.addCommand(new JumpCommand(rabbit));  // 兔子跳跃
    animalShow.addCommand(new EatCommand(bear));     // 熊吃东西
    animalShow.addCommand(new JumpCommand(cat));     // 猫跳跃
    animalShow.addCommand(new SleepCommand(bear));   // 熊睡觉
    
    console.log(`宏命令包含 ${animalShow.getCommandCount()} 个子命令`);
    animalShow.execute();
    
    // 演示3：宏命令的动态管理
    console.log('演示3：宏命令的动态管理');
    const flexibleRoutine = new MacroCommand('灵活活动');
    flexibleRoutine.addCommand(new JumpCommand(cat));
    flexibleRoutine.addCommand(new EatCommand(cat));
    
    console.log('初始宏命令：');
    flexibleRoutine.execute();
    
    // 添加更多命令
    console.log('添加更多命令后：');
    flexibleRoutine.addCommand(new SleepCommand(cat));
    flexibleRoutine.addCommand(new JumpCommand(cat));
    flexibleRoutine.execute();
    
    // 撤销所有
    flexibleRoutine.undo();
    
    console.log('=== 宏命令总结 ===');
    console.log('1. MacroCommand本身也是一个Command，可以递归组合');
    console.log('2. 支持添加、移除子命令');
    console.log('3. 执行时按顺序执行所有子命令');
    console.log('4. 撤销时按逆序撤销所有子命令');
    console.log('5. 可以动态管理子命令集合');
    console.log('\n设计模式优势：');
    console.log('- 组合模式：单个命令和宏命令可以统一处理');
    console.log('- 封装性：复杂的操作序列被封装为单一命令');
    console.log('- 灵活性：可以动态组合不同的命令');
    console.log('\n实际应用：');
    console.log('- 游戏中的连招技能');
    console.log('- 批量处理操作');
    console.log('- 工作流程自动化');
    console.log('- 软件安装向导');
}

// 运行演示
demonstrateMacroCommand();
