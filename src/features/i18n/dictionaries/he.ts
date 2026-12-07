import { heUi } from '@/product/dictionary/he-ui'
import { heProduct } from '@/product/dictionary/he-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _he = mergeDict(heUi as Record<string, unknown>, heProduct as Record<string, unknown>)

export const he: Dict = _he as Dict
