"use client"

import { useState } from "react"
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Maximize,
  Check,
  Lock,
  ChevronRight,
  Clock,
  Code,
  FileText,
  Copy,
  CheckCheck,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

interface Lesson {
  id: string
  title: string
  duration: string
  completed: boolean
  locked: boolean
  current?: boolean
}

const lessons: Lesson[] = [
  { id: "1", title: "Introduction to Bitcoin", duration: "8:24", completed: true, locked: false },
  { id: "2", title: "How Blockchain Works", duration: "12:30", completed: true, locked: false },
  { id: "3", title: "Mining and Consensus", duration: "15:45", completed: false, locked: false, current: true },
  { id: "4", title: "Bitcoin Wallets", duration: "10:12", completed: false, locked: false },
  { id: "5", title: "Security Best Practices", duration: "11:08", completed: false, locked: false },
  { id: "6", title: "Understanding Transactions", duration: "14:22", completed: false, locked: true },
  { id: "7", title: "Network Nodes Explained", duration: "9:45", completed: false, locked: true },
  { id: "8", title: "Quiz: Bitcoin Basics", duration: "5:00", completed: false, locked: true },
]

const sampleCode = `// Example: Creating a simple Bitcoin transaction
const bitcoin = require('bitcoinjs-lib');
const network = bitcoin.networks.testnet;

// Generate a new key pair
const keyPair = bitcoin.ECPair.makeRandom({ network });
const { address } = bitcoin.payments.p2pkh({
  pubkey: keyPair.publicKey,
  network,
});

console.log('Address:', address);

// Create a transaction
const txb = new bitcoin.TransactionBuilder(network);

// Add input (previous transaction output)
txb.addInput('previous_tx_hash', 0);

// Add output (recipient address and amount)
txb.addOutput('recipient_address', 10000);

// Sign the transaction
txb.sign(0, keyPair);

// Build and get the raw transaction hex
const tx = txb.build();
console.log('Transaction Hex:', tx.toHex());`

export function LessonPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(35)
  const [copied, setCopied] = useState(false)
  const [contentTab, setContentTab] = useState("video")

  const currentLesson = lessons.find((l) => l.current) || lessons[0]
  const completedCount = lessons.filter((l) => l.completed).length

  const handleCopy = () => {
    navigator.clipboard.writeText(sampleCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Main Content Area - Video & Code */}
      <div className="lg:col-span-2 space-y-4">
        <Card className="overflow-hidden border-slate-200 bg-white shadow-sm">
          <Tabs value={contentTab} onValueChange={setContentTab}>
            <div className="border-b border-slate-200 px-4">
              <TabsList className="h-12 bg-transparent gap-4 p-0">
                <TabsTrigger
                  value="video"
                  className="gap-2 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none px-0 pb-3 pt-3"
                >
                  <Play className="h-4 w-4" />
                  Video
                </TabsTrigger>
                <TabsTrigger
                  value="code"
                  className="gap-2 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none px-0 pb-3 pt-3"
                >
                  <Code className="h-4 w-4" />
                  Code Example
                </TabsTrigger>
                <TabsTrigger
                  value="notes"
                  className="gap-2 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none px-0 pb-3 pt-3"
                >
                  <FileText className="h-4 w-4" />
                  Notes
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="video" className="m-0">
              <div className="relative aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-t-none">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-white/90 font-medium text-lg">{currentLesson.title}</p>
                    <p className="text-white/60 text-sm mt-1">Click to play video</p>
                  </div>
                </div>
                {/* Play Button Overlay */}
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="absolute inset-0 flex items-center justify-center group cursor-pointer"
                >
                  <div
                    className={cn(
                      "w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-lg",
                      isPlaying
                        ? "bg-white/25"
                        : "bg-white/15 group-hover:bg-white/25 group-hover:scale-110"
                    )}
                  >
                    {isPlaying ? (
                      <Pause className="h-8 w-8 text-white" />
                    ) : (
                      <Play className="h-8 w-8 text-white ml-1" />
                    )}
                  </div>
                </button>
              </div>
              {/* Player Controls */}
              <div className="p-4 border-t border-border bg-slate-50">
                <div className="mb-3">
                  <Progress value={progress} className="h-1 cursor-pointer" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <SkipBack className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      className="h-9 w-9"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4 ml-0.5" />
                      )}
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <SkipForward className="h-4 w-4" />
                    </Button>
                    <span className="text-sm text-muted-foreground ml-2">
                      5:32 / {currentLesson.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Volume2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Maximize className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="code" className="m-0">
              <div className="relative">
                <div className="absolute top-3 right-3 z-10">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="h-8 gap-2"
                    onClick={handleCopy}
                  >
                    {copied ? (
                      <>
                        <CheckCheck className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
                <ScrollArea className="h-[400px]">
                  <pre className="p-4 bg-slate-50 border-t border-border text-slate-700 text-sm font-mono overflow-x-auto">
                    <code>{sampleCode}</code>
                  </pre>
                </ScrollArea>
              </div>
            </TabsContent>

            <TabsContent value="notes" className="m-0">
              <ScrollArea className="h-[400px]">
                <div className="p-6 space-y-4">
                  <h3 className="text-lg font-semibold text-slate-800">
                    Mining and Consensus - Key Takeaways
                  </h3>
                  <div className="space-y-3 text-slate-600 leading-relaxed">
                    <p>
                      <strong className="text-slate-800">1. Proof of Work (PoW):</strong> Bitcoin
                      uses PoW as its consensus mechanism. Miners compete to solve complex
                      mathematical puzzles, and the first to solve it gets to add the next block.
                    </p>
                    <p>
                      <strong className="text-slate-800">2. Mining Difficulty:</strong> The network
                      automatically adjusts mining difficulty every 2016 blocks (approximately 2
                      weeks) to maintain an average block time of 10 minutes.
                    </p>
                    <p>
                      <strong className="text-slate-800">3. Block Rewards:</strong> Miners receive
                      newly created bitcoins as a reward. This reward halves approximately every 4
                      years in an event called the &quot;halving.&quot;
                    </p>
                    <p>
                      <strong className="text-slate-800">4. Transaction Fees:</strong> In addition
                      to block rewards, miners also collect transaction fees from the transactions
                      they include in blocks.
                    </p>
                    <p>
                      <strong className="text-slate-800">5. Network Security:</strong> The more
                      miners participating, the more secure the network becomes against 51% attacks.
                    </p>
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </Card>

        {/* Course Progress Bar */}
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-800">Course Progress</span>
              <span className="text-sm text-slate-500">
                {completedCount} of {lessons.length} lessons completed
              </span>
            </div>
            <Progress value={(completedCount / lessons.length) * 100} className="h-2" />
            <div className="flex items-center justify-between mt-3">
              <Button className="gap-2">
                <Check className="h-4 w-4" />
                Mark as Complete
              </Button>
              <Button variant="outline" className="gap-2">
                <ChevronRight className="h-4 w-4" />
                Next Lesson
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lesson List */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold text-slate-800">Course Content</CardTitle>
            <span className="text-sm text-slate-500">
              {completedCount}/{lessons.length}
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[480px]">
            <div className="space-y-1 p-2">
              {lessons.map((lesson, index) => (
                <button
                  key={lesson.id}
                  disabled={lesson.locked}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors",
                    lesson.current
                      ? "bg-primary/5 border border-primary/20"
                      : lesson.locked
                        ? "opacity-50 cursor-not-allowed"
                        : "hover:bg-slate-50"
                  )}
                >
                  <div
                    className={cn(
                      "flex items-center justify-center w-8 h-8 rounded-full text-xs font-medium shrink-0",
                      lesson.completed
                        ? "bg-success/15 text-success"
                        : lesson.current
                          ? "bg-primary/15 text-primary border border-primary/30"
                          : "bg-slate-100 text-muted-foreground"
                    )}
                  >
                    {lesson.completed ? (
                      <Check className="h-4 w-4" />
                    ) : lesson.locked ? (
                      <Lock className="h-3.5 w-3.5" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className={cn(
                        "text-sm font-medium truncate",
                        lesson.current ? "text-primary" : "text-slate-700"
                      )}
                    >
                      {lesson.title}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="h-3 w-3" />
                      <span>{lesson.duration}</span>
                    </div>
                  </div>
                  {lesson.current && (
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  )}
                </button>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
