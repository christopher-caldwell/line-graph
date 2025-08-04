import { useMemo } from 'react'
import { AxisOptions, Chart } from 'react-charts'
import AutoSizer from 'react-virtualized-auto-sizer'

export const Graph = function <TData>(props: GraphProps<TData>) {
  const { itemGroups, primaryAxis, secondaryAxes, colors, noDataDisplay } = props

  const data = useMemo(
    function () {
      return itemGroups.map(item => {
        const label = item.label
        const items = item.items
        return {
          label: label,
          data: items
        }
      })
    },
    [itemGroups]
  )

  const doAnyGroupsHaveLength = itemGroups.some(group => group.items.length)

  if (!doAnyGroupsHaveLength) {
    return noDataDisplay
  }

  return (
    <AutoSizer>
      {({ height, width }) => (
        <div
          style={{
            height: height + 'px',
            width: width + 'px'
          }}
        >
          <Chart
            options={{
              data: data,
              interactionMode: 'closest',
              defaultColors: colors,
              primaryAxis: primaryAxis,
              secondaryAxes: secondaryAxes
            }}
          />
        </div>
      )}
    </AutoSizer>
  )
}

type GraphProps<TData> = {
  itemGroups: { label: string; items: TData[] }[]
  primaryAxis: AxisOptions<TData>
  secondaryAxes: AxisOptions<TData>[]
  colors: string[]
  noDataDisplay?: React.ReactNode
}
