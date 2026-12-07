import { thUi } from '@/product/dictionary/th-ui'
import { thProduct } from '@/product/dictionary/th-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _th = mergeDict(thUi as Record<string, unknown>, thProduct as Record<string, unknown>)

export const th: Dict = _th as Dict
