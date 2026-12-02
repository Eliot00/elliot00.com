import { Metadata } from 'next'
import Image from 'next/image'
import wechatSponsor from './wechat-sponsor.png'

export const metadata: Metadata = {
  title: '赞助 - Elliot',
}

export default function Sponsor() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        Sponsor
      </p>
      <h1 className="mt-3 font-display text-3xl tracking-[0.02em]">贊助</h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
        如果這裡的內容對你有幫助，歡迎掃碼請我喝杯咖啡。
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-surface p-2.5 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.5)]">
        <Image
          className="h-auto max-h-[58vh] w-auto rounded-xl"
          src={wechatSponsor}
          alt="微信讚賞二維碼"
        />
      </div>

      <p className="mt-5 font-mono text-[10px] tracking-[0.2em] text-muted-foreground/80">
        微信掃碼 · 感謝支持
      </p>
    </div>
  )
}
