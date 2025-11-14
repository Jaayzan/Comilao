"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"

interface CheckoutProps {
  items: any[]
  onBack: () => void
  onComplete: () => void
}

export default function Checkout({ items, onBack, onComplete }: CheckoutProps) {
  const [step, setStep] = useState<"info" | "payment" | "confirmation">("info")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    notes: "",
  })
  const [paymentMethod, setPaymentMethod] = useState<"credit" | "debit" | "pix" | "cash">("pix")

  const total = items.reduce((sum, item) => sum + item.total, 0)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleContinue = () => {
    if (formData.name && formData.email && formData.phone) {
      setStep("payment")
    }
  }

  const handlePayment = () => {
    setStep("confirmation")
  }

  const handleNewOrder = () => {
    onComplete()
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 pb-32 md:pb-8">
      <h1 className="text-3xl font-bold mb-8">Finalizar Pedido</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Steps Indicator */}
          <div className="flex gap-4 mb-8">
            <div
              className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${step === "info" || step === "payment" || step === "confirmation" ? "bg-primary text-primary-foreground" : "bg-secondary"}`}
            >
              1
            </div>
            <div
              className={`flex-1 h-1 self-center ${step === "payment" || step === "confirmation" ? "bg-primary" : "bg-secondary"}`}
            />
            <div
              className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${step === "payment" || step === "confirmation" ? "bg-primary text-primary-foreground" : "bg-secondary"}`}
            >
              2
            </div>
            <div className={`flex-1 h-1 self-center ${step === "confirmation" ? "bg-primary" : "bg-secondary"}`} />
            <div
              className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${step === "confirmation" ? "bg-primary text-primary-foreground" : "bg-secondary"}`}
            >
              3
            </div>
          </div>

          {/* Step 1: Personal Info */}
          {step === "info" && (
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">Dados do Pedido</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Nome *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Seu nome completo"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    aria-label="Nome completo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="seu.email@example.com"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    aria-label="Email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Telefone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(11) 98765-4321"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    aria-label="Telefone"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Observações</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Deixe algum recado ou instrução especial..."
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary h-24 resize-none"
                    aria-label="Observações"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button variant="outline" className="flex-1 bg-transparent" onClick={onBack}>
                  Voltar
                </Button>
                <Button className="flex-1 bg-primary hover:opacity-90" onClick={handleContinue}>
                  Continuar
                </Button>
              </div>
            </Card>
          )}

          {/* Step 2: Payment */}
          {step === "payment" && (
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">Forma de Pagamento</h2>
              <div className="space-y-3">
                {[
                  { id: "pix", label: "💳 PIX", description: "Transferência instantânea" },
                  { id: "credit", label: "💳 Cartão de Crédito", description: "Aceito em 1x ou parcelado" },
                  { id: "debit", label: "💳 Cartão de Débito", description: "Transação em tempo real" },
                  { id: "cash", label: "💰 Dinheiro", description: "Pagamento na retirada" },
                ].map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-colors ${paymentMethod === method.id ? "border-primary bg-primary/5" : "border-border"}`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={(e) => setPaymentMethod(e.target.value as any)}
                      className="w-5 h-5"
                    />
                    <div className="flex-1">
                      <p className="font-semibold">{method.label}</p>
                      <p className="text-sm text-muted-foreground">{method.description}</p>
                    </div>
                  </label>
                ))}
              </div>

              <div className="flex gap-3 mt-6">
                <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setStep("info")}>
                  Voltar
                </Button>
                <Button className="flex-1 bg-primary hover:opacity-90" onClick={handlePayment}>
                  Confirmar Pedido
                </Button>
              </div>
            </Card>
          )}

          {/* Step 3: Confirmation */}
          {step === "confirmation" && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={48} className="text-green-600" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Pedido Confirmado!</h2>
              <p className="text-lg text-muted-foreground mb-2">Seu pedido foi recebido com sucesso.</p>
              <p className="text-lg text-muted-foreground mb-8">
                Número do pedido:{" "}
                <span className="font-bold text-primary">#COM{Math.floor(Math.random() * 10000)}</span>
              </p>

              <Card className="p-6 mb-8 bg-secondary">
                <p className="text-sm text-muted-foreground mb-2">Tempo estimado:</p>
                <p className="text-2xl font-bold text-primary">15-20 minutos</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Você receberá uma notificação quando estiver pronto!
                </p>
              </Card>

              <Button size="lg" className="bg-primary hover:opacity-90 w-full sm:w-auto" onClick={handleNewOrder}>
                Fazer Novo Pedido
              </Button>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="p-6 bg-secondary sticky top-20">
            <h2 className="font-bold text-xl mb-6">Resumo do Pedido</h2>

            <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
              {items.map((item) => (
                <div key={item.cartItemId} className="text-sm">
                  <div className="flex justify-between">
                    <span>
                      {item.name} x{item.quantity}
                    </span>
                    <span>R$ {item.total.toFixed(2)}</span>
                  </div>
                  {(item.selectedExtras?.length > 0 || item.removedItems?.length > 0) && (
                    <div className="text-xs text-muted-foreground ml-4 mt-1">
                      {item.selectedExtras?.length > 0 && <p>+ {item.selectedExtras.length} adicionais</p>}
                      {item.removedItems?.length > 0 && <p>- {item.removedItems.length} removidos</p>}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Entrega:</span>
                <span className="text-green-600 font-semibold">Grátis</span>
              </div>
            </div>

            <div className="border-t mt-4 pt-4 flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span className="text-primary">R$ {total.toFixed(2)}</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
