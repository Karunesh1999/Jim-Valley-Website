import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ExternalLink, Info } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ProductCard } from '@/components/shop/ProductCard';
import { SHOP_PRODUCTS } from '@/data/products';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const ShopPage: React.FC = () => {
  const adultProducts = SHOP_PRODUCTS.filter(
    (p) => p.category === 'Adult Contemporary CD' || p.id === 'combo-adult-3cd'
  );

  return (
    <PageContainer
      title="Jim Valley Music Shop"
      description="Order personally autographed Jim Valley adult contemporary CDs with free shipping, or explore the 3-CD Special Combo Offer."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs items={[{ label: 'Music Shop' }]} />

        <header className="max-w-3xl space-y-4">
          <Badge variant="amber">Official Music Store</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">
            Jim Valley Music Shop
          </h1>
          <p className="text-base sm:text-lg text-[#746E63] leading-relaxed">
            All five Adult Contemporary CDs are available personally autographed by Jim Valley with
            free postage ($15.00 each, or any 3 for $35.00).
          </p>
        </header>

        {/* Source Payment Notice */}
        <div className="flex items-start gap-3 rounded-xl border border-[#DCD3BE] bg-[#FCFAF3] p-5 text-sm text-[#29251F]">
          <Info className="h-5 w-5 shrink-0 text-[#C68A22] mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-[#174B55]">Official PayPal &amp; Credit Card Checkout</p>
            <p className="text-[#746E63]">
              Purchases are processed via the official jimvalley.com PayPal storefront (no PayPal
              account required—look for &ldquo;Pay without a PayPal Account&rdquo;). Please verify
              current stock and shipping details on the official checkout page.
            </p>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {adultProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Rainbow Planet Store Callout */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-[#DCD3BE] bg-gradient-to-r from-[#4D8B55]/10 to-[#4E8FB5]/10 p-8">
          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#4D8B55]">
              <Sparkles className="h-4 w-4" />
              <span>Children’s Music, Books &amp; DVDs</span>
            </p>
            <h2 className="font-serif text-2xl font-bold text-[#174B55]">
              Looking for Rainbow Planet CDs, Books &amp; DVDs?
            </h2>
            <p className="text-sm text-[#746E63]">
              Visit the Rainbow Planet Store for children’s albums ($9.99), the 3-CD Combo ($25.00),
              <em> Music in Motion</em> DVD, and the Rainbow Planet Book Series.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Button asChild variant="default">
              <Link to="/rainbow-planet/store">Rainbow Planet Store</Link>
            </Button>
            <Button asChild variant="outline">
              <a href="https://www.rainbowplanet.com/store.html" target="_blank" rel="noreferrer">
                <span>Source Store</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
