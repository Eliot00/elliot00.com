import { Metadata } from 'next'
import Image from 'next/image'

import mpWeixin from './mp-weixin.webp'
import { COMMON_PROSE_CLASS_NAME } from '@/lib/constants'
import { ExternalLink } from '@/components/ExternalLink'

export const metadata: Metadata = {
  title: '关于 - Elliot',
}

const TECH = ['Rust', 'TypeScript', 'Python', 'C#']

const About: React.FC = () => {
  return (
    <article className={`${COMMON_PROSE_CLASS_NAME} pt-10`}>
      <header className="not-prose">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          About
        </p>
      </header>
      <h1 className="font-display">關於</h1>

      <p>技术宅，爱好折腾各种新奇事物，编程使我快乐。</p>
      <p>
        享受创造的乐趣，支持自由软件，<del>GNU恐怖分子</del>。
      </p>
      <p>围棋爱好者兼铁佛寺。</p>

      <h2>常用語言</h2>
      <ul className="not-prose my-5 flex flex-wrap gap-2">
        {TECH.map((item) => (
          <li
            key={item}
            className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted-foreground"
          >
            {item}
          </li>
        ))}
      </ul>

      <h2>關於博客</h2>
      <p>
        我的博客技术栈经过了很多次改动，经常遇到一些新技术都会在博客上试验一下，可以通过
        <ExternalLink href="https://github.com/Eliot00/elliot00.com">
          Github代码仓库
        </ExternalLink>
        查看变更历史。
      </p>

      <h3>当前技术栈（2024-09）</h3>
      <ul>
        <li>NextJS</li>
        <li>
          <ExternalLink href="https://codeberg.org/Elliot00/docube">
            docube
          </ExternalLink>
        </li>
      </ul>

      <h2>公眾號</h2>
      <div className="not-prose my-6 flex w-fit items-center gap-4 rounded-xl border border-line bg-surface/60 p-3">
        <Image
          src={mpWeixin}
          alt="微信公眾號二維碼"
          className="size-36 rounded-lg"
        />
        <p className="pr-2 text-xs leading-relaxed text-muted-foreground">
          微信掃碼
          <br />
          關注公眾號
        </p>
      </div>

      <h2>友情鏈接</h2>
      <ul>
        <li>
          <ExternalLink href="https://www.dusaiphoto.com/">
            杜塞的个人网站
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href="https://jackyfzh.github.io/">
            Jacky的个人网站
          </ExternalLink>
        </li>
      </ul>
    </article>
  )
}

export default About
