import React from 'react'
import { Heading } from '../atoms/Heading'

export function SitePolicy({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="site-policy">
      <section className="site-policy__intro">
        <div className="container container--narrow">
          <Heading level={1} color="white">{title}</Heading>
          <p>Amazing Hauling of North Florida</p>
        </div>
      </section>
      <section className="section section--sm section--off-white">
        <div className="container container--narrow site-policy__body rich-text">{children}</div>
      </section>
    </article>
  )
}
