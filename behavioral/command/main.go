package main

import (
	"fmt"
	"time"
)

// Command 命令接口
type Command interface {
	Execute()
	Undo()
}

// Animal 动物接收者
type Animal struct {
	name   string
	action string
}

func NewAnimal(name string) *Animal {
	return &Animal{name: name}
}

func (a *Animal) Jump() {
	a.action = "跳跃"
	fmt.Printf("%s 正在跳跃！\n", a.name)
}

func (a *Animal) Eat() {
	a.action = "进食"
	fmt.Printf("%s 正在吃东西！\n", a.name)
}

func (a *Animal) Sleep() {
	a.action = "睡觉"
	fmt.Printf("%s 正在睡觉！\n", a.name)
}

func (a *Animal) GetCurrentAction() string {
	return a.action
}

// JumpCommand 跳跃命令
type JumpCommand struct {
	animal *Animal
}

func NewJumpCommand(animal *Animal) *JumpCommand {
	return &JumpCommand{animal: animal}
}

func (jc *JumpCommand) Execute() {
	jc.animal.Jump()
}

func (jc *JumpCommand) Undo() {
	fmt.Printf("撤销 %s 的跳跃动作\n", jc.animal.name)
}

// EatCommand 进食命令
type EatCommand struct {
	animal *Animal
}

func NewEatCommand(animal *Animal) *EatCommand {
	return &EatCommand{animal: animal}
}

func (ec *EatCommand) Execute() {
	ec.animal.Eat()
}

func (ec *EatCommand) Undo() {
	fmt.Printf("撤销 %s 的进食动作\n", ec.animal.name)
}

// SleepCommand 睡觉命令
type SleepCommand struct {
	animal *Animal
}

func NewSleepCommand(animal *Animal) *SleepCommand {
	return &SleepCommand{animal: animal}
}

func (sc *SleepCommand) Execute() {
	sc.animal.Sleep()
}

func (sc *SleepCommand) Undo() {
	fmt.Printf("撤销 %s 的睡觉动作\n", sc.animal.name)
}

// GameInvoker 游戏调用者（遥控器）
type GameInvoker struct {
	commands []Command
}

func NewGameInvoker() *GameInvoker {
	return &GameInvoker{
		commands: make([]Command, 0),
	}
}

func (gi *GameInvoker) SetCommand(command Command) {
	gi.commands = append(gi.commands, command)
}

func (gi *GameInvoker) ExecuteCommands() {
	fmt.Println("=== 执行命令序列 ===")
	for i, command := range gi.commands {
		fmt.Printf("执行第 %d 个命令:\n", i+1)
		command.Execute()
	}
}

func (gi *GameInvoker) UndoLastCommand() {
	if len(gi.commands) > 0 {
		lastIndex := len(gi.commands) - 1
		fmt.Printf("撤销最后一个命令:\n")
		gi.commands[lastIndex].Undo()
		gi.commands = gi.commands[:lastIndex]
	} else {
		fmt.Println("没有可撤销的命令")
	}
}

// MacroCommand 宏命令（组合命令）
type MacroCommand struct {
	commands []Command
}

func NewMacroCommand() *MacroCommand {
	return &MacroCommand{
		commands: make([]Command, 0),
	}
}

func (mc *MacroCommand) AddCommand(command Command) {
	mc.commands = append(mc.commands, command)
}

func (mc *MacroCommand) Execute() {
	fmt.Println("=== 执行宏命令 ===")
	for _, command := range mc.commands {
		command.Execute()
	}
}

func (mc *MacroCommand) Undo() {
	fmt.Println("=== 撤销宏命令 ===")
	// 逆序撤销
	for i := len(mc.commands) - 1; i >= 0; i-- {
		mc.commands[i].Undo()
	}
}

func main() {
	fmt.Println("=== 命令模式示例：游戏动物行为控制 ===\n")

	// 创建动物角色
	rabbit := NewAnimal("小兔子")
	bear := NewAnimal("大熊")
	cat := NewAnimal("小猫")

	// 创建游戏调用者（遥控器）
	gameController := NewGameInvoker()

	fmt.Println("--- 场景1：单个命令执行 ---")
	
	// 创建具体命令
	jumpCommand := NewJumpCommand(rabbit)
	eatCommand := NewEatCommand(bear)
	sleepCommand := NewSleepCommand(cat)

	// 执行单个命令
	fmt.Println("控制小兔子跳跃：")
	jumpCommand.Execute()
	
	fmt.Println("\n控制大熊进食：")
	eatCommand.Execute()
	
	fmt.Println("\n控制小猫睡觉：")
	sleepCommand.Execute()

	fmt.Println("\n--- 场景2：命令序列执行 ---")
	
	// 设置命令序列
	gameController.SetCommand(NewJumpCommand(rabbit))
	gameController.SetCommand(NewEatCommand(rabbit))
	gameController.SetCommand(NewSleepCommand(rabbit))
	
	// 执行命令序列
	gameController.ExecuteCommands()

	fmt.Println("\n--- 场景3：撤销命令 ---")
	
	// 撤销最后一个命令
	gameController.UndoLastCommand()
	
	// 再撤销一个
	gameController.UndoLastCommand()

	fmt.Println("\n--- 场景4：宏命令（组合命令） ---")
	
	// 创建宏命令：一套完整的动物日常行为
	morningRoutine := NewMacroCommand()
	morningRoutine.AddCommand(NewJumpCommand(rabbit))  // 早上跳跃锻炼
	morningRoutine.AddCommand(NewEatCommand(rabbit))   // 然后吃早餐
	morningRoutine.AddCommand(NewSleepCommand(cat))    // 小猫继续睡觉
	
	// 执行宏命令
	morningRoutine.Execute()
	
	fmt.Println()
	
	// 撤销宏命令
	morningRoutine.Undo()

	fmt.Println("\n--- 场景5：多个动物的协作命令 ---")
	
	// 创建动物表演的宏命令
	animalShow := NewMacroCommand()
	animalShow.AddCommand(NewJumpCommand(rabbit))
	animalShow.AddCommand(NewEatCommand(bear))
	animalShow.AddCommand(NewJumpCommand(cat))
	animalShow.AddCommand(NewSleepCommand(bear))
	
	fmt.Println("动物表演开始！")
	time.Sleep(500 * time.Millisecond)
	animalShow.Execute()

	fmt.Println("\n=== 命令模式总结 ===")
	fmt.Println("1. 命令模式将请求封装为对象，从而可以用不同的请求对客户进行参数化")
	fmt.Println("2. 支持将命令排队、记录命令日志、以及撤销操作")
	fmt.Println("3. 在这个例子中：")
	fmt.Println("   - Animal：接收者，实际执行动作的对象")
	fmt.Println("   - Command：命令接口，定义执行和撤销方法")
	fmt.Println("   - JumpCommand/EatCommand/SleepCommand：具体命令")
	fmt.Println("   - GameInvoker：调用者，负责执行命令")
	fmt.Println("   - MacroCommand：宏命令，可以组合多个命令")
	fmt.Println("\n这种模式在游戏开发中很有用，比如：")
	fmt.Println("- 玩家操作的记录和回放")
	fmt.Println("- 游戏角色的行为队列")
	fmt.Println("- 撤销和重做功能")
	fmt.Println("- 宏命令实现连招技能")
}
