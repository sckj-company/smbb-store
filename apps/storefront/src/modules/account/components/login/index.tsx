"use client"

import { useActionState } from "react"
import { ArrowRight } from "lucide-react"

import { login } from "@lib/data/customer"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const rotulo =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-grey-50"

const Login = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(login, null)
  const idioma = useIdioma()

  return (
    <div className="w-full" data-testid="login-page">
      <h1 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
        {t(idioma, "conta_bem_vindo")}
      </h1>
      <p className="mt-2 text-sm leading-6 text-grey-60">
        {t(idioma, "conta_login_texto")}
      </p>

      {message?.state === "verification_required" && (
        <div
          className="mt-5 rounded-xl border border-brand-100 bg-brand-50 p-4 text-sm text-brand-800"
          data-testid="login-verification-message"
        >
          {t(idioma, "conta_verificacao").replace(
            "{email}",
            message.email ?? ""
          )}
        </div>
      )}

      <form className="mt-6 flex w-full flex-col gap-4" action={formAction}>
        <div>
          <label className={rotulo} htmlFor="login-email">
            {t(idioma, "email")}
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="field"
            data-testid="email-input"
          />
        </div>

        <div>
          <label className={rotulo} htmlFor="login-password">
            {t(idioma, "palavra_passe")}
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="field"
            data-testid="password-input"
          />
        </div>

        <ErrorMessage
          error={message?.state === "error" ? message.error : null}
          data-testid="login-error-message"
        />

        <SubmitButton
          data-testid="sign-in-button"
          className="mt-2 h-12 w-full text-base"
        >
          {t(idioma, "entrar")}
        </SubmitButton>
      </form>

      <div className="mt-6 flex flex-wrap items-center gap-1.5 text-sm text-grey-60">
        <span>{t(idioma, "conta_nao_membro")}</span>
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
          className="inline-flex items-center gap-1 font-semibold text-brand-700 transition-colors hover:text-brand-800 focus-brand"
          data-testid="register-button"
        >
          {t(idioma, "criar_conta")}
          <ArrowRight size={14} aria-hidden />
        </button>
      </div>
    </div>
  )
}

export default Login
