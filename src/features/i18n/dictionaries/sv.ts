import { svUi } from '@/product/dictionary/sv-ui'
import { svProduct } from '@/product/dictionary/sv-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _sv = mergeDict(svUi as Record<string, unknown>, svProduct as Record<string, unknown>)

export const sv: Dict = _sv as Dict