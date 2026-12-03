import { frUi } from '@/product/dictionary/fr-ui'
import { frProduct } from '@/product/dictionary/fr-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _fr = mergeDict(frUi as Record<string, unknown>, frProduct as Record<string, unknown>)

export const fr: Dict = _fr as Dict
