"use client"

import { useState } from "react"
import { ShoppingCart, Home, MenuIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Menu from "@/components/menu"
import Cart from "@/components/cart"
import Checkout from "@/components/checkout"

export default function Page() {
  const [currentPage, setCurrentPage] = useState<"home" | "menu" | "cart" | "checkout">("home")
  const [cartItems, setCartItems] = useState<any[]>([])

  const handleAddToCart = (item: any) => {
    const existingItem = cartItems.find((ci) => ci.id === item.id)
    if (existingItem) {
      setCartItems(cartItems.map((ci) => (ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci)))
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }])
    }
  }

  const handleUpdateCart = (updatedItems: any[]) => {
    setCartItems(updatedItems)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header cartCount={cartItems.length} onCartClick={() => setCurrentPage("cart")} />

      <main className="flex-1">
        {currentPage === "home" && (
          <div>
            <Hero onGetStarted={() => setCurrentPage("menu")} />
          </div>
        )}

        {currentPage === "menu" && <Menu onAddToCart={handleAddToCart} onViewCart={() => setCurrentPage("cart")} />}

        {currentPage === "cart" && (
          <Cart
            items={cartItems}
            onUpdateCart={handleUpdateCart}
            onContinueShopping={() => setCurrentPage("menu")}
            onCheckout={() => setCurrentPage("checkout")}
          />
        )}

        {currentPage === "checkout" && (
          <Checkout items={cartItems} onBack={() => setCurrentPage("cart")} onComplete={() => setCurrentPage("home")} />
        )}
      </main>

      {/* Mobile Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border md:hidden">
        <div className="flex justify-around items-center h-16">
          <Button
            variant={currentPage === "home" ? "default" : "ghost"}
            size="sm"
            className="flex flex-col gap-1"
            onClick={() => setCurrentPage("home")}
          >
            <Home size={20} />
            <span className="text-xs">Home</span>
          </Button>
          <Button
            variant={currentPage === "menu" ? "default" : "ghost"}
            size="sm"
            className="flex flex-col gap-1"
            onClick={() => setCurrentPage("menu")}
          >
            <MenuIcon size={20} />
            <span className="text-xs">Menu</span>
          </Button>
          <Button
            variant={currentPage === "cart" ? "default" : "ghost"}
            size="sm"
            className="flex flex-col gap-1"
            onClick={() => setCurrentPage("cart")}
          >
            <ShoppingCart size={20} />
            <span className="text-xs">Carrinho</span>
          </Button>
        </div>
      </div>

      {/* Spacer for mobile bottom nav */}
      <div className="h-16 md:hidden" />
    </div>
  )
}
