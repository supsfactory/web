import { roUi } from '@/product/dictionary/ro-ui'
import { roProduct } from '@/product/dictionary/ro-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _ro = mergeDict(roUi as Record<string, unknown>, roProduct as Record<string, unknown>)

export const ro: Dict = _ro as Dict
