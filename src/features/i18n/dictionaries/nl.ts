import { nlUi } from '@/product/dictionary/nl-ui'
import { nlProduct } from '@/product/dictionary/nl-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _nl = mergeDict(nlUi as Record<string, unknown>, nlProduct as Record<string, unknown>)

export const nl: Dict = _nl as Dict