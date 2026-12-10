"use client"

import { CheckCircle2 } from "lucide-react"

import { resetOnboardingState } from "@lib/data/onboarding"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

const OnboardingCta = ({ orderId }: { orderId: string }) => {
  const idioma = useIdioma()

  return (
    <div className="w-full max-w-4xl rounded-2xl border border-green-200 bg-green-50 p-5">
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <CheckCircle2
            size={20}
            className="mt-0.5 shrink-0 text-green-700"
            aria-hidden
          />
          <div>
            <p className="text-sm font-semibold text-green-900">
              {t(idioma, "pedido_teste")}
            </p>
            <p className="mt-1 text-sm text-green-800">
              {t(idioma, "pedido_teste_texto")}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => resetOnboardingState(orderId)}
          className="btn-primary shrink-0"
        >
          {t(idioma, "configuracao_admin")}
        </button>
      </div>
    </div>
  )
}

export default OnboardingCta
