import { arUi } from '@/product/dictionary/ar-ui'
import { arProduct } from '@/product/dictionary/ar-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _ar = mergeDict(arUi as Record<string, unknown>, arProduct as Record<string, unknown>)

export const ar: Dict = _ar as Dict
