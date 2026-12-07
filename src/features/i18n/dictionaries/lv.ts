import { lvUi } from '@/product/dictionary/lv-ui'
import { lvProduct } from '@/product/dictionary/lv-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _lv = mergeDict(lvUi as Record<string, unknown>, lvProduct as Record<string, unknown>)

export const lv: Dict = _lv as Dict
