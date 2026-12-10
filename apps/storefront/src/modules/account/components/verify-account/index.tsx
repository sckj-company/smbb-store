"use client"

import { useEffect, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react"

import { confirmEmailVerification } from "@lib/data/customer"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

type VerificationState = "verifying" | "success" | "error"

const VerifyAccount = () => {
  const searchParams = useSearchParams()
  const token = searchParams.get("token")
  const idioma = useIdioma()
  const [state, setState] = useState<VerificationState>("verifying")
  // Guard against the effect running twice in React Strict Mode, which would
  // consume the single-use token before the customer sees the result.
  const confirmed = useRef(false)

  useEffect(() => {
    if (confirmed.current) {
      return
    }
    confirmed.current = true

    if (!token) {
      setState("error")
      return
    }

    confirmEmailVerification(token).then(({ success }) =>
      setState(success ? "success" : "error")
    )
  }, [token])

  return (
    <div
      className="flex w-full flex-col items-center gap-4 text-center"
      data-testid="verify-account-page"
    >
      <span
        className={`flex h-14 w-14 items-center justify-center rounded-full ${
          state === "success"
            ? "bg-green-100 text-green-700"
            : state === "error"
            ? "bg-red-100 text-red-700"
            : "bg-brand-50 text-brand-700"
        }`}
      >
        {state === "success" ? (
          <CheckCircle2 size={26} aria-hidden />
        ) : state === "error" ? (
          <AlertCircle size={26} aria-hidden />
        ) : (
          <Loader2 size={26} className="animate-spin" aria-hidden />
        )}
      </span>

      <h1 className="text-xl font-semibold text-ink sm:text-2xl">
        {t(idioma, "verificar_email")}
      </h1>

      {state === "verifying" && (
        <p className="text-sm text-grey-60">{t(idioma, "a_verificar_email")}</p>
      )}

      {state === "success" && (
        <>
          <p className="max-w-sm text-sm leading-6 text-grey-60">
            {t(idioma, "email_verificado")}
          </p>
          <LocalizedClientLink href="/account" className="btn-primary mt-2">
            {t(idioma, "ir_entrar")}
          </LocalizedClientLink>
        </>
      )}

      {state === "error" && (
        <>
          <p className="max-w-sm text-sm leading-6 text-grey-60">
            {t(idioma, "link_verificacao_invalido")}
          </p>
          <LocalizedClientLink href="/account" className="btn-secondary mt-2">
            {t(idioma, "ir_entrar")}
          </LocalizedClientLink>
        </>
      )}
    </div>
  )
}

export default VerifyAccount
