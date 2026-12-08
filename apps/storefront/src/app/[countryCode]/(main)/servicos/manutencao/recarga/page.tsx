import FormularioManutencao from "@modules/servicos/formulario-manutencao"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export const metadata = {
  title: "Recarga de Extintores",
}

export default async function RecargaPage() {
  const idioma = await getIdioma()

  return (
    <div className="mx-auto max-w-xl px-6 py-12">
      <h1 className="mb-8 border-l-4 border-brand-600 pl-4 text-3xl font-semibold text-ink">
        {t(idioma, "recarga")}
      </h1>
      <FormularioManutencao tipo="recarga" idioma={idioma} />
    </div>
  )
}