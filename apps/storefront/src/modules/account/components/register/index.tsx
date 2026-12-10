"use client"

import { useActionState } from "react"

import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { signup } from "@lib/data/customer"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const rotulo =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-grey-50"

const Register = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(signup, null)
  const idioma = useIdioma()

  return (
    <div className="w-full" data-testid="register-page">
      <h1 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
        {t(idioma, "conta_registo_titulo")}
      </h1>
      <p className="mt-2 text-sm leading-6 text-grey-60">
        {t(idioma, "conta_registo_texto")}
      </p>

      {message?.state === "verification_required" && (
        <div
          className="mt-5 rounded-xl border border-brand-100 bg-brand-50 p-4 text-sm text-brand-800"
          data-testid="register-verification-message"
        >
          {t(idioma, "conta_verificacao").replace(
            "{email}",
            message.email ?? ""
          )}
        </div>
      )}

      <form className="mt-6 flex w-full flex-col gap-4" action={formAction}>
        <div className="grid gap-4 xsmall:grid-cols-2">
          <div>
            <label className={rotulo} htmlFor="register-first-name">
              {t(idioma, "primeiro_nome")}
            </label>
            <input
              id="register-first-name"
              name="first_name"
              required
              autoComplete="given-name"
              className="field"
              data-testid="first-name-input"
            />
          </div>
          <div>
            <label className={rotulo} htmlFor="register-last-name">
              {t(idioma, "ultimo_nome")}
            </label>
            <input
              id="register-last-name"
              name="last_name"
              required
              autoComplete="family-name"
              className="field"
              data-testid="last-name-input"
            />
          </div>
        </div>

        <div>
          <label className={rotulo} htmlFor="register-email">
            {t(idioma, "email")}
          </label>
          <input
            id="register-email"
            name="email"
            required
            type="email"
            autoComplete="email"
            className="field"
            data-testid="email-input"
          />
        </div>

        <div>
          <label className={rotulo} htmlFor="register-phone">
            {t(idioma, "telefone")}
          </label>
          <input
            id="register-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="field"
            data-testid="phone-input"
          />
        </div>

        <div>
          <label className={rotulo} htmlFor="register-password">
            {t(idioma, "palavra_passe")}
          </label>
          <input
            id="register-password"
            name="password"
            required
            type="password"
            autoComplete="new-password"
            className="field"
            data-testid="password-input"
          />
        </div>

        <p className="text-xs leading-5 text-grey-50">
          {t(idioma, "conta_termos_aviso")}{" "}
          <LocalizedClientLink
            href="/privacy"
            className="font-medium text-brand-700 underline-offset-4 hover:underline"
          >
            {t(idioma, "privacidade")}
          </LocalizedClientLink>{" "}
          ·{" "}
          <LocalizedClientLink
            href="/terms"
            className="font-medium text-brand-700 underline-offset-4 hover:underline"
          >
            {t(idioma, "termos")}
          </LocalizedClientLink>
        </p>

        <ErrorMessage
          error={message?.state === "error" ? message.error : null}
          data-testid="register-error"
        />

        <SubmitButton className="mt-1 h-12 w-full text-base" data-testid="register-button">
          {t(idioma, "criar_conta")}
        </SubmitButton>
      </form>

      <div className="mt-6 flex flex-wrap items-center gap-1.5 text-sm text-grey-60">
        <span>{t(idioma, "conta_ja_membro")}</span>
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
          className="font-semibold text-brand-700 transition-colors hover:text-brand-800 focus-brand"
        >
          {t(idioma, "entrar")}
        </button>
      </div>
    </div>
  )
}

export default Register
