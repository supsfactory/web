import { ltUi } from '@/product/dictionary/lt-ui'
import { ltProduct } from '@/product/dictionary/lt-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _lt = mergeDict(ltUi as Record<string, unknown>, ltProduct as Record<string, unknown>)

export const lt: Dict = _lt as Dict
