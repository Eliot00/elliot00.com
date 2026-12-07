import { allPosts, Post } from '@docube/generated'
import { notFound } from 'next/navigation'
import Divider from '@/components/Divider'
import Link from 'next/link'
import { Lightning } from '@/components/icons'
import Copyright from '@/components/Copyright'
import { Metadata } from 'next'
import reactParse, { Text } from 'html-react-parser'
import CopyCodeButton from '@/components/typography/CopyCodeButton'
import Comment from '@/components/Comment'
import SmartImage from '@/components/typography/SmartImage'
// @ts-ignore No type
import 'rehype-callouts/theme/obsidian'
import {
  COMMON_LINK_CLASS_NAME,
  COMMON_PROSE_CLASS_NAME,
} from '@/lib/constants'
import { COPY_BUTTON_ID } from '@/lib/copyButtonSlotTransformer'
import { ExternalLink } from '@/components/ExternalLink'
import { BackToTopButton } from '@/components/BackToTop'
import { lightFormat } from 'date-fns'
import { AdBlock } from '@/components/Ads'
import SectionHeading from '@/components/SectionHeading'
import PostNav from '@/components/PostNav'

type Props = {
  params: Promise<{ slug: string }>
}

const MJX_CLASS_NAME =
  '[&_mjx-container]:flex! [&_mjx-container]:justify-center [&_mjx-container]:overflow-auto prose-p:[&_mjx-container]:inline! prose-p:[&_mjx-container]:align-middle prose-p:[&_mjx-container]:leading-none prose-p:[&_mjx-container_svg]:inline!'

export default async function PostDetail(props: Props) {
  const params = await props.params
  // Find the post for the current page.
  const post = allPosts.find((post) => post._meta.slug === params.slug)

  // 404 if the post does not exist.
  if (!post) notFound()

  const {
    title,
    series,
    createdAt,
    publishedAt,
    _meta: { slug },
  } = post

  return (
    <>
      <article
        className={`${COMMON_PROSE_CLASS_NAME} ${MJX_CLASS_NAME} pt-10 lg:pt-14 prose-pre:relative prose-pre:border prose-pre:border-solid prose-pre:border-line`}
      >
        <header className="not-prose mb-10 border-b border-line pb-8">
          {series && (
            <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              <span aria-hidden className="size-1.5 rounded-full bg-primary" />
              {series}
            </p>
          )}

          <h1 className="mt-4 font-display text-[2rem] font-bold leading-[1.28] tracking-[0.01em] text-balance sm:text-[2.5rem]">
            {title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
            <span>
              起筆
              <time
                dateTime={createdAt}
                className="ml-1.5 font-mono tracking-[0.04em]"
              >
                {lightFormat(new Date(createdAt), 'yyyy-MM-dd')}
              </time>
            </span>
            <span aria-hidden className="hidden text-line-strong sm:inline">
              /
            </span>
            <span>
              發佈
              <time
                dateTime={publishedAt}
                className="ml-1.5 font-mono tracking-[0.04em]"
              >
                {lightFormat(new Date(publishedAt), 'yyyy-MM-dd')}
              </time>
            </span>
          </div>
        </header>

        <PostContent post={post} />
      </article>

      <BackToTopButton />

      <Divider>EOF</Divider>

      <div className="my-10 text-center">
        <Link
          href="/sponsor"
          className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-[13px] text-muted-foreground transition-colors hover:border-line-strong hover:text-foreground"
        >
          文章有幫助？為我充個電
          <Lightning />
        </Link>
      </div>

      <Copyright slug={slug} title={title} />

      <PostNav slug={slug} />

      <div className="my-10">
        <AdBlock />
      </div>

      <section className="mt-14">
        <SectionHeading title="評論" />
        <div className="mt-5">
          <Comment />
        </div>
      </section>
    </>
  )
}

function PostContent({ post }: { post: Post }) {
  return (
    <>
      {reactParse(post.body, {
        replace: (dom) => {
          if (
            'attribs' in dom &&
            dom.name === 'button' &&
            dom.attribs['buttonId'] === COPY_BUTTON_ID
          ) {
            return <CopyCodeButton code={dom.attribs.data} />
          }

          if ('attribs' in dom && dom.name === 'img') {
            return (
              <SmartImage
                src={dom.attribs.src}
                alt={dom.attribs.alt}
                width={
                  dom.attribs.width ? Number(dom.attribs.width) : undefined
                }
                height={
                  dom.attribs.height ? Number(dom.attribs.height) : undefined
                }
                unoptimized={dom.attribs.unoptimized === 'true'}
              />
            )
          }

          if ('attribs' in dom && dom.name == 'a' && !dom.attribs.ariaHidden) {
            if (dom.children[0] instanceof Text) {
              const text = dom.children[0].data
              const href = dom.attribs.href || ''

              if (href.startsWith('/')) {
                return (
                  <Link
                    {...dom.attribs}
                    href={href}
                    className={`not-prose ${COMMON_LINK_CLASS_NAME}`}
                  >
                    {text}
                  </Link>
                )
              } else if (href.startsWith('https')) {
                return <ExternalLink {...dom.attribs}>{text}</ExternalLink>
              }
            }
          }
        },
      })}
    </>
  )
}

export async function generateStaticParams() {
  return allPosts.map((post) => ({
    slug: post._meta.slug,
  }))
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  const { slug } = params
  const post = allPosts.find((post) => post._meta.slug === slug)

  if (!post) notFound()

  const title = `${post.title} - Elliot`
  const description = post.summary

  return {
    title,
    keywords: post.tags as string[],
    description,
    openGraph: {
      title,
      description,
      images: post.cover ? [post.cover] : undefined,
    },
  }
}
