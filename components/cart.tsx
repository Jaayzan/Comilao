"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Trash2, Minus, Plus } from "lucide-react"

interface CartProps {
  items: any[]
  onUpdateCart: (items: any[]) => void
  onContinueShopping: () => void
  onCheckout: () => void
}

export default function Cart({ items, onUpdateCart, onContinueShopping, onCheckout }: CartProps) {
  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + item.total, 0)
  }

  const handleUpdateQuantity = (cartItemId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      onUpdateCart(items.filter((item) => item.cartItemId !== cartItemId))
    } else {
      onUpdateCart(
        items.map((item) =>
          item.cartItemId === cartItemId
            ? {
                ...item,
                quantity: newQuantity,
                total:
                  (item.price +
                    (item.selectedExtras?.reduce((sum: number, extra: string) => {
                      const extraData = [
                        { id: "cheese", price: 2.0 },
                        { id: "bacon", price: 3.0 },
                        { id: "sauce", price: 1.0 },
                      ]
                      const e = extraData.find((e) => e.id === extra)
                      return sum + (e?.price || 0)
                    }, 0) || 0)) *
                  newQuantity,
              }
            : item,
        ),
      )
    }
  }

  const handleRemoveItem = (cartItemId: number) => {
    onUpdateCart(items.filter((item) => item.cartItemId !== cartItemId))
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Seu Carrinho</h1>
        <div className="text-6xl mb-4">🛒</div>
        <p className="text-lg text-muted-foreground mb-8">Seu carrinho está vazio. Que tal escolher algo delicioso?</p>
        <Button size="lg" className="bg-primary hover:opacity-90" onClick={onContinueShopping}>
          Continuar Comprando
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Seu Carrinho</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <Card key={item.cartItemId} className="p-4">
              <div className="flex gap-4">
                <div className="text-4xl flex-shrink-0">
                  {item.image === "hamburger" && "🍔"}
                  {item.image === "fries" && "🍟"}
                  {item.image === "drink" && "🥤"}
                  {item.image === "combo" && "🍱"}
                </div>

                <div className="flex-1">
                  <h3 className="font-bold text-lg">{item.name}</h3>

                  {/* Customizations */}
                  {(item.selectedExtras?.length > 0 || item.removedItems?.length > 0) && (
                    <div className="text-sm text-muted-foreground mt-1">
                      {item.selectedExtras?.length > 0 && <p>+ {item.selectedExtras.length} adicionais</p>}
                      {item.removedItems?.length > 0 && <p>- {item.removedItems.length} removidos</p>}
                    </div>
                  )}

                  <p className="text-primary font-semibold mt-2">R$ {item.price.toFixed(2)}</p>
                </div>

                <div className="flex flex-col justify-between items-end">
                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 bg-secondary rounded px-2 py-1">
                    <button
                      onClick={() => handleUpdateQuantity(item.cartItemId, item.quantity - 1)}
                      className="text-foreground hover:opacity-70"
                      aria-label="Diminuir quantidade"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-6 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => handleUpdateQuantity(item.cartItemId, item.quantity + 1)}
                      className="text-foreground hover:opacity-70"
                      aria-label="Aumentar quantidade"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  {/* Total and Delete */}
                  <div className="text-right">
                    <p className="font-bold text-primary text-lg">R$ {item.total.toFixed(2)}</p>
                    <button
                      onClick={() => handleRemoveItem(item.cartItemId)}
                      className="text-destructive hover:opacity-70 mt-2 flex items-center gap-1"
                      aria-label="Remover item"
                    >
                      <Trash2 size={16} />
                      <span className="text-xs">Remover</span>
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <Card className="p-6 bg-secondary sticky top-20">
            <h2 className="font-bold text-xl mb-6">Resumo do Pedido</h2>

            <div className="space-y-3 mb-6 border-b pb-4">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span>R$ {calculateTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Entrega:</span>
                <span className="text-green-600 font-semibold">Grátis</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Taxa:</span>
                <span>R$ 0,00</span>
              </div>
            </div>

            <div className="flex justify-between font-bold text-lg mb-6">
              <span>Total:</span>
              <span className="text-primary">R$ {calculateTotal().toFixed(2)}</span>
            </div>

            <div className="space-y-3">
              <Button className="w-full bg-primary hover:opacity-90" size="lg" onClick={onCheckout}>
                Fazer Pedido
              </Button>
              <Button variant="outline" className="w-full bg-transparent" onClick={onContinueShopping}>
                Continuar Comprando
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
