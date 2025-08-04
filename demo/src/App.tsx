import { FC } from 'react'
import type { AxisOptions } from 'react-charts'
import { Graph } from '@caldwell619/line-graph'
import dayjs from 'dayjs'
import numeral from 'numeral'

export const App: FC = () => {
  return (
    <div style={{ width: '90vw', height: '400px' }}>
      <Graph<MockData>
        itemGroups={[
          { label: 'MLB', items: generateMockData(10) },
          { label: 'NFL', items: generateMockData(13) },
          { label: 'NBA', items: generateMockData(11) },
          { label: 'NHL', items: generateMockData(7) },
          { label: 'CFB', items: generateMockData(10) },
          { label: 'CBB', items: generateMockData(10) }
        ]}
        primaryAxis={primaryAxis}
        secondaryAxes={secondaryAxes}
        colors={['red', 'blue', 'orange', 'black', 'green', 'purple']}
      />
    </div>
  )
}

const generateMockData = (count: number): MockData[] => {
  return Array.from({ length: count }, (_, i) => ({
    date: dayjs().subtract(i, 'day').toDate(),
    amount: Math.random() * 100
  }))
}

type MockData = {
  date: Date
  amount: number
}

const primaryAxis: AxisOptions<MockData> = {
  scaleType: 'time',
  getValue: datum => new Date(datum.date),
  formatters: {
    tooltip: (value: Date) => dayjs(value).format('MM/DD/YYYY'),
    scale: (value: Date) => dayjs(value).format('MM/YY')
  }
}

const secondaryAxes: AxisOptions<MockData>[] = [
  {
    elementType: 'line',
    getValue: datum => datum.amount,
    formatters: {
      tooltip: (value: number) => numeral(value).format('$0,0.00'),
      scale: (value: number) => numeral(value).format('$0,0')
    }
  }
]
