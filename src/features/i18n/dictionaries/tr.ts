import { trUi } from '@/product/dictionary/tr-ui'
import { trProduct } from '@/product/dictionary/tr-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _tr = mergeDict(trUi as Record<string, unknown>, trProduct as Record<string, unknown>)

export const tr: Dict = _tr as Dict