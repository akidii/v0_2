"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function AnalysisPage() {
  const [insights, setInsights] = useState(0)
  const [depth, setDepth] = useState(1)
  const [showDiscovery, setShowDiscovery] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setInsights((prev) => prev + 3)
      if (insights > 100 && depth < 5) {
        setDepth((prev) => prev + 1)
      }
    }, 2500)
    return () => clearInterval(timer)
  }, [insights, depth])

  const analysisAreas = [
    {
      title: "市场调研",
      progress: 85,
      color: "bg-purple-500",
    },
    {
      title: "用户画像",
      progress: 92,
      color: "bg-pink-500",
    },
    {
      title: "竞品分析",
      progress: 78,
      color: "bg-indigo-500",
    },
    {
      title: "SWOT分析",
      progress: 88,
      color: "bg-violet-500",
    },
  ]

  const handleAnalysisClick = (area: any) => {
    setInsights((prev) => prev + 15)
    setShowDiscovery(true)
    setTimeout(() => setShowDiscovery(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-4 font-mono">
      <div className="fixed top-4 left-4 right-4 z-10">
        <div className="flex justify-between items-center bg-black/80 border-4 border-white p-4 rounded-lg shadow-2xl">
          <Link href="/" className="text-white hover:text-yellow-300 transition-colors">
            ← 返回主页
          </Link>
          <div className="text-white text-center">
            <div className="text-sm">洞察分析中心</div>
            <div className="text-xs opacity-80">DEPTH LEVEL {depth}</div>
          </div>
          <div className="text-yellow-300 font-bold">🔍 洞察: {insights}</div>
        </div>
      </div>

      {showDiscovery && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 animate-pulse">
          <div className="bg-yellow-400 text-black p-4 rounded-lg border-4 border-black shadow-2xl">
            <div className="text-center font-bold">🔍 新洞察发现！+15 分析点</div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto pt-24">
        <div className="bg-black/80 border-4 border-white rounded-lg p-8 shadow-2xl">
          <h1 className="text-4xl font-bold text-center mb-8 text-white">🔍 洞察分析能力</h1>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">分析进度</h3>
              {analysisAreas.map((area) => (
                <button
                  key={area.title}
                  onClick={() => handleAnalysisClick(area)}
                  className="w-full bg-gradient-to-r from-indigo-600/80 to-purple-600/80 border-2 border-white p-4 rounded-lg hover:scale-105 transition-all"
                >
                  <div className="flex justify-between items-center text-white mb-2">
                    <span className="font-bold">{area.title}</span>
                    <span className="text-sm">{area.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <div
                      className={`${area.color} h-3 rounded-full transition-all duration-500`}
                      style={{ width: `${area.progress}%` }}
                    ></div>
                  </div>
                </button>
              ))}
            </div>

            <div className="bg-gradient-to-br from-purple-600/80 to-pink-600/80 border-2 border-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-4">核心发现</h3>
              <div className="space-y-4 text-white">
                <div className="bg-black/40 p-3 rounded border border-white/30">
                  <div className="font-bold text-sm">市场机会</div>
                  <div className="text-xs opacity-80">AI深度用户约1.5亿，长对话需求年增长40%</div>
                </div>
                <div className="bg-black/40 p-3 rounded border border-white/30">
                  <div className="font-bold text-sm">用户痛点</div>
                  <div className="text-xs opacity-80">平均每次查找耗时1-3分钟，思路频繁中断</div>
                </div>
                <div className="bg-black/40 p-3 rounded border border-white/30">
                  <div className="font-bold text-sm">竞争优势</div>
                  <div className="text-xs opacity-80">跨平台适配，轻量专注，体验优于竞品</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-600/80 to-purple-600/80 border-2 border-white p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-white mb-4">分析深度等级</h3>
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div
                    key={level}
                    className={`w-8 h-8 rounded border-2 border-white flex items-center justify-center text-sm font-bold ${
                      level <= depth ? "bg-yellow-400 text-black" : "bg-gray-600 text-white"
                    }`}
                  >
                    {level}
                  </div>
                ))}
              </div>
              <div className="text-white">
                <div className="font-bold">当前深度: Level {depth}</div>
                <div className="text-xs opacity-80">
                  {depth >= 5 ? "已达到最高分析深度！" : `还需 ${(depth + 1) * 50 - insights} 洞察点升级`}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-black/60 border-2 border-yellow-400 p-4 rounded-lg">
            <div className="text-center text-white">
              <div className="text-2xl font-bold text-yellow-400">{insights}</div>
              <div className="text-sm">累计洞察点数</div>
              <div className="text-xs opacity-80 mt-1">持续深度分析中...</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
