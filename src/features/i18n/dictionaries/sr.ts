import { srUi } from '@/product/dictionary/sr-ui'
import { srProduct } from '@/product/dictionary/sr-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _sr = mergeDict(srUi as Record<string, unknown>, srProduct as Record<string, unknown>)

export const sr: Dict = _sr as Dict
