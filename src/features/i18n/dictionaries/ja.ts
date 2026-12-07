import { jaUi } from '@/product/dictionary/ja-ui'
import { jaProduct } from '@/product/dictionary/ja-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _ja = mergeDict(jaUi as Record<string, unknown>, jaProduct as Record<string, unknown>)

export const ja: Dict = _ja as Dict
