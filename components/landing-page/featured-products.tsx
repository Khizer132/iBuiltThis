import { ArrowRightIcon, StarIcon, Tags } from "lucide-react";
import SectionHeader from "../common/section-header";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ProductCard from "@/components/products/product-card";


const featuredProducts = [
    {
        id: 1,
        name: "AI-Powered Task Manager",
        description: "Organize your tasks with AI-generated suggestions and smart scheduling.",
        Tags: ["Productivity", "AI", "SaaS"],
        votes: 120,
        isFeatured: true,
    },
    {
        id: 2,
        name: "Modern Full Stack Nextjs course",
        description: "Learn to build scalable web applications with Next.js, React, and Node.js.",
        Tags: ["Full Stack", "Next.js", "Course"],
        votes: 100,
        isFeatured: true,
    },
    {
        id: 3,
        name: "Real-time Collaboration Whiteboard",
        description: "Brainstorm and sketch ideas with your team in a shared digital workspace.",
        Tags: ["Collaboration", "Design", "Real-time"],
        votes: 87,
        isFeatured: false,
    },
    {
        id: 4,
        name: "API Testing & Monitoring Platform",
        description: "Test, monitor, and debug your APIs with automated health checks and alerts.",
        Tags: ["DevOps", "Testing", "Monitoring"],
        votes: 156,
        isFeatured: true,
    },
    {
        id: 5,
        name: "Personal Finance Dashboard",
        description: "Track expenses, set budgets, and visualize your financial health with interactive charts.",
        Tags: ["Finance", "Analytics", "Dashboard"],
        votes: 93,
        isFeatured: false,
    },
    {
        id: 6,
        name: "No-Code Website Builder",
        description: "Create stunning websites without writing code using drag-and-drop components.",
        Tags: ["No-Code", "Web Design", "SaaS"],
        votes: 142,
        isFeatured: true,
    }
];

export default function FeaturedProducts() {
    return (
        <section className="py-20 bg-muted/20">
            <div className="wrapper">
                <div className="flex items-center justify-between mb-8">
                    <SectionHeader
                        title="Featured Today"
                        icon={StarIcon}
                        description="Top picks from our community this week"
                    />

                    <Button variant="outline" asChild className="hidden sm:flex">
                        <Link href="/explore">View All <ArrowRightIcon className="size-4" /></Link>
                    </Button>
                </div>
                <div className="grid-wrapper">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>

        </section>
    )
}