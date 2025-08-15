"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface PuzzlePiece {
  id: string
  title: string
  description: string
  icon: string
  completed: boolean
  page: string
}

export default function PixelGameHomePage() {
  const router = useRouter()
  const [puzzlePieces, setPuzzlePieces] = useState<PuzzlePiece[]>([
    {
      id: "0",
      title: "解锁执行力",
      description: "高效执行，使命必达",
      icon: "🚀",
      completed: false,
      page: "execution",
    },
    {
      id: "1",
      title: "揭示产品思维",
      description: "用户导向，价值创造",
      icon: "💡",
      completed: false,
      page: "product",
    },
    {
      id: "2",
      title: "洞察分析能力",
      description: "数据驱动，深度思考",
      icon: "🔍",
      completed: false,
      page: "analysis",
    },
    { id: "3", title: "掌握工具应用", description: "技术赋能，效率提升", icon: "🛠️", completed: false, page: "tools" },
    { id: "4", title: "捕捉想法碎片", description: "创意无限，灵感迸发", icon: "💭", completed: false, page: "ideas" },
    {
      id: "5",
      title: "沉淀学习心得",
      description: "持续成长，知识积累",
      icon: "📚",
      completed: false,
      page: "learning",
    },
    { id: "6", title: "关于我", description: "个人介绍，成长历程", icon: "👤", completed: false, page: "about" },
    { id: "7", title: "项目作品", description: "作品展示，技术实践", icon: "🎯", completed: false, page: "projects" },
    { id: "8", title: "联系方式", description: "沟通交流，合作共赢", icon: "📧", completed: false, page: "contact" },
  ])

  const [showModal, setShowModal] = useState(false)
  const [score, setScore] = useState(0)

  const handlePieceClick = (id: string) => {
    const piece = puzzlePieces.find(p => p.id === id)
    if (piece) {
      // Navigate to the corresponding page
      router.push(`/${piece.page}`)
    }
    
    setPuzzlePieces((prev) => prev.map((piece) => (piece.id === id ? { ...piece, completed: true } : piece)))
    setScore((prev) => prev + 100)

    // Check if all pieces are completed
    const updatedPieces = puzzlePieces.map((piece) => (piece.id === id ? { ...piece, completed: true } : piece))

    if (updatedPieces.every((piece) => piece.completed)) {
      setTimeout(() => setShowModal(true), 500)
    }
  }

  return (
    <div className="min-h-screen bg-background pixel-bg relative overflow-hidden">
      {/* Floating pixel decorations */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-accent animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="inline-block bg-primary text-primary-foreground px-8 py-2 mb-4 pixel-shadow pixel-hover">
            <span className="text-sm font-bold tracking-wider">SCORE: {score}</span>
          </div>
          <h1 className="text-6xl font-bold text-foreground pixel-text mb-4 animate-pulse">个人能力地图</h1>
          <p className="text-xl text-muted-foreground bg-card px-6 py-3 rounded-lg inline-block pixel-shadow">
            🎮 点击九宫格，探索我的能力世界 🎮
          </p>
        </header>

        {/* Game Grid */}
        <main className="flex justify-center items-center mb-12">
          <div className="grid grid-cols-3 gap-4 max-w-2xl w-full">
            {puzzlePieces.map((piece, index) => (
              <Card
                key={piece.id}
                className={`
                  relative p-6 cursor-pointer transition-all duration-200 pixel-hover
                  ${
                    piece.completed
                      ? "bg-primary text-primary-foreground pixel-shadow border-4 border-accent"
                      : "bg-card hover:bg-accent/10 pixel-shadow border-4 border-border"
                  }
                `}
                onClick={() => !piece.completed && handlePieceClick(piece.id)}
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {piece.completed && (
                  <div className="absolute -top-2 -right-2 bg-accent text-accent-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg pixel-shadow animate-bounce">
                    ✓
                  </div>
                )}

                <div className="text-center">
                  <div className="text-4xl mb-3 animate-bounce" style={{ animationDelay: `${index * 0.2}s` }}>
                    {piece.icon}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{piece.title}</h3>
                  <p className="text-sm opacity-80">{piece.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </main>

        {/* Game Stats */}
        <div className="flex justify-center gap-4 mb-8">
          <div className="bg-card px-6 py-3 rounded-lg pixel-shadow border-2 border-border">
            <span className="text-sm text-muted-foreground">已完成:</span>
            <span className="ml-2 font-bold text-primary">{puzzlePieces.filter((p) => p.completed).length}/9</span>
          </div>
          <div className="bg-card px-6 py-3 rounded-lg pixel-shadow border-2 border-border">
            <span className="text-sm text-muted-foreground">进度:</span>
            <span className="ml-2 font-bold text-accent">
              {Math.round((puzzlePieces.filter((p) => p.completed).length / 9) * 100)}%
            </span>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center">
          <div className="bg-card px-8 py-4 rounded-lg pixel-shadow inline-block border-2 border-border">
            <p className="text-muted-foreground">© 2024 个人能力地图 • 探索无限可能 🌟</p>
          </div>
        </footer>
      </div>

      {/* Completion Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 animate-in fade-in duration-300">
          <Card className="bg-card p-8 max-w-md mx-4 text-center pixel-shadow border-4 border-primary animate-in zoom-in duration-500">
            <div className="text-6xl mb-4 animate-bounce">🎉</div>
            <h2 className="text-3xl font-bold text-primary mb-4 pixel-text">恭喜通关！</h2>
            <p className="text-foreground mb-6 leading-relaxed">
              你已经全面探索了我的个人能力地图！
              <br />
              每个拼图块都代表着我能力的一个维度，
              <br />
              感谢你的耐心探索，希望我们能有机会深入交流！
            </p>
            <div className="mb-6">
              <div className="text-2xl font-bold text-accent">最终得分: {score}</div>
            </div>
            <Button
              onClick={() => setShowModal(false)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground pixel-hover pixel-shadow font-bold px-8 py-3"
            >
              继续探索 🎮
            </Button>
          </Card>
        </div>
      )}
    </div>
  )
}
