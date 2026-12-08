import { Table } from "@modules/common/components/ui"

const SkeletonCartItem = () => {
  return (
    <Table.Row className="grid w-full grid-cols-[64px_minmax(0,1fr)] items-center gap-x-4 gap-y-3 border-b py-4 small:table-row small:gap-0 small:py-0">
      <Table.Cell className="!p-0 w-16 small:!p-4 small:!pl-0 small:w-24">
        <div className="flex h-16 w-16 rounded-large bg-gray-200 p-4 animate-pulse small:h-24 small:w-24" />
      </Table.Cell>
      <Table.Cell className="text-left min-w-0 !p-0 small:!p-4">
        <div className="flex flex-col gap-y-2">
          <div className="w-32 h-4 bg-gray-200 animate-pulse" />
          <div className="w-24 h-4 bg-gray-200 animate-pulse" />
        </div>
      </Table.Cell>
      <Table.Cell className="col-start-2 !p-0 small:col-auto small:!p-4">
        <div className="flex gap-2 items-center">
          <div className="w-6 h-8 bg-gray-200 animate-pulse" />
          <div className="w-14 h-10 bg-gray-200 animate-pulse" />
        </div>
      </Table.Cell>
      <Table.Cell className="hidden small:table-cell">
        <div className="flex gap-2">
          <div className="w-12 h-6 bg-gray-200 animate-pulse" />
        </div>
      </Table.Cell>
      <Table.Cell className="col-start-2 !p-0 text-right small:col-auto small:!p-4 small:!pr-0">
        <div className="flex gap-2 justify-end">
          <div className="w-12 h-6 bg-gray-200 animate-pulse" />
        </div>
      </Table.Cell>
    </Table.Row>
  )
}

export default SkeletonCartItem
