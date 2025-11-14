"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import ProductModal from "@/components/product-modal"

const MENU_ITEMS = [
  // Sanduíches
  {
    id: 1,
    name: "X-Burger",
    price: 18.9,
    category: "sandwiches",
    description: "Pão, carne, queijo e alface",
    image: "hamburger",
  },
  {
    id: 2,
    name: "X-Bacon",
    price: 22.9,
    category: "sandwiches",
    description: "Pão, carne, bacon, queijo e alface",
    image: "hamburger",
  },
  {
    id: 3,
    name: "X-Frango",
    price: 20.9,
    category: "sandwiches",
    description: "Pão, frango crocante, queijo e tomate",
    image: "hamburger",
  },
  {
    id: 4,
    name: "X-Tudo",
    price: 28.9,
    category: "sandwiches",
    description: "Pão, carne, bacon, ovo, queijo, alface",
    image: "hamburger",
  },
  // Acompanhamentos
  {
    id: 5,
    name: "Batata Frita",
    price: 8.9,
    category: "sides",
    description: "Porção de batata frita crocante",
    image: "fries",
  },
  {
    id: 6,
    name: "Onion Rings",
    price: 9.9,
    category: "sides",
    description: "Anéis de cebola crocantes",
    image: "fries",
  },
  {
    id: 7,
    name: "Nuggets (6 un)",
    price: 11.9,
    category: "sides",
    description: "Seis unidades de nuggets crocantes",
    image: "fries",
  },
  // Bebidas
  {
    id: 8,
    name: "Refrigerante 350ml",
    price: 5.9,
    category: "drinks",
    description: "Coca, Guaraná ou Sprite",
    image: "drink",
  },
  {
    id: 9,
    name: "Suco Natural 300ml",
    price: 6.9,
    category: "drinks",
    description: "Laranja, melancia ou abacaxi",
    image: "drink",
  },
  { id: 10, name: "Água 500ml", price: 3.9, category: "drinks", description: "Água mineral gelada", image: "drink" },
  // Combos
  {
    id: 11,
    name: "Combo X-Burger",
    price: 32.9,
    category: "combos",
    description: "X-Burger + Batata + Refrigerante",
    image: "combo",
  },
  {
    id: 12,
    name: "Combo X-Bacon",
    price: 38.9,
    category: "combos",
    description: "X-Bacon + Batata + Refrigerante",
    image: "combo",
  },
]

const CATEGORIES = [
  { id: "sandwiches", label: "Sanduíches" },
  { id: "sides", label: "Acompanhamentos" },
  { id: "drinks", label: "Bebidas" },
  { id: "combos", label: "Combos" },
]

interface MenuProps {
  onAddToCart: (item: any) => void
  onViewCart: () => void
}

export default function Menu({ onAddToCart, onViewCart }: MenuProps) {
  const [selectedCategory, setSelectedCategory] = useState("sandwiches")
  const [selectedProduct, setSelectedProduct] = useState<any>(null)

  const filteredItems = MENU_ITEMS.filter((item) => item.category === selectedCategory)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Cardápio</h1>
      <p className="text-muted-foreground mb-8">Escolha seus itens favoritos</p>

      {/* Category Buttons */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {CATEGORIES.map((cat) => (
          <Button
            key={cat.id}
            variant={selectedCategory === cat.id ? "default" : "outline"}
            className="whitespace-nowrap"
            onClick={() => setSelectedCategory(cat.id)}
            aria-pressed={selectedCategory === cat.id}
          >
            {cat.label}
          </Button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {filteredItems.map((item) => (
          <Card
            key={item.id}
            className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => setSelectedProduct(item)}
          >
            <div className="aspect-square bg-secondary flex items-center justify-center text-4xl">
              {item.image === "hamburger" && "🍔"}
              {item.image === "fries" && "🍟"}
              {item.image === "drink" && "🥤"}
              {item.image === "combo" && "🍱"}
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg">{item.name}</h3>
              <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-primary font-bold text-lg">R$ {item.price.toFixed(2)}</span>
                <Button
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedProduct(item)
                  }}
                >
                  Adicionar
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(customizedItem) => {
            onAddToCart(customizedItem)
            setSelectedProduct(null)
          }}
        />
      )}
    </div>
  )
}
