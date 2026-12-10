"use client"

import { useState } from "react"
import { BadgeCheck, ShieldCheck } from "lucide-react"

import Register from "@modules/account/components/register"
import Login from "@modules/account/components/login"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

export enum LOGIN_VIEW {
  SIGN_IN = "sign-in",
  REGISTER = "register",
}

const LoginTemplate = () => {
  const [currentView, setCurrentView] = useState("sign-in")
  const idioma = useIdioma()

  return (
    <div className="grid w-full gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-12">
      <div className="mx-auto w-full max-w-sm py-2 sm:py-4">
        {currentView === "sign-in" ? (
          <Login setCurrentView={setCurrentView} />
        ) : (
          <Register setCurrentView={setCurrentView} />
        )}
      </div>

      <aside className="hidden flex-col justify-between gap-6 rounded-2xl bg-gradient-to-br from-brand-800 via-brand-900 to-[#071f42] p-7 text-white lg:flex">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
          <ShieldCheck size={22} aria-hidden />
        </span>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-200">
            SMBB
          </p>
          <p className="mt-3 text-lg font-semibold leading-7">
            {t(idioma, "conta_login_texto")}
          </p>

          <ul className="mt-6 flex flex-col gap-3">
            {(["conta_beneficio_1", "conta_beneficio_2", "conta_beneficio_3"] as const).map(
              (beneficio) => (
                <li
                  key={beneficio}
                  className="flex items-start gap-2.5 text-sm text-brand-50"
                >
                  <BadgeCheck
                    size={17}
                    className="mt-0.5 shrink-0 text-brand-300"
                    aria-hidden
                  />
                  {t(idioma, beneficio)}
                </li>
              )
            )}
          </ul>
        </div>
      </aside>
    </div>
  )
}

export default LoginTemplate
