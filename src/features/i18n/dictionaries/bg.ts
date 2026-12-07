import { bgUi } from '@/product/dictionary/bg-ui'
import { bgProduct } from '@/product/dictionary/bg-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _bg = mergeDict(bgUi as Record<string, unknown>, bgProduct as Record<string, unknown>)

export const bg: Dict = _bg as Dict
