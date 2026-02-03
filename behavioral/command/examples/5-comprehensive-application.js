// 示例5：综合应用 - 游戏动物行为管理系统
// 学习目标：综合运用命令模式的所有特性构建完整系统

// 基础命令接口
class Command {
    execute() {
        throw new Error('子类必须实现execute方法');
    }
    
    undo() {
        throw new Error('子类必须实现undo方法');
    }
    
    // 获取命令描述（用于日志）
    getDescription() {
        return '未知命令';
    }
}

// 接收者：动物（增强版）
class Animal {
    constructor(name, type = '普通动物') {
        this.name = name;
        this.type = type;
        this.energy = 100;
        this.happiness = 100;
        this.actionHistory = [];
        this.position = { x: 0, y: 0 };
    }
    
    jump() {
        if (this.energy >= 10) {
            this.energy -= 10;
            this.happiness += 5;
            this.position.y += 1;
            this.actionHistory.push('跳跃');
            console.log(`${this.name}(${this.type}) 跳跃了！能量:${this.energy}, 快乐:${this.happiness}, 位置:(${this.position.x},${this.position.y})`);
        } else {
            console.log(`${this.name} 太累了，无法跳跃！`);
        }
    }
    
    eat() {
        this.energy = Math.min(100, this.energy + 20);
        this.happiness += 10;
        this.actionHistory.push('进食');
        console.log(`${this.name}(${this.type}) 进食了！能量:${this.energy}, 快乐:${this.happiness}`);
    }
    
    sleep() {
        this.energy = Math.min(100, this.energy + 30);
        this.happiness += 5;
        this.actionHistory.push('睡觉');
        console.log(`${this.name}(${this.type}) 睡觉了！能量:${this.energy}, 快乐:${this.happiness}`);
    }
    
    play() {
        if (this.energy >= 15 && this.happiness >= 20) {
            this.energy -= 15;
            this.happiness -= 20;
            this.position.x += Math.random() > 0.5 ? 1 : -1;
            this.actionHistory.push('玩耍');
            console.log(`${this.name}(${this.type}) 在玩耍！能量:${this.energy}, 快乐:${this.happiness}, 位置:(${this.position.x},${this.position.y})`);
        } else {
            console.log(`${this.name} 状态不佳，无法玩耍！`);
        }
    }
    
    undoLastAction() {
        if (this.actionHistory.length > 0) {
            const lastAction = this.actionHistory.pop();
            console.log(`${this.name} 撤销了${lastAction}动作`);
            // 简单的状态恢复
            this.energy = Math.min(100, this.energy + 10);
            this.happiness = Math.max(0, this.happiness - 5);
        }
    }
    
    getStatus() {
        return `${this.name}(${this.type}) - 能量:${this.energy}, 快乐:${this.happiness}, 位置:(${this.position.x},${this.position.y})`;
    }
}

// 具体命令（增强版）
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
    
    getDescription() {
        return `${this.animal.name} 跳跃`;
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
    
    getDescription() {
        return `${this.animal.name} 进食`;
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
    
    getDescription() {
        return `${this.animal.name} 睡觉`;
    }
}

class PlayCommand extends Command {
    constructor(animal) {
        super();
        this.animal = animal;
    }
    
    execute() {
        this.animal.play();
    }
    
    undo() {
        console.log(`撤销 ${this.animal.name} 的玩耍动作`);
        this.animal.undoLastAction();
    }
    
    getDescription() {
        return `${this.animal.name} 玩耍`;
    }
}

// 宏命令（增强版）
class MacroCommand extends Command {
    constructor(name) {
        super();
        this.name = name;
        this.commands = [];
        this.executedCount = 0;
    }
    
    addCommand(command) {
        this.commands.push(command);
    }
    
    execute() {
        console.log(`\n🎯 开始执行宏命令：${this.name}`);
        console.log(`📋 包含 ${this.commands.length} 个子命令`);
        
        this.commands.forEach((command, index) => {
            console.log(`\n--- 子命令 ${index + 1}: ${command.getDescription()} ---`);
            command.execute();
            this.executedCount++;
        });
        
        console.log(`\n✅ 宏命令 "${this.name}" 执行完成！`);
    }
    
    undo() {
        console.log(`\n🔙 开始撤销宏命令：${this.name}`);
        
        for (let i = this.executedCount - 1; i >= 0; i--) {
            console.log(`\n--- 撤销子命令 ${i + 1}: ${this.commands[i].getDescription()} ---`);
            this.commands[i].undo();
        }
        
        this.executedCount = 0;
        console.log(`\n✅ 宏命令 "${this.name}" 撤销完成！`);
    }
    
    getDescription() {
        return `宏命令: ${this.name} (${this.commands.length}个子命令)`;
    }
}

// 游戏管理器（综合调用者）
class GameManager {
    constructor() {
        this.animals = [];
        this.commandHistory = [];
        this.macroCommands = [];
        this.currentStep = 0;
    }
    
    // 添加动物
    addAnimal(animal) {
        this.animals.push(animal);
        console.log(`🐾 添加动物: ${animal.getStatus()}`);
    }
    
    // 执行单个命令
    executeCommand(command) {
        console.log(`\n📝 执行命令: ${command.getDescription()}`);
        command.execute();
        this.commandHistory.push(command);
        this.currentStep++;
    }
    
    // 执行宏命令
    executeMacroCommand(macroCommand) {
        macroCommand.execute();
        this.commandHistory.push(macroCommand);
        this.currentStep++;
    }
    
    // 撤销最后一个命令
    undoLastCommand() {
        if (this.commandHistory.length > 0) {
            const lastCommand = this.commandHistory.pop();
            console.log(`\n⏪ 撤销命令: ${lastCommand.getDescription()}`);
            lastCommand.undo();
            this.currentStep--;
        } else {
            console.log('\n⚠️ 没有可撤销的命令');
        }
    }
    
    // 显示所有动物状态
    showAnimalStatus() {
        console.log('\n📊 动物状态报告:');
        this.animals.forEach((animal, index) => {
            console.log(`${index + 1}. ${animal.getStatus()}`);
        });
    }
    
    // 显示命令历史
    showCommandHistory() {
        console.log(`\n📜 命令历史 (共${this.commandHistory.length}个):`);
        this.commandHistory.forEach((command, index) => {
            console.log(`${index + 1}. ${command.getDescription()}`);
        });
    }
    
    // 创建预定义宏命令
    createDailyRoutine(animal) {
        const routine = new MacroCommand(`${animal.name}的日常活动`);
        routine.addCommand(new JumpCommand(animal));
        routine.addCommand(new EatCommand(animal));
        routine.addCommand(new PlayCommand(animal));
        routine.addCommand(new SleepCommand(animal));
        return routine;
    }
    
    createAnimalShow() {
        const show = new MacroCommand('动物表演秀');
        this.animals.forEach(animal => {
            show.addCommand(new JumpCommand(animal));
            show.addCommand(new PlayCommand(animal));
        });
        return show;
    }
}

// 综合演示
function demonstrateComprehensiveApplication() {
    console.log('🎮 === 示例5：综合应用 - 游戏动物行为管理系统 ===');
    console.log('📚 学习目标：综合运用命令模式的所有特性构建完整系统\n');
    
    // 创建游戏管理器
    const gameManager = new GameManager();
    
    // 创建动物角色
    console.log('🌟 创建动物角色:');
    const rabbit = new Animal('小兔子', '兔子');
    const bear = new Animal('大熊', '熊');
    const cat = new Animal('小猫', '猫');
    
    gameManager.addAnimal(rabbit);
    gameManager.addAnimal(bear);
    gameManager.addAnimal(cat);
    
    // 演示1：单个命令执行
    console.log('\n🎯 演示1：单个命令执行');
    gameManager.executeCommand(new JumpCommand(rabbit));
    gameManager.executeCommand(new EatCommand(bear));
    gameManager.executeCommand(new PlayCommand(cat));
    
    gameManager.showAnimalStatus();
    
    // 演示2：撤销操作
    console.log('\n🎯 演示2：撤销操作');
    gameManager.undoLastCommand();
    gameManager.undoLastCommand();
    
    gameManager.showAnimalStatus();
    
    // 演示3：宏命令 - 日常活动
    console.log('\n🎯 演示3：宏命令 - 日常活动');
    const rabbitRoutine = gameManager.createDailyRoutine(rabbit);
    gameManager.executeMacroCommand(rabbitRoutine);
    
    // 演示4：宏命令 - 动物表演
    console.log('\n🎯 演示4：宏命令 - 动物表演');
    const animalShow = gameManager.createAnimalShow();
    gameManager.executeMacroCommand(animalShow);
    
    // 演示5：系统状态查看
    console.log('\n🎯 演示5：系统状态查看');
    gameManager.showAnimalStatus();
    gameManager.showCommandHistory();
    
    // 演示6：撤销宏命令
    console.log('\n🎯 演示6：撤销宏命令');
    gameManager.undoLastCommand();
    gameManager.showAnimalStatus();
    
    console.log('\n🎉 === 综合应用总结 ===');
    console.log('✅ 完整实现了命令模式的所有核心特性:');
    console.log('   1. 基础命令封装');
    console.log('   2. 命令序列管理');
    console.log('   3. 撤销/重做操作');
    console.log('   4. 宏命令组合');
    console.log('   5. 命令历史记录');
    console.log('   6. 状态管理');
    console.log('\n🎮 实际游戏开发应用:');
    console.log('   - 角色行为控制系统');
    console.log('   - 技能连招系统');
    console.log('   - 操作回放功能');
    console.log('   - 任务自动化');
    console.log('   - AI行为树');
    console.log('\n🏗️ 系统架构优势:');
    console.log('   - 高度解耦：发送者与接收者分离');
    console.log('   - 易扩展：新命令只需实现Command接口');
    console.log('   - 可组合：支持命令的任意组合');
    console.log('   - 可撤销：完整的操作历史管理');
    console.log('   - 可测试：每个命令都可独立测试');
}

// 运行综合演示
demonstrateComprehensiveApplication();
