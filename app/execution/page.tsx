"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function ExecutionPage() {
  const [power, setPower] = useState(100)
  const [completed, setCompleted] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCompleted((prev) => prev + 1)
      setPower((prev) => Math.max(0, prev - 1))
    }, 2000)
    return () => clearInterval(timer)
  }, [])

  const executionPhases = [
    {
      id: "planning",
      title: "规划阶段",
      status: "completed",
      progress: 100,
      tasks: ["需求分析", "技术选型", "架构设计"],
    },
    {
      id: "development",
      title: "开发阶段",
      status: "in-progress",
      progress: 75,
      tasks: ["前端开发", "后端API", "数据库设计"],
    },
    {
      id: "testing",
      title: "测试阶段",
      status: "pending",
      progress: 30,
      tasks: ["单元测试", "集成测试", "用户测试"],
    },
    {
      id: "deployment",
      title: "部署阶段",
      status: "pending",
      progress: 0,
      tasks: ["环境配置", "上线部署", "监控告警"],
    },
  ]

  const handlePhaseClick = (phase: any) => {
    if (power >= 20) {
      setPower((prev) => prev - 20)
      setCompleted((prev) => prev + 5)
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 2000)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500"
      case "in-progress":
        return "bg-yellow-500"
      case "pending":
        return "bg-gray-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed":
        return "已完成"
      case "in-progress":
        return "进行中"
      case "pending":
        return "待开始"
      default:
        return "未知"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 p-4 font-mono">
      <div className="fixed top-4 left-4 right-4 z-10">
        <div className="flex justify-between items-center bg-black/80 border-4 border-white p-4 rounded-lg shadow-2xl">
          <Link href="/" className="text-white hover:text-yellow-300 transition-colors">
            ← 返回主页
          </Link>
          <div className="text-white text-center">
            <div className="text-sm">执行力系统</div>
            <div className="text-xs opacity-80">EXECUTION ENGINE</div>
          </div>
          <div className="flex gap-4">
            <div className="text-yellow-300 font-bold">⚡ 执行力: {power}%</div>
            <div className="text-green-300 font-bold">✅ 完成: {completed}</div>
          </div>
        </div>
      </div>

      {showSuccess && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 animate-pulse">
          <div className="bg-yellow-400 text-black p-4 rounded-lg border-4 border-black shadow-2xl">
            <div className="text-center font-bold">⚡ 任务推进！+5 完成度</div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto pt-24">
        <div className="bg-black/80 border-4 border-white rounded-lg p-8 shadow-2xl">
          <h1 className="text-4xl font-bold text-center mb-8 text-white">⚡ 执行力展示</h1>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {executionPhases.map((phase, index) => (
              <button
                key={phase.id}
                onClick={() => handlePhaseClick(phase)}
                disabled={power < 20}
                className={`bg-gradient-to-br from-orange-600/80 to-red-600/80 border-4 border-white p-6 rounded-lg hover:scale-105 transition-all ${
                  power < 20 ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                <div className="text-left">
                  <div className="flex justify-between items-center text-white mb-4">
                    <h3 className="text-xl font-bold">{phase.title}</h3>
                    <span className={`px-3 py-1 rounded text-xs font-bold text-white ${getStatusColor(phase.status)}`}>
                      {getStatusText(phase.status)}
                    </span>
                  </div>

                  <div className="w-full bg-black/40 rounded-full h-4 mb-4">
                    <div
                      className="bg-gradient-to-r from-yellow-400 to-orange-400 h-4 rounded-full transition-all duration-500"
                      style={{ width: `${phase.progress}%` }}
                    ></div>
                  </div>

                  <div className="space-y-2">
                    {phase.tasks.map((task, taskIndex) => (
                      <div
                        key={task}
                        className={`text-sm p-2 rounded border ${
                          taskIndex < Math.floor(phase.progress / 33.33)
                            ? "bg-green-600/40 border-green-400 text-white"
                            : "bg-gray-600/40 border-gray-400 text-gray-300"
                        }`}
                      >
                        {taskIndex < Math.floor(phase.progress / 33.33) ? "✅" : "⏳"} {task}
                      </div>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-orange-600/80 to-red-600/80 border-2 border-white p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-white">
                {executionPhases.filter((p) => p.status === "completed").length}
              </div>
              <div className="text-white text-sm">已完成阶段</div>
            </div>
            <div className="bg-gradient-to-br from-red-600/80 to-pink-600/80 border-2 border-white p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-white">
                {executionPhases.filter((p) => p.status === "in-progress").length}
              </div>
              <div className="text-white text-sm">进行中阶段</div>
            </div>
            <div className="bg-gradient-to-br from-pink-600/80 to-orange-600/80 border-2 border-white p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-white">
                {Math.floor(executionPhases.reduce((acc, p) => acc + p.progress, 0) / executionPhases.length)}%
              </div>
              <div className="text-white text-sm">总体进度</div>
            </div>
            <div className="bg-gradient-to-br from-yellow-600/80 to-orange-600/80 border-2 border-white p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-white">{completed}</div>
              <div className="text-white text-sm">任务完成数</div>
            </div>
          </div>

          <div className="bg-black/60 border-2 border-yellow-400 p-6 rounded-lg">
            <div className="text-white mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold">执行力能量</span>
                <span className="text-yellow-300">{power}% / 100%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-6">
                <div
                  className={`h-6 rounded-full transition-all duration-500 ${
                    power > 60
                      ? "bg-gradient-to-r from-green-400 to-blue-500"
                      : power > 30
                        ? "bg-gradient-to-r from-yellow-400 to-orange-500"
                        : "bg-gradient-to-r from-red-400 to-pink-500"
                  }`}
                  style={{ width: `${power}%` }}
                ></div>
              </div>
            </div>
            <div className="text-center text-white text-sm opacity-80">
              {power > 60 ? "🔥 执行力充沛！" : power > 30 ? "⚡ 执行力中等" : "🔋 需要休息恢复"}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
