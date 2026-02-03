// 示例1：基础命令模式 - 最简单的命令实现
// 学习目标：理解命令模式的基本结构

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
}

// 具体命令：跳跃命令
class JumpCommand extends Command {
    constructor(animal) {
        super();
        this.animal = animal;
    }
    
    execute() {
        this.animal.jump();
    }
}

// 具体命令：进食命令
class EatCommand extends Command {
    constructor(animal) {
        super();
        this.animal = animal;
    }
    
    execute() {
        this.animal.eat();
    }
}

// 演示基础命令模式
function demonstrateBasicCommand() {
    console.log('=== 示例1：基础命令模式 ===');
    console.log('学习目标：理解命令模式的基本结构\n');
    
    // 创建接收者
    const rabbit = new Animal('小兔子');
    
    // 创建具体命令
    const jumpCommand = new JumpCommand(rabbit);
    const eatCommand = new EatCommand(rabbit);
    
    // 执行命令
    console.log('执行跳跃命令：');
    jumpCommand.execute();
    
    console.log('\n执行进食命令：');
    eatCommand.execute();
    
    console.log('\n=== 基础命令模式总结 ===');
    console.log('1. Command：定义执行操作的接口');
    console.log('2. JumpCommand/EatCommand：具体命令，实现Command接口');
    console.log('3. Animal：接收者，实际执行操作的对象');
    console.log('4. 客户端创建命令对象并调用execute()');
    console.log('\n核心思想：将请求封装为对象，从而可以用不同的请求对客户进行参数化');
}

// 运行演示
demonstrateBasicCommand();
