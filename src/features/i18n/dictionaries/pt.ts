import { ptUi } from '@/product/dictionary/pt-ui'
import { ptProduct } from '@/product/dictionary/pt-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _pt = mergeDict(ptUi as Record<string, unknown>, ptProduct as Record<string, unknown>)

export const pt: Dict = _pt as Dict