import { skUi } from '@/product/dictionary/sk-ui'
import { skProduct } from '@/product/dictionary/sk-product'
import { mergeDict } from '@/product/dictionary/merge'
import { type Dict } from './en'

const _sk = mergeDict(skUi as Record<string, unknown>, skProduct as Record<string, unknown>)

export const sk: Dict = _sk as Dict
