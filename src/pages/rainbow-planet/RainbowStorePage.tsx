import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ProductCard } from '@/components/shop/ProductCard';
import { SHOP_PRODUCTS } from '@/data/products';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export const RainbowStorePage: React.FC = () => {
  const [filter, setFilter] = useState('all');

  const filtered = SHOP_PRODUCTS.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'cds') return p.category === "Children's Music CD" || p.category === 'Adult Contemporary CD';
    if (filter === 'books') return p.category === 'Book' || p.category === 'Musical Play' || p.category === 'DVD';
    if (filter === 'combos') return p.category === 'Combo Offer';
    return true;
  });

  return (
    <PageContainer
      rainbow
      title="Rainbow Planet Store"
      description="Children's music CDs, DVDs, books, musical play, and adult contemporary CDs from Rainbow Planet."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Store' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">Official Rainbow Planet Catalog</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">
            Rainbow Planet Store
          </h1>
          <p className="text-base text-[#746E63]">
            Children’s Music CDs ($9.99), 3-CD Combo ($25.00), <em>Music in Motion</em> DVD
            ($12.99), Rainbow Planet Books, and Adult Contemporary CDs ($15.00).
          </p>
        </header>

        <div className="flex items-start gap-3 rounded-xl border border-[#DCD3BE] bg-[#FCFAF3] p-5 text-sm text-[#746E63]">
          <Info className="h-5 w-5 shrink-0 text-[#4D8B55] mt-0.5" />
          <p>
            Source store notes: $2.00 per item shipping on Rainbow Planet store items (combo offers
            include free postage); 8.7% sales tax applies to Washington State orders. Items marked
            out of stock reflect the current source store listing—please verify availability at
            checkout.
          </p>
        </div>

        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList>
            <TabsTrigger value="all">All Items ({SHOP_PRODUCTS.length})</TabsTrigger>
            <TabsTrigger value="cds">Music CDs</TabsTrigger>
            <TabsTrigger value="books">Books, Play &amp; DVD</TabsTrigger>
            <TabsTrigger value="combos">Combo Offers</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </PageContainer>
  );
};
