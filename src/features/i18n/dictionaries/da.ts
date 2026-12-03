import { daUi } from '@/product/dictionary/da-ui'
import { daProduct } from '@/product/dictionary/da-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _da = mergeDict(daUi as Record<string, unknown>, daProduct as Record<string, unknown>)

export const da: Dict = _da as Dict
