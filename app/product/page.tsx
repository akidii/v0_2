"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function ProductPage() {
  const [coins, setCoins] = useState(0)
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)
  const [showReward, setShowReward] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCoins((prev) => prev + 2)
    }, 1500)
    return () => clearInterval(timer)
  }, [])

  const products = [
    {
      id: "act-nav",
      name: "即刻导航 (Act-Nav)",
      description: "AI对话导航插件，解决长对话回溯难题",
      status: "开发中",
      reward: 50,
    },
    {
      id: "ai-assistant",
      name: "AI对话辅助插件",
      description: "提升AI对话效率的浏览器插件",
      status: "已完成",
      reward: 30,
    },
  ]

  const handleProductClick = (product: any) => {
    setSelectedProduct(product.id)
    setCoins((prev) => prev + product.reward)
    setShowReward(true)
    setTimeout(() => setShowReward(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 p-4 font-mono">
      <div className="fixed top-4 left-4 right-4 z-10">
        <div className="flex justify-between items-center bg-black/80 border-4 border-white p-4 rounded-lg shadow-2xl">
          <Link href="/" className="text-white hover:text-yellow-300 transition-colors">
            ← 返回主页
          </Link>
          <div className="text-white text-center">
            <div className="text-sm">产品展示厅</div>
            <div className="text-xs opacity-80">PRODUCT SHOWCASE</div>
          </div>
          <div className="text-yellow-300 font-bold">💰 金币: {coins}</div>
        </div>
      </div>

      {showReward && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 animate-pulse">
          <div className="bg-yellow-400 text-black p-4 rounded-lg border-4 border-black shadow-2xl">
            <div className="text-center font-bold">💰 +50 金币获得！</div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto pt-24">
        <div className="bg-black/80 border-4 border-white rounded-lg p-8 shadow-2xl">
          <h1 className="text-4xl font-bold text-center mb-8 text-white">💡 揭示产品思维</h1>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {products.map((product) => (
              <button
                key={product.id}
                onClick={() => handleProductClick(product)}
                className={`bg-gradient-to-br from-cyan-600/80 to-blue-600/80 border-4 border-white p-6 rounded-lg hover:scale-105 transition-all ${
                  selectedProduct === product.id ? "ring-4 ring-yellow-400" : ""
                }`}
              >
                <div className="text-white text-left">
                  <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                  <p className="text-sm opacity-80 mb-4">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span
                      className={`px-3 py-1 rounded text-xs font-bold ${
                        product.status === "已完成" ? "bg-green-500 text-white" : "bg-yellow-500 text-black"
                      }`}
                    >
                      {product.status}
                    </span>
                    <span className="text-yellow-300 font-bold">+{product.reward} 💰</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="bg-indigo-600/80 border-2 border-white p-6 rounded-lg">
            <h3 className="text-xl font-bold text-white mb-4">产品需求文档 (PRD)</h3>
            <div className="text-white space-y-4">
              <div className="bg-black/40 p-4 rounded border border-white/30">
                <h4 className="font-bold mb-2">🎯 产品愿景</h4>
                <p className="text-sm opacity-80">
                  成为AI重度用户不可或缺的对话导航工具，将线性的AI对话流转化为结构化的知识索引，最大化人机协作效率。
                </p>
              </div>

              <div className="bg-black/40 p-4 rounded border border-white/30">
                <h4 className="font-bold mb-2">👥 目标用户</h4>
                <p className="text-sm opacity-80">
                  28岁的市场研究分析师，每日高强度使用AI进行深度"对话式研究"，对话轮次常超过100轮。
                </p>
              </div>

              <div className="bg-black/40 p-4 rounded border border-white/30">
                <h4 className="font-bold mb-2">💡 核心功能</h4>
                <div className="text-sm opacity-80 space-y-1">
                  <div>• 自动注入与激活</div>
                  <div>• 实时目录生成</div>
                  <div>• 锚点定位与平滑跳转</div>
                  <div>• 界面可收缩</div>
                  <div>• 深浅模式自适应</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
