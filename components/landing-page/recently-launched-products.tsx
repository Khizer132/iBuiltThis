import { RocketIcon } from "lucide-react";
import SectionHeader from "../common/section-header";
import ProductCard from "@/components/products/product-card";

const recenetlyLaunchedProducts = [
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
    }
];

export default function RecenetlyLaunchedProducts() {
    return (
        <section className="py-20">
            <div className="wrapper">
                <SectionHeader
                    title="Recently Launched"
                    icon={RocketIcon}
                    description="Discover the latest products from our community"
                />
                <div className="grid-wrapper">
                    {recenetlyLaunchedProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>

    )
}