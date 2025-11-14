"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { X, Plus, Minus } from "lucide-react"

interface ProductModalProps {
  product: any
  onClose: () => void
  onAddToCart: (item: any) => void
}

const EXTRAS = [
  { id: "cheese", label: "Queijo Extra", price: 2.0 },
  { id: "bacon", label: "Bacon Extra", price: 3.0 },
  { id: "sauce", label: "Molho Especial", price: 1.0 },
]

const REMOVE_OPTIONS = [
  { id: "lettuce", label: "Sem Alface", price: 0 },
  { id: "tomato", label: "Sem Tomate", price: 0 },
  { id: "onion", label: "Sem Cebola", price: 0 },
]

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1)
  const [selectedExtras, setSelectedExtras] = useState<string[]>([])
  const [removedItems, setRemovedItems] = useState<string[]>([])

  const calculateTotal = () => {
    const extrasCost = selectedExtras.reduce((sum, extra) => {
      const extraData = EXTRAS.find((e) => e.id === extra)
      return sum + (extraData?.price || 0)
    }, 0)
    return (product.price + extrasCost) * quantity
  }

  const handleAddToCart = () => {
    onAddToCart({
      ...product,
      quantity,
      selectedExtras,
      removedItems,
      total: calculateTotal(),
      cartItemId: Date.now(),
    })
  }

  const toggleExtra = (extraId: string) => {
    setSelectedExtras((prev) => (prev.includes(extraId) ? prev.filter((id) => id !== extraId) : [...prev, extraId]))
  }

  const toggleRemove = (removeId: string) => {
    setRemovedItems((prev) => (prev.includes(removeId) ? prev.filter((id) => id !== removeId) : [...prev, removeId]))
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end md:items-center md:justify-center z-50">
      <div className="bg-card w-full md:w-full md:max-w-md md:rounded-lg rounded-t-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">{product.name}</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground" aria-label="Fechar">
            <X size={24} />
          </button>
        </div>

        {/* Price */}
        <div className="text-3xl font-bold text-primary mb-4">R$ {product.price.toFixed(2)}</div>

        {/* Description */}
        <p className="text-muted-foreground">{product.description}</p>

        {/* Extras Section */}
        <div className="border-t pt-4">
          <h3 className="font-bold mb-3">Adicionais:</h3>
          <div className="space-y-2">
            {EXTRAS.map((extra) => (
              <label key={extra.id} className="flex items-center gap-3 cursor-pointer p-2 hover:bg-secondary rounded">
                <input
                  type="checkbox"
                  checked={selectedExtras.includes(extra.id)}
                  onChange={() => toggleExtra(extra.id)}
                  className="w-4 h-4"
                />
                <span className="flex-1">{extra.label}</span>
                <span className="text-primary font-semibold">+R$ {extra.price.toFixed(2)}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Remove Options */}
        <div className="border-t pt-4">
          <h3 className="font-bold mb-3">Remover:</h3>
          <div className="space-y-2">
            {REMOVE_OPTIONS.map((option) => (
              <label key={option.id} className="flex items-center gap-3 cursor-pointer p-2 hover:bg-secondary rounded">
                <input
                  type="checkbox"
                  checked={removedItems.includes(option.id)}
                  onChange={() => toggleRemove(option.id)}
                  className="w-4 h-4"
                />
                <span className="flex-1">{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div className="border-t pt-4">
          <h3 className="font-bold mb-3">Quantidade:</h3>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              aria-label="Diminuir quantidade"
            >
              <Minus size={16} />
            </Button>
            <span className="text-2xl font-bold min-w-12 text-center">{quantity}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setQuantity(quantity + 1)}
              aria-label="Aumentar quantidade"
            >
              <Plus size={16} />
            </Button>
          </div>
        </div>

        {/* Total */}
        <div className="border-t pt-4 mb-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold">Total:</span>
            <span className="text-2xl font-bold text-primary">R$ {calculateTotal().toFixed(2)}</span>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 bg-transparent" onClick={onClose}>
              Cancelar
            </Button>
            <Button className="flex-1 bg-primary hover:opacity-90" onClick={handleAddToCart}>
              Adicionar ao Carrinho
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
