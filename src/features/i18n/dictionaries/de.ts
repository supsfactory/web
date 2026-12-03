import { deUi } from '@/product/dictionary/de-ui'
import { deProduct } from '@/product/dictionary/de-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _de = mergeDict(deUi as Record<string, unknown>, deProduct as Record<string, unknown>)

export const de: Dict = _de as Dict