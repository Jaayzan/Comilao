"use client"

import { Button } from "@/components/ui/button"

interface HeroProps {
  onGetStarted: () => void
}

export default function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-b from-primary to-accent text-primary-foreground py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Bem-vindo ao Comilão</h1>
        <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          Delicioso fast food com ingredientes frescos e atendimento rápido. Faça seu pedido agora e retire no shopping!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button size="lg" className="bg-secondary text-secondary-foreground hover:opacity-90" onClick={onGetStarted}>
            Ver Cardápio
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
          >
            Saiba Mais
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto text-sm">
          <div className="bg-primary-foreground/10 rounded-lg p-3">
            <p className="font-bold">⚡ Rápido</p>
            <p className="text-xs">15-20 min</p>
          </div>
          <div className="bg-primary-foreground/10 rounded-lg p-3">
            <p className="font-bold">🌟 Fresco</p>
            <p className="text-xs">Feito na hora</p>
          </div>
          <div className="bg-primary-foreground/10 rounded-lg p-3">
            <p className="font-bold">💰 Econômico</p>
            <p className="text-xs">Bom preço</p>
          </div>
        </div>
      </div>
    </section>
  )
}
