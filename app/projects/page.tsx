"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function ProjectsPage() {
  const [score, setScore] = useState(0)
  const [expandedProject, setExpandedProject] = useState<string | null>(null)
  const [experiencePoints, setExperiencePoints] = useState(0)

  const handleProjectClick = (projectId: string, exp: number) => {
    if (expandedProject !== projectId) {
      setExpandedProject(projectId)
      setScore(score + 100)
      setExperiencePoints(experiencePoints + exp)
    }
  }

  const projects = [
    {
      id: "ai-analysis",
      icon: "🤖",
      title: "AI产品体验报告",
      category: "产品分析",
      description: "深度分析秘塔AI「今天学点啥」产品",
      details:
        "从6个维度拆解AI教育产品：产品定位、技术实现、用户体验、交互设计、PMF分析、社会价值。通过实际试用三类素材（学术论文、课件、小说），评估AI将文本转化为个性化课程的效果。",
      tech: ["AI分析", "产品思维", "用户体验"],
      exp: 150,
      status: "已完成",
    },
    {
      id: "dev-tools",
      icon: "🛠️",
      title: "开发工具对比分析",
      category: "技术研究",
      description: "flowith、v0、cursor三款工具深度对比",
      details:
        "从输出效果、体验差异、场景适配三个维度对比分析开发工具。flowith适合个性化场景，v0适合快速标准化开发，cursor适合深度代码控制。揭示现代开发中「快速落地」与「个性表达」的博弈。",
      tech: ["工具评测", "开发效率", "技术选型"],
      exp: 120,
      status: "进行中",
    },
    {
      id: "vibe-project",
      icon: "🎨",
      title: "Vibe个人网站项目",
      category: "实战项目",
      description: "使用多种AI工具构建的个人展示网站",
      details:
        "结合flowith的创新设计、v0的快速开发、cursor的精准代码实现，打造具有个人特色的展示网站。项目涵盖UI设计、交互体验、响应式布局等多个方面。",
      tech: ["前端开发", "UI设计", "响应式"],
      exp: 200,
      status: "已完成",
    },
    {
      id: "pixel-game",
      icon: "🎮",
      title: "像素游戏风格改造",
      category: "设计实践",
      description: "将传统网站改造为像素游戏风格",
      details:
        "运用像素艺术设计理念，采用鲜艳的红黄配色方案，添加游戏化交互元素、动画效果和得分系统，营造复古游戏氛围。包含完整的视觉设计系统和交互反馈机制。",
      tech: ["像素艺术", "游戏化设计", "CSS动画"],
      exp: 180,
      status: "进行中",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-400 p-4">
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
              🏆 项目积分: {score} | 经验值: {experiencePoints}
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-lg animate-pulse">🎯 项目作品</h1>
          <div className="text-xl text-white/90 bg-white/20 rounded-lg p-4 border-2 border-white/30">
            点击项目卡片解锁详情，获得经验值奖励！
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {projects.map((project, index) => (
            <Card
              key={project.id}
              className={`
                p-6 cursor-pointer transition-all duration-300 hover:scale-105
                ${
                  expandedProject === project.id
                    ? "bg-white/30 text-white border-4 border-yellow-400 shadow-[0_0_20px_rgba(255,255,0,0.5)] md:col-span-2"
                    : "bg-white/20 hover:bg-white/25 text-white border-4 border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                }
              `}
              onClick={() => handleProjectClick(project.id, project.exp)}
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {expandedProject === project.id && (
                <div className="absolute -top-2 -right-2 bg-yellow-400 text-blue-800 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg shadow-lg animate-bounce">
                  ✓
                </div>
              )}

              <div className="flex items-start gap-4">
                <div className="text-4xl animate-bounce" style={{ animationDelay: `${index * 0.2}s` }}>
                  {project.icon}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-xl">{project.title}</h3>
                    <span className="text-xs bg-yellow-400 text-blue-800 px-2 py-1 rounded font-bold shadow-lg">
                      {project.category}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded font-bold ${
                        project.status === "已完成" ? "bg-green-400 text-green-800" : "bg-orange-400 text-orange-800"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="text-sm text-white/80 mb-3">{project.description}</p>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-yellow-400 font-bold">+{project.exp} EXP</span>
                  </div>

                  {expandedProject === project.id && (
                    <div className="mt-4 space-y-4 animate-in slide-in-from-top duration-300">
                      <p className="text-sm leading-relaxed bg-black/20 p-4 rounded-lg border-2 border-white/20">
                        {project.details}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="text-xs bg-white/20 text-white px-3 py-1 rounded-full border border-white/30 font-bold"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Game Stats */}
        <div className="flex justify-center gap-4 mb-8">
          <div className="bg-white/20 px-6 py-3 rounded-lg border-2 border-white/30 text-white">
            <span className="text-sm">已探索:</span>
            <span className="ml-2 font-bold text-yellow-400">
              {expandedProject ? 1 : 0}/{projects.length}
            </span>
          </div>
          <div className="bg-white/20 px-6 py-3 rounded-lg border-2 border-white/30 text-white">
            <span className="text-sm">当前项目:</span>
            <span className="ml-2 font-bold text-yellow-400">
              {expandedProject ? projects.find((p) => p.id === expandedProject)?.title : "未选择"}
            </span>
          </div>
        </div>

        {/* Floating decorations */}
        <div className="fixed top-20 left-10 text-4xl animate-bounce text-white/50">🚀</div>
        <div className="fixed top-40 right-20 text-3xl animate-pulse text-white/50">💻</div>
        <div
          className="fixed bottom-20 left-20 text-5xl animate-spin text-white/30"
          style={{ animationDuration: "6s" }}
        >
          ⚙️
        </div>
        <div
          className="fixed bottom-40 right-10 text-4xl animate-bounce text-white/40"
          style={{ animationDelay: "2s" }}
        >
          🎯
        </div>
      </div>
    </div>
  )
}
