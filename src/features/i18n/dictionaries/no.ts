import { noUi } from '@/product/dictionary/no-ui'
import { noProduct } from '@/product/dictionary/no-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _no = mergeDict(noUi as Record<string, unknown>, noProduct as Record<string, unknown>)

export const no: Dict = _no as Dict
