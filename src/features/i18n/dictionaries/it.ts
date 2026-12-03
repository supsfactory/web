import { itUi } from '@/product/dictionary/it-ui'
import { itProduct } from '@/product/dictionary/it-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _it = mergeDict(itUi as Record<string, unknown>, itProduct as Record<string, unknown>)

export const it: Dict = _it as Dict