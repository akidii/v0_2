"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function IdeasPage() {
  const [energy, setEnergy] = useState(100)
  const [ideas, setIdeas] = useState(0)
  const [showInspiration, setShowInspiration] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setIdeas((prev) => prev + 1)
      setEnergy((prev) => Math.min(100, prev + 1))
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const ideaCategories = [
    {
      title: "产品创新",
      items: ["AI对话导航", "智能笔记系统", "效率工具集"],
      color: "from-emerald-600 to-teal-600",
    },
    {
      title: "技术探索",
      items: ["浏览器插件开发", "AI集成方案", "用户体验优化"],
      color: "from-lime-600 to-green-600",
    },
    {
      title: "商业模式",
      items: ["Freemium模式", "企业版服务", "平台合作"],
      color: "from-yellow-600 to-orange-600",
    },
  ]

  const handleIdeaClick = () => {
    if (energy >= 10) {
      setEnergy((prev) => prev - 10)
      setIdeas((prev) => prev + 5)
      setShowInspiration(true)
      setTimeout(() => setShowInspiration(false), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 p-4 font-mono">
      <div className="fixed top-4 left-4 right-4 z-10">
        <div className="flex justify-between items-center bg-black/80 border-4 border-white p-4 rounded-lg shadow-2xl">
          <Link href="/" className="text-white hover:text-yellow-300 transition-colors">
            ← 返回主页
          </Link>
          <div className="text-white text-center">
            <div className="text-sm">创意工坊</div>
            <div className="text-xs opacity-80">IDEA FACTORY</div>
          </div>
          <div className="flex gap-4">
            <div className="text-blue-300 font-bold">💡 创意: {ideas}</div>
            <div className="text-green-300 font-bold">⚡ 能量: {energy}%</div>
          </div>
        </div>
      </div>

      {showInspiration && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 animate-bounce">
          <div className="bg-yellow-400 text-black p-4 rounded-lg border-4 border-black shadow-2xl">
            <div className="text-center font-bold">💡 灵感迸发！+5 创意点</div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto pt-24">
        <div className="bg-black/80 border-4 border-white rounded-lg p-8 shadow-2xl">
          <h1 className="text-4xl font-bold text-center mb-8 text-white">💭 产品分析</h1>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {ideaCategories.map((category, index) => (
              <div
                key={category.title}
                className={`bg-gradient-to-br ${category.color}/80 border-4 border-white p-6 rounded-lg`}
              >
                <h3 className="text-xl font-bold text-white mb-4">{category.title}</h3>
                <div className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <button
                      key={item}
                      onClick={handleIdeaClick}
                      className="w-full bg-white/20 hover:bg-white/30 border-2 border-white p-3 rounded text-white text-sm transition-all hover:scale-105"
                      disabled={energy < 10}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-emerald-600/80 to-teal-600/80 border-2 border-white p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-white mb-4">🔍 核心分析框架</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-black/40 p-4 rounded border border-white/30">
                <h4 className="font-bold text-white mb-2">用户痛点分析</h4>
                <div className="text-white text-sm space-y-1">
                  <div>• 长对话回溯困难</div>
                  <div>• 信息查找效率低</div>
                  <div>• 思路容易被打断</div>
                </div>
              </div>
              <div className="bg-black/40 p-4 rounded border border-white/30">
                <h4 className="font-bold text-white mb-2">解决方案设计</h4>
                <div className="text-white text-sm space-y-1">
                  <div>• 自动目录生成</div>
                  <div>• 一键精准跳转</div>
                  <div>• 无缝体验集成</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-black/60 border-2 border-yellow-400 p-4 rounded-lg">
            <div className="flex justify-between items-center text-white">
              <div>
                <div className="text-sm">创意能量槽</div>
                <div className="w-64 bg-gray-700 rounded-full h-4 mt-2">
                  <div
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-4 rounded-full transition-all duration-500"
                    style={{ width: `${energy}%` }}
                  ></div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-yellow-400 font-bold">总创意数: {ideas}</div>
                <div className="text-xs opacity-80">持续增长中...</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
