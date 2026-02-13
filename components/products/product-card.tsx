
import Link from "next/link";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronDownIcon, ChevronUpIcon, StarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";


interface Product {
    id: number;
    name: string;
    description: string;
    Tags: string[];
    votes: number;
    isFeatured: boolean;
}

export default function ProductCard({ product }: { product: Product }) {
    return (
        <Link href={`/product/${product.id}`}>
            <Card className="group card-hover hover:bg-primary-foreground/10 border-solid border-gray-400 min-h-45">
                <CardHeader className="flex-1">
                    <div className="flex items-center gap-4">
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                                <CardTitle className="text-lg group-hover:text-primary transition-colors">{product.name}</CardTitle>
                                {product.isFeatured && <Badge className="gap-1 bg-primary text-primary-foreground"> <StarIcon className="size-4 fill-current" /> Featured</Badge>}

                            </div>
                            <CardDescription>{product.description}</CardDescription>
                        </div>
                        {/* Voting btns*/}

                        <div className="flex flex-col items-center gap-1 shrink-0">
                            <Button
                                variant="ghost"
                                size="icon-sm"
                                className="h-8 w-8 text-primary hover:bg-primary/20"

                            >
                                <ChevronUpIcon className="size-4" />
                            </Button>
                            <span className="text-sm font-semibold transition-colors text-foreground">10</span>
                            <Button
                                variant="ghost"
                                size="icon-sm"
                                className="h-8 w-8 text-primary hover:bg-primary/20"
                                
                            >
                                <ChevronDownIcon className="size-4" />
                            </Button>
                        </div>


                    </div>

                </CardHeader>
                <CardFooter>
                    <div className="flex items-center gap-2">
                        {product.Tags.map((tag) => (
                            <Badge key={tag}>{tag}</Badge>
                        ))}
                    </div>
                </CardFooter>
            </Card>
        </Link>
    )
}