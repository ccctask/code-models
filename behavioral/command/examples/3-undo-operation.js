// 示例3：撤销操作 - 为命令添加撤销功能
// 学习目标：理解如何实现命令的撤销操作

// 命令接口（包含撤销方法）
class Command {
    execute() {
        throw new Error('子类必须实现execute方法');
    }
    
    undo() {
        throw new Error('子类必须实现undo方法');
    }
}

// 接收者：动物（带状态记录）
class Animal {
    constructor(name) {
        this.name = name;
        this.previousAction = '';
        this.currentAction = '';
    }
    
    jump() {
        this.previousAction = this.currentAction;
        this.currentAction = '跳跃';
        console.log(`${this.name} 正在跳跃！`);
    }
    
    eat() {
        this.previousAction = this.currentAction;
        this.currentAction = '进食';
        console.log(`${this.name} 正在吃东西！`);
    }
    
    sleep() {
        this.previousAction = this.currentAction;
        this.currentAction = '睡觉';
        console.log(`${this.name} 正在睡觉！`);
    }
    
    // 撤销最后一个动作
    undoLastAction() {
        console.log(`${this.name} 撤销了${this.currentAction}，恢复到${this.previousAction}`);
        this.currentAction = this.previousAction;
        this.previousAction = '';
    }
}

// 具体命令（带撤销功能）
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

// 调用者（支持撤销）
class GameInvoker {
    constructor() {
        this.commands = [];
        this.executedCommands = []; // 记录已执行的命令
    }
    
    setCommand(command) {
        this.commands.push(command);
    }
    
    executeCommands() {
        console.log('=== 执行命令序列 ===');
        this.commands.forEach((command, index) => {
            console.log(`执行第 ${index + 1} 个命令:`);
            command.execute();
            this.executedCommands.push(command); // 记录已执行的命令
        });
        console.log('=== 所有命令执行完成 ===\n');
    }
    
    // 撤销最后一个执行的命令
    undoLastCommand() {
        if (this.executedCommands.length > 0) {
            const lastCommand = this.executedCommands.pop();
            console.log('=== 撤销最后一个命令 ===');
            lastCommand.undo();
            console.log('=== 撤销完成 ===\n');
        } else {
            console.log('没有可撤销的命令\n');
        }
    }
    
    // 撤销所有命令
    undoAllCommands() {
        console.log('=== 撤销所有命令 ===');
        while (this.executedCommands.length > 0) {
            const command = this.executedCommands.pop();
            command.undo();
        }
        console.log('=== 所有命令已撤销 ===\n');
    }
}

// 演示撤销操作
function demonstrateUndoOperation() {
    console.log('=== 示例3：撤销操作 ===');
    console.log('学习目标：理解如何实现命令的撤销操作\n');
    
    // 创建接收者和调用者
    const rabbit = new Animal('小兔子');
    const gameController = new GameInvoker();
    
    // 设置并执行命令序列
    console.log('设置并执行小兔子的活动序列：');
    gameController.setCommand(new JumpCommand(rabbit));
    gameController.setCommand(new EatCommand(rabbit));
    gameController.setCommand(new SleepCommand(rabbit));
    
    gameController.executeCommands();
    
    // 演示撤销最后一个命令
    console.log('演示撤销最后一个命令：');
    gameController.undoLastCommand();
    
    // 再撤销一个命令
    console.log('再撤销一个命令：');
    gameController.undoLastCommand();
    
    // 撤销所有命令
    console.log('撤销剩余的所有命令：');
    gameController.undoAllCommands();
    
    // 演示撤销空命令列表
    console.log('尝试撤销空命令列表：');
    gameController.undoLastCommand();
    
    console.log('=== 撤销操作总结 ===');
    console.log('1. Command接口增加undo()方法');
    console.log('2. Animal记录previousAction和currentAction状态');
    console.log('3. GameInvoker维护executedCommands历史记录');
    console.log('4. 支持撤销最后一个命令和撤销所有命令');
    console.log('\n关键点：');
    console.log('- 每个命令都需要知道如何撤销自己');
    console.log('- 调用者需要记录执行历史');
    console.log('- 撤销时按后进先出(LIFO)顺序执行');
    console.log('\n实际应用：');
    console.log('- 编辑器的撤销/重做功能');
    console.log('- 游戏中的操作回退');
    console.log('- 事务系统的回滚操作');
}

// 运行演示
demonstrateUndoOperation();
