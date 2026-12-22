import Link from "next/link";
import {notFound} from "next/navigation";
import {articles,categories} from "@/lib/articles";
export function generateStaticParams(){return categories.map(c=>({slug:c.slug}));}
export default async function CategoryPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const category=categories.find(c=>c.slug===slug);if(!category)notFound();const list=articles.filter(a=>a.categorySlug===slug);return <main className="category-page"><div className="eyebrow">EXPLORE A CONTENT PILLAR</div><h1>{category.name}</h1><p>{category.description}</p><div className="article-grid">{list.map(a=><Link key={a.slug} href={`/articles/${a.slug}`} className={`article-card accent-${a.accent}`}><div className="article-art"><span className="art-icon">{a.icon}</span><span className="art-number">0{a.id}</span></div><div className="article-card-body"><h3>{a.title}</h3><p>{a.excerpt}</p><span className="read-link">Read article →</span></div></Link>)}</div></main>}
