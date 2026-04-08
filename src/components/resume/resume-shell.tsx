import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { FileText, Layers3, Printer } from 'lucide-react'

import { ResumePage } from '@/components/resume/resume-document'
import {
  buildResumeBlocks,
  type ResumeRenderBlock,
} from '@/components/resume/resume-pagination'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { ResumeDocument as ResumeDocumentType } from '@/types/resume'

interface ResumeShellProps {
  resume: ResumeDocumentType
  usingPrivateResume: boolean
}

export function ResumeShell({
  resume,
  usingPrivateResume,
}: ResumeShellProps) {
  const blocks = useMemo(() => buildResumeBlocks(resume), [resume])
  const pageSizerRef = useRef<HTMLElement>(null)
  const measureContainerRef = useRef<HTMLDivElement>(null)
  const blockRefs = useRef(new Map<string, HTMLDivElement>())
  const [pages, setPages] = useState<ResumeRenderBlock[][]>([blocks])

  useLayoutEffect(() => {
    const pageSizerElement = pageSizerRef.current
    const measureContainerElement = measureContainerRef.current

    if (!pageSizerElement || !measureContainerElement) {
      return
    }

    const updatePagination = () => {
      const pageRect = pageSizerElement.getBoundingClientRect()
      const pageStyle = window.getComputedStyle(pageSizerElement)
      const paddingTop = Number.parseFloat(pageStyle.paddingTop)
      const paddingBottom = Number.parseFloat(pageStyle.paddingBottom)
      const pageContentHeight = pageRect.height - paddingTop - paddingBottom

      if (pageRect.height === 0 || pageContentHeight <= 0) {
        return
      }

      const heights = blocks.map((block) => {
        const element = blockRefs.current.get(block.key)

        return element?.getBoundingClientRect().height ?? 0
      })

      setPages(paginateBlocks(blocks, heights, pageContentHeight))
    }

    const resizeObserver = new ResizeObserver(() => {
      updatePagination()
    })

    resizeObserver.observe(pageSizerElement)
    resizeObserver.observe(measureContainerElement)
    updatePagination()

    return () => {
      resizeObserver.disconnect()
    }
  }, [blocks])

  const handlePrint = () => {
    window.print()
  }

  const registerBlockRef = (key: string) => (node: HTMLDivElement | null) => {
    if (node) {
      blockRefs.current.set(key, node)
      return
    }

    blockRefs.current.delete(key)
  }

  return (
    <div className="app-shell px-4 py-5 sm:px-6 sm:py-8 print:p-0">
      <div className="screen-only mx-auto mb-3 flex w-full max-w-[210mm] flex-col gap-2 border border-border bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={usingPrivateResume ? 'default' : 'secondary'}>
              {usingPrivateResume ? 'Private Data' : 'Sample Data'}
            </Badge>
            <Badge variant="outline">A4 Print Ready</Badge>
            <Badge variant="outline">
              <Layers3 className="mr-1 size-3" />
              共 {pages.length} 页
            </Badge>
          </div>
          <p className="text-[12px] leading-5 text-muted-foreground">
            按实际 A4 页面分页预览，屏幕页数和打印页数保持一致。
          </p>
        </div>

        <Button className="sm:self-start" onClick={handlePrint} variant="outline">
          <Printer className="size-4" />
          打印 / 导出 PDF
        </Button>
      </div>

      {!usingPrivateResume ? (
        <div className="screen-only mx-auto mb-3 w-full max-w-[210mm] border border-border bg-white px-4 py-3">
          <div className="flex items-start gap-2.5">
            <FileText className="mt-1 size-4 text-muted-foreground" />
            <div className="space-y-1">
              <p className="text-[12px] font-semibold leading-5 text-foreground">
                当前未检测到本地私有简历数据
              </p>
              <p className="text-[12px] leading-5 text-muted-foreground">
                页面正在使用 `src/data/resume.sample.ts`。运行 `pnpm
                resume:private` 可生成 `src/data/resume.private.ts`。
              </p>
            </div>
          </div>
        </div>
      ) : null}

      <div className="resume-preview-stack mx-auto w-full max-w-[210mm]">
        {pages.map((pageBlocks, pageIndex) => (
          <ResumePage
            blocks={pageBlocks}
            className="screen-only"
            key={`preview-page-${pageIndex + 1}`}
            pageCount={pages.length}
            pageNumber={pageIndex + 1}
            resume={resume}
            showPageLabel
          />
        ))}

        {pages.map((pageBlocks, pageIndex) => (
          <ResumePage
            blocks={pageBlocks}
            className="print-only"
            key={`print-page-${pageIndex + 1}`}
            resume={resume}
          />
        ))}
      </div>

      <div aria-hidden="true" className="resume-measure-layer">
        <article className="resume-page resume-measure-page" ref={pageSizerRef} />
        <article className="resume-page resume-measure-page">
          <div className="resume-page-content" ref={measureContainerRef}>
            {blocks.map((block) => (
              <div
                className={getBlockMeasureClassName(block)}
                key={block.key}
                ref={registerBlockRef(block.key)}
              >
                <ResumePage blocks={[block]} className="resume-measure-page" resume={resume} />
              </div>
            ))}
          </div>
        </article>
      </div>
    </div>
  )
}

function getBlockMeasureClassName(block: ResumeRenderBlock) {
  switch (block.kind) {
    case 'header':
      return 'resume-measure-block pb-3'
    case 'summary':
      return 'resume-measure-block pb-4'
    case 'section-heading':
      return 'resume-measure-block pt-0.5 pb-1'
    default:
      return 'resume-measure-block pb-3'
  }
}

function paginateBlocks(
  blocks: ResumeRenderBlock[],
  heights: number[],
  pageContentHeight: number,
) {
  const pages: ResumeRenderBlock[][] = [[]]
  let currentPageIndex = 0
  let usedHeight = 0

  for (const [index, block] of blocks.entries()) {
    const blockHeight = heights[index] ?? 0
    const nextBlockHeight = heights[index + 1] ?? 0
    const remainingHeight = pageContentHeight - usedHeight
    const requiredHeight = block.keepWithNext
      ? blockHeight + nextBlockHeight
      : blockHeight

    const shouldStartNewPage =
      block.forcePageBreak ||
      (pages[currentPageIndex]!.length > 0 && requiredHeight > remainingHeight)

    if (shouldStartNewPage) {
      pages.push([])
      currentPageIndex += 1
      usedHeight = 0
    }

    pages[currentPageIndex]!.push(block)
    usedHeight += blockHeight
  }

  return pages.filter((page) => page.length > 0)
}
