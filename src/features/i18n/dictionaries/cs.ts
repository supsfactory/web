import { csUi } from '@/product/dictionary/cs-ui'
import { csProduct } from '@/product/dictionary/cs-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _cs = mergeDict(csUi as Record<string, unknown>, csProduct as Record<string, unknown>)

export const cs: Dict = _cs as Dict
