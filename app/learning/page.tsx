"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function LearningPage() {
  const [knowledgePoints, setKnowledgePoints] = useState(0)
  const [completedSections, setCompletedSections] = useState(0)
  const [expandedSection, setExpandedSection] = useState<number | null>(null)
  const [showLevelUp, setShowLevelUp] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setKnowledgePoints((prev) => prev + 2)
    }, 2500)
    return () => clearInterval(timer)
  }, [])

  const learningSections = [
    {
      title: "AI产品经理培训核心收获",
      points: 100,
      icon: "🎓",
      content: [
        "AI产品设计的核心逻辑：利用技术解决传统场景中的效率问题或体验痛点",
        "产品定位的关键：精准击中用户未被满足的核心需求，而非功能堆砌",
        "MVP开发思路：聚焦核心功能，用最低成本验证价值，再逐步迭代优化",
      ],
    },
    {
      title: "即刻导航项目实践心得",
      points: 80,
      icon: "🚀",
      content: [
        "产品定位与差异化思考：不做全能工具箱，只聚焦长对话导航这一细分场景",
        "PRD撰写的挑战：将模糊的想法转化为具体、可执行的功能规格",
        "用户体验的精细化打磨：通过持续的用户反馈闭环来挖掘用户期待",
      ],
    },
    {
      title: "跨平台适配技术挑战",
      points: 60,
      icon: "⚙️",
      content: [
        "不同AI平台DOM结构差异导致的兼容性问题",
        "采用平台配置化方案：动态选择器适配不同平台",
        "技术细节决定产品体验：微小的DOM差异可能导致用户信任度崩塌",
      ],
    },
    {
      title: "用户定位的反思与调整",
      points: 70,
      icon: "🎯",
      content: [
        "避免用户群体定位过于宽泛，导致需求模糊、重点分散",
        "精准的用户定位是后续功能设计和体验优化的前提",
        "只有真正走进目标用户的工作场景，才能设计出贴合需求的产品",
      ],
    },
  ]

  const handleSectionClick = (index: number, points: number) => {
    if (expandedSection !== index) {
      setKnowledgePoints((prev) => prev + points)
      setCompletedSections((prev) => prev + 1)
      setShowLevelUp(true)
      setTimeout(() => setShowLevelUp(false), 2000)
    }
    setExpandedSection(expandedSection === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-4 font-mono">
      <div className="fixed top-4 left-4 right-4 z-10">
        <div className="flex justify-between items-center bg-black/80 border-4 border-white p-4 rounded-lg shadow-2xl">
          <Link href="/" className="text-white hover:text-yellow-300 transition-colors">
            ← 返回主页
          </Link>
          <div className="text-white text-center">
            <div className="text-sm">学习系统</div>
            <div className="text-xs opacity-80">KNOWLEDGE BASE</div>
          </div>
          <div className="flex gap-4">
            <div className="text-blue-300 font-bold">📚 知识: {knowledgePoints}</div>
            <div className="text-green-300 font-bold">✅ 完成: {completedSections}</div>
          </div>
        </div>
      </div>

      {showLevelUp && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 animate-bounce">
          <div className="bg-yellow-400 text-black p-4 rounded-lg border-4 border-black shadow-2xl">
            <div className="text-center font-bold">
              📚 知识解锁！+{expandedSection !== null ? learningSections[expandedSection]?.points : 0} 学习点
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto pt-24">
        <div className="bg-black/80 border-4 border-white rounded-lg p-8 shadow-2xl">
          <h1 className="text-4xl font-bold text-center mb-8 text-white">📚 学习总结</h1>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {learningSections.map((section, index) => (
              <button
                key={index}
                onClick={() => handleSectionClick(index, section.points)}
                className={`bg-gradient-to-br from-indigo-600/80 to-purple-600/80 border-4 border-white p-6 rounded-lg hover:scale-105 transition-all ${
                  expandedSection === index ? "ring-4 ring-yellow-400" : ""
                }`}
              >
                <div className="text-left">
                  <div className="flex justify-between items-center text-white mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{section.icon}</span>
                      <h3 className="text-lg font-bold">{section.title}</h3>
                    </div>
                    <span className="bg-yellow-400 text-black px-3 py-1 rounded text-xs font-bold">
                      +{section.points}
                    </span>
                  </div>

                  {expandedSection === index && (
                    <div className="bg-black/40 p-4 rounded border border-white/30 mt-4">
                      <h4 className="text-white font-bold mb-3 text-sm">核心要点:</h4>
                      <div className="space-y-2">
                        {section.content.map((point, pointIndex) => (
                          <div key={pointIndex} className="text-white text-xs opacity-90 leading-relaxed">
                            • {point}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="bg-gradient-to-r from-indigo-600/80 to-purple-600/80 border-2 border-white p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-white mb-4">🏆 学习成就</h3>
            <div className="text-white text-sm leading-relaxed">
              通过AI产品经理培训和项目实践，我不仅掌握了产品设计的基本方法和工具，
              更深刻体会到产品经理的核心能力——在复杂的信息中提炼关键问题，
              在多元的需求中找到平衡点，在有限的资源中实现最大价值。
            </div>
            <div className="mt-4 p-4 bg-yellow-400 text-black rounded-lg font-bold text-center">
              🎯 未来目标：继续探索AI产品的更多可能性，始终以用户需求为核心！
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-indigo-600/80 to-purple-600/80 border-2 border-white p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-white">{completedSections}</div>
              <div className="text-white text-sm">已完成章节</div>
            </div>
            <div className="bg-gradient-to-br from-purple-600/80 to-pink-600/80 border-2 border-white p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-white">{knowledgePoints}</div>
              <div className="text-white text-sm">知识点数</div>
            </div>
            <div className="bg-gradient-to-br from-pink-600/80 to-indigo-600/80 border-2 border-white p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-white">
                {Math.floor((completedSections / learningSections.length) * 100)}%
              </div>
              <div className="text-white text-sm">完成进度</div>
            </div>
            <div className="bg-gradient-to-br from-yellow-600/80 to-orange-600/80 border-2 border-white p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-white">4</div>
              <div className="text-white text-sm">总章节数</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
