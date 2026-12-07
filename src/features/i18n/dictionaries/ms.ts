import { msUi } from '@/product/dictionary/ms-ui'
import { msProduct } from '@/product/dictionary/ms-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _ms = mergeDict(msUi as Record<string, unknown>, msProduct as Record<string, unknown>)

export const ms: Dict = _ms as Dict
