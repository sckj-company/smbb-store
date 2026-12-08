import { redirect } from "next/navigation"

export default async function CollectionPage(props: {
  params: Promise<{ countryCode: string; handle: string }>
}) {
  const { countryCode } = await props.params
  redirect(`/${countryCode}/catalogo`)
}