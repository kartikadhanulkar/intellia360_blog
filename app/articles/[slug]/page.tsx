import type {Metadata} from "next";
import {notFound} from "next/navigation";
import ArticleBody from "@/components/ArticleBody";
import {articles,getArticle} from "@/lib/articles";
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const a=getArticle(slug);if(!a)return {};return {title:a.title,description:a.excerpt,keywords:a.keywords,openGraph:{title:a.title,description:a.excerpt,type:"article"}};}
export default async function ArticlePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const article=getArticle(slug);if(!article)notFound();return <ArticleBody article={article}/>;}
