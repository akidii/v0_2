"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function ContactPage() {
  const [score, setScore] = useState(0)
  const [contactClicked, setContactClicked] = useState<string[]>([])
  const [messagesSent, setMessagesSent] = useState(0)

  const handleContactClick = (method: string) => {
    if (!contactClicked.includes(method)) {
      setContactClicked([...contactClicked, method])
      setScore(score + 50)
    }
  }

  const handleSendMessage = () => {
    setMessagesSent(messagesSent + 1)
    setScore(score + 100)
  }

  const contactMethods = [
    { id: "email", icon: "📧", title: "邮箱", value: "your.email@example.com", color: "bg-purple-500" },
    { id: "wechat", icon: "💬", title: "微信", value: "your_wechat_id", color: "bg-pink-500" },
    { id: "linkedin", icon: "💼", title: "LinkedIn", value: "linkedin.com/in/yourprofile", color: "bg-orange-500" },
    { id: "github", icon: "🐙", title: "GitHub", value: "github.com/yourusername", color: "bg-red-500" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 p-4">
      <div className="max-w-4xl mx-auto">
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
              💌 社交积分: {score} | 已发送: {messagesSent}
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-lg animate-pulse">📧 联系方式</h1>
          <div className="text-xl text-white/90 bg-white/20 rounded-lg p-4 border-2 border-white/30">
            点击社交平台获得积分，发送消息解锁更多奖励！
          </div>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {contactMethods.map((method, index) => (
            <Card
              key={method.id}
              className={`
                p-6 cursor-pointer transition-all duration-200 hover:scale-105
                ${
                  contactClicked.includes(method.id)
                    ? "bg-white/30 text-white border-4 border-yellow-400 shadow-[0_0_20px_rgba(255,255,0,0.5)]"
                    : "bg-white/20 hover:bg-white/25 text-white border-4 border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                }
              `}
              onClick={() => handleContactClick(method.id)}
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {contactClicked.includes(method.id) && (
                <div className="absolute -top-2 -right-2 bg-yellow-400 text-purple-800 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg shadow-lg animate-bounce">
                  ✓
                </div>
              )}

              <div className="text-center">
                <div className="text-4xl mb-3 animate-bounce" style={{ animationDelay: `${index * 0.2}s` }}>
                  {method.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{method.title}</h3>
                <p className="text-sm text-white/80 font-mono bg-black/20 px-3 py-1 rounded">{method.value}</p>
                {contactClicked.includes(method.id) && (
                  <div className="mt-3 text-yellow-400 font-bold text-sm">+50 积分获得！</div>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Message Sending Section */}
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6 mb-6 border-4 border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
          <h3 className="text-2xl font-bold text-white mb-4 text-center">💌 发送消息</h3>
          <div className="text-center">
            <Button
              onClick={handleSendMessage}
              className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-purple-800 font-bold text-lg rounded-lg border-2 border-white/50 shadow-lg hover:scale-105 transition-all duration-200"
            >
              📤 发送合作邀请 (+100 积分)
            </Button>
            {messagesSent > 0 && (
              <div className="mt-4 text-yellow-400 font-bold">🎉 已发送 {messagesSent} 条消息！期待您的回复</div>
            )}
          </div>
        </div>

        {/* Cooperation Info */}
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6 mb-6 border-4 border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
          <h3 className="text-2xl font-bold text-white mb-4 text-center">🤝 合作机会</h3>
          <p className="text-white/90 text-center leading-relaxed">
            我欢迎各种形式的合作机会，包括技术交流、项目合作、职业发展等。
            我相信通过合作能够创造更大的价值。如果您有任何问题或建议，请随时联系我！
          </p>
        </div>

        {/* Game Stats */}
        <div className="flex justify-center gap-4 mb-8">
          <div className="bg-white/20 px-6 py-3 rounded-lg border-2 border-white/30 text-white">
            <span className="text-sm">联系方式:</span>
            <span className="ml-2 font-bold text-yellow-400">{contactClicked.length}/4</span>
          </div>
          <div className="bg-white/20 px-6 py-3 rounded-lg border-2 border-white/30 text-white">
            <span className="text-sm">完成度:</span>
            <span className="ml-2 font-bold text-yellow-400">{Math.round((contactClicked.length / 4) * 100)}%</span>
          </div>
        </div>

        {/* Floating decorations */}
        <div className="fixed top-20 left-10 text-4xl animate-bounce text-white/50">💌</div>
        <div className="fixed top-40 right-20 text-3xl animate-pulse text-white/50">📱</div>
        <div
          className="fixed bottom-20 left-20 text-5xl animate-spin text-white/30"
          style={{ animationDuration: "6s" }}
        >
          ⭐
        </div>
        <div
          className="fixed bottom-40 right-10 text-4xl animate-bounce text-white/40"
          style={{ animationDelay: "2s" }}
        >
          💬
        </div>
      </div>
    </div>
  )
}
