import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, CheckCircle2, AlertCircle } from 'lucide-react';
import type { ShopProduct } from '@/data/products';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const ProductCard: React.FC<{ product: ShopProduct }> = ({ product }) => {
  const isOutOfStock = product.availability.toLowerCase().includes('out of stock');

  return (
    <Card className="flex flex-col overflow-hidden hover:shadow-md transition-shadow">
      <div className="aspect-square w-full bg-[#F4EFDF] overflow-hidden relative p-3">
        <ResponsiveImage
          assetKey={product.image}
          alt={product.title}
          fit="contain"
          className="h-full w-full"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <Badge variant="default">{product.category}</Badge>
          {product.year && <Badge variant="secondary">{product.year}</Badge>}
        </div>
      </div>

      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg leading-snug">{product.title}</CardTitle>
          <span className="font-serif text-lg font-bold text-[#C68A22] shrink-0">
            {product.price}
          </span>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-3">
        <p className="text-sm text-[#746E63] leading-relaxed">{product.description}</p>
        <div className="space-y-1 text-xs">
          {product.autographed && (
            <p className="inline-flex items-center gap-1.5 text-[#174B55] font-medium">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#737B4B]" />
              <span>Personally autographed by Jim Valley</span>
            </p>
          )}
          {product.shippingNote && (
            <p className="text-[#746E63]">{product.shippingNote}</p>
          )}
          <p
            className={`inline-flex items-center gap-1.5 font-medium ${
              isOutOfStock ? 'text-red-700' : 'text-[#4D8B55]'
            }`}
          >
            {isOutOfStock ? (
              <AlertCircle className="h-3.5 w-3.5" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5" />
            )}
            <span>{product.availability}</span>
          </p>
        </div>
      </CardContent>

      <CardFooter className="flex flex-wrap gap-2 border-t border-[#DCD3BE]/60 pt-4">
        <Button
          asChild
          variant={isOutOfStock ? 'outline' : 'amber'}
          size="sm"
          className="flex-1"
        >
          <a href={product.externalUrl} target="_blank" rel="noreferrer">
            <span>{isOutOfStock ? 'View Source Store' : 'Buy via Official Store'}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Button>
        {product.albumSlug && (
          <Button asChild variant="outline" size="sm">
            <Link to={`/music/${product.albumSlug}`}>Album Info</Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};
