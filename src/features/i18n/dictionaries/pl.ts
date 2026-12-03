import { plUi } from '@/product/dictionary/pl-ui'
import { plProduct } from '@/product/dictionary/pl-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _pl = mergeDict(plUi as Record<string, unknown>, plProduct as Record<string, unknown>)

export const pl: Dict = _pl as Dict
