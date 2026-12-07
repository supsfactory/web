import { slUi } from '@/product/dictionary/sl-ui'
import { slProduct } from '@/product/dictionary/sl-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _sl = mergeDict(slUi as Record<string, unknown>, slProduct as Record<string, unknown>)

export const sl: Dict = _sl as Dict
