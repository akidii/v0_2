"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function ToolsPage() {
  const [score, setScore] = useState(0)
  const [selectedTool, setSelectedTool] = useState<string | null>(null)
  const [comparedTools, setComparedTools] = useState<string[]>([])
  const [skillPoints, setSkillPoints] = useState(0)

  const handleToolClick = (toolId: string, points: number) => {
    if (selectedTool !== toolId) {
      setSelectedTool(toolId)
      if (!comparedTools.includes(toolId)) {
        setComparedTools([...comparedTools, toolId])
        setScore(score + 75)
        setSkillPoints(skillPoints + points)
      }
    }
  }

  const tools = [
    {
      id: "flowith",
      icon: "🌊",
      name: "Flowith",
      category: "创新设计",
      strength: "多节点并行执行的Agent模式",
      advantage: "融合理论数据库优化方案，结合素材生成独特布局，配色交互新奇",
      weakness: "初期学习成本较高，节点逻辑梳理存在困扰",
      scenario: "适合打造个人品牌官网等注重独特性的场景",
      skillPoints: 90,
      proficiency: "专家级",
    },
    {
      id: "v0",
      icon: "⚡",
      name: "v0",
      category: "快速开发",
      strength: "布局对称性、响应式适配稳定",
      advantage: "标准美观，适合快速落地的企业官网，实时代码预览功能",
      weakness: "创新性不足",
      scenario: "适用于电商landing page等强调标准化与迭代速度的需求",
      skillPoints: 95,
      proficiency: "大师级",
    },
    {
      id: "cursor",
      icon: "🎯",
      name: "Cursor",
      category: "精准开发",
      strength: "代码优先的还原度高",
      advantage: "代码精准度高，减少后期调试成本，上下文感知聊天功能",
      weakness: "生成速度慢，单页面平均时间是v0的2-3倍",
      scenario: "适合具备开发能力的用户，在技术博客等需要个性化功能的场景",
      skillPoints: 85,
      proficiency: "高级",
    },
  ]

  const comparisonData = [
    { dimension: "创新性", flowith: 9, v0: 6, cursor: 7 },
    { dimension: "稳定性", flowith: 7, v0: 9, cursor: 8 },
    { dimension: "速度", flowith: 8, v0: 9, cursor: 5 },
    { dimension: "还原度", flowith: 8, v0: 8, cursor: 9 },
    { dimension: "学习成本", flowith: 3, v0: 8, cursor: 6 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 via-teal-500 to-lime-400 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6 mb-6 border-4 border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
          <div className="flex justify-between items-center">
            <Link
              href="/"
              className="px-4 py-2 bg-white/30 hover:bg-white/40 rounded-lg border-2 border-white/50 text-white font-bold transition-all duration-200 hover:scale-105 shadow-lg"
            >
              ← 返回主页
            </Link>
            <div className="text-white font-bold text-xl">
              🛠️ 工具积分: {score} | 技能点数: {skillPoints}
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-lg animate-pulse">🛠️ 开发工具库</h1>
          <div className="text-xl text-white/90 bg-white/20 rounded-lg p-4 border-2 border-white/30">
            点击工具卡片进行对比分析，获得技能点数！
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {tools.map((tool, index) => (
            <Card
              key={tool.id}
              className={`
                p-6 cursor-pointer transition-all duration-200 hover:scale-105
                ${
                  selectedTool === tool.id
                    ? "bg-white/30 text-white border-4 border-yellow-400 shadow-[0_0_20px_rgba(255,255,0,0.5)] scale-105"
                    : comparedTools.includes(tool.id)
                      ? "bg-white/25 text-white border-4 border-green-400 shadow-[0_0_20px_rgba(0,255,0,0.3)]"
                      : "bg-white/20 hover:bg-white/25 text-white border-4 border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                }
              `}
              onClick={() => handleToolClick(tool.id, tool.skillPoints)}
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {comparedTools.includes(tool.id) && (
                <div className="absolute -top-2 -right-2 bg-yellow-400 text-green-800 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg shadow-lg animate-bounce">
                  ✓
                </div>
              )}

              <div className="text-center">
                <div className="text-4xl mb-3 animate-bounce" style={{ animationDelay: `${index * 0.2}s` }}>
                  {tool.icon}
                </div>
                <h3 className="font-bold text-xl mb-2">{tool.name}</h3>
                <div className="flex justify-center gap-2 mb-3">
                  <span className="text-xs bg-yellow-400 text-green-800 px-2 py-1 rounded font-bold shadow-lg">
                    {tool.category}
                  </span>
                  <span className="text-xs bg-green-400 text-green-800 px-2 py-1 rounded font-bold">
                    {tool.proficiency}
                  </span>
                </div>
                <p className="text-sm text-white/80 mb-3">{tool.strength}</p>
                <div className="text-yellow-400 font-bold text-sm">+{tool.skillPoints} 技能点</div>
              </div>
            </Card>
          ))}
        </div>

        {/* Detailed Analysis */}
        {selectedTool && (
          <Card className="bg-white/20 backdrop-blur-sm p-8 border-4 border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.3)] mb-8 animate-in slide-in-from-bottom duration-300">
            <h2 className="text-2xl font-bold text-center mb-6 text-white">
              {tools.find((t) => t.id === selectedTool)?.name} 详细分析
            </h2>

            {(() => {
              const tool = tools.find((t) => t.id === selectedTool)!
              return (
                <div className="space-y-4">
                  <div className="bg-green-400/20 p-4 rounded-lg border-2 border-green-400/30">
                    <h4 className="font-bold text-green-300 mb-2">✅ 优势表现</h4>
                    <p className="text-sm text-white/90">{tool.advantage}</p>
                  </div>

                  <div className="bg-red-400/20 p-4 rounded-lg border-2 border-red-400/30">
                    <h4 className="font-bold text-red-300 mb-2">⚠️ 不足之处</h4>
                    <p className="text-sm text-white/90">{tool.weakness}</p>
                  </div>

                  <div className="bg-blue-400/20 p-4 rounded-lg border-2 border-blue-400/30">
                    <h4 className="font-bold text-blue-300 mb-2">🎯 适用场景</h4>
                    <p className="text-sm text-white/90">{tool.scenario}</p>
                  </div>
                </div>
              )
            })()}
          </Card>
        )}

        {/* Comparison Chart */}
        {comparedTools.length > 0 && (
          <Card className="bg-white/20 backdrop-blur-sm p-8 border-4 border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.3)] mb-8 animate-in slide-in-from-top duration-300">
            <h2 className="text-2xl font-bold text-center mb-6 text-white">📊 多维度对比雷达图</h2>

            <div className="space-y-4">
              {comparisonData.map((item, index) => (
                <div key={index} className="space-y-2">
                  <h4 className="font-bold text-white">{item.dimension}</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm text-white">
                        <span>Flowith</span>
                        <span>{item.flowith}/10</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2 border border-white/30">
                        <div
                          className="bg-blue-400 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${item.flowith * 10}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-sm text-white">
                        <span>v0</span>
                        <span>{item.v0}/10</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2 border border-white/30">
                        <div
                          className="bg-red-400 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${item.v0 * 10}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-sm text-white">
                        <span>Cursor</span>
                        <span>{item.cursor}/10</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2 border border-white/30">
                        <div
                          className="bg-purple-400 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${item.cursor * 10}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Game Stats */}
        <div className="flex justify-center gap-4 mb-8">
          <div className="bg-white/20 px-6 py-3 rounded-lg border-2 border-white/30 text-white">
            <span className="text-sm">已对比:</span>
            <span className="ml-2 font-bold text-yellow-400">{comparedTools.length}/3</span>
          </div>
          <div className="bg-white/20 px-6 py-3 rounded-lg border-2 border-white/30 text-white">
            <span className="text-sm">当前选择:</span>
            <span className="ml-2 font-bold text-yellow-400">
              {selectedTool ? tools.find((t) => t.id === selectedTool)?.name : "未选择"}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center">
          <div className="bg-white/20 backdrop-blur-sm px-8 py-4 rounded-lg border-2 border-white/30 inline-block">
            <p className="text-white/90">三款工具的分化，折射了「快速落地」与「个性表达」的永恒博弈 ⚖️</p>
          </div>
        </div>

        {/* Floating decorations */}
        <div className="fixed top-20 left-10 text-4xl animate-bounce text-white/50">🔧</div>
        <div className="fixed top-40 right-20 text-3xl animate-pulse text-white/50">⚙️</div>
        <div
          className="fixed bottom-20 left-20 text-5xl animate-spin text-white/30"
          style={{ animationDuration: "6s" }}
        >
          🛠️
        </div>
        <div
          className="fixed bottom-40 right-10 text-4xl animate-bounce text-white/40"
          style={{ animationDelay: "2s" }}
        >
          💻
        </div>
      </div>
    </div>
  )
}
