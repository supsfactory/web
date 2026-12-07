import { hrUi } from '@/product/dictionary/hr-ui'
import { hrProduct } from '@/product/dictionary/hr-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _hr = mergeDict(hrUi as Record<string, unknown>, hrProduct as Record<string, unknown>)

export const hr: Dict = _hr as Dict
