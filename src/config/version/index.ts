import data from './data.json' with { type: 'json' }
// @ts-expect-error: Không sao cả tin tao =)))
export default data.versions[data.versions.length - 1]?.path || "0.0.0"
