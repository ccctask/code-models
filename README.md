# Go设计模式学习项目

本项目用于学习和实践Go语言中的设计模式，每个设计模式都有独立的实现和示例。

## 项目结构

```
golang-models/
├── README.md                 # 项目说明文档
├── go.mod                    # Go模块文件
├── creational/               # 创建型模式
│   ├── singleton/
│   │   ├── main.go
│   │   └── singleton.go
│   ├── factory/
│   │   ├── main.go
│   │   └── factory.go
│   ├── builder/
│   │   ├── main.go
│   │   └── builder.go
│   └── prototype/
│       ├── main.go
│       └── prototype.go
├── structural/               # 结构型模式
│   ├── adapter/
│   │   ├── main.go
│   │   └── adapter.go
│   ├── decorator/
│   │   ├── main.go
│   │   └── decorator.go
│   ├── proxy/
│   │   ├── main.go
│   │   └── proxy.go
│   ├── bridge/
│   │   ├── main.go
│   │   └── bridge.go
│   ├── composite/
│   │   ├── main.go
│   │   └── composite.go
│   ├── facade/
│   │   ├── main.go
│   │   └── facade.go
│   └── flyweight/
│       ├── main.go
│       └── flyweight.go
├── behavioral/               # 行为型模式
│   ├── command/
│   │   ├── main.go
│   │   └── command.go
│   ├── observer/
│   │   ├── main.go
│   │   └── observer.go
│   ├── strategy/
│   │   ├── main.go
│   │   └── strategy.go
│   ├── template/
│   │   ├── main.go
│   │   └── template.go
│   ├── iterator/
│   │   ├── main.go
│   │   └── iterator.go
│   ├── state/
│   │   ├── main.go
│   │   └── state.go
│   ├── mediator/
│   │   ├── main.go
│   │   └── mediator.go
│   ├── memento/
│   │   ├── main.go
│   │   └── memento.go
│   ├── interpreter/
│   │   ├── main.go
│   │   └── interpreter.go
│   ├── chain/
│   │   ├── main.go
│   │   └── chain.go
│   └── visitor/
│       ├── main.go
│       └── visitor.go
└── examples/                 # 综合示例
    └── game-system/
        ├── main.go
        └── game.go
```

## 设计模式分类

### 创建型模式 (Creational Patterns)
- **单例模式 (Singleton)**: 确保一个类只有一个实例
- **工厂模式 (Factory)**: 创建对象而不暴露创建逻辑
- **建造者模式 (Builder)**: 分步骤创建复杂对象
- **原型模式 (Prototype)**: 通过复制创建对象

### 结构型模式 (Structural Patterns)
- **适配器模式 (Adapter)**: 兼容不同接口
- **装饰器模式 (Decorator)**: 动态添加功能
- **代理模式 (Proxy)**: 控制对其他对象的访问
- **桥接模式 (Bridge)**: 分离抽象和实现
- **组合模式 (Composite)**: 树形结构处理
- **外观模式 (Facade)**: 简化复杂接口
- **享元模式 (Flyweight)**: 共享对象减少内存

### 行为型模式 (Behavioral Patterns)
- **命令模式 (Command)**: 将请求封装成对象
- **观察者模式 (Observer)**: 对象间一对多依赖
- **策略模式 (Strategy)**: 算法族封装互换
- **模板模式 (Template)**: 定义算法骨架
- **迭代器模式 (Iterator)**: 遍历集合对象
- **状态模式 (State)**: 对象状态改变行为
- **中介者模式 (Mediator)**: 对象间松耦合通信
- **备忘录模式 (Memento)**: 对象状态备份恢复
- **解释器模式 (Interpreter)**: 语言语法解释
- **责任链模式 (Chain)**: 请求传递处理链
- **访问者模式 (Visitor)**: 操作对象结构

## 使用方法

每个设计模式都有独立的main.go文件，可以直接运行：

```bash
# 运行命令模式示例
cd behavioral/command
go run main.go

# 运行单例模式示例
cd creational/singleton
go run main.go
```

## 学习建议

1. **理解概念**: 先理解每个模式解决什么问题
2. **查看代码**: 阅读实现代码，理解结构
3. **运行示例**: 执行main.go看效果
4. **动手实践**: 尝试修改或扩展示例
5. **对比总结**: 比较相似模式的差异

## 参考资料

- 《设计模式：可复用面向对象软件的基础》
- 《Go语言设计模式》
- Refactoring.guru 设计模式网站
