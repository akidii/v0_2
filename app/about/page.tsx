"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function AboutPage() {
  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)
  const [showAchievement, setShowAchievement] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setScore((prev) => prev + 1)
    }, 2000)
    return () => clearInterval(timer)
  }, [])

  const handleSkillClick = () => {
    setScore((prev) => prev + 10)
    if (score > 50 && !showAchievement) {
      setShowAchievement(true)
      setLevel(2)
      setTimeout(() => setShowAchievement(false), 3000)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 p-4 font-mono">
      <div className="fixed top-4 left-4 right-4 z-10">
        <div className="flex justify-between items-center bg-black/80 border-4 border-white p-4 rounded-lg shadow-2xl">
          <Link href="/" className="text-white hover:text-yellow-300 transition-colors">
            ← 返回主页
          </Link>
          <div className="text-white text-center">
            <div className="text-sm">个人档案系统</div>
            <div className="text-xs opacity-80">LEVEL {level}</div>
          </div>
          <div className="text-yellow-300 font-bold">经验值: {score}</div>
        </div>
      </div>

      {showAchievement && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 animate-bounce">
          <div className="bg-yellow-400 text-black p-6 rounded-lg border-4 border-black shadow-2xl">
            <div className="text-center font-bold">
              🎉 升级成功！
              <div className="text-sm mt-2">解锁新技能树！</div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto pt-24">
        <div className="bg-black/80 border-4 border-white rounded-lg p-8 shadow-2xl">
          <h1 className="text-4xl font-bold text-center mb-8 text-white">👤 关于我</h1>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-purple-600/80 border-2 border-white p-6 rounded-lg">
                <h3 className="text-xl font-bold text-white mb-4">基本信息</h3>
                <div className="text-white space-y-2">
                  <div>🎓 通信工程专业大三学生</div>
                  <div>💻 产品思维 + 技术实现</div>
                  <div>🎯 用户体验导向</div>
                  <div>🚀 持续学习新技术</div>
                </div>
              </div>

              <div className="bg-pink-600/80 border-2 border-white p-6 rounded-lg">
                <h3 className="text-xl font-bold text-white mb-4">核心特点</h3>
                <div className="space-y-3">
                  {["技术热情", "用户导向", "团队协作", "创新思维"].map((skill, index) => (
                    <button
                      key={skill}
                      onClick={handleSkillClick}
                      className="w-full bg-white/20 hover:bg-white/30 border-2 border-white p-3 rounded text-white transition-all hover:scale-105"
                    >
                      ⭐ {skill}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-orange-600/80 border-2 border-white p-6 rounded-lg">
                <h3 className="text-xl font-bold text-white mb-4">项目经验</h3>
                <div className="text-white space-y-3">
                  <div className="bg-black/40 p-3 rounded border border-white/30">
                    <div className="font-bold">AI对话辅助插件</div>
                    <div className="text-sm opacity-80">产品经理培训项目</div>
                    <div className="text-xs mt-1">技术实现 + 商业价值</div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-600/80 to-pink-600/80 border-2 border-white p-6 rounded-lg">
                <h3 className="text-xl font-bold text-white mb-4">个人理念</h3>
                <div className="text-white text-sm leading-relaxed">
                  "我相信技术能够改变世界，而我有幸成为这个变革的参与者。
                  我期待与更多优秀的人一起，创造更美好的数字世界。"
                </div>
              </div>

              <div className="bg-black/60 border-2 border-yellow-400 p-4 rounded-lg">
                <div className="text-yellow-400 text-center">
                  <div className="text-sm">当前状态</div>
                  <div className="font-bold">🔥 持续成长中</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
