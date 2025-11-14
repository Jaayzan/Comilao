"use client"

import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  cartCount: number
  onCartClick: () => void
}

export default function Header({ cartCount, onCartClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold">🍔 Comilão</div>
          <span className="text-xs md:text-sm opacity-90">Fast Food do Shopping</span>
        </div>

        <Button
          variant="secondary"
          size="sm"
          className="relative"
          onClick={onCartClick}
          aria-label={`Carrinho com ${cartCount} itens`}
        >
          <ShoppingCart size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
              {cartCount}
            </span>
          )}
        </Button>
      </div>
    </header>
  )
}
