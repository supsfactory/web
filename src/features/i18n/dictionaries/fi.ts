import { fiUi } from '@/product/dictionary/fi-ui'
import { fiProduct } from '@/product/dictionary/fi-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _fi = mergeDict(fiUi as Record<string, unknown>, fiProduct as Record<string, unknown>)

export const fi: Dict = _fi as Dict
