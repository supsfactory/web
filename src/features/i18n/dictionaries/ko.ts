import { koUi } from '@/product/dictionary/ko-ui'
import { koProduct } from '@/product/dictionary/ko-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _ko = mergeDict(koUi as Record<string, unknown>, koProduct as Record<string, unknown>)

export const ko: Dict = _ko as Dict
