export function present(result) {
  const label = { measured: '已量测', disconnected: '脉图不连通', unsnapped: '未吸附' };
  return {
    summary: `${result.rows.filter(row => row.status === 'measured').length} / ${result.rows.length} 条量测成功`,
    headings: ['状态', '起点像素', '终点像素', '长度（mm）', '经过脉段'],
    rows: result.rows.map(row => [label[row.status], row.from?.point.join(', '), row.to?.point.join(', '), row.mm?.toFixed(3), row.edges?.join(', ')]),
    svg: result.svg,
  };
}
